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

import { EventEmitter } from "node:events";
import type { ConnectionOptions as TlsConnectionOptions } from "node:tls";
import { URL } from "node:url";

import debugFactory from "debug";

// oxlint-disable-next-line import/default -- export = compiles to module.exports
import OpenSearchAPI from "../api/OpenSearchApi.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import Connection from "./Connection.js";
import { ConfigurationError } from "./errors.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import Helpers from "./Helpers.js";
import {
  type AwsSigv4Auth,
  type BasicAuth,
  CloudConnectionPool,
  ConnectionPool,
  type ResurrectEvent,
} from "./pool/index.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import Serializer from "./Serializer.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import Transport from "./Transport.js";

const debug = debugFactory("opensearch");
const { prepareHeaders } = Connection.internals;

const kInitialOptions = Symbol("opensearchjs-initial-options");
const kChild = Symbol("opensearchjs-child");
const kExtensions = Symbol("opensearchjs-extensions");
const kEventEmitter = Symbol("opensearchjs-event-emitter");

type ExtendFn = (options: ClientModule.ClientExtendsCallbackOptions) => any;

interface Extension {
  name: string;
  opts: { force?: boolean };
  fn: ExtendFn;
}

interface ResolvedOptions extends Omit<
  ClientModule.ClientOptions,
  | "ConnectionPool"
  | "compression"
  | "ssl"
  | "agent"
  | "auth"
  | "headers"
  | "nodeFilter"
  | "generateRequestId"
  | "opaqueIdPrefix"
  | "proxy"
> {
  Connection: typeof Connection;
  Transport: typeof Transport;
  Serializer: typeof Serializer;
  ConnectionPool: typeof ConnectionPool | typeof CloudConnectionPool;
  maxRetries: number;
  requestTimeout: number;
  pingTimeout: number;
  sniffInterval: number | false;
  sniffOnStart: boolean;
  sniffEndpoint: string;
  sniffOnConnectionFault: boolean;
  resurrectStrategy: "ping" | "optimistic" | "none";
  suggestCompression: boolean;
  compression: "gzip" | false;
  ssl: TlsConnectionOptions | null;
  agent: Connection.AgentOptions | Connection.agentFn | false | null;
  headers: Record<string, any>;
  nodeFilter: Transport.nodeFilterFn | null;
  nodeSelector: Transport.nodeSelectorFn | string;
  generateRequestId: Transport.generateRequestIdFn | null;
  name: string | symbol;
  auth: BasicAuth | AwsSigv4Auth | null;
  opaqueIdPrefix: string | null;
  context: unknown;
  proxy: string | URL | null;
  enableMetaHeader: boolean;
  disablePrototypePoisoningProtection: boolean | "proto" | "constructor";
  enableLongNumeralSupport: boolean;
  [kChild]?: ChildLink;
}

interface ChildLink {
  connectionPool: ConnectionPool;
  serializer: Serializer;
  eventEmitter: EventEmitter;
  initialOptions: ResolvedOptions;
}

type CtorOpts = ClientModule.ClientOptions & {
  [kChild]?: ChildLink;
};

function internals(client: Client): {
  [kInitialOptions]: ResolvedOptions;
  [kExtensions]: Extension[];
  [kEventEmitter]: EventEmitter;
} {
  return client as unknown as {
    [kInitialOptions]: ResolvedOptions;
    [kExtensions]: Extension[];
    [kEventEmitter]: EventEmitter;
  };
}

class Client extends OpenSearchAPI {
  name: string | symbol;
  serializer: Serializer;
  connectionPool: ConnectionPool;
  transport: Transport;
  helpers: Helpers;

