/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */

"use strict";

import buffer from "node:buffer";
import { EventEmitter } from "node:events";
import os from "node:os";
import type { Readable as ReadableStream } from "node:stream";
import type { IncomingMessage } from "node:http";
import v8 from "node:v8";
import { createGzip, gzip, unzip } from "node:zlib";

import debugFactory from "debug";
import ms from "ms";
import packageJson = require("../package.json");

// oxlint-disable-next-line import/default -- export = compiles to module.exports
import Connection from "./Connection.js";
import {
  ConfigurationError,
  ConnectionError,
  NoLivingConnectionsError,
  RequestAbortedError,
  ResponseError,
} from "./errors.js";
import {
  type AwsSigv4Auth,
  type BasicAuth,
  CloudConnectionPool,
  ConnectionPool,
} from "./pool/index.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import Serializer from "./Serializer.js";

const debug = debugFactory("opensearch");
// TS2441: the identifier `require` is reserved on CJS emit. import-equals keeps the
// upstream package.json lookup and stays visible to bundlers.
const clientVersion: string = packageJson.version;
const userAgent = `opensearch-js/${clientVersion} (${os.platform()} ${os.release()}-${os.arch()}; Node.js ${
  process.version
})`;
const MAX_BUFFER_LENGTH = buffer.constants.MAX_LENGTH;
const MAX_STRING_LENGTH = buffer.constants.MAX_STRING_LENGTH;
const HEAP_SIZE_LIMIT = v8.getHeapStatistics().heap_size_limit;
const kCompatibleCheck = Symbol("compatible check");
const kApiVersioning = Symbol("api versioning");

const noop = () => {};

const compatibleCheckEmitter = new EventEmitter();

namespace Transport {
  export type ApiError =
    | ConfigurationError
    | ConnectionError
    | import("./errors.js").DeserializationError
    | import("./errors.js").SerializationError
    | NoLivingConnectionsError
    | ResponseError
    | import("./errors.js").TimeoutError
    | RequestAbortedError
    | import("./errors.js").NotCompatibleError;

  export interface nodeSelectorFn {
    (connections: Connection[]): Connection;
  }

  export interface nodeFilterFn {
    (connection: Connection): boolean;
  }

  export interface generateRequestIdFn {
    (params: TransportRequestParams, options: TransportRequestOptions): any;
  }

  export interface MemoryCircuitBreakerOptions {
    enabled: boolean;
    maxPercentage: number;
  }

  export interface TransportOptions {
    emit: (event: string | symbol, ...args: any[]) => boolean | void;
    connectionPool: ConnectionPool | CloudConnectionPool;
    serializer: Serializer;
    maxRetries: number;
    requestTimeout: number | string;
    suggestCompression?: boolean;
    // A non-gzip string throws ConfigurationError. false disables compression.
    compression?: "gzip" | false | string;
    // 3.10.0 stores false when sniffing is off; only a number enables the interval.
    sniffInterval?: number | false;
    sniffOnConnectionFault?: boolean;
    sniffEndpoint?: string;
    sniffOnStart?: boolean;
    nodeFilter?: nodeFilterFn;
    nodeSelector?: string | nodeSelectorFn;
    headers?: Record<string, any> | null;
    generateRequestId?: generateRequestIdFn;
    name?: string | symbol;
    opaqueIdPrefix?: string | null;
    memoryCircuitBreaker?: MemoryCircuitBreakerOptions;
    auth?: BasicAuth | AwsSigv4Auth | null;
    context?: unknown;
  }

  export interface ApiResponse {
    body: any;
    statusCode: number | null;
    headers: Record<string, any> | null;
    warnings: string[] | null;
    meta: {
      context: unknown;
      name: string | symbol;
      request: {
        params: TransportRequestParams;
        options: TransportRequestOptions;
        id: any;
      };
      connection: Connection;
      attempts: number;
      aborted: boolean;
      sniff?: {
        hosts: any[];
        reason: string;
      };
    };
  }

  export type RequestBody<T = Record<string, any>> = T | string | Buffer | ReadableStream;
  export type RequestNDBody<T = Record<string, any>[]> =
    | T
    | string
    | string[]
    | Buffer
    | ReadableStream;

  export interface TransportRequestParams {
    method: string;
    path: string;
    body?: RequestBody;
    bulkBody?: RequestNDBody;
    querystring?: Record<string, any> | string;
  }

  export interface TransportRequestOptions {
    ignore?: number[];
    requestTimeout?: number | string;
    maxRetries?: number;
    asStream?: boolean;
    headers?: Record<string, any>;
    querystring?: Record<string, any>;
    compression?: "gzip";
    id?: any;
    context?: unknown;
    warnings?: string[];
    opaqueId?: string;
  }

