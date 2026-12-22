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

import assert from "node:assert";
// Match Connection.d.ts module specifiers so published types compare equal.
import { URL } from "url";
import * as http from "http";
import * as https from "https";
import { pipeline, type Readable } from "stream";
import type { ConnectionOptions as TlsConnectionOptions } from "tls";
import { inspect, type InspectOptions } from "util";

import debugFactory from "debug";

// oxlint-disable-next-line import/default -- export = compiles to module.exports
import ProxyAgent from "./ProxyAgent.js";
import {
  ConfigurationError,
  ConnectionError,
  RequestAbortedError,
  TimeoutError,
} from "./errors.js";

const { HttpProxyAgent, HttpsProxyAgent } = ProxyAgent;

const debug = debugFactory("opensearch");
const INVALID_PATH_REGEX = /[^\u0021-\u00ff]/;

namespace Connection {
  export interface BasicAuth {
    username: string;
    password: string;
  }

  export interface AwsSigv4Auth {
    credentials: {
      accessKeyId: string;
      secretAccessKey: string;
      sessionToken: string;
    };
    region: string;
    service: string;
  }

  export type agentFn = (opts: ConnectionOptions) => any;

  export interface ConnectionOptions {
    url: URL;
    ssl?: TlsConnectionOptions;
    id?: string;
    headers?: Record<string, any>;
    agent?: AgentOptions | agentFn;
    status?: string;
    roles?: ConnectionRoles;
    auth?: BasicAuth | AwsSigv4Auth;
    proxy?: string | URL;
  }

  export interface ConnectionRoles {
    cluster_manager?: boolean;
    /**
     * @deprecated use cluster_manager instead
     */
    master?: boolean;
    data?: boolean;
    ingest?: boolean;
  }

  export interface RequestOptions extends http.ClientRequestArgs {
    asStream?: boolean;
    body?: string | Buffer | Readable | null;
    querystring?: string;
  }

  export interface AgentOptions {
    keepAlive?: boolean;
    keepAliveMsecs?: number;
    maxSockets?: number;
    maxFreeSockets?: number;
  }
}

class Connection {
  static statuses: {
    ALIVE: string;
    DEAD: string;
  };
  static roles: {
    CLUSTER_MANAGER: "cluster_manager";
    /**
     * @deprecated use CLUSTER_MANAGER instead
     */
    MASTER: "master";
    DATA: "data";
    INGEST: "ingest";
  };
  static internals: { prepareHeaders: typeof prepareHeaders };

  url: URL;
  ssl: TlsConnectionOptions | null;
  id: string;
  headers: Record<string, any>;
  roles: Connection.ConnectionRoles;
  deadCount: number;
  resurrectTimeout: number;
  // 3.10.0 Connection.d.ts types this as any.
  makeRequest: any;
  _openRequests: number;
  _status: string;
  // The .d.ts omits undefined. Runtime still stores undefined when agent: false.
  agent: http.Agent | https.Agent;

  constructor(opts?: Connection.ConnectionOptions) {
    opts = opts as Connection.ConnectionOptions;
    this.url = opts.url;
    this.ssl = opts.ssl || null;
    this.id = opts.id || stripAuth(opts.url.href);
    this.headers = prepareHeaders(opts.headers, opts.auth);
    this.deadCount = 0;
    this.resurrectTimeout = 0;

    this._openRequests = 0;
    this._status = opts.status || Connection.statuses.ALIVE;
    this.roles = Object.assign({}, defaultRoles, opts.roles);

    if (!["http:", "https:"].includes(this.url.protocol)) {
      throw new ConfigurationError(`Invalid protocol: '${this.url.protocol}'`);
    }

    if (typeof opts.agent === "function") {
      this.agent = opts.agent(opts);
    } else if ((opts.agent as unknown) === false) {
      this.agent = undefined as unknown as http.Agent;
    } else {
      const agentOptions = Object.assign(
        {},
        {
          keepAlive: true,
          keepAliveMsecs: 1000,
          maxSockets: 256,
          maxFreeSockets: 256,
          scheduling: "lifo" as const,
        },
        opts.agent,
      ) as http.AgentOptions & { proxy?: string | URL };
      if (opts.proxy) {
        agentOptions.proxy = opts.proxy;
        this.agent =
          this.url.protocol === "http:"
            ? new HttpProxyAgent(agentOptions as ConstructorParameters<typeof HttpProxyAgent>[0])
            : new HttpsProxyAgent(
                Object.assign({}, agentOptions, this.ssl) as ConstructorParameters<
                  typeof HttpsProxyAgent
                >[0],
              );
      } else {
        this.agent =
          this.url.protocol === "http:"
            ? new http.Agent(agentOptions)
            : new https.Agent(Object.assign({}, agentOptions, this.ssl));
      }
    }

    this.makeRequest = this.url.protocol === "http:" ? http.request : https.request;
  }

