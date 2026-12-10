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

// Assertions live in tap(), which calls expect. The vitest plugin only sees the test body.
/* oxlint-disable vitest/expect-expect */

import { createRequire } from "node:module";
import type { IncomingMessage, ServerResponse } from "node:http";
import os from "node:os";
import { URL } from "node:url";
import { createGunzip, gzipSync } from "node:zlib";

import FakeTimers from "@sinonjs/fake-timers";
import intoStream from "into-stream";
import { describe, expect, onTestFinished, test } from "vitest";

// oxlint-disable-next-line import/default -- export = compiles to module.exports
import Connection from "../../lib/Connection.js";
import {
  ConfigurationError,
  ConnectionError,
  DeserializationError,
  NoLivingConnectionsError,
  RequestAbortedError,
  ResponseError,
  SerializationError,
  TimeoutError,
} from "../../lib/errors.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import ConnectionPool from "../../lib/pool/ConnectionPool.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import Serializer from "../../lib/Serializer.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import Transport from "../../lib/Transport.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import buildServer from "../utils/buildServer.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import connection from "../utils/MockConnection.js";

const { MockConnection, MockConnectionTimeout, MockConnectionError } = connection;

function skipCompatibleCheck(target: any) {
  const tSymbol = Object.getOwnPropertySymbols(target).filter(
    (symbol) => symbol.description === "compatible check",
  )[0];
  target[tSymbol] = 2;
}

function tap(planned: number) {
  expect.assertions(planned);
  let remaining = planned;
  let resolve!: () => void;
  let reject!: (reason?: unknown) => void;
  const promise = new Promise<void>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  function hit() {
    remaining -= 1;
    if (remaining <= 0) resolve();
  }
  function check(fn: () => void) {
    try {
      fn();
      hit();
    } catch (err) {
      reject(err);
      throw err;
    }
  }
  return {
    promise,
    error(err: unknown) {
      check(() => expect(err).toBeFalsy());
    },
    same(actual: unknown, expected: unknown) {
      check(() => expect(actual).toEqual(expected));
    },
    equal(actual: unknown, expected: unknown) {
      check(() => expect(actual).toBe(expected));
    },
    ok(value: unknown) {
      check(() => expect(value).toBeTruthy());
    },
    notOk(value: unknown) {
      check(() => expect(value).toBeFalsy());
    },
    match(actual: unknown, expected: any) {
      // Upstream t.match on these tests is always a partial object match.
      check(() => expect(actual).toMatchObject(expected));
    },
    type(value: unknown, typeName: string) {
      check(() => expect(typeof value).toBe(typeName));
    },
    fail(message?: unknown) {
      const err =
        message instanceof Error ? message : new Error(message == null ? "fail" : String(message));
      reject(err);
      throw err;
    },
  };
}

test("Basic", async () => {
  const t = tap(2);

  function handler(req: IncomingMessage, res: ServerResponse) {
    res.setHeader("Content-Type", "application/json;utf=8");
    res.end(JSON.stringify({ hello: "world" }));
  }

  buildServer(handler, ({ port }, server) => {
    const pool = new ConnectionPool({ Connection });
    pool.addConnection(`http://localhost:${port}`);

    const transport = new Transport({
      emit: () => {},
      connectionPool: pool,
      serializer: new Serializer(),
      maxRetries: 3,
      requestTimeout: 30000,
      sniffInterval: false,
      sniffOnStart: false,
    });
    skipCompatibleCheck(transport);

    transport.request(
      {
        method: "GET",
        path: "/hello",
      },
      (err, { body }) => {
        t.error(err);
        t.same(body, { hello: "world" });
        server.stop();
      },
    );
  });
  await t.promise;
});

test("Basic (promises support)", async () => {
  const t = tap(1);

  const pool = new ConnectionPool({ Connection: MockConnection });
  pool.addConnection("http://localhost:9200");

  const transport = new Transport({
    emit: () => {},
    connectionPool: pool,
    serializer: new Serializer(),
    maxRetries: 3,
    requestTimeout: 30000,
    sniffInterval: false,
    sniffOnStart: false,
  });
  skipCompatibleCheck(transport);

  transport
    .request({
      method: "GET",
      path: "/hello",
    })
    .then(({ body }) => {
      t.same(body, { hello: "world" });
    })
    .catch(t.fail);
  await t.promise;
});

test("Basic - failing (promises support)", async () => {
  const t = tap(1);

  const pool = new ConnectionPool({ Connection: MockConnectionTimeout });
  pool.addConnection("http://localhost:9200");

  const transport = new Transport({
    emit: () => {},
    connectionPool: pool,
    serializer: new Serializer(),
    maxRetries: 3,
    requestTimeout: 30000,
    sniffInterval: false,
    sniffOnStart: false,
  });
  skipCompatibleCheck(transport);

  transport
    .request({
      method: "GET",
      path: "/hello",
    })
    .catch((err) => {
      t.ok(err instanceof TimeoutError);
    });
  await t.promise;
});

test("Basic (options + promises support)", async () => {
  const t = tap(1);

  const pool = new ConnectionPool({ Connection: MockConnection });
  pool.addConnection("http://localhost:9200");

  const transport = new Transport({
    emit: () => {},
    connectionPool: pool,
    serializer: new Serializer(),
    maxRetries: 3,
    requestTimeout: 30000,
    sniffInterval: false,
    sniffOnStart: false,
  });
  skipCompatibleCheck(transport);

  transport
    .request(
      {
        method: "GET",
        path: "/hello",
      },
      {
        requestTimeout: 1000,
      },
    )
    .then(({ body }) => {
      t.same(body, { hello: "world" });
    })
    .catch(t.fail);
  await t.promise;
});

test("Send POST", async () => {
  const t = tap(4);

  function handler(req: IncomingMessage, res: ServerResponse) {
    t.match(req.headers, {
      "content-type": "application/json",
      "content-length": "17",
    });
    let json = "";
    req.setEncoding("utf8");
    req.on("data", (chunk: string | Buffer) => {
      json += chunk;
    });
    req.on("error", (err: Error) => t.fail(err));
    req.on("end", () => {
      t.same(JSON.parse(json), { hello: "world" });
      res.setHeader("Content-Type", "application/json;utf=8");
      res.end(JSON.stringify({ hello: "world" }));
    });
  }

  buildServer(handler, ({ port }, server) => {
    const pool = new ConnectionPool({ Connection });
    pool.addConnection(`http://localhost:${port}`);

    const transport = new Transport({
      emit: () => {},
      connectionPool: pool,
      serializer: new Serializer(),
      maxRetries: 3,
      requestTimeout: 30000,
      sniffInterval: false,
      sniffOnStart: false,
    });
    skipCompatibleCheck(transport);

    transport.request(
      {
        method: "POST",
        path: "/hello",
        body: { hello: "world" },
      },
      (err, { body }) => {
        t.error(err);
        t.same(body, { hello: "world" });
        server.stop();
      },
    );
  });
  await t.promise;
});

test("Send POST (ndjson)", async () => {
  const t = tap(4);

  const bulkBody = [{ hello: "world" }, { winter: "is coming" }, { you_know: "for search" }];

  function handler(req: IncomingMessage, res: ServerResponse) {
    t.match(req.headers, {
      "content-type": "application/x-ndjson",
      "content-length": "67",
    });
    let json = "";
    req.setEncoding("utf8");
    req.on("data", (chunk: string | Buffer) => {
      json += chunk;
    });
    req.on("error", (err: Error) => t.fail(err));
    req.on("end", () => {
      t.equal(
        json,
        JSON.stringify(bulkBody[0]) +
          "\n" +
          JSON.stringify(bulkBody[1]) +
          "\n" +
          JSON.stringify(bulkBody[2]) +
          "\n",
      );
      res.setHeader("Content-Type", "application/json;utf=8");
      res.end(JSON.stringify({ hello: "world" }));
    });
  }

  buildServer(handler, ({ port }, server) => {
    const pool = new ConnectionPool({ Connection });
    pool.addConnection(`http://localhost:${port}`);

    const transport = new Transport({
      emit: () => {},
      connectionPool: pool,
      serializer: new Serializer(),
      maxRetries: 3,
      requestTimeout: 30000,
      sniffInterval: false,
      sniffOnStart: false,
    });
    skipCompatibleCheck(transport);

    transport.request(
      {
        method: "POST",
        path: "/hello",
        bulkBody,
      },
      (err, { body }) => {
        t.error(err);
        t.same(body, { hello: "world" });
        server.stop();
      },
    );
  });
  await t.promise;
});

test("Send stream", async () => {
  const t = tap(4);

  function handler(req: IncomingMessage, res: ServerResponse) {
    t.match(req.headers, {
      "content-type": "application/json",
    });
    let json = "";
    req.setEncoding("utf8");
    req.on("data", (chunk: string | Buffer) => {
      json += chunk;
    });
    req.on("error", (err: Error) => t.fail(err));
    req.on("end", () => {
      t.same(JSON.parse(json), { hello: "world" });
      res.setHeader("Content-Type", "application/json;utf=8");
      res.end(JSON.stringify({ hello: "world" }));
    });
  }

  buildServer(handler, ({ port }, server) => {
    const pool = new ConnectionPool({ Connection });
    pool.addConnection(`http://localhost:${port}`);

    const transport = new Transport({
      emit: () => {},
      connectionPool: pool,
      serializer: new Serializer(),
      maxRetries: 3,
      requestTimeout: 30000,
      sniffInterval: false,
      sniffOnStart: false,
    });
    skipCompatibleCheck(transport);

    transport.request(
      {
        method: "POST",
        path: "/hello",
        body: intoStream(JSON.stringify({ hello: "world" })),
      },
      (err, { body }) => {
        t.error(err);
        t.same(body, { hello: "world" });
        server.stop();
      },
    );
  });
  await t.promise;
});