  export interface TransportRequestCallback {
    abort: () => void;
  }

  export interface TransportRequestPromise<T> extends Promise<T> {
    abort: () => void;
    finally(onFinally?: (() => void) | undefined | null): Promise<T>;
  }

  export interface TransportGetConnectionOptions {
    requestId: string;
  }

  export interface TransportSniffOptions {
    reason: string;
    requestId?: string;
  }

  export interface internals {
    defaultNodeFilter: typeof defaultNodeFilter;
    roundRobinSelector: typeof roundRobinSelector;
    randomSelector: typeof randomSelector;
    generateRequestId: typeof generateRequestId;
    lowerCaseHeaders: typeof lowerCaseHeaders;
    toMs: typeof toMs;
  }
}

// Params object 3.10.0 mutates before Connection#request: headers, timeout, asStream, auth.
interface WorkingParams extends Transport.TransportRequestParams {
  headers?: Record<string, any>;
  timeout?: number;
  asStream?: boolean;
  auth?: BasicAuth | AwsSigv4Auth;
}

type RequestCallback = (err: Error | null, result: Transport.ApiResponse) => void;

/** Default Transport Layer */
class Transport {
  static sniffReasons: {
    SNIFF_ON_START: string;
    SNIFF_INTERVAL: string;
    SNIFF_ON_CONNECTION_FAULT: string;
    DEFAULT: string;
  };
  static internals: Transport.internals;

  // Types follow 3.10.0. The constructor can store null, false or undefined where they say otherwise.
  emit: (event: string | symbol, ...args: any[]) => boolean;
  connectionPool: ConnectionPool | CloudConnectionPool;
  serializer: Serializer;
  maxRetries: number;
  requestTimeout: number;
  suggestCompression: boolean;
  compression: "gzip" | false;
  context: unknown;
  headers: Record<string, any>;
  sniffInterval: number;
  sniffOnConnectionFault: boolean;
  sniffEndpoint: string;
  generateRequestId: Transport.generateRequestIdFn;
  name: string | symbol | undefined;
  opaqueIdPrefix: string | null;
  memoryCircuitBreaker: Transport.MemoryCircuitBreakerOptions | undefined;
  nodeFilter: Transport.nodeFilterFn;
  nodeSelector: Transport.nodeSelectorFn;
  _sniffEnabled: boolean;
  _nextSniff: number;
  _isSniffing: boolean;
  _auth: BasicAuth | AwsSigv4Auth | null | undefined;
  // 0 = to be checked, 1 = checking, 2 = checked-ok, 3 checked-notok
  [kCompatibleCheck]: number;
  [kApiVersioning]: boolean;

  constructor(opts: Transport.TransportOptions) {
    if (typeof opts.compression === "string" && opts.compression !== "gzip") {
      throw new ConfigurationError(`Invalid compression: '${opts.compression}'`);
    }

    this.emit = opts.emit as Transport["emit"];
    this.connectionPool = opts.connectionPool;
    this.serializer = opts.serializer;
    this.maxRetries = opts.maxRetries;
    this.requestTimeout = toMs(opts.requestTimeout);
    this.suggestCompression = opts.suggestCompression === true;
    // Invalid strings throw above; 3.10.0 stores 'gzip' or false.
    this.compression = (opts.compression || false) as "gzip" | false;
    this.context = opts.context || null;
    this.headers = Object.assign(
      {},
      { "user-agent": userAgent },
      opts.suggestCompression === true ? { "accept-encoding": "gzip,deflate" } : null,
      lowerCaseHeaders(opts.headers),
    );
    this.sniffInterval = opts.sniffInterval as number;
    this.sniffOnConnectionFault = opts.sniffOnConnectionFault!;
    this.sniffEndpoint = opts.sniffEndpoint!;
    this.generateRequestId = opts.generateRequestId || generateRequestId();
    this.name = opts.name;
    this.opaqueIdPrefix = opts.opaqueIdPrefix!;
    this[kCompatibleCheck] = 0; // 0 = to be checked, 1 = checking, 2 = checked-ok, 3 checked-notok
    this[kApiVersioning] = process.env.OPENSEARCH_CLIENT_APIVERSIONING === "true";
    this.memoryCircuitBreaker = opts.memoryCircuitBreaker;

    this.nodeFilter = opts.nodeFilter || defaultNodeFilter;
    if (typeof opts.nodeSelector === "function") {
      this.nodeSelector = opts.nodeSelector;
    } else if (opts.nodeSelector === "round-robin") {
      this.nodeSelector = roundRobinSelector();
    } else if (opts.nodeSelector === "random") {
      this.nodeSelector = randomSelector;
    } else {
      this.nodeSelector = roundRobinSelector();
    }

    const sniffInterval = this.sniffInterval;
    this._sniffEnabled = typeof sniffInterval === "number";
    this._nextSniff = typeof sniffInterval === "number" ? Date.now() + sniffInterval : 0;
    this._isSniffing = false;
    this._auth = opts.auth;

    if (opts.sniffOnStart === true) {
      // timer needed otherwise it will clash
      // with the compatible check testing
      setTimeout(() => {
        this.sniff({ reason: Transport.sniffReasons.SNIFF_ON_START });
      }, 10);
    }
  }