  constructor(opts?: ClientModule.ClientOptions);
  constructor(opts: CtorOpts = {}) {
    super({ ConfigurationError });
    if (opts.cloud && opts[kChild] === undefined) {
      const { id, username, password } = opts.cloud;
      // the cloud id is `cluster-name:base64encodedurl`
      // the url is a string divided by two '$', the first is the cloud url
      // the second the opensearch instance, the third the opensearchDashboards instance
      const cloudUrls = Buffer.from(id.split(":")[1], "base64").toString().split("$");

      // TODO: remove username and password here in 8
      if (username && password) {
        opts.auth = Object.assign({}, opts.auth, { username, password });
      }
      opts.node = `https://${cloudUrls[1]}.${cloudUrls[0]}`;

      // Cloud has better performances with compression enabled
      // see https://github.com/elastic/elasticsearch-py/pull/704.
      // So unless the user specifies otherwise, we enable compression.
      if (opts.compression == null) opts.compression = "gzip";
      if (opts.suggestCompression == null) opts.suggestCompression = true;
      if (opts.ssl == null || (opts.ssl && opts.ssl.secureProtocol == null)) {
        opts.ssl = opts.ssl || {};
        opts.ssl.secureProtocol = "TLSv1_2_method";
      }
    }

    if (!opts.node && !opts.nodes) {
      throw new ConfigurationError("Missing node(s) option");
    }

    if (opts[kChild] === undefined) {
      const checkAuth = getAuth(opts.node || opts.nodes);
      if (checkAuth && checkAuth.username && checkAuth.password) {
        opts.auth = Object.assign({}, opts.auth, {
          username: checkAuth.username,
          password: checkAuth.password,
        });
      }
    }

    const options: ResolvedOptions =
      opts[kChild] !== undefined
        ? opts[kChild].initialOptions
        : Object.assign(
            {},
            {
              Connection,
              Transport,
              Serializer,
              ConnectionPool: opts.cloud ? CloudConnectionPool : ConnectionPool,
              maxRetries: 3,
              requestTimeout: 30000,
              pingTimeout: 3000,
              sniffInterval: false,
              sniffOnStart: false,
              sniffEndpoint: "_nodes/_all/http",
              sniffOnConnectionFault: false,
              resurrectStrategy: "ping",
              suggestCompression: false,
              compression: false,
              ssl: null,
              agent: null,
              headers: {},
              nodeFilter: null,
              nodeSelector: "round-robin",
              generateRequestId: null,
              name: "opensearch-js",
              auth: null,
              opaqueIdPrefix: null,
              context: null,
              proxy: null,
              enableMetaHeader: true,
              disablePrototypePoisoningProtection: false,
              enableLongNumeralSupport: false,
            },
            opts,
          );

    if (process.env.OPENSEARCH_CLIENT_APIVERSIONING === "true") {
      options.headers = Object.assign(
        { accept: "application/vnd.opensearch+json; compatible-with=7" },
        options.headers,
      );
    }

    internals(this)[kInitialOptions] = options;
    internals(this)[kExtensions] = [];
    this.name = options.name;

    if (opts[kChild] !== undefined) {
      this.serializer = opts[kChild].serializer;
      this.connectionPool = opts[kChild].connectionPool;
      internals(this)[kEventEmitter] = opts[kChild].eventEmitter;
    } else {
      internals(this)[kEventEmitter] = new EventEmitter();
      this.serializer = new options.Serializer({
        disablePrototypePoisoningProtection: options.disablePrototypePoisoningProtection,
        enableLongNumeralSupport: options.enableLongNumeralSupport,
      });
      this.connectionPool = new options.ConnectionPool({
        pingTimeout: options.pingTimeout,
        resurrectStrategy: options.resurrectStrategy,
        ssl: options.ssl,
        agent: options.agent,
        proxy: options.proxy,
        Connection: options.Connection,
        auth: options.auth,
        emit: internals(this)[kEventEmitter].emit.bind(internals(this)[kEventEmitter]),
        sniffEnabled:
          options.sniffInterval !== false ||
          options.sniffOnStart !== false ||
          options.sniffOnConnectionFault !== false,
      } as ConnectionPool.ConnectionPoolOptions) as ConnectionPool;
      // Add the connections before initialize the Transport
      this.connectionPool.addConnection(
        (options.node || options.nodes) as Parameters<ConnectionPool["addConnection"]>[0],
      );
    }

    this.transport = new options.Transport({
      emit: internals(this)[kEventEmitter].emit.bind(internals(this)[kEventEmitter]),
      connectionPool: this.connectionPool,
      serializer: this.serializer,
      maxRetries: options.maxRetries,
      requestTimeout: options.requestTimeout,
      sniffInterval: options.sniffInterval,
      sniffOnStart: options.sniffOnStart,
      sniffOnConnectionFault: options.sniffOnConnectionFault,
      sniffEndpoint: options.sniffEndpoint,
      suggestCompression: options.suggestCompression,
      compression: options.compression,
      headers: options.headers,
      nodeFilter: options.nodeFilter,
      nodeSelector: options.nodeSelector,
      generateRequestId: options.generateRequestId,
      name: options.name,
      opaqueIdPrefix: options.opaqueIdPrefix,
      context: options.context,
      memoryCircuitBreaker: options.memoryCircuitBreaker,
      auth: options.auth,
    } as Transport.TransportOptions);

    this.helpers = new Helpers({
      client: this,
      maxRetries: options.maxRetries,
    });
  }