test("Send stream (bulkBody)", async () => {
  const t = tap(4);

  function handler(req: IncomingMessage, res: ServerResponse) {
    t.match(req.headers, {
      "content-type": "application/x-ndjson",
    });
    let json = "";
    req.setEncoding("utf8");
    req.on("data", (chunk: string | Buffer) => {
      json += chunk;
    });
    req.on("error", (err: Error) => t.fail(err));
    req.on("end", () => {
      t.same(JSON.parse(json), { hello: "world" });
      res.setHeader("Content-Type", "application/json;utf=8");
      res.end(JSON.stringify({ hello: "world" }));
    });
  }

  buildServer(handler, ({ port }, server) => {
    const pool = new ConnectionPool({ Connection });
    pool.addConnection(`http://localhost:${port}`);

    const transport = new Transport({
      emit: () => {},
      connectionPool: pool,
      serializer: new Serializer(),
      maxRetries: 3,
      requestTimeout: 30000,
      sniffInterval: false,
      sniffOnStart: false,
    });
    skipCompatibleCheck(transport);

    transport.request(
      {
        method: "POST",
        path: "/hello",
        bulkBody: intoStream(JSON.stringify({ hello: "world" })),
      },
      (err, { body }) => {
        t.error(err);
        t.same(body, { hello: "world" });
        server.stop();
      },
    );
  });
  await t.promise;
});

test("Not JSON payload from server", async () => {
  const t = tap(2);

  function handler(req: IncomingMessage, res: ServerResponse) {
    res.setHeader("Content-Type", "text/plain");
    res.end("hello!");
  }

  buildServer(handler, ({ port }, server) => {
    const pool = new ConnectionPool({ Connection });
    pool.addConnection(`http://localhost:${port}`);

    const transport = new Transport({
      emit: () => {},
      connectionPool: pool,
      serializer: new Serializer(),
      maxRetries: 3,
      requestTimeout: 30000,
      sniffInterval: false,
      sniffOnStart: false,
    });
    skipCompatibleCheck(transport);

    transport.request(
      {
        method: "GET",
        path: "/hello",
      },
      (err, { body }) => {
        t.error(err);
        t.equal(body, "hello!");
        server.stop();
      },
    );
  });
  await t.promise;
});

test("NoLivingConnectionsError (null connection)", async () => {
  const t = tap(3);

  const pool = new ConnectionPool({ Connection });
  pool.addConnection("http://localhost:9200");

  const transport = new Transport({
    emit: () => {},
    connectionPool: pool,
    serializer: new Serializer(),
    maxRetries: 3,
    requestTimeout: 30000,
    sniffInterval: false,
    sniffOnStart: false,
    // @ts-expect-error -- test deliberately returns null from nodeSelector
    nodeSelector(connections) {
      t.equal(connections.length, 1);
      t.ok(connections[0] instanceof Connection);
      return null;
    },
  });
  skipCompatibleCheck(transport);

  transport.request(
    {
      method: "GET",
      path: "/hello",
    },
    (err) => {
      t.ok(err instanceof NoLivingConnectionsError);
    },
  );
  await t.promise;
});

test("NoLivingConnectionsError (undefined connection)", async () => {
  const t = tap(3);

  const pool = new ConnectionPool({ Connection });
  pool.addConnection("http://localhost:9200");

  const transport = new Transport({
    emit: () => {},
    connectionPool: pool,
    serializer: new Serializer(),
    maxRetries: 3,
    requestTimeout: 30000,
    sniffInterval: false,
    sniffOnStart: false,
    // @ts-expect-error -- test deliberately returns undefined from nodeSelector
    nodeSelector(connections) {
      t.equal(connections.length, 1);
      t.ok(connections[0] instanceof Connection);
      return undefined;
    },
  });
  skipCompatibleCheck(transport);

  transport.request(
    {
      method: "GET",
      path: "/hello",
    },
    (err) => {
      t.ok(err instanceof NoLivingConnectionsError);
    },
  );
  await t.promise;
});

test("SerializationError", async () => {
  const t = tap(1);

  const pool = new ConnectionPool({ Connection });
  pool.addConnection("http://localhost:9200");

  const transport = new Transport({
    emit: () => {},
    connectionPool: pool,
    serializer: new Serializer(),
    maxRetries: 3,
    requestTimeout: 30000,
    sniffInterval: false,
    sniffOnStart: false,
  });
  skipCompatibleCheck(transport);

  const body: Record<string, unknown> = { hello: "world" };
  body.o = body;
  transport.request(
    {
      method: "POST",
      path: "/hello",
      body,
    },
    (err) => {
      t.ok(err instanceof SerializationError);
    },
  );
  await t.promise;
});

test("SerializationError (bulk)", async () => {
  const t = tap(1);

  const pool = new ConnectionPool({ Connection });
  pool.addConnection("http://localhost:9200");

  const transport = new Transport({
    emit: () => {},
    connectionPool: pool,
    serializer: new Serializer(),
    maxRetries: 3,
    requestTimeout: 30000,
    sniffInterval: false,
    sniffOnStart: false,
  });
  skipCompatibleCheck(transport);

  const bulkBody: Record<string, unknown> = { hello: "world" };
  bulkBody.o = bulkBody;
  transport.request(
    {
      method: "POST",
      path: "/hello",
      bulkBody: bulkBody as unknown as Record<string, any>[], // circular on purpose
    },
    (err) => {
      t.ok(err instanceof SerializationError);
    },
  );
  await t.promise;
});

test("DeserializationError", async () => {
  const t = tap(1);

  function handler(req: IncomingMessage, res: ServerResponse) {
    res.setHeader("Content-Type", "application/json;utf=8");
    res.end('{"hello)');
  }

  buildServer(handler, ({ port }, server) => {
    const pool = new ConnectionPool({ Connection });
    pool.addConnection(`http://localhost:${port}`);

    const transport = new Transport({
      emit: () => {},
      connectionPool: pool,
      serializer: new Serializer(),
      maxRetries: 3,
      requestTimeout: 30000,
      sniffInterval: false,
      sniffOnStart: false,
    });
    skipCompatibleCheck(transport);

    transport.request(
      {
        method: "GET",
        path: "/hello",
      },
      (err) => {
        t.ok(err instanceof DeserializationError);
        server.stop();
      },
    );
  });
  await t.promise;
});

test("TimeoutError (should call markDead on the failing connection)", async () => {
  const t = tap(2);

  class CustomConnectionPool extends ConnectionPool {
    // @ts-expect-error -- upstream test override returns void; base method returns `this`
    markDead(connection: Connection) {
      t.equal(connection.id, "node1");
      super.markDead(connection);
    }
  }

  const pool = new CustomConnectionPool({ Connection: MockConnectionTimeout });
  pool.addConnection({
    url: new URL("http://localhost:9200"),
    id: "node1",
  });

  const transport = new Transport({
    emit: () => {},
    connectionPool: pool as ConnectionPool,
    serializer: new Serializer(),
    maxRetries: 0,
    requestTimeout: 500,
    sniffInterval: false,
    sniffOnStart: false,
  });
  skipCompatibleCheck(transport);

  transport.request(
    {
      method: "GET",
      path: "/hello",
    },
    (err) => {
      t.ok(err instanceof TimeoutError);
    },
  );
  await t.promise;
});

test("ConnectionError (should call markDead on the failing connection)", async () => {
  const t = tap(2);

  class CustomConnectionPool extends ConnectionPool {
    // @ts-expect-error -- upstream test override returns void; base method returns `this`
    markDead(connection: Connection) {
      t.equal(connection.id, "node1");
      super.markDead(connection);
    }
  }

  const pool = new CustomConnectionPool({ Connection: MockConnectionError });
  pool.addConnection({
    url: new URL("http://localhost:9200"),
    id: "node1",
  });

  const transport = new Transport({
    emit: () => {},
    connectionPool: pool as ConnectionPool,
    serializer: new Serializer(),
    maxRetries: 0,
    requestTimeout: 30000,
    sniffInterval: false,
    sniffOnStart: false,
  });
  skipCompatibleCheck(transport);

  transport.request(
    {
      method: "GET",
      path: "/hello",
    },
    (err) => {
      t.ok(err instanceof ConnectionError);
    },
  );
  await t.promise;
});