  /**
   * @param {Object} params
   * @param {string} params.method - HTTP Method (e.g. HEAD, GET, POST...)
   * @param {string} params.path - Relative URL path
   * @param {Object | string} [params.body] - Body of a standard request.
   * @param {Object[] | string} [params.bulkBody] - Body of a bulk request.
   * @param {Object[] | string} [params.querystring] - Querystring params.
   *
   * @param {Object} options
   * @param {number} [options.id] - Request ID
   * @param {Object} [options.context] - Object used for observability
   * @param {number} [options.maxRetries] - Max number of retries
   * @param {false | 'gzip'} [options.compression] - Request body compression, if any
   * @param {boolean} [options.asStream] - Whether to emit the response as stream
   * @param {number[]} [options.ignore] - Response's Error Status Codes to ignore
   * @param {Object} [options.headers] - Request headers
   * @param {Object | string} [options.querystring] - Request's query string
   * @param {number} [options.requestTimeout] - Max request timeout in milliseconds
   *
   * @param {function} callback - Callback that handles errors and response
   */
  request(
    params: Transport.TransportRequestParams,
    options?: Transport.TransportRequestOptions,
  ): Transport.TransportRequestPromise<Transport.ApiResponse>;
  request(
    params: Transport.TransportRequestParams,
    callback: (err: Transport.ApiError, result: Transport.ApiResponse) => void,
  ): Transport.TransportRequestCallback;
  request(
    params: Transport.TransportRequestParams,
    options: Transport.TransportRequestOptions | undefined,
    callback: (err: Transport.ApiError, result: Transport.ApiResponse) => void,
  ): Transport.TransportRequestCallback;
  // Second arg is options or the 3.10.0 (params, callback) form. The callback is invoked
  // with null on success and with zlib/toString errors that sit outside ApiError.
  request(
    params: WorkingParams,
    options?: any,
    callback?: any,
  ): Transport.TransportRequestCallback | Transport.TransportRequestPromise<Transport.ApiResponse> {
    let opts: Transport.TransportRequestOptions | RequestCallback = options || {};
    if (typeof opts === "function") {
      callback = opts;
      opts = {};
    }
    const optionsObj = opts;
    let p: Promise<Transport.ApiResponse> | null = null;

    // promises support
    if (callback === undefined) {
      let onFulfilled: ((value: Transport.ApiResponse) => void) | null = null;
      let onRejected: ((reason: Error) => void) | null = null;
      p = new Promise((resolve, reject) => {
        onFulfilled = resolve;
        onRejected = reject;
      });
      callback = function callback(err: Error | null, result: Transport.ApiResponse) {
        if (err) onRejected!(err);
        else onFulfilled!(result);
      };
    }

    const meta: Transport.ApiResponse["meta"] = {
      context: null,
      request: {
        // 3.10.0 fills params and options in prepareRequest before the socket runs.
        params: null as unknown as Transport.TransportRequestParams,
        options: null as unknown as Transport.TransportRequestOptions,
        id: optionsObj.id || this.generateRequestId(params, optionsObj),
      },
      // 3.10.0 leaves name undefined when the option is omitted.
      name: this.name as string | symbol,
      // 3.10.0 starts connection at null and assigns the chosen node in makeRequest.
      connection: null as unknown as Connection,
      attempts: 0,
      aborted: false,
    };

    if (this.context != null && optionsObj.context != null) {
      meta.context = Object.assign({}, this.context, optionsObj.context);
    } else if (this.context != null) {
      meta.context = this.context;
    } else if (optionsObj.context != null) {
      meta.context = optionsObj.context;
    }

    const result = {
      body: null,
      statusCode: null,
      headers: null,
      meta,
    };

    Object.defineProperty(result, "warnings", {
      get() {
        return this.headers && this.headers.warning
          ? this.headers.warning.split(/(?!\B"[^"]*),(?![^"]*"\B)/)
          : null;
      },
    });

    // warnings is a getter, not an own data property, matching 3.10.0.
    const response = result as Transport.ApiResponse;

    // We should not retry if we are sending a stream body, because we should store in memory
    // a copy of the stream to be able to send it again, but since we don't know in advance
    // the size of the stream, we risk to take too much memory.
    // Furthermore, copying everytime the stream is very a expensive operation.
    const maxRetries =
      isStream(params.body) || isStream(params.bulkBody)
        ? 0
        : typeof optionsObj.maxRetries === "number"
          ? optionsObj.maxRetries
          : this.maxRetries;
    const compression =
      optionsObj.compression !== undefined ? optionsObj.compression : this.compression;
    let request: { abort: () => void } = { abort: noop };
    const transportReturn = {
      then(
        onFulfilled?: ((value: Transport.ApiResponse) => any) | null,
        onRejected?: ((reason: any) => any) | null,
      ) {
        if (p != null) {
          return p.then(onFulfilled, onRejected);
        }
      },
      catch(onRejected?: ((reason: any) => any) | null) {
        if (p != null) {
          return p.catch(onRejected);
        }
      },
      abort() {
        meta.aborted = true;
        request.abort();
        debug("Aborting request", params);
        return this;
      },
      finally(onFinally?: (() => void) | null) {
        if (p != null) {
          return p.finally(onFinally);
        }
      },
    };

    // These arrows call each other. 3.10.0 initializes every one before any of them runs.
    let makeRequest!: () => void;
    let onConnectionError!: (err: Error) => void;
    let onBody!: (err: Error | null, payload: string | Buffer) => void;

    // Helper function to check if memory circuit breaker enabled and the response payload is too large to fit into available heap memory.
    const shouldApplyCircuitBreaker = (contentLength: number) => {
      if (!this.memoryCircuitBreaker || !this.memoryCircuitBreaker.enabled) return false;
      const maxPercentage = validateMemoryPercentage(this.memoryCircuitBreaker.maxPercentage);
      const heapUsed = process.memoryUsage().heapUsed;
      return contentLength + heapUsed > HEAP_SIZE_LIMIT * maxPercentage;
    };

    const maxDecodedLength = () => {
      let limit = MAX_STRING_LENGTH;
      if (this.memoryCircuitBreaker && this.memoryCircuitBreaker.enabled) {
        const maxPercentage = validateMemoryPercentage(this.memoryCircuitBreaker.maxPercentage);
        const heapUsed = process.memoryUsage().heapUsed;
        const heapBudget = Math.floor(HEAP_SIZE_LIMIT * maxPercentage - heapUsed);
        limit = Math.min(limit, Math.max(1, heapBudget));
      }
      return limit;
    };

    makeRequest = () => {
      if (meta.aborted === true) {
        // 3.10.0 constructs RequestAbortedError with no arguments.
        // @ts-expect-error 3.10.0 constructs RequestAbortedError with no arguments
        return process.nextTick(callback, new RequestAbortedError(), response);
      }
      const connection = this.getConnection({ requestId: meta.request.id });
      // 3.10.0 stores null and returns before the connection is used.
      meta.connection = connection as Connection;
      if (connection == null) {
        // 3.10.0 constructs NoLivingConnectionsError with no arguments.
        // @ts-expect-error 3.10.0 constructs NoLivingConnectionsError with no arguments
        return process.nextTick(callback, new NoLivingConnectionsError(), response);
      }
      this.emit("request", null, response);
      // perform the actual http request
      // 3.10.0 forwards the mutated params (headers, body, querystring, timeout) to Connection#request.
      request = meta.connection.request(params as Connection.RequestOptions, onResponse);
    };

    onConnectionError = (err) => {
      if (err.name !== "RequestAbortedError") {
        // if there is an error in the connection
        // let's mark the connection as dead
        this.connectionPool.markDead(meta.connection);

        if (this.sniffOnConnectionFault === true) {
          this.sniff({
            reason: Transport.sniffReasons.SNIFF_ON_CONNECTION_FAULT,
            requestId: meta.request.id,
          });
        }

        // retry logic
        if (meta.attempts < maxRetries) {
          meta.attempts++;
          debug(`Retrying request, there are still ${maxRetries - meta.attempts} attempts`, params);
          makeRequest();
          return;
        }
      }

      // 3.10.0 attaches the in-flight result as err.meta before the response event.
      (err as Error & { meta: Transport.ApiResponse }).meta = response;
      this.emit("response", err, response);
      return callback(err, response);
    };

    const onResponse = (err: Error | null, res: IncomingMessage | null) => {
      if (err !== null) {
        return onConnectionError(err);
      }

      // 3.10.0 assumes a null error means the response stream is present.
      const incoming = res as IncomingMessage;
      // 3.10.0 assigns the status code as the stream reported it.
      response.statusCode = incoming.statusCode as number;
      response.headers = incoming.headers;

      if (optionsObj.asStream === true) {
        response.body = incoming;
        this.emit("response", null, response);
        callback(null, response);
        return;
      }

      const contentEncoding = (response.headers["content-encoding"] || "").toLowerCase();
      const isCompressed =
        contentEncoding.indexOf("gzip") > -1 || contentEncoding.indexOf("deflate") > -1;
      /* istanbul ignore else */
      if (response.headers["content-length"] !== undefined) {
        const contentLength = Number(response.headers["content-length"]);
        // nodeJS data type limit check
        if (isCompressed && contentLength > MAX_BUFFER_LENGTH) {
          incoming.destroy();
          return onConnectionError(
            new RequestAbortedError(
              `The content length (${contentLength}) is bigger than the maximum allowed buffer (${MAX_BUFFER_LENGTH})`,
              response,
            ),
          );
        } else if (contentLength > MAX_STRING_LENGTH) {
          incoming.destroy();
          return onConnectionError(
            new RequestAbortedError(
              `The content length (${contentLength}) is bigger than the maximum allowed string (${MAX_STRING_LENGTH})`,
              response,
            ),
          );
        } else if (shouldApplyCircuitBreaker(contentLength)) {
          // Abort this response to avoid OOM crash of dashboards.
          incoming.destroy();
          return onConnectionError(
            new RequestAbortedError(
              `The content length (${contentLength}) is bigger than the maximum allowed heap memory limit.`,
              response,
            ),
          );
        }
      }
      // if the response is compressed, we must handle it
      // as buffer for allowing decompression later
      // Chunk list when gzip/deflate, string otherwise. 3.10.0 uses one variable for both.
      let payload: Buffer[] | string = isCompressed ? [] : "";
      // Bound the body as it arrives; content-length is absent on chunked responses.
      let received = 0;
      const decodedLimit = maxDecodedLength();
      // Compressed chunks are Buffers. After setEncoding('utf8'), decoded chunks are strings.
      const onData = isCompressed
        ? (chunk: Buffer | string) => {
            received += chunk.length;
            /* istanbul ignore next: needs a >2 GiB compressed body */
            if (received > MAX_BUFFER_LENGTH) {
              incoming.destroy();
              return onEnd(
                new RequestAbortedError(
                  `The response body size is bigger than the maximum allowed buffer (${MAX_BUFFER_LENGTH})`,
                  response,
                ),
              );
            }
            (payload as Buffer[]).push(chunk as Buffer);
          }
        : (chunk: Buffer | string) => {
            received += chunk.length;
            if (received > decodedLimit) {
              incoming.destroy();
              return onEnd(
                new RequestAbortedError(
                  `The response body size is bigger than the maximum allowed size (${decodedLimit})`,
                  response,
                ),
              );
            }
            payload = (payload as string) + chunk;
          };
      const onEnd = (err?: Error | null) => {
        incoming.removeListener("data", onData);
        incoming.removeListener("end", onEnd);
        incoming.removeListener("error", onEnd);
        incoming.removeListener("aborted", onAbort);

        if (err) {
          // A size-limit abort must not be retried; a connection error may be.
          return onConnectionError(
            err instanceof RequestAbortedError ? err : new ConnectionError(err.message),
          );
        }

        if (isCompressed) {
          // maxOutputLength caps the decoded size; overflow returns an error, not a throw.
          unzip(Buffer.concat(payload as Buffer[]), { maxOutputLength: decodedLimit }, onBody);
        } else {
          onBody(null, payload as string);
        }
      };

      const onAbort = () => {
        incoming.destroy();
        onEnd(new Error("Response aborted while reading the body"));
      };

      if (!isCompressed) {
        incoming.setEncoding("utf8");
      }

      this.emit("deserialization", null, response);
      incoming.on("data", onData);
      incoming.on("error", onEnd);
      incoming.on("end", onEnd);
      incoming.on("aborted", onAbort);
    };

    onBody = (err, payload) => {
      if (err) {
        this.emit("response", err, response);
        return callback(err, response);
      }
      let decoded: string | Buffer = payload;
      if (Buffer.isBuffer(decoded)) {
        /* istanbul ignore next: unreachable once the output is capped below the max string length */
        try {
          decoded = decoded.toString();
        } catch (toStringErr) {
          // 3.10.0 forwards the toString exception to the callback unchanged.
          this.emit("response", toStringErr as Error, response);
          return callback(toStringErr as Error, response);
        }
      }
      const isHead = params.method === "HEAD";
      // we should attempt the payload deserialization only if:
      //    - a `content-type` is defined and is equal to `application/json`
      //    - the request is not a HEAD request
      //    - the payload is not an empty string
      // Headers were copied off the response before the body was read.
      const contentType = (response.headers as Record<string, any>)["content-type"];
      if (
        contentType !== undefined &&
        (contentType.indexOf("application/json") > -1 ||
          contentType.indexOf("application/vnd.opensearch+json") > -1) &&
        isHead === false &&
        decoded !== ""
      ) {
        try {
          response.body = this.serializer.deserialize(decoded);
        } catch (deserializeErr) {
          // 3.10.0 forwards the deserializer exception to the callback unchanged.
          this.emit("response", deserializeErr as Error, response);
          return callback(deserializeErr as Error, response);
        }
      } else {
        // cast to boolean if the request method was HEAD and there was no error
        // 3.10.0 compares statusCode with < directly (null coerces to 0).
        response.body = isHead === true && (response.statusCode as number) < 400 ? true : decoded;
      }

      // we should ignore the statusCode if the user has configured the `ignore` field with
      // the statusCode we just got or if the request method is HEAD and the statusCode is 404
      const ignoreStatusCode =
        (Array.isArray(optionsObj.ignore) &&
          optionsObj.ignore.indexOf(response.statusCode!) > -1) ||
        (isHead === true && response.statusCode === 404);

      if (
        ignoreStatusCode === false &&
        (response.statusCode === 502 || response.statusCode === 503 || response.statusCode === 504)
      ) {
        // if the statusCode is 502/3/4 we should run our retry strategy
        // and mark the connection as dead
        this.connectionPool.markDead(meta.connection);
        // retry logic (we should not retry on "429 - Too Many Requests")
        // 3.10.0 keeps this guard inside the 502/503/504 branch.
        if (meta.attempts < maxRetries && (response.statusCode as number | null) !== 429) {
          meta.attempts++;
          debug(`Retrying request, there are still ${maxRetries - meta.attempts} attempts`, params);
          makeRequest();
          return;
        }
      } else {
        // everything has worked as expected, let's mark
        // the connection as alive (or confirm it)
        this.connectionPool.markAlive(meta.connection);
      }

      // 3.10.0 compares statusCode with >= directly (null coerces to 0).
      if (ignoreStatusCode === false && (response.statusCode as number) >= 400) {
        const error = new ResponseError(response);
        this.emit("response", error, response);
        callback(error, response);
      } else {
        // cast to boolean if the request method was HEAD
        if (isHead === true && response.statusCode === 404) {
          response.body = false;
        }
        this.emit("response", null, response);
        callback(null, response);
      }
    };

    const prepareRequest = () => {
      this.emit("serialization", null, response);
      const headers = Object.assign({}, this.headers, lowerCaseHeaders(optionsObj.headers));

      if (optionsObj.opaqueId !== undefined) {
        headers["x-opaque-id"] =
          this.opaqueIdPrefix !== null
            ? this.opaqueIdPrefix + optionsObj.opaqueId
            : optionsObj.opaqueId;
      }

      // handle json body
      if (params.body != null) {
        if (shouldSerialize(params.body) === true) {
          try {
            params.body = this.serializer.serialize(params.body);
          } catch (err) {
            // 3.10.0 forwards the serializer exception to the callback unchanged.
            this.emit("request", err as Error, response);
            process.nextTick(callback, err, response);
            return transportReturn;
          }
        }

        if (params.body !== "") {
          headers["content-type"] =
            headers["content-type"] ||
            (this[kApiVersioning]
              ? "application/vnd.opensearch+json; compatible-with=7"
              : "application/json");
        }

        // handle ndjson body
      } else if (params.bulkBody != null) {
        if (shouldSerialize(params.bulkBody) === true) {
          try {
            // shouldSerialize rejected strings, buffers, and streams; 3.10.0 ndserializes the rest.
            params.body = this.serializer.ndserialize(params.bulkBody as any[]);
          } catch (err) {
            // 3.10.0 forwards the serializer exception to the callback unchanged.
            this.emit("request", err as Error, response);
            process.nextTick(callback, err, response);
            return transportReturn;
          }
        } else {
          params.body = params.bulkBody;
        }
        if (params.body !== "") {
          headers["content-type"] =
            headers["content-type"] ||
            (this[kApiVersioning]
              ? "application/vnd.opensearch+x-ndjson; compatible-with=7"
              : "application/x-ndjson");
        }
      }

      params.headers = headers;
      // serializes the querystring
      if (optionsObj.querystring == null) {
        params.querystring = this.serializer.qserialize(params.querystring);
      } else {
        params.querystring = this.serializer.qserialize(
          Object.assign({}, params.querystring, optionsObj.querystring),
        );
      }
      if (this._auth !== null && typeof this._auth === "object" && "credentials" in this._auth) {
        params.auth = this._auth;
      }

      // handles request timeout
      params.timeout = toMs(optionsObj.requestTimeout || this.requestTimeout);
      if (optionsObj.asStream === true) params.asStream = true;
      meta.request.params = params;
      meta.request.options = optionsObj;

      // handle compression
      if (params.body !== "" && params.body != null) {
        if (isStream(params.body) === true) {
          if (compression === "gzip") {
            params.headers["content-encoding"] = compression;
            params.body = params.body.pipe(createGzip());
          }
          makeRequest();
        } else if (compression === "gzip") {
          // Non-stream bodies are strings or buffers here; streams took the branch above.
          gzip(params.body as string | Buffer, (err, buffer) => {
            /* istanbul ignore next */
            if (err) {
              this.emit("request", err, response);
              return callback(err, response);
            }
            headers["content-encoding"] = compression;
            headers["content-length"] = "" + Buffer.byteLength(buffer);
            params.body = buffer;
            makeRequest();
          });
        } else {
          // Non-stream bodies are strings or buffers here; streams took the branch above.
          headers["content-length"] = "" + Buffer.byteLength(params.body as string | Buffer);
          makeRequest();
        }
      } else {
        makeRequest();
      }
    };

    prepareRequest();

    // 3.10.0 returns this thenable, not the inner Promise. abort() lives on the same object.
    return transportReturn as unknown as Transport.TransportRequestPromise<Transport.ApiResponse>;
  }