  get emit(): (event: string | symbol, ...args: any[]) => boolean {
    return internals(this)[kEventEmitter].emit.bind(internals(this)[kEventEmitter]);
  }

  get on(): ClientModule.AddListener<this> {
    return internals(this)[kEventEmitter].on.bind(
      internals(this)[kEventEmitter],
    ) as unknown as ClientModule.AddListener<this>;
  }

  get once(): ClientModule.AddListener<this> {
    return internals(this)[kEventEmitter].once.bind(
      internals(this)[kEventEmitter],
    ) as unknown as ClientModule.AddListener<this>;
  }

  get off(): ClientModule.RemoveListener<this> {
    return internals(this)[kEventEmitter].off.bind(
      internals(this)[kEventEmitter],
    ) as unknown as ClientModule.RemoveListener<this>;
  }

  extend(name: string, fn: (options: ClientModule.ClientExtendsCallbackOptions) => any): void;
  extend(
    name: string,
    opts: { force: boolean },
    fn: (options: ClientModule.ClientExtendsCallbackOptions) => any,
  ): void;
  extend(name: string, opts: { force?: boolean } | ExtendFn, fn?: ExtendFn): void {
    if (typeof opts === "function") {
      fn = opts;
      opts = {};
    }

    let namespace: string | null | undefined;
    let method: string | undefined;
    [namespace, method] = name.split(".");
    if (method == null) {
      method = namespace;
      namespace = null;
    }

    const target = this as unknown as Record<string, any>;
    if (namespace != null) {
      if (target[namespace] != null && target[namespace][method] != null && opts.force !== true) {
        throw new Error(`The method "${method}" already exists on namespace "${namespace}"`);
      }

      if (target[namespace] == null) target[namespace] = {};
      target[namespace][method] = fn!({
        makeRequest: this.transport.request.bind(
          this.transport,
        ) as unknown as ClientModule.ClientExtendsCallbackOptions["makeRequest"],
        result: { body: null, statusCode: null, headers: null, warnings: null },
        ConfigurationError,
      });
    } else {
      if (target[method] != null && opts.force !== true) {
        throw new Error(`The method "${method}" already exists`);
      }

      target[method] = fn!({
        makeRequest: this.transport.request.bind(
          this.transport,
        ) as unknown as ClientModule.ClientExtendsCallbackOptions["makeRequest"],
        result: { body: null, statusCode: null, headers: null, warnings: null },
        ConfigurationError,
      });
    }

    internals(this)[kExtensions].push({ name, opts, fn: fn! });
  }

  child(opts: ClientModule.ClientOptions = {}): Client {
    // Merge the new options with the initial ones
    const options = Object.assign({}, internals(this)[kInitialOptions], opts) as ResolvedOptions;
    // Pass to the child client the parent instances that cannot be overriden
    options[kChild] = {
      connectionPool: this.connectionPool,
      serializer: this.serializer,
      eventEmitter: internals(this)[kEventEmitter],
      initialOptions: options,
    };

    /* istanbul ignore else */
    if (options.auth !== undefined) {
      options.headers = prepareHeaders(options.headers, options.auth ?? undefined);
    }

    const client = new Client(options as ClientModule.ClientOptions);
    // sync compatible check
    const tSymbol = Object.getOwnPropertySymbols(this.transport).filter(
      (symbol) => symbol.description === "compatible check",
    )[0];
    (client.transport as Transport & Record<symbol, unknown>)[tSymbol] = (
      this.transport as Transport & Record<symbol, unknown>
    )[tSymbol];
    // Add parent extensions
    if (internals(this)[kExtensions].length > 0) {
      internals(this)[kExtensions].forEach(({ name, opts, fn }) => {
        client.extend(name, opts as { force: boolean }, fn);
      });
    }
    return client;
  }

  close(callback: Function): void;
  close(): Promise<void>;
  close(callback?: Function): void | Promise<void> {
    if (callback == null) {
      return new Promise((resolve) => {
        this.close(resolve);
      });
    }
    debug("Closing the client");
    this.connectionPool.empty(callback as () => void);
  }
}