test("Retry mechanism", async () => {
  const t = tap(2);

  let count = 0;
  function handler(req: IncomingMessage, res: ServerResponse) {
    res.setHeader("Content-Type", "application/json;utf=8");
    if (count > 0) {
      res.end(JSON.stringify({ hello: "world" }));
    } else {
      res.statusCode = 504;
      res.end(JSON.stringify({ error: true }));
    }
    count++;
  }

  buildServer(handler, ({ port }, server) => {
    const pool = new ConnectionPool({ Connection });
    pool.addConnection([
      {
        url: new URL(`http://localhost:${port}`),
        id: "node1",
      },
      {
        url: new URL(`http://localhost:${port}`),
        id: "node2",
      },
      {
        url: new URL(`http://localhost:${port}`),
        id: "node3",
      },
    ]);

    // @ts-expect-error -- test deliberately omits requestTimeout to exercise the default
    const transport = new Transport({
      emit: () => {},
      connectionPool: pool,
      serializer: new Serializer(),
      maxRetries: 1,
      sniffInterval: false,
      sniffOnStart: false,
    });
    skipCompatibleCheck(transport);

    transport.request(
      {
        method: "GET",
        path: "/hello",
      },
      (err, { body }) => {
        t.error(err);
        t.same(body, { hello: "world" });
        server.stop();
      },
    );
  });
  await t.promise;
});

test("Should not retry if the body is a stream", async () => {
  const t = tap(2);

  let count = 0;
  function handler(req: IncomingMessage, res: ServerResponse) {
    count++;
    res.setHeader("Content-Type", "application/json;utf=8");
    res.statusCode = 504;
    res.end(JSON.stringify({ error: true }));
  }

  buildServer(handler, ({ port }, server) => {
    const pool = new ConnectionPool({ Connection });
    pool.addConnection([
      {
        url: new URL(`http://localhost:${port}`),
        id: "node1",
      },
      {
        url: new URL(`http://localhost:${port}`),
        id: "node2",
      },
      {
        url: new URL(`http://localhost:${port}`),
        id: "node3",
      },
    ]);

    // @ts-expect-error -- test deliberately omits requestTimeout to exercise the default
    const transport = new Transport({
      emit: () => {},
      connectionPool: pool,
      serializer: new Serializer(),
      maxRetries: 1,
      sniffInterval: false,
      sniffOnStart: false,
    });
    skipCompatibleCheck(transport);

    transport.request(
      {
        method: "POST",
        path: "/hello",
        body: intoStream(JSON.stringify({ hello: "world" })),
      },
      (err) => {
        t.ok(err instanceof ResponseError);
        t.equal(count, 1);
        server.stop();
      },
    );
  });
  await t.promise;
});

test("Should not retry if the bulkBody is a stream", async () => {
  const t = tap(2);

  let count = 0;
  function handler(req: IncomingMessage, res: ServerResponse) {
    count++;
    res.setHeader("Content-Type", "application/json;utf=8");
    res.statusCode = 504;
    res.end(JSON.stringify({ error: true }));
  }

  buildServer(handler, ({ port }, server) => {
    const pool = new ConnectionPool({ Connection });
    pool.addConnection([
      {
        url: new URL(`http://localhost:${port}`),
        id: "node1",
      },
      {
        url: new URL(`http://localhost:${port}`),
        id: "node2",
      },
      {
        url: new URL(`http://localhost:${port}`),
        id: "node3",
      },
    ]);

    // @ts-expect-error -- test deliberately omits requestTimeout to exercise the default
    const transport = new Transport({
      emit: () => {},
      connectionPool: pool,
      serializer: new Serializer(),
      maxRetries: 1,
      sniffInterval: false,
      sniffOnStart: false,
    });
    skipCompatibleCheck(transport);

    transport.request(
      {
        method: "POST",
        path: "/hello",
        bulkBody: intoStream(JSON.stringify([{ hello: "world" }])),
      },
      (err) => {
        t.ok(err instanceof ResponseError);
        t.equal(count, 1);
        server.stop();
      },
    );
  });
  await t.promise;
});

test("No retry", async () => {
  const t = tap(2);

  let count = 0;
  function handler(req: IncomingMessage, res: ServerResponse) {
    count++;
    res.setHeader("Content-Type", "application/json;utf=8");
    res.statusCode = 504;
    res.end(JSON.stringify({ error: true }));
  }

  buildServer(handler, ({ port }, server) => {
    const pool = new ConnectionPool({ Connection });
    pool.addConnection([
      {
        url: new URL(`http://localhost:${port}`),
        id: "node1",
      },
      {
        url: new URL(`http://localhost:${port}`),
        id: "node2",
      },
      {
        url: new URL(`http://localhost:${port}`),
        id: "node3",
      },
    ]);

    // @ts-expect-error -- test deliberately omits requestTimeout to exercise the default
    const transport = new Transport({
      emit: () => {},
      connectionPool: pool,
      serializer: new Serializer(),
      maxRetries: 3,
      sniffInterval: false,
      sniffOnStart: false,
    });
    skipCompatibleCheck(transport);

    transport.request(
      {
        method: "POST",
        path: "/hello",
        body: intoStream(JSON.stringify({ hello: "world" })),
      },
      {
        maxRetries: 0,
      },
      (err) => {
        t.ok(err instanceof ResponseError);
        t.equal(count, 1);
        server.stop();
      },
    );
  });
  await t.promise;
});

test("Custom retry mechanism", async () => {
  const t = tap(2);

  let count = 0;
  function handler(req: IncomingMessage, res: ServerResponse) {
    res.setHeader("Content-Type", "application/json;utf=8");
    if (count > 0) {
      res.end(JSON.stringify({ hello: "world" }));
    } else {
      res.statusCode = 504;
      res.end(JSON.stringify({ error: true }));
    }
    count++;
  }

  buildServer(handler, ({ port }, server) => {
    const pool = new ConnectionPool({ Connection });
    pool.addConnection([
      {
        url: new URL(`http://localhost:${port}`),
        id: "node1",
      },
      {
        url: new URL(`http://localhost:${port}`),
        id: "node2",
      },
      {
        url: new URL(`http://localhost:${port}`),
        id: "node3",
      },
    ]);

    // @ts-expect-error -- test deliberately omits requestTimeout to exercise the default
    const transport = new Transport({
      emit: () => {},
      connectionPool: pool,
      serializer: new Serializer(),
      maxRetries: 0,
      sniffInterval: false,
      sniffOnStart: false,
    });
    skipCompatibleCheck(transport);

    transport.request(
      {
        method: "GET",
        path: "/hello",
      },
      {
        maxRetries: 1,
      },
      (err, { body }) => {
        t.error(err);
        t.same(body, { hello: "world" });
        server.stop();
      },
    );
  });
  await t.promise;
});

test("Should not retry on 429", async () => {
  const t = tap(3);

  let count = 0;
  function handler(req: IncomingMessage, res: ServerResponse) {
    t.equal(count++, 0);
    res.statusCode = 429;
    res.setHeader("Content-Type", "application/json;utf=8");
    res.end(JSON.stringify({ hello: "world" }));
  }

  buildServer(handler, ({ port }, server) => {
    const pool = new ConnectionPool({ Connection });
    pool.addConnection([
      {
        url: new URL(`http://localhost:${port}`),
        id: "node1",
      },
      {
        url: new URL(`http://localhost:${port}`),
        id: "node2",
      },
      {
        url: new URL(`http://localhost:${port}`),
        id: "node3",
      },
    ]);

    const transport = new Transport({
      emit: () => {},
      connectionPool: pool,
      serializer: new Serializer(),
      maxRetries: 5,
      requestTimeout: 250,
      sniffInterval: false,
      sniffOnStart: false,
    });
    skipCompatibleCheck(transport);

    transport.request(
      {
        method: "GET",
        path: "/hello",
      },
      (err) => {
        t.ok(err);
        t.equal((err as ResponseError).statusCode, 429);
        server.stop();
      },
    );
  });
  await t.promise;
});

test("Should call markAlive with a successful response", async () => {
  const t = tap(3);

  class CustomConnectionPool extends ConnectionPool {
    // @ts-expect-error -- upstream test override returns void; base method returns `this`
    markAlive(connection: Connection) {
      t.equal(connection.id, "node1");
      super.markAlive(connection);
    }
  }

  const pool = new CustomConnectionPool({ Connection: MockConnection });
  pool.addConnection({
    url: new URL("http://localhost:9200"),
    id: "node1",
  });

  const transport = new Transport({
    emit: () => {},
    connectionPool: pool as ConnectionPool,
    serializer: new Serializer(),
    maxRetries: 3,
    requestTimeout: 30000,
    sniffInterval: false,
    sniffOnStart: false,
  });
  skipCompatibleCheck(transport);

  transport.request(
    {
      method: "GET",
      path: "/hello",
    },
    (err, { body }) => {
      t.error(err);
      t.same(body, { hello: "world" });
    },
  );
  await t.promise;
});

test("Should call resurrect on every request", async () => {
  const t = tap(5);

  class CustomConnectionPool extends ConnectionPool {
    resurrect({ now, requestId, name }: ConnectionPool.resurrectOptions) {
      t.type(now, "number");
      t.type(requestId, "number");
      t.type(name, "string");
    }
  }

  const pool = new CustomConnectionPool({ Connection: MockConnection });
  pool.addConnection({
    url: new URL("http://localhost:9200"),
    id: "node1",
  });

  const transport = new Transport({
    emit: () => {},
    connectionPool: pool,
    serializer: new Serializer(),
    maxRetries: 3,
    requestTimeout: 30000,
    sniffInterval: false,
    sniffOnStart: false,
    name: "opensearch-js",
  });
  skipCompatibleCheck(transport);

  transport.request(
    {
      method: "GET",
      path: "/hello",
    },
    (err, { body }) => {
      t.error(err);
      t.same(body, { hello: "world" });
    },
  );
  await t.promise;
});