  request(
    params: Connection.RequestOptions,
    callback: (err: Error | null, response: http.IncomingMessage | null) => void,
  ): http.ClientRequest {
    this._openRequests++;
    let cleanedListeners = false;

    const requestParams = this.buildRequestObject(params);
    // https://github.com/nodejs/node/commit/b961d9fd83
    if (INVALID_PATH_REGEX.test(requestParams.path as string) === true) {
      callback(new TypeError(`ERR_UNESCAPED_CHARACTERS: ${requestParams.path}`), null);
      /* istanbul ignore next */
      return { abort() {} } as http.ClientRequest;
    }

    debug("Starting a new request", params);
    const request = this.makeRequest(requestParams);

    const onResponse = (response: http.IncomingMessage) => {
      cleanListeners();
      this._openRequests--;
      // re-add an error listener
      request.addListener("error", (err: Error) => {
        console.log("ignoring error after response", err);
      });
      callback(null, response);
    };

    const onTimeout = () => {
      cleanListeners();
      this._openRequests--;
      request.once("error", () => {}); // we need to catch the request aborted error
      request.abort();
      callback(
        new TimeoutError(
          "Request timed out",
          params as ConstructorParameters<typeof TimeoutError>[1],
        ),
        null,
      );
    };

    const onError = (err: Error) => {
      cleanListeners();
      this._openRequests--;
      callback(new ConnectionError(err.message), null);
    };

    const onAbort = () => {
      cleanListeners();
      request.once("error", () => {}); // we need to catch the request aborted error
      debug("Request aborted", params);
      this._openRequests--;
      callback(new RequestAbortedError("Request aborted"), null);
    };

    request.on("response", onResponse);
    request.on("timeout", onTimeout);
    request.on("error", onError);
    request.on("abort", onAbort);

    // Disables the Nagle algorithm
    request.setNoDelay(true);

    // starts the request
    if (isStream(params.body) === true) {
      pipeline(params.body, request, (err: Error | null) => {
        /* istanbul ignore if  */
        if (err != null && cleanedListeners === false) {
          cleanListeners();
          this._openRequests--;
          callback(err, null);
        }
      });
    } else {
      request.end(params.body);
    }

    return request;

    function cleanListeners() {
      request.removeListener("response", onResponse);
      request.removeListener("timeout", onTimeout);
      request.removeListener("error", onError);
      request.removeListener("abort", onAbort);
      cleanedListeners = true;
    }
  }

  // TODO: write a better closing logic
  // Published Connection.d.ts is close(): Connection. The callback is the Connection.js runtime.
  close(): Connection;
  close(callback: () => void = () => {}): Connection {
    debug("Closing connection", this.id);
    if (this._openRequests > 0) {
      setTimeout(() => {
        (this as { close(done: () => void): void }).close(callback);
      }, 1000);
    } else {
      if (this.agent !== undefined) {
        this.agent.destroy();
      }
      callback();
    }
    return undefined as unknown as Connection;
  }

  setRole(role: string, enabled: boolean): Connection {
    if (validRoles.indexOf(role) === -1) {
      throw new ConfigurationError(`Unsupported role: '${role}'`);
    }
    if (typeof enabled !== "boolean") {
      throw new ConfigurationError("enabled should be a boolean");
    }

    this.roles[role as keyof Connection.ConnectionRoles] = enabled;
    return this;
  }

  get status() {
    return this._status;
  }

  set status(status: string) {
    assert(~validStatuses.indexOf(status), `Unsupported status: '${status}'`);
    this._status = status;
  }