  getConnection(opts: Transport.TransportGetConnectionOptions): Connection | null {
    const now = Date.now();
    if (this._sniffEnabled === true && now > this._nextSniff) {
      this.sniff({ reason: Transport.sniffReasons.SNIFF_INTERVAL, requestId: opts.requestId });
    }
    return this.connectionPool.getConnection({
      filter: this.nodeFilter,
      selector: this.nodeSelector,
      requestId: opts.requestId,
      // 3.10.0 passes the transport name through; callers set a string.
      name: this.name as string,
      now,
    });
  }

  sniff(callback: (...args: any[]) => void): void;
  sniff(opts?: Transport.TransportSniffOptions, callback?: (...args: any[]) => void): void;
  sniff(
    opts?: Transport.TransportSniffOptions | ((...args: any[]) => void),
    callback: (...args: any[]) => void = noop,
  ): void {
    if (this._isSniffing === true) return;
    this._isSniffing = true;
    debug("Started sniffing request");

    let sniffOpts: Transport.TransportSniffOptions;
    if (typeof opts === "function") {
      callback = opts;
      sniffOpts = { reason: Transport.sniffReasons.DEFAULT };
    } else {
      // 3.10.0 destructures opts immediately; a missing opts throws.
      sniffOpts = opts as Transport.TransportSniffOptions;
    }

    const { reason } = sniffOpts;

    const request = {
      method: "GET",
      path: this.sniffEndpoint,
    };

    // 3.10.0 sends sniffEndpoint as the path, even when the option was omitted.
    this.request(request as WorkingParams, { id: sniffOpts.requestId }, (err, result) => {
      this._isSniffing = false;
      if (this._sniffEnabled === true) {
        // _sniffEnabled is true only when sniffInterval is a number.
        this._nextSniff = Date.now() + (this.sniffInterval as number);
      }

      if (err != null) {
        debug("Sniffing errored", err);
        result.meta.sniff = { hosts: [], reason };
        this.emit("sniff", err, result);
        return callback(err);
      }

      debug("Sniffing ended successfully", result.body);
      const protocol = result.meta.connection.url.protocol || /* istanbul ignore next */ "http:";
      const hosts = this.connectionPool.nodesToHost(result.body.nodes, protocol);
      // 3.10.0 feeds nodesToHost() objects to update(); createConnection accepts that shape.
      this.connectionPool.update(hosts as Connection[]);

      result.meta.sniff = { hosts, reason };
      this.emit("sniff", null, result);
      callback(null, hosts);
    });
  }