test("Should return a request aborter utility", async () => {
  const t = tap(1);

  const pool = new ConnectionPool({ Connection: MockConnection });
  pool.addConnection({
    url: new URL("http://localhost:9200"),
    id: "node1",
  });

  const transport = new Transport({
    emit: () => {},
    connectionPool: pool,
    serializer: new Serializer(),
    maxRetries: 3,
    requestTimeout: 30000,
    sniffInterval: false,
    sniffOnStart: false,
  });
  skipCompatibleCheck(transport);

  const request = transport.request(
    {
      method: "GET",
      path: "/hello",
    },
    (err) => {
      t.ok(err instanceof RequestAbortedError);
    },
  );

  request.abort();
  await t.promise;
});

test("Retry mechanism and abort", async () => {
  const t = tap(1);

  function handler(req: IncomingMessage, res: ServerResponse) {
    setTimeout(() => {
      res.setHeader("Content-Type", "application/json;utf=8");
      res.end(JSON.stringify({ hello: "world" }));
    }, 1000);
  }

  buildServer(handler, ({ port }, server) => {
    const pool = new ConnectionPool({ Connection });
    pool.addConnection([
      {
        url: new URL(`http://localhost:${port}`),
        id: "node1",
      },
      {
        url: new URL(`http://localhost:${port}`),
        id: "node2",
      },
      {
        url: new URL(`http://localhost:${port}`),
        id: "node3",
      },
    ]);

    let count = 0;
    const transport = new Transport({
      emit: (event) => {
        if (event === "request" && count++ > 0) {
          request.abort();
        }
      },
      connectionPool: pool,
      serializer: new Serializer(),
      maxRetries: 2,
      requestTimeout: 100,
      sniffInterval: false,
      sniffOnStart: false,
    });
    skipCompatibleCheck(transport);

    const request = transport.request(
      {
        method: "GET",
        path: "/hello",
      },
      (err) => {
        t.ok(err instanceof RequestAbortedError);
        server.stop();
      },
    );
  });
  await t.promise;
});

test("Abort a request with the promise API", async () => {
  const t = tap(1);

  const pool = new ConnectionPool({ Connection: MockConnection });
  pool.addConnection({
    url: new URL("http://localhost:9200"),
    id: "node1",
  });

  const transport = new Transport({
    emit: () => {},
    connectionPool: pool,
    serializer: new Serializer(),
    maxRetries: 3,
    requestTimeout: 30000,
    sniffInterval: false,
    sniffOnStart: false,
  });
  skipCompatibleCheck(transport);

  const request = transport.request({
    method: "GET",
    path: "/hello",
  });

  request
    .then(() => {
      t.fail("Should not be called");
    })
    .catch((err) => {
      t.ok(err instanceof RequestAbortedError);
    });

  request.abort();
  await t.promise;
});

test("ResponseError", async () => {
  const t = tap(3);

  function handler(req: IncomingMessage, res: ServerResponse) {
    res.statusCode = 500;
    res.setHeader("Content-Type", "application/json;utf=8");
    res.end(JSON.stringify({ status: 500 }));
  }

  buildServer(handler, ({ port }, server) => {
    const pool = new ConnectionPool({ Connection });
    pool.addConnection(`http://localhost:${port}`);

    const transport = new Transport({
      emit: () => {},
      connectionPool: pool,
      serializer: new Serializer(),
      maxRetries: 3,
      requestTimeout: 30000,
      sniffInterval: false,
      sniffOnStart: false,
    });
    skipCompatibleCheck(transport);

    transport.request(
      {
        method: "GET",
        path: "/hello",
      },
      (err) => {
        t.ok(err instanceof ResponseError);
        t.same((err as ResponseError).body, { status: 500 });
        t.equal((err as ResponseError).statusCode, 500);
        server.stop();
      },
    );
  });
  await t.promise;
});

test("Override requestTimeout", async () => {
  const t = tap(2);

  function handler(req: IncomingMessage, res: ServerResponse) {
    setTimeout(() => {
      res.setHeader("Content-Type", "application/json;utf=8");
      res.end(JSON.stringify({ hello: "world" }));
    }, 1000);
  }

  buildServer(handler, ({ port }, server) => {
    const pool = new ConnectionPool({ Connection });
    pool.addConnection(`http://localhost:${port}`);

    const transport = new Transport({
      emit: () => {},
      connectionPool: pool,
      serializer: new Serializer(),
      maxRetries: 3,
      requestTimeout: 500,
      sniffInterval: false,
      sniffOnStart: false,
    });
    skipCompatibleCheck(transport);

    transport.request(
      {
        method: "GET",
        path: "/hello",
      },
      {
        requestTimeout: 2000,
      },
      (err, { body }) => {
        t.error(err);
        t.same(body, { hello: "world" });
        server.stop();
      },
    );
  });
  await t.promise;
});

describe("sniff", () => {
  test("sniffOnStart", async () => {
    const t = tap(1);

    class MyTransport extends Transport {
      sniff(opts?: Transport.TransportSniffOptions | ((...args: any[]) => void)) {
        t.equal(
          (opts as Transport.TransportSniffOptions).reason,
          Transport.sniffReasons.SNIFF_ON_START,
        );
      }
    }

    const pool = new ConnectionPool({ Connection });
    pool.addConnection("http://localhost:9200");

    // eslint-disable-next-line
    new MyTransport({
      emit: () => {},
      connectionPool: pool,
      serializer: new Serializer(),
      maxRetries: 3,
      requestTimeout: 30000,
      sniffInterval: false,
      sniffOnStart: true,
      sniffEndpoint: "/sniff",
    });
    await t.promise;
  });

  test("sniffOnConnectionFault", async () => {
    const t = tap(2);

    class MyTransport extends Transport {
      sniff(opts?: Transport.TransportSniffOptions | ((...args: any[]) => void)) {
        t.equal(
          (opts as Transport.TransportSniffOptions).reason,
          Transport.sniffReasons.SNIFF_ON_CONNECTION_FAULT,
        );
      }
    }

    const pool = new ConnectionPool({ Connection: MockConnectionTimeout });
    pool.addConnection("http://localhost:9200");

    const transport = new MyTransport({
      emit: () => {},
      connectionPool: pool,
      serializer: new Serializer(),
      maxRetries: 0,
      requestTimeout: 500,
      sniffInterval: false,
      sniffOnConnectionFault: true,
      sniffEndpoint: "/sniff",
    });
    skipCompatibleCheck(transport);

    transport.request(
      {
        method: "GET",
        path: "/",
      },
      (err) => {
        t.ok(err instanceof TimeoutError);
      },
    );
    await t.promise;
  });

  test("sniffInterval", async () => {
    const t = tap(6);

    const clock = FakeTimers.install({ toFake: ["Date"] });
    onTestFinished(() => clock.uninstall());

    class MyTransport extends Transport {
      sniff(opts?: Transport.TransportSniffOptions | ((...args: any[]) => void)) {
        t.equal(
          (opts as Transport.TransportSniffOptions).reason,
          Transport.sniffReasons.SNIFF_INTERVAL,
        );
      }
    }

    const pool = new ConnectionPool({ Connection: MockConnection });
    pool.addConnection("http://localhost:9200");

    const transport = new MyTransport({
      emit: () => {},
      connectionPool: pool,
      serializer: new Serializer(),
      maxRetries: 3,
      requestTimeout: 3000,
      sniffInterval: 1,
      sniffEndpoint: "/sniff",
    });
    skipCompatibleCheck(transport);

    const params = { method: "GET", path: "/" };
    clock.tick(100);
    transport.request(params, t.error);

    clock.tick(200);
    transport.request(params, t.error);

    clock.tick(300);
    transport.request(params, t.error);
    await t.promise;
  });

  test("errored", async () => {
    const t = tap(1);

    class CustomConnectionPool extends ConnectionPool {
      // @ts-expect-error -- upstream test override returns void; base returns any[]
      nodesToHost() {
        t.fail("This should not be called");
      }
    }

    const pool = new CustomConnectionPool({ Connection: MockConnectionError });
    pool.addConnection("http://localhost:9200");

    const transport = new Transport({
      emit: () => {},
      connectionPool: pool as unknown as ConnectionPool,
      serializer: new Serializer(),
      maxRetries: 0,
      requestTimeout: 30000,
      sniffInterval: false,
      sniffEndpoint: "/sniff",
    });
    skipCompatibleCheck(transport);

    transport.sniff((err) => {
      t.ok(err instanceof ConnectionError);
    });
    await t.promise;
  });
});

describe(`Should mark as dead connections where the statusCode is 502/3/4
      and return a ResponseError if there are no more attempts`, () => {
  [502, 503, 504].forEach(runTest);

  function runTest(statusCode: number) {
    test(`${statusCode}`, async () => {
      const t = tap(3);

      class CustomConnectionPool extends ConnectionPool {
        // @ts-expect-error -- upstream test override returns void; base method returns `this`
        markDead(connection: Connection) {
          t.ok("called");
          super.markDead(connection);
        }
      }

      const pool = new CustomConnectionPool({ Connection: MockConnection });
      pool.addConnection("http://localhost:9200");

      const transport = new Transport({
        emit: () => {},
        connectionPool: pool as ConnectionPool,
        serializer: new Serializer(),
        maxRetries: 0,
        requestTimeout: 30000,
        sniffInterval: false,
        sniffOnStart: false,
      });
      skipCompatibleCheck(transport);

      transport.request(
        {
          method: "GET",
          path: `/${statusCode}`,
        },
        (err) => {
          t.ok(err instanceof ResponseError);
          t.match(err, {
            body: { hello: "world" },
            headers: { "content-type": "application/json;utf=8" },
            statusCode: statusCode,
          });
        },
      );
      await t.promise;
    });
  }
});

