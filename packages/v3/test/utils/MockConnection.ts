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
import type http from "node:http";

import intoStream from "into-stream";

// Phase 4 re-exports Connection from the package root. Until then the class lives here.
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import Connection from "../../lib/Connection.js";
import { ConnectionError, RequestAbortedError, TimeoutError } from "../../lib/errors.js";

type MockResponse = http.IncomingMessage;

function requestAborted() {
  // Upstream calls `new RequestAbortedError()`; the typed constructor requires a message.
  return new RequestAbortedError(undefined as unknown as string);
}

function asResponse(body: string): MockResponse {
  return intoStream(body) as MockResponse;
}

class MockConnection extends Connection {
  request(
    params: Connection.RequestOptions,
    callback: (err: Error | null, response: MockResponse | null) => void,
  ) {
    let aborted = false;
    const stream = asResponse(JSON.stringify({ hello: "world" }));
    stream.statusCode = setStatusCode(params.path as string);
    stream.headers = {
      "content-type": "application/json;utf=8",
      date: new Date().toISOString(),
      connection: "keep-alive",
      "content-length": "17",
    };
    process.nextTick(() => {
      if (!aborted) {
        callback(null, stream);
      } else {
        callback(requestAborted(), null);
      }
    });
    return {
      abort: () => {
        aborted = true;
      },
    } as http.ClientRequest;
  }
}

class MockConnectionTimeout extends Connection {
  request(
    _params: Connection.RequestOptions,
    callback: (err: Error | null, response: MockResponse | null) => void,
  ) {
    let aborted = false;
    process.nextTick(() => {
      if (!aborted) {
        callback(
          new TimeoutError(
            "Request timed out",
            _params as ConstructorParameters<typeof TimeoutError>[1],
          ),
          null,
        );
      } else {
        callback(requestAborted(), null);
      }
    });
    return {
      abort: () => {
        aborted = true;
      },
    } as http.ClientRequest;
  }
}

class MockConnectionError extends Connection {
  request(
    _params: Connection.RequestOptions,
    callback: (err: Error | null, response: MockResponse | null) => void,
  ) {
    let aborted = false;
    process.nextTick(() => {
      if (!aborted) {
        callback(new ConnectionError("Kaboom"), null);
      } else {
        callback(requestAborted(), null);
      }
    });
    return {
      abort: () => {
        aborted = true;
      },
    } as http.ClientRequest;
  }
}

class MockConnectionSniff extends Connection {
  request(
    params: Connection.RequestOptions,
    callback: (err: Error | null, response: MockResponse | null) => void,
  ) {
    let aborted = false;
    const sniffResult = {
      nodes: {
        "node-1": {
          http: {
            publish_address: "localhost:9200",
          },
          // @ts-expect-error TS2872 upstream keeps both role lists; the first is always used
          roles: ["master", "data", "ingest"] || ["cluster_manager", "data", "ingest"], // oxlint-disable-line no-constant-binary-expression -- upstream keeps both role lists
        },
        "node-2": {
          http: {
            publish_address: "localhost:9201",
          },
          // @ts-expect-error TS2872 upstream keeps both role lists; the first is always used
          roles: ["master", "data", "ingest"] || ["cluster_manager", "data", "ingest"], // oxlint-disable-line no-constant-binary-expression -- upstream keeps both role lists
        },
      },
    };
    const stream = asResponse(JSON.stringify(sniffResult));
    stream.statusCode = setStatusCode(params.path as string);
    stream.headers = {
      "content-type": "application/json;utf=8",
      date: new Date().toISOString(),
      connection: "keep-alive",
      "content-length": "191",
    };
    process.nextTick(() => {
      if (!aborted) {
        if ((params.headers as Record<string, unknown>).timeout) {
          callback(
            new TimeoutError(
              "Request timed out",
              params as ConstructorParameters<typeof TimeoutError>[1],
            ),
            null,
          );
        } else {
          callback(null, stream);
        }
      } else {
        callback(requestAborted(), null);
      }
    });
    return {
      abort: () => {
        aborted = true;
      },
    } as http.ClientRequest;
  }
}

interface MockOnRequestResult {
  body: unknown;
  statusCode?: number;
  headers?: http.IncomingHttpHeaders;
}

function buildMockConnection(opts: {
  onRequest: (params: Connection.RequestOptions) => MockOnRequestResult;
}): typeof Connection {
  assert(opts.onRequest, "Missing required onRequest option");

  class MockConnection extends Connection {
    request(
      params: Connection.RequestOptions,
      callback: (err: Error | null, response: MockResponse | null) => void,
    ) {
      const requested = opts.onRequest(params);
      let body = requested.body;
      const statusCode = requested.statusCode;
      const headers = requested.headers;
      if (typeof body !== "string") {
        body = JSON.stringify(body);
      }
      const payload = body as string;
      let aborted = false;
      const stream = asResponse(payload);
      stream.statusCode = statusCode || 200;
      stream.headers = {
        "content-type": "application/json;utf=8",
        date: new Date().toISOString(),
        connection: "keep-alive",
        "content-length": Buffer.byteLength(payload),
        ...headers,
      } as http.IncomingHttpHeaders;
      process.nextTick(() => {
        if (!aborted) {
          callback(null, stream);
        } else {
          callback(requestAborted(), null);
        }
      });
      return {
        abort: () => {
          aborted = true;
        },
      } as http.ClientRequest;
    }
  }

  return MockConnection;
}

function setStatusCode(path: string) {
  const statusCode = Number(path.slice(1));
  if (Number.isInteger(statusCode)) {
    return statusCode;
  }
  return 200;
}

export = {
  MockConnection,
  MockConnectionTimeout,
  MockConnectionError,
  MockConnectionSniff,
  buildMockConnection,
};