  // checkCompatibleInfo validates whether the informations are compatible
  checkCompatibleInfo() {
    debug("Start compatible check");
    this[kCompatibleCheck] = 1;
    this.request(
      {
        method: "GET",
        path: "/",
      },
      (err, result) => {
        this[kCompatibleCheck] = 3;
        if (err) {
          debug("compatible check failed", err);
          // 3.10.0 reads statusCode off the callback error (ResponseError exposes it).
          const statusCode = (err as { statusCode?: number }).statusCode;
          if (statusCode === 401 || statusCode === 403) {
            this[kCompatibleCheck] = 2;
            process.emitWarning(
              "The client is unable to verify the distribution due to security privileges on the server side. Some functionality may not be compatible if the server is running an unsupported product.",
            );
            compatibleCheckEmitter.emit("compatible-check", true);
          } else {
            this[kCompatibleCheck] = 0;
            compatibleCheckEmitter.emit("compatible-check", false);
          }
        } else {
          debug("Checking OpenSearch version", result.body, result.headers);
          if (result.body.version == null || typeof result.body.version.number !== "string") {
            debug("Can't access OpenSearch version");
            return compatibleCheckEmitter.emit("compatible-check", false);
          }

          const distribution = result.body.version.distribution;
          const version = result.body.version.number.split(".");
          const major = Number(version[0]);

          // support OpenSearch validation
          if (distribution === "opensearch") {
            debug("Valid OpenSearch distribution");
            this[kCompatibleCheck] = 2;
            return compatibleCheckEmitter.emit("compatible-check", true);
          }

          // support odfe > v7 validation
          if (major !== 7) {
            debug("Invalid distribution");
            return compatibleCheckEmitter.emit("compatible-check", false);
          }

          debug("Valid OpenSearch distribution");
          this[kCompatibleCheck] = 2;
          compatibleCheckEmitter.emit("compatible-check", true);
        }
      },
    );
  }
}