describe("Should retry the request if the statusCode is 502/3/4", () => {
  [502, 503, 504].forEach(runTest);

  function runTest(statusCode: number) {
    test(`${statusCode}`, async () => {
      const t = tap(3);

      let first = true;
      function handler(req: IncomingMessage, res: ServerResponse) {
        if (first) {
          first = false;
          res.statusCode = statusCode;
        }
        res.setHeader("Content-Type", "application/json;utf=8");
        res.end(JSON.stringify({ hello: "world" }));
      }

      class CustomConnectionPool extends ConnectionPool {
        // @ts-expect-error -- upstream test override returns void; base method returns `this`
        markDead() {
          t.ok("called");
        }
      }

      buildServer(handler, ({ port }, server) => {
        const pool = new CustomConnectionPool({ Connection });
        pool.addConnection(`http://localhost:${port}`);

        const transport = new Transport({
          emit: () => {},
          connectionPool: pool as unknown as ConnectionPool,
          serializer: new Serializer(),
          maxRetries: 1,
          requestTimeout: 30000,
          sniffInterval: false,
          sniffOnStart: false,
        });
        skipCompatibleCheck(transport);

        transport.request(
          {
            method: "GET",
            path: "/hello",
          },
          (err, { body }) => {
            t.error(err);
            t.same(body, { hello: "world" });
            server.stop();
          },
        );
      });
      await t.promise;
    });
  }
});

test("Ignore status code", async () => {
  const t = tap(4);

  const pool = new ConnectionPool({ Connection: MockConnection });
  pool.addConnection("http://localhost:9200");

  const transport = new Transport({
    emit: () => {},
    connectionPool: pool,
    serializer: new Serializer(),
    maxRetries: 3,
    requestTimeout: 30000,
    sniffInterval: false,
    sniffOnStart: false,
  });
  skipCompatibleCheck(transport);

  transport.request(
    {
      method: "GET",
      path: "/404",
    },
    {
      ignore: [404],
    },
    (err, { body }) => {
      t.error(err);
      t.same(body, { hello: "world" });
    },
  );

  transport.request(
    {
      method: "GET",
      path: "/404",
    },
    (err) => {
      t.ok(err instanceof ResponseError);
    },
  );

  transport.request(
    {
      method: "GET",
      path: "/404",
    },
    {
      ignore: [403, 405],
    },
    (err) => {
      t.ok(err instanceof ResponseError);
    },
  );
  await t.promise;
});

test("Should serialize the querystring", async () => {
  const t = tap(2);

  function handler(req: IncomingMessage, res: ServerResponse) {
    t.equal(req.url, "/hello?hello=world&you_know=for%20search");
    res.end("ok");
  }

  buildServer(handler, ({ port }, server) => {
    const pool = new ConnectionPool({ Connection });
    pool.addConnection(`http://localhost:${port}`);

    const transport = new Transport({
      emit: () => {},
      connectionPool: pool,
      serializer: new Serializer(),
      maxRetries: 3,
      requestTimeout: 30000,
      sniffInterval: false,
      sniffOnStart: false,
    });
    skipCompatibleCheck(transport);

    transport.request(
      {
        method: "GET",
        path: "/hello",
        querystring: {
          hello: "world",
          you_know: "for search",
        },
      },
      (err) => {
        t.error(err);
        server.stop();
      },
    );
  });
  await t.promise;
});

describe("timeout option", () => {
  function handler(req: IncomingMessage, res: ServerResponse) {
    setTimeout(() => {
      res.setHeader("Content-Type", "application/json;utf=8");
      res.end(JSON.stringify({ hello: "world" }));
    }, 1000);
  }

  describe("as number", () => {
    test("global", async () => {
      const t = tap(1);

      buildServer(handler, ({ port }, server) => {
        const pool = new ConnectionPool({ Connection });
        pool.addConnection({
          url: new URL(`http://localhost:${port}`),
          id: "node1",
        });

        const transport = new Transport({
          emit: () => {},
          connectionPool: pool,
          serializer: new Serializer(),
          maxRetries: 0,
          requestTimeout: 500,
          sniffInterval: false,
          sniffOnStart: false,
        });
        skipCompatibleCheck(transport);

        transport.request(
          {
            method: "GET",
            path: "/hello",
          },
          (err) => {
            t.ok(err instanceof TimeoutError);
            server.stop();
          },
        );
      });
      await t.promise;
    });

    test("custom", async () => {
      const t = tap(1);

      buildServer(handler, ({ port }, server) => {
        const pool = new ConnectionPool({ Connection });
        pool.addConnection({
          url: new URL(`http://localhost:${port}`),
          id: "node1",
        });

        const transport = new Transport({
          emit: () => {},
          connectionPool: pool,
          serializer: new Serializer(),
          maxRetries: 0,
          requestTimeout: 30000,
          sniffInterval: false,
          sniffOnStart: false,
        });
        skipCompatibleCheck(transport);

        transport.request(
          {
            method: "GET",
            path: "/hello",
          },
          {
            requestTimeout: 500,
          },
          (err) => {
            t.ok(err instanceof TimeoutError);
            server.stop();
          },
        );
      });
      await t.promise;
    });
  });

  describe("as string", () => {
    test("global", async () => {
      const t = tap(1);

      buildServer(handler, ({ port }, server) => {
        const pool = new ConnectionPool({ Connection });
        pool.addConnection({
          url: new URL(`http://localhost:${port}`),
          id: "node1",
        });

        const transport = new Transport({
          emit: () => {},
          connectionPool: pool,
          serializer: new Serializer(),
          maxRetries: 0,
          requestTimeout: "0.5s",
          sniffInterval: false,
          sniffOnStart: false,
        });
        skipCompatibleCheck(transport);

        transport.request(
          {
            method: "GET",
            path: "/hello",
          },
          (err) => {
            t.ok(err instanceof TimeoutError);
            server.stop();
          },
        );
      });
      await t.promise;
    });

    test("custom", async () => {
      const t = tap(1);

      buildServer(handler, ({ port }, server) => {
        const pool = new ConnectionPool({ Connection });
        pool.addConnection({
          url: new URL(`http://localhost:${port}`),
          id: "node1",
        });

        const transport = new Transport({
          emit: () => {},
          connectionPool: pool,
          serializer: new Serializer(),
          maxRetries: 0,
          requestTimeout: "30s",
          sniffInterval: false,
          sniffOnStart: false,
        });
        skipCompatibleCheck(transport);

        transport.request(
          {
            method: "GET",
            path: "/hello",
          },
          {
            requestTimeout: "0.5s",
          },
          (err) => {
            t.ok(err instanceof TimeoutError);
            server.stop();
          },
        );
      });
      await t.promise;
    });
  });
});

describe("Should cast to boolean HEAD request", () => {
  test("2xx response", async () => {
    const t = tap(3);

    const pool = new ConnectionPool({ Connection: MockConnection });
    pool.addConnection("http://localhost:9200");

    const transport = new Transport({
      emit: () => {},
      connectionPool: pool,
      serializer: new Serializer(),
      maxRetries: 3,
      requestTimeout: 30000,
      sniffInterval: false,
      sniffOnStart: false,
    });
    skipCompatibleCheck(transport);

    transport.request(
      {
        method: "HEAD",
        path: "/200",
      },
      (err, { body, statusCode }) => {
        t.error(err);
        t.equal(statusCode, 200);
        t.equal(body, true);
      },
    );
    await t.promise;
  });

  test("404 response", async () => {
    const t = tap(3);

    const pool = new ConnectionPool({ Connection: MockConnection });
    pool.addConnection("http://localhost:9200");

    const transport = new Transport({
      emit: () => {},
      connectionPool: pool,
      serializer: new Serializer(),
      maxRetries: 3,
      requestTimeout: 30000,
      sniffInterval: false,
      sniffOnStart: false,
    });
    skipCompatibleCheck(transport);

    transport.request(
      {
        method: "HEAD",
        path: "/404",
      },
      (err, { body, statusCode }) => {
        t.error(err);
        t.equal(statusCode, 404);
        t.equal(body, false);
      },
    );
    await t.promise;
  });

  test("4xx response", async () => {
    const t = tap(3);

    const pool = new ConnectionPool({ Connection: MockConnection });
    pool.addConnection("http://localhost:9200");

    const transport = new Transport({
      emit: () => {},
      connectionPool: pool,
      serializer: new Serializer(),
      maxRetries: 3,
      requestTimeout: 30000,
      sniffInterval: false,
      sniffOnStart: false,
    });
    skipCompatibleCheck(transport);

    transport.request(
      {
        method: "HEAD",
        path: "/400",
      },
      (err, { statusCode }) => {
        t.ok(err instanceof ResponseError);
        t.notOk(typeof (err as ResponseError).body === "boolean");
        t.equal(statusCode, 400);
      },
    );
    await t.promise;
  });

  test("5xx response", async () => {
    const t = tap(3);

    const pool = new ConnectionPool({ Connection: MockConnection });
    pool.addConnection("http://localhost:9200");

    const transport = new Transport({
      emit: () => {},
      connectionPool: pool,
      serializer: new Serializer(),
      maxRetries: 3,
      requestTimeout: 30000,
      sniffInterval: false,
      sniffOnStart: false,
    });
    skipCompatibleCheck(transport);

    transport.request(
      {
        method: "HEAD",
        path: "/500",
      },
      (err, { statusCode }) => {
        t.ok(err instanceof ResponseError);
        t.notOk(typeof (err as ResponseError).body === "boolean");
        t.equal(statusCode, 500);
      },
    );
    await t.promise;
  });
});