function getAuth(node: ClientModule.ClientOptions["node"] | ClientModule.ClientOptions["nodes"]) {
  if (Array.isArray(node)) {
    for (const url of node) {
      const auth = getUsernameAndPassword(url);
      if (auth.username !== "" && auth.password !== "") {
        return auth;
      }
    }

    return null;
  }

  const auth = getUsernameAndPassword(node as string | ClientModule.NodeOptions);
  if (auth.username !== "" && auth.password !== "") {
    return auth;
  }

  return null;

  function getUsernameAndPassword(node: string | ClientModule.NodeOptions): {
    username: string;
    password: string;
  } {
    /* istanbul ignore else */
    if (typeof node === "string") {
      const { username, password } = new URL(node);
      return {
        username: decodeURIComponent(username),
        password: decodeURIComponent(password),
      };
    } else if (node.url instanceof URL) {
      return {
        username: decodeURIComponent(node.url.username),
        password: decodeURIComponent(node.url.password),
      };
    }
    return undefined as unknown as { username: string; password: string };
  }
}

type ClientInstance = Client;

namespace ClientModule {
  export type Client = ClientInstance;

  export type ApiListener = (err: Transport.ApiError, meta: Transport.ApiResponse) => void;

  // `Self` is the client: 3.10.0 types `on` and `once` as returning `this`.
  export interface AddListener<Self> {
    (event: "request", listener: ApiListener): Self;
    (event: "response", listener: ApiListener): Self;
    (event: "sniff", listener: ApiListener): Self;
    // Emitted by 3.10.0 but missing from its types.
    (event: "serialization" | "deserialization", listener: ApiListener): Self;
    (event: "resurrect", listener: (err: null, meta: ResurrectEvent) => void): Self;
  }

  export type RemoveListener<Self> = (
    event: string | symbol,
    listener: (...args: any[]) => void,
  ) => Self;

  export type extendsCallback = ExtendFn;

  export interface ClientExtendsCallbackOptions {
    ConfigurationError: typeof ConfigurationError;
    makeRequest(
      params: Transport.TransportRequestParams,
      options?: Transport.TransportRequestOptions,
    ): Promise<void> | void;
    result: {
      body: null;
      statusCode: null;
      headers: null;
      warnings: null;
    };
  }

  export interface NodeOptions {
    url: URL;
    id?: string;
    agent?: Connection.AgentOptions;
    ssl?: TlsConnectionOptions;
    headers?: Record<string, any>;
    roles?: {
      cluster_manager?: boolean;
      master?: boolean; // Deprecated. Use cluster_manager instead
      data: boolean;
      ingest: boolean;
    };
  }

  export interface ClientOptions {
    node?: string | string[] | NodeOptions | NodeOptions[];
    nodes?: string | string[] | NodeOptions | NodeOptions[];
    Connection?: typeof Connection;
    ConnectionPool?: typeof ConnectionPool;
    Transport?: typeof Transport;
    Serializer?: typeof Serializer;
    maxRetries?: number;
    requestTimeout?: number;
    pingTimeout?: number;
    sniffInterval?: number | boolean;
    sniffOnStart?: boolean;
    sniffEndpoint?: string;
    sniffOnConnectionFault?: boolean;
    resurrectStrategy?: "ping" | "optimistic" | "none";
    suggestCompression?: boolean;
    compression?: "gzip";
    ssl?: TlsConnectionOptions;
    agent?: Connection.AgentOptions | Connection.agentFn | false;
    nodeFilter?: Transport.nodeFilterFn;
    nodeSelector?: Transport.nodeSelectorFn | string;
    headers?: Record<string, any>;
    opaqueIdPrefix?: string;
    generateRequestId?: Transport.generateRequestIdFn;
    name?: string | symbol;
    auth?: BasicAuth | AwsSigv4Auth;
    context?: unknown;
    proxy?: string | URL;
    enableMetaHeader?: boolean;
    cloud?: {
      id: string;
      username?: string;
      password?: string;
    };
    disablePrototypePoisoningProtection?: boolean | "proto" | "constructor";
    memoryCircuitBreaker?: Transport.MemoryCircuitBreakerOptions;
    enableLongNumeralSupport?: boolean;
  }
}

const ClientModule = { Client };

export = ClientModule;