Transport.sniffReasons = {
  SNIFF_ON_START: "sniff-on-start",
  SNIFF_INTERVAL: "sniff-interval",
  SNIFF_ON_CONNECTION_FAULT: "sniff-on-connection-fault",
  // TODO: find a better name
  DEFAULT: "default",
};

function toMs(time: number | string | undefined): number {
  if (typeof time === "string") {
    // 3.10.0 passes any timeout string through ms(), including values the type rejects.
    // ms() is undefined for unparseable input; that value is returned unchanged.
    return (ms as (value: string) => number | undefined)(time) as number;
  }
  // 3.10.0 returns a numeric timeout unchanged.
  return time as number;
}

function shouldSerialize(obj: Transport.RequestBody | Transport.RequestNDBody): boolean {
  return (
    typeof obj !== "string" &&
    typeof (obj as ReadableStream).pipe !== "function" &&
    Buffer.isBuffer(obj) === false
  );
}

function isStream(obj: unknown): obj is ReadableStream {
  return obj != null && typeof (obj as ReadableStream).pipe === "function";
}

function defaultNodeFilter(node: Connection): boolean {
  // avoid cluster_manager or master only nodes
  // TODO: remove role check on master when master is not supported
  if (
    (node.roles.cluster_manager === true || node.roles.master === true) &&
    node.roles.data === false &&
    node.roles.ingest === false
  ) {
    return false;
  }
  return true;
}