test("Suggest compression", async () => {
  const t = tap(3);

  function handler(req: IncomingMessage, res: ServerResponse) {
    t.match(req.headers, {
      "accept-encoding": "gzip,deflate",
    });

    const body = gzipSync(JSON.stringify({ hello: "world" }));
    res.setHeader("Content-Type", "application/json;utf=8");
    res.setHeader("Content-Encoding", "gzip");
    res.setHeader("Content-Length", Buffer.byteLength(body));
    res.end(body);
  }

  buildServer(handler, ({ port }, server) => {
    const pool = new ConnectionPool({ Connection });
    pool.addConnection(`http://localhost:${port}`);

    const transport = new Transport({
      emit: () => {},
      connectionPool: pool,
      serializer: new Serializer(),
      maxRetries: 3,
      requestTimeout: 30000,
      sniffInterval: false,
      sniffOnStart: false,
      suggestCompression: true,
    });
    skipCompatibleCheck(transport);

    transport.request(
      {
        method: "GET",
        path: "/hello",
      },
      (err, { body }) => {
        t.error(err);
        t.same(body, { hello: "world" });
        server.stop();
      },
    );
  });
  await t.promise;
});

test("Broken compression", async () => {
  const t = tap(2);

  function handler(req: IncomingMessage, res: ServerResponse) {
    t.match(req.headers, {
      "accept-encoding": "gzip,deflate",
    });

    const body = gzipSync(JSON.stringify({ hello: "world" }));
    res.setHeader("Content-Type", "application/json;utf=8");
    res.setHeader("Content-Encoding", "gzip");
    // we are not setting the content length on purpose
    res.end(body.slice(0, -5));
  }

  buildServer(handler, ({ port }, server) => {
    const pool = new ConnectionPool({ Connection });
    pool.addConnection(`http://localhost:${port}`);

    const transport = new Transport({
      emit: () => {},
      connectionPool: pool,
      serializer: new Serializer(),
      maxRetries: 3,
      requestTimeout: 30000,
      sniffInterval: false,
      sniffOnStart: false,
      suggestCompression: true,
    });
    skipCompatibleCheck(transport);

    transport.request(
      {
        method: "GET",
        path: "/hello",
      },
      (err) => {
        t.ok(err);
        server.stop();
      },
    );
  });
  await t.promise;
});

describe("Warning header", () => {
  test("Single warning", async () => {
    const t = tap(3);

    const warn = '112 - "cache down" "Wed, 21 Oct 2015 07:28:00 GMT"';
    function handler(req: IncomingMessage, res: ServerResponse) {
      res.setHeader("Content-Type", "application/json;utf=8");
      res.setHeader("Warning", warn);
      res.end(JSON.stringify({ hello: "world" }));
    }

    buildServer(handler, ({ port }, server) => {
      const pool = new ConnectionPool({ Connection });
      pool.addConnection(`http://localhost:${port}`);

      const transport = new Transport({
        emit: () => {},
        connectionPool: pool,
        serializer: new Serializer(),
        maxRetries: 3,
        requestTimeout: 30000,
        sniffInterval: false,
        sniffOnStart: false,
      });
      skipCompatibleCheck(transport);

      transport.request(
        {
          method: "GET",
          path: "/hello",
        },
        (err, { warnings }) => {
          t.error(err);
          t.same(warnings, [warn]);
          warnings!.forEach((w: unknown) => t.type(w, "string"));
          server.stop();
        },
      );
    });
    await t.promise;
  });

  test("Multiple warnings", async () => {
    const t = tap(4);

    const warn1 = '112 - "cache down" "Wed, 21 Oct 2015 07:28:00 GMT"';
    const warn2 = '199 agent "Error message" "2015-01-01"';
    function handler(req: IncomingMessage, res: ServerResponse) {
      res.setHeader("Content-Type", "application/json;utf=8");
      res.setHeader("Warning", warn1 + "," + warn2);
      res.end(JSON.stringify({ hello: "world" }));
    }

    buildServer(handler, ({ port }, server) => {
      const pool = new ConnectionPool({ Connection });
      pool.addConnection(`http://localhost:${port}`);

      const transport = new Transport({
        emit: () => {},
        connectionPool: pool,
        serializer: new Serializer(),
        maxRetries: 3,
        requestTimeout: 30000,
        sniffInterval: false,
        sniffOnStart: false,
      });
      skipCompatibleCheck(transport);

      transport.request(
        {
          method: "GET",
          path: "/hello",
        },
        (err, { warnings }) => {
          t.error(err);
          t.same(warnings, [warn1, warn2]);
          warnings!.forEach((w: unknown) => t.type(w, "string"));
          server.stop();
        },
      );
    });
    await t.promise;
  });

  test("No warnings", async () => {
    const t = tap(2);

    function handler(req: IncomingMessage, res: ServerResponse) {
      res.setHeader("Content-Type", "application/json;utf=8");
      res.end(JSON.stringify({ hello: "world" }));
    }

    buildServer(handler, ({ port }, server) => {
      const pool = new ConnectionPool({ Connection });
      pool.addConnection(`http://localhost:${port}`);

      const transport = new Transport({
        emit: () => {},
        connectionPool: pool,
        serializer: new Serializer(),
        maxRetries: 3,
        requestTimeout: 30000,
        sniffInterval: false,
        sniffOnStart: false,
      });
      skipCompatibleCheck(transport);

      transport.request(
        {
          method: "GET",
          path: "/hello",
        },
        (err, { warnings }) => {
          t.error(err);
          t.equal(warnings, null);
          server.stop();
        },
      );
    });
    await t.promise;
  });
});

test("asStream set to true", async () => {
  const t = tap(3);

  function handler(req: IncomingMessage, res: ServerResponse) {
    res.setHeader("Content-Type", "application/json;utf=8");
    res.end(JSON.stringify({ hello: "world" }));
  }

  buildServer(handler, ({ port }, server) => {
    const pool = new ConnectionPool({ Connection });
    pool.addConnection(`http://localhost:${port}`);

    const transport = new Transport({
      emit: () => {},
      connectionPool: pool,
      serializer: new Serializer(),
      maxRetries: 3,
      requestTimeout: 30000,
      sniffInterval: false,
      sniffOnStart: false,
    });
    skipCompatibleCheck(transport);

    transport.request(
      {
        method: "GET",
        path: "/hello",
      },
      {
        asStream: true,
      },
      (err, { body, headers }) => {
        t.error(err);
        t.match(headers, {
          connection: "keep-alive",
          "content-type": "application/json;utf=8",
        });

        let payload = "";
        body.setEncoding("utf8");
        body.on("data", (chunk: string | Buffer) => {
          payload += chunk;
        });
        body.on("error", (err: Error) => t.fail(err));
        body.on("end", () => {
          t.same(JSON.parse(payload), { hello: "world" });
          server.stop();
        });
      },
    );
  });
  await t.promise;
});