  buildRequestObject(params: any): http.ClientRequestArgs {
    const url = this.url;
    const request: any = {
      protocol: url.protocol,
      hostname: url.hostname[0] === "[" ? url.hostname.slice(1, -1) : url.hostname,
      hash: url.hash,
      search: url.search,
      pathname: url.pathname,
      path: "",
      href: url.href,
      origin: url.origin,
      // https://github.com/elastic/elasticsearch-js/issues/843
      port: url.port !== "" ? url.port : undefined,
      headers: Object.assign({}, this.headers),
      agent: this.agent,
    };

    const paramsKeys = Object.keys(params);
    for (let i = 0, len = paramsKeys.length; i < len; i++) {
      const key = paramsKeys[i];
      if (key === "path") {
        request.pathname = resolve(request.pathname, params[key]);
      } else if (key === "querystring" && !!params[key] === true) {
        if (request.search === "") {
          request.search = "?" + params[key];
        } else {
          request.search += "&" + params[key];
        }
      } else if (key === "headers") {
        request.headers = Object.assign({}, request.headers, params.headers);
      } else {
        request[key] = params[key];
      }
    }

    request.path = request.pathname + request.search;

    return request;
  }

  // Handles console.log and utils.inspect invocations.
  // We want to hide `auth`, `agent` and `ssl` since they made
  // the logs very hard to read. The user can still
  // access them with `instance.agent` and `instance.ssl`.
  [inspect.custom](_object: any, _options: InspectOptions): string {
    // eslint-disable-next-line no-unused-vars
    const { authorization, ...headers } = this.headers;

    return {
      url: stripAuth(this.url.toString()),
      id: this.id,
      headers,
      deadCount: this.deadCount,
      resurrectTimeout: this.resurrectTimeout,
      _openRequests: this._openRequests,
      status: this.status,
      roles: this.roles,
    } as unknown as string;
  }

  toJSON(): any {
    // eslint-disable-next-line no-unused-vars
    const { authorization, ...headers } = this.headers;

    return {
      url: stripAuth(this.url.toString()),
      id: this.id,
      headers,
      deadCount: this.deadCount,
      resurrectTimeout: this.resurrectTimeout,
      _openRequests: this._openRequests,
      status: this.status,
      roles: this.roles,
    };
  }
}

Connection.statuses = {
  ALIVE: "alive",
  DEAD: "dead",
};

Connection.roles = {
  CLUSTER_MANAGER: "cluster_manager",
  /**
   * @deprecated use CLUSTER_MANAGER instead
   */
  MASTER: "master",
  DATA: "data",
  INGEST: "ingest",
};

const defaultRoles = {
  [Connection.roles.DATA]: true,
  [Connection.roles.INGEST]: true,
};

const validStatuses = Object.keys(Connection.statuses).map(
  (k) => Connection.statuses[k as "ALIVE" | "DEAD"],
);
const validRoles: string[] = Object.keys(Connection.roles).map(
  (k) => Connection.roles[k as keyof typeof Connection.roles],
);

function stripAuth(url: string) {
  if (url.indexOf("@") === -1) return url;
  return url.slice(0, url.indexOf("//") + 2) + url.slice(url.indexOf("@") + 1);
}

function isStream(obj: unknown): obj is Readable {
  return obj != null && typeof (obj as Readable).pipe === "function";
}

function resolve(host: string, path: string) {
  const hostEndWithSlash = host[host.length - 1] === "/";
  const pathStartsWithSlash = path[0] === "/";

  if (hostEndWithSlash === true && pathStartsWithSlash === true) {
    return host + path.slice(1);
  } else if (hostEndWithSlash !== pathStartsWithSlash) {
    return host + path;
  } else {
    return host + "/" + path;
  }
}

function prepareHeaders(
  headers: Record<string, any> = {},
  auth?: Connection.ConnectionOptions["auth"],
) {
  if (auth != null && headers.authorization == null) {
    // Not `in`: it throws when a JavaScript caller passes a string, which 3.10.0 ignores.
    const { username, password } = auth as Partial<Connection.BasicAuth>;
    /* istanbul ignore else */
    if (username && password) {
      headers.authorization = "Basic " + Buffer.from(`${username}:${password}`).toString("base64");
    }
  }
  return headers;
}

Connection.internals = { prepareHeaders };

export = Connection;