function roundRobinSelector() {
  let current = -1;
  return function _roundRobinSelector<T>(connections: T[]): T {
    if (++current >= connections.length) {
      current = 0;
    }
    return connections[current];
  };
}

function randomSelector<T>(connections: T[]): T {
  const index = Math.floor(Math.random() * connections.length);
  return connections[index];
}

function generateRequestId() {
  const maxInt = 2147483647;
  let nextReqId = 0;
  return function genReqId(
    _params: Transport.TransportRequestParams,
    _options: Transport.TransportRequestOptions,
  ) {
    return (nextReqId = (nextReqId + 1) & maxInt);
  };
}

function lowerCaseHeaders(
  oldHeaders?: Record<string, any> | null,
): Record<string, any> | null | undefined {
  if (oldHeaders == null) return oldHeaders;
  const newHeaders: Record<string, any> = {};
  for (const header in oldHeaders) {
    newHeaders[header.toLowerCase()] = oldHeaders[header];
  }
  return newHeaders;
}

function validateMemoryPercentage(percentage: number) {
  if (percentage < 0 || percentage > 1) return 1.0;
  return percentage;
}

Transport.internals = {
  defaultNodeFilter,
  roundRobinSelector,
  randomSelector,
  generateRequestId,
  lowerCaseHeaders,
  toMs,
};

export = Transport;