describe("Compress request", () => {
  test("gzip as request option", async () => {
    const t = tap(4);

    function handler(req: IncomingMessage, res: ServerResponse) {
      t.match(req.headers, {
        "content-type": "application/json",
        "content-encoding": "gzip",
      });
      let json = "";
      req
        .pipe(createGunzip())
        .on("data", (chunk: string | Buffer) => {
          json += chunk;
        })
        .on("error", (err: Error) => t.fail(err))
        .on("end", () => {
          t.same(JSON.parse(json), { you_know: "for search" });
          res.setHeader("Content-Type", "application/json;utf=8");
          res.end(JSON.stringify({ you_know: "for search" }));
        });
    }

    buildServer(handler, ({ port }, server) => {
      const pool = new ConnectionPool({ Connection });
      pool.addConnection(`http://localhost:${port}`);

      const transport = new Transport({
        emit: () => {},
        connectionPool: pool,
        serializer: new Serializer(),
        maxRetries: 3,
        requestTimeout: 30000,
        sniffInterval: false,
        sniffOnStart: false,
      });
      skipCompatibleCheck(transport);

      transport.request(
        {
          method: "POST",
          path: "/hello",
          body: { you_know: "for search" },
        },
        {
          compression: "gzip",
        },
        (err, { body }) => {
          t.error(err);
          t.same(body, { you_know: "for search" });
          server.stop();
        },
      );
    });
    await t.promise;
  });

  test("gzip as transport option", async () => {
    const t = tap(4);

    function handler(req: IncomingMessage, res: ServerResponse) {
      t.match(req.headers, {
        "content-type": "application/json",
        "content-encoding": "gzip",
      });
      let json = "";
      req
        .pipe(createGunzip())
        .on("data", (chunk: string | Buffer) => {
          json += chunk;
        })
        .on("error", (err: Error) => t.fail(err))
        .on("end", () => {
          t.same(JSON.parse(json), { you_know: "for search" });
          res.setHeader("Content-Type", "application/json;utf=8");
          res.end(JSON.stringify({ you_know: "for search" }));
        });
    }

    buildServer(handler, ({ port }, server) => {
      const pool = new ConnectionPool({ Connection });
      pool.addConnection(`http://localhost:${port}`);

      const transport = new Transport({
        emit: () => {},
        connectionPool: pool,
        serializer: new Serializer(),
        maxRetries: 3,
        requestTimeout: 30000,
        sniffInterval: false,
        sniffOnStart: false,
        compression: "gzip",
      });
      skipCompatibleCheck(transport);

      transport.request(
        {
          method: "POST",
          path: "/hello",
          body: { you_know: "for search" },
        },
        (err, { body }) => {
          t.error(err);
          t.same(body, { you_know: "for search" });
          server.stop();
        },
      );
    });
    await t.promise;
  });

  test("gzip stream body", async () => {
    const t = tap(4);

    function handler(req: IncomingMessage, res: ServerResponse) {
      t.match(req.headers, {
        "content-type": "application/json",
        "content-encoding": "gzip",
      });
      let json = "";
      req
        .pipe(createGunzip())
        .on("data", (chunk: string | Buffer) => {
          json += chunk;
        })
        .on("error", (err: Error) => t.fail(err))
        .on("end", () => {
          t.same(JSON.parse(json), { you_know: "for search" });
          res.setHeader("Content-Type", "application/json;utf=8");
          res.end(JSON.stringify({ you_know: "for search" }));
        });
    }

    buildServer(handler, ({ port }, server) => {
      const pool = new ConnectionPool({ Connection });
      pool.addConnection(`http://localhost:${port}`);

      const transport = new Transport({
        emit: () => {},
        connectionPool: pool,
        serializer: new Serializer(),
        maxRetries: 3,
        requestTimeout: 30000,
        sniffInterval: false,
        sniffOnStart: false,
      });
      skipCompatibleCheck(transport);

      transport.request(
        {
          method: "POST",
          path: "/hello",
          body: intoStream(JSON.stringify({ you_know: "for search" })),
        },
        {
          compression: "gzip",
        },
        (err, { body }) => {
          t.error(err);
          t.same(body, { you_know: "for search" });
          server.stop();
        },
      );
    });
    await t.promise;
  });

  test("Should throw on invalid compression value", async () => {
    const t = tap(2);

    try {
      new Transport({
        // eslint-disable-line
        emit: () => {},
        connectionPool: new ConnectionPool({ Connection }),
        serializer: new Serializer(),
        maxRetries: 3,
        requestTimeout: 30000,
        sniffInterval: false,
        sniffOnStart: false,
        compression: "deflate",
      });
      t.fail("Should throw");
    } catch (err) {
      t.ok(err instanceof ConfigurationError);
      t.equal((err as Error).message, "Invalid compression: 'deflate'");
    }
    await t.promise;
  });

  test("Should skip the compression for empty strings/null/undefined", async () => {
    const t = tap(9);

    function handler(req: IncomingMessage, res: ServerResponse) {
      t.equal(req.headers["content-encoding"], undefined);
      t.equal(req.headers["content-type"], undefined);
      res.end();
    }

    buildServer(handler, ({ port }, server) => {
      const pool = new ConnectionPool({ Connection });
      pool.addConnection(`http://localhost:${port}`);

      const transport = new Transport({
        emit: () => {},
        connectionPool: pool,
        serializer: new Serializer(),
        maxRetries: 3,
        compression: "gzip",
        requestTimeout: 30000,
        sniffInterval: false,
        sniffOnStart: false,
      });
      skipCompatibleCheck(transport);

      transport.request(
        {
          method: "DELETE",
          path: "/hello",
          body: "",
        },
        (err) => {
          t.error(err);
          transport.request(
            {
              method: "GET",
              path: "/hello",
              // @ts-expect-error -- test deliberately passes body: null
              body: null,
            },
            (err) => {
              t.error(err);
              transport.request(
                {
                  method: "GET",
                  path: "/hello",
                  body: undefined,
                },
                (err) => {
                  t.error(err);
                  server.stop();
                },
              );
            },
          );
        },
      );
    });
    await t.promise;
  });

  test("Retry a gzipped body", async () => {
    const t = tap(7);

    let count = 0;
    function handler(req: IncomingMessage, res: ServerResponse) {
      t.match(req.headers, {
        "content-type": "application/json",
        "content-encoding": "gzip",
      });
      let json = "";
      req
        .pipe(createGunzip())
        .on("data", (chunk: string | Buffer) => {
          json += chunk;
        })
        .on("error", (err: Error) => t.fail(err))
        .on("end", () => {
          t.same(JSON.parse(json), { you_know: "for search" });
          res.setHeader("Content-Type", "application/json;utf=8");
          if (count++ > 0) {
            res.end(JSON.stringify({ you_know: "for search" }));
          } else {
            setTimeout(() => {
              res.end(JSON.stringify({ you_know: "for search" }));
            }, 1000);
          }
        });
    }

    buildServer(handler, ({ port }, server) => {
      const pool = new ConnectionPool({ Connection });
      pool.addConnection(`http://localhost:${port}`);

      const transport = new Transport({
        emit: () => {},
        connectionPool: pool,
        serializer: new Serializer(),
        maxRetries: 3,
        requestTimeout: 250,
        sniffInterval: false,
        sniffOnStart: false,
      });
      skipCompatibleCheck(transport);

      transport.request(
        {
          method: "POST",
          path: "/hello",
          body: { you_know: "for search" },
        },
        {
          compression: "gzip",
        },
        (err, { body }) => {
          t.error(err);
          t.same(body, { you_know: "for search" });
          t.equal(count, 2);
          server.stop();
        },
      );
    });
    await t.promise;
  });
});

describe("Headers configuration", () => {
  test("Global option", async () => {
    const t = tap(3);

    function handler(req: IncomingMessage, res: ServerResponse) {
      t.match(req.headers, { "x-foo": "bar" });
      res.setHeader("Content-Type", "application/json;utf=8");
      res.end(JSON.stringify({ hello: "world" }));
    }

    buildServer(handler, ({ port }, server) => {
      const pool = new ConnectionPool({ Connection });
      pool.addConnection(`http://localhost:${port}`);

      const transport = new Transport({
        emit: () => {},
        connectionPool: pool,
        serializer: new Serializer(),
        maxRetries: 3,
        requestTimeout: 30000,
        sniffInterval: false,
        sniffOnStart: false,
        headers: {
          "x-foo": "bar",
        },
      });
      skipCompatibleCheck(transport);

      transport.request(
        {
          method: "GET",
          path: "/hello",
        },
        (err, { body }) => {
          t.error(err);
          t.same(body, { hello: "world" });
          server.stop();
        },
      );
    });
    await t.promise;
  });

  test("Global option and custom option", async () => {
    const t = tap(3);

    function handler(req: IncomingMessage, res: ServerResponse) {
      t.match(req.headers, {
        "x-foo": "bar",
        "x-baz": "faz",
      });
      res.setHeader("Content-Type", "application/json;utf=8");
      res.end(JSON.stringify({ hello: "world" }));
    }

    buildServer(handler, ({ port }, server) => {
      const pool = new ConnectionPool({ Connection });
      pool.addConnection(`http://localhost:${port}`);

      const transport = new Transport({
        emit: () => {},
        connectionPool: pool,
        serializer: new Serializer(),
        maxRetries: 3,
        requestTimeout: 30000,
        sniffInterval: false,
        sniffOnStart: false,
        headers: {
          "x-foo": "bar",
        },
      });
      skipCompatibleCheck(transport);

      transport.request(
        {
          method: "GET",
          path: "/hello",
        },
        {
          headers: { "x-baz": "faz" },
        },
        (err, { body }) => {
          t.error(err);
          t.same(body, { hello: "world" });
          server.stop();
        },
      );
    });
    await t.promise;
  });

  test("Custom options should override global option", async () => {
    const t = tap(3);

    function handler(req: IncomingMessage, res: ServerResponse) {
      t.match(req.headers, { "x-foo": "faz" });
      res.setHeader("Content-Type", "application/json;utf=8");
      res.end(JSON.stringify({ hello: "world" }));
    }

    buildServer(handler, ({ port }, server) => {
      const pool = new ConnectionPool({ Connection });
      pool.addConnection(`http://localhost:${port}`);

      const transport = new Transport({
        emit: () => {},
        connectionPool: pool,
        serializer: new Serializer(),
        maxRetries: 3,
        requestTimeout: 30000,
        sniffInterval: false,
        sniffOnStart: false,
        headers: {
          "x-foo": "bar",
        },
      });
      skipCompatibleCheck(transport);

      transport.request(
        {
          method: "GET",
          path: "/hello",
        },
        {
          headers: { "x-foo": "faz" },
        },
        (err, { body }) => {
          t.error(err);
          t.same(body, { hello: "world" });
          server.stop();
        },
      );
    });
    await t.promise;
  });
});

test("nodeFilter and nodeSelector", async () => {
  const t = tap(4);

  const pool = new ConnectionPool({ Connection: MockConnection });
  pool.addConnection("http://localhost:9200");

  const transport = new Transport({
    emit: () => {},
    connectionPool: pool,
    serializer: new Serializer(),
    maxRetries: 3,
    requestTimeout: 30000,
    sniffInterval: false,
    sniffOnStart: false,
    nodeFilter: () => {
      t.ok("called");
      return true;
    },
    nodeSelector: (conns) => {
      t.ok("called");
      return conns[0];
    },
  });
  skipCompatibleCheck(transport);

  transport.request(
    {
      method: "GET",
      path: "/hello",
    },
    (err, { body }) => {
      t.error(err);
      t.same(body, { hello: "world" });
    },
  );
  await t.promise;
});

describe("Should accept custom querystring in the optons object", () => {
  test("Options object", async () => {
    const t = tap(3);

    function handler(req: IncomingMessage, res: ServerResponse) {
      t.equal(req.url, "/hello?foo=bar");
      res.setHeader("Content-Type", "application/json;utf=8");
      res.end(JSON.stringify({ hello: "world" }));
    }

    buildServer(handler, ({ port }, server) => {
      const pool = new ConnectionPool({ Connection });
      pool.addConnection(`http://localhost:${port}`);

      const transport = new Transport({
        emit: () => {},
        connectionPool: pool,
        serializer: new Serializer(),
        maxRetries: 3,
        requestTimeout: 30000,
        sniffInterval: false,
        sniffOnStart: false,
      });
      skipCompatibleCheck(transport);

      transport.request(
        {
          method: "GET",
          path: "/hello",
        },
        {
          querystring: { foo: "bar" },
        },
        (err, { body }) => {
          t.error(err);
          t.same(body, { hello: "world" });
          server.stop();
        },
      );
    });
    await t.promise;
  });

  test("Options object and params", async () => {
    const t = tap(3);

    function handler(req: IncomingMessage, res: ServerResponse) {
      t.equal(req.url, "/hello?baz=faz&foo=bar");
      res.setHeader("Content-Type", "application/json;utf=8");
      res.end(JSON.stringify({ hello: "world" }));
    }

    buildServer(handler, ({ port }, server) => {
      const pool = new ConnectionPool({ Connection });
      pool.addConnection(`http://localhost:${port}`);

      const transport = new Transport({
        emit: () => {},
        connectionPool: pool,
        serializer: new Serializer(),
        maxRetries: 3,
        requestTimeout: 30000,
        sniffInterval: false,
        sniffOnStart: false,
      });
      skipCompatibleCheck(transport);

      transport.request(
        {
          method: "GET",
          path: "/hello",
          querystring: { baz: "faz" },
        },
        {
          querystring: { foo: "bar" },
        },
        (err, { body }) => {
          t.error(err);
          t.same(body, { hello: "world" });
          server.stop();
        },
      );
    });
    await t.promise;
  });
});

test("Should add an User-Agent header", async () => {
  const t = tap(2);

  const clientVersion = createRequire(__filename)("../../package.json").version;
  const userAgent = `opensearch-js/${clientVersion} (${os.platform()} ${os.release()}-${os.arch()}; Node.js ${
    process.version
  })`;

  function handler(req: IncomingMessage, res: ServerResponse) {
    t.match(req.headers, {
      "user-agent": userAgent,
    });
    res.setHeader("Content-Type", "application/json;utf=8");
    res.end(JSON.stringify({ hello: "world" }));
  }

  buildServer(handler, ({ port }, server) => {
    const pool = new ConnectionPool({ Connection });
    pool.addConnection(`http://localhost:${port}`);

    const transport = new Transport({
      emit: () => {},
      connectionPool: pool,
      serializer: new Serializer(),
      maxRetries: 3,
      requestTimeout: 30000,
      sniffInterval: false,
      sniffOnStart: false,
    });
    skipCompatibleCheck(transport);

    transport.request(
      {
        method: "GET",
        path: "/hello",
      },
      (err) => {
        t.error(err);
        server.stop();
      },
    );
  });
  await t.promise;
});

test("Should pass request params and options to generateRequestId", async () => {
  const t = tap(3);

  const pool = new ConnectionPool({ Connection: MockConnection });
  pool.addConnection("http://localhost:9200");

  const params = { method: "GET", path: "/hello" };
  const options = { context: { winter: "is coming" } };

  const transport = new Transport({
    emit: () => {},
    connectionPool: pool,
    serializer: new Serializer(),
    maxRetries: 3,
    requestTimeout: 30000,
    sniffInterval: false,
    sniffOnStart: false,
    generateRequestId: function (requestParams, requestOptions) {
      t.same(requestParams, params);
      t.same(requestOptions, options);
      return "id";
    },
  });
  skipCompatibleCheck(transport);

  transport.request(params, options, t.error);
  await t.promise;
});

describe("Secure json parsing", () => {
  test("__proto__ protection", async () => {
    const t = tap(2);

    function handler(req: IncomingMessage, res: ServerResponse) {
      res.setHeader("Content-Type", "application/json;utf=8");
      res.end('{"__proto__":{"a":1}}');
    }

    buildServer(handler, ({ port }, server) => {
      const pool = new ConnectionPool({ Connection });
      pool.addConnection(`http://localhost:${port}`);

      const transport = new Transport({
        emit: () => {},
        connectionPool: pool,
        serializer: new Serializer(),
        maxRetries: 3,
        requestTimeout: 30000,
        sniffInterval: false,
        sniffOnStart: false,
      });
      skipCompatibleCheck(transport);

      transport.request(
        {
          method: "GET",
          path: "/hello",
        },
        (err) => {
          t.ok(err instanceof DeserializationError);
          t.equal(err.message, "Object contains forbidden prototype property");
          server.stop();
        },
      );
    });
    await t.promise;
  });

  test("constructor protection", async () => {
    const t = tap(2);

    function handler(req: IncomingMessage, res: ServerResponse) {
      res.setHeader("Content-Type", "application/json;utf=8");
      res.end('{"constructor":{"prototype":{"bar":"baz"}}}');
    }

    buildServer(handler, ({ port }, server) => {
      const pool = new ConnectionPool({ Connection });
      pool.addConnection(`http://localhost:${port}`);

      const transport = new Transport({
        emit: () => {},
        connectionPool: pool,
        serializer: new Serializer(),
        maxRetries: 3,
        requestTimeout: 30000,
        sniffInterval: false,
        sniffOnStart: false,
      });
      skipCompatibleCheck(transport);

      transport.request(
        {
          method: "GET",
          path: "/hello",
        },
        (err) => {
          t.ok(err instanceof DeserializationError);
          t.equal(err.message, "Object contains forbidden prototype property");
          server.stop();
        },
      );
    });
    await t.promise;
  });
});

test("Lowercase headers utilty", async () => {
  const t = tap(4);

  const { lowerCaseHeaders } = Transport.internals;

  t.same(
    lowerCaseHeaders({
      Foo: "bar",
      Faz: "baz",
      "X-Hello": "world",
    }),
    {
      foo: "bar",
      faz: "baz",
      "x-hello": "world",
    },
  );

  t.same(
    lowerCaseHeaders({
      Foo: "bar",
      faz: "baz",
      "X-hello": "world",
    }),
    {
      foo: "bar",
      faz: "baz",
      "x-hello": "world",
    },
  );

  t.equal(lowerCaseHeaders(null), null);

  t.equal(lowerCaseHeaders(undefined), undefined);
  await t.promise;
});

test("The callback with a sync error should be called in the next tick - json", async () => {
  const t = tap(4);

  const pool = new ConnectionPool({ Connection });
  pool.addConnection("http://localhost:9200");

  const transport = new Transport({
    emit: () => {},
    connectionPool: pool,
    serializer: new Serializer(),
    maxRetries: 3,
    requestTimeout: 30000,
    sniffInterval: false,
    sniffOnStart: false,
  });
  skipCompatibleCheck(transport);

  const body: Record<string, unknown> = { a: true };
  body.o = body;

  const transportReturn = transport.request(
    {
      method: "POST",
      path: "/hello",
      body,
    },
    (err) => {
      t.ok(err instanceof SerializationError);
    },
  );

  t.type((transportReturn as unknown as Promise<unknown>).then, "function");
  t.type((transportReturn as unknown as Promise<unknown>).catch, "function");
  t.type(transportReturn.abort, "function");
  await t.promise;
});

test("The callback with a sync error should be called in the next tick - ndjson", async () => {
  const t = tap(4);

  const pool = new ConnectionPool({ Connection });
  pool.addConnection("http://localhost:9200");

  const transport = new Transport({
    emit: () => {},
    connectionPool: pool,
    serializer: new Serializer(),
    maxRetries: 3,
    requestTimeout: 30000,
    sniffInterval: false,
    sniffOnStart: false,
  });
  skipCompatibleCheck(transport);

  const field: Record<string, unknown> = { a: true };
  field.o = field;

  const transportReturn = transport.request(
    {
      method: "POST",
      path: "/hello",
      bulkBody: [field],
    },
    (err) => {
      t.ok(err instanceof SerializationError);
    },
  );

  t.type((transportReturn as unknown as Promise<unknown>).then, "function");
  t.type((transportReturn as unknown as Promise<unknown>).catch, "function");
  t.type(transportReturn.abort, "function");
  await t.promise;
});
