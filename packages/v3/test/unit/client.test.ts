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

import buffer from "node:buffer";
import type { IncomingMessage, ServerResponse } from "node:http";
import { URL } from "node:url";
import v8 from "node:v8";

import intoStream from "into-stream";
import { describe, expect, test } from "vitest";

// oxlint-disable-next-line import/default -- export = compiles to module.exports
import opensearch from "../../index.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import Connection from "../../lib/Connection.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import utils from "../utils/index.js";

const { ConnectionPool, Transport, errors, Client: ProductClient } = opensearch;
const { Client, buildServer, connection } = utils;
const { buildMockConnection } = connection;

function tap(planned: number) {
  expect.assertions(planned);
  let remaining = planned;
  let resolve: () => void;
  let reject: (err: unknown) => void;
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
    match(actual: unknown, expected: unknown) {
      check(() => expect(actual).toMatchObject(expected as Record<string, unknown>));
    },
    type(value: unknown, typeName: string) {
      check(() => expect(typeof value).toBe(typeName));
    },
    pass() {
      check(() => expect(true).toBe(true));
    },
    fail(message?: unknown) {
      const err =
        message instanceof Error ? message : new Error(message == null ? "fail" : String(message));
      reject(err);
      throw err;
    },
  };
}

type LooseClient = opensearch.Client & Record<string, any>;

describe("Configure host", () => {
  test("Single string", () => {
    const client = new Client({
      node: "http://localhost:9200",
    });
    const pool = client.connectionPool;
    expect(pool.connections.find((c) => c.id === "http://localhost:9200/")).toMatchObject({
      url: new URL("http://localhost:9200"),
      id: "http://localhost:9200/",
      ssl: null,
      deadCount: 0,
      resurrectTimeout: 0,
      roles: {
        data: true,
        ingest: true,
      },
    });
  });

  test("Array of strings", () => {
    const client = new Client({
      nodes: ["http://localhost:9200", "http://localhost:9201"],
    });
    const pool = client.connectionPool;
    expect(pool.connections.find((c) => c.id === "http://localhost:9200/")).toMatchObject({
      url: new URL("http://localhost:9200"),
      id: "http://localhost:9200/",
      ssl: null,
      deadCount: 0,
      resurrectTimeout: 0,
      roles: {
        data: true,
        ingest: true,
      },
    });
    expect(pool.connections.find((c) => c.id === "http://localhost:9201/")).toMatchObject({
      url: new URL("http://localhost:9201"),
      id: "http://localhost:9201/",
      ssl: null,
      deadCount: 0,
      resurrectTimeout: 0,
      roles: {
        data: true,
        ingest: true,
      },
    });
  });

  // TODO: modify node roles when master is not supported
  test("Single object with master role", () => {
    const client = new Client({
      node: {
        url: new URL("http://localhost:9200"),
        id: "node",
        roles: {
          master: true,
          data: false,
          ingest: false,
        },
        ssl: "ssl" as never,
      },
    });
    const pool = client.connectionPool;
    expect(pool.connections.find((c) => c.id === "node")).toMatchObject({
      url: new URL("http://localhost:9200"),
      id: "node",
      ssl: "ssl",
      deadCount: 0,
      resurrectTimeout: 0,
    });
    expect(pool.connections.find((c) => c.id === "node")!.roles).toEqual({
      master: true,
      data: false,
      ingest: false,
    });
  });

  test("Single object with cluster_manager role", () => {
    const client = new Client({
      node: {
        url: new URL("http://localhost:9200"),
        id: "node",
        roles: {
          cluster_manager: true,
          data: false,
          ingest: false,
        },
        ssl: "ssl" as never,
      },
    });
    const pool = client.connectionPool;
    expect(pool.connections.find((c) => c.id === "node")).toMatchObject({
      url: new URL("http://localhost:9200"),
      id: "node",
      ssl: "ssl",
      deadCount: 0,
      resurrectTimeout: 0,
    });
    expect(pool.connections.find((c) => c.id === "node")!.roles).toEqual({
      cluster_manager: true,
      data: false,
      ingest: false,
    });
  });

  // TODO: modify node roles when master is not supported
  test("Array of objects", () => {
    const client = new Client({
      nodes: [
        {
          url: new URL("http://localhost:9200"),
          id: "node1",
          roles: {
            master: true,
            data: false,
            ingest: false,
          },
          ssl: "ssl" as never,
        },
        {
          url: new URL("http://localhost:9200"),
          id: "node2",
          roles: {
            cluster_manager: false,
            data: true,
            ingest: false,
          },
          ssl: "ssl" as never,
        },
      ],
    });
    const pool = client.connectionPool;
    expect(pool.connections.find((c) => c.id === "node1")).toMatchObject({
      url: new URL("http://localhost:9200"),
      id: "node1",
      ssl: "ssl",
      deadCount: 0,
      resurrectTimeout: 0,
    });
    expect(pool.connections.find((c) => c.id === "node1")!.roles).toEqual({
      master: true,
      data: false,
      ingest: false,
    });
    expect(pool.connections.find((c) => c.id === "node2")).toMatchObject({
      url: new URL("http://localhost:9200"),
      id: "node2",
      ssl: "ssl",
      deadCount: 0,
      resurrectTimeout: 0,
    });
    expect(pool.connections.find((c) => c.id === "node2")!.roles).toEqual({
      cluster_manager: false,
      data: true,
      ingest: false,
    });
  });

  test("Custom headers", () => {
    const client = new Client({
      node: {
        url: new URL("http://localhost:9200"),
        headers: { "x-foo": "bar" },
        id: "node",
      },
    });
    const pool = client.connectionPool;
    expect(pool.connections.find((c) => c.id === "node")).toMatchObject({
      url: new URL("http://localhost:9200"),
      headers: { "x-foo": "bar" },
    });
  });

  test("Missing node conf", () => {
    expect(() => {
      new Client();
    }).toThrow(errors.ConfigurationError);
  });
});

describe("Authentication", () => {
  describe("Basic", () => {
    test("Node with basic auth data in the url", async () => {
      const t = tap(3);

      function handler(req: IncomingMessage, res: ServerResponse) {
        t.match(req.headers, {
          authorization: "Basic Zm9vOmJhcg==",
        });
        res.setHeader("Content-Type", "application/json;utf=8");
        res.end(JSON.stringify({ hello: "world" }));
      }

      buildServer(handler, ({ port }, server) => {
        const client = new Client({
          node: `http://foo:bar@localhost:${port}`,
        });

        client.info((err, { body }) => {
          t.error(err);
          t.same(body, { hello: "world" });
          server.stop();
        });
      });
      await t.promise;
    });

    test("Node with basic auth data in the url (array of nodes)", async () => {
      const t = tap(3);

      function handler(req: IncomingMessage, res: ServerResponse) {
        t.match(req.headers, {
          authorization: "Basic Zm9vOmJhcg==",
        });
        res.setHeader("Content-Type", "application/json;utf=8");
        res.end(JSON.stringify({ hello: "world" }));
      }

      buildServer(handler, ({ port }, server) => {
        const client = new Client({
          nodes: [`http://foo:bar@localhost:${port}`],
        });

        client.info((err, { body }) => {
          t.error(err);
          t.same(body, { hello: "world" });
          server.stop();
        });
      });
      await t.promise;
    });

    test("Node with basic auth data in the options", async () => {
      const t = tap(3);

      function handler(req: IncomingMessage, res: ServerResponse) {
        t.match(req.headers, {
          authorization: "Basic Zm9vOmJhcg==",
        });
        res.setHeader("Content-Type", "application/json;utf=8");
        res.end(JSON.stringify({ hello: "world" }));
      }

      buildServer(handler, ({ port }, server) => {
        const client = new Client({
          node: `http://localhost:${port}`,
          auth: {
            username: "foo",
            password: "bar",
          },
        });

        client.info((err, { body }) => {
          t.error(err);
          t.same(body, { hello: "world" });
          server.stop();
        });
      });
      await t.promise;
    });

    test("Custom basic authentication per request", async () => {
      const t = tap(6);

      let first = true;
      function handler(req: IncomingMessage, res: ServerResponse) {
        t.match(req.headers, {
          authorization: first ? "hello" : "Basic Zm9vOmJhcg==",
        });
        res.setHeader("Content-Type", "application/json;utf=8");
        res.end(JSON.stringify({ hello: "world" }));
      }

      buildServer(handler, ({ port }, server) => {
        const client = new Client({
          node: `http://foo:bar@localhost:${port}`,
        });

        client.info(
          {},
          {
            headers: {
              authorization: "hello",
            },
          },
          (err, { body }) => {
            t.error(err);
            t.same(body, { hello: "world" });
            first = false;

            client.info((err, { body }) => {
              t.error(err);
              t.same(body, { hello: "world" });
              server.stop();
            });
          },
        );
      });
      await t.promise;
    });

    test("Override default basic authentication per request", async () => {
      const t = tap(6);

      let first = true;
      function handler(req: IncomingMessage, res: ServerResponse) {
        t.match(req.headers, {
          authorization: first ? "hello" : "Basic Zm9vOmJhcg==",
        });
        res.setHeader("Content-Type", "application/json;utf=8");
        res.end(JSON.stringify({ hello: "world" }));
      }

      buildServer(handler, ({ port }, server) => {
        const client = new Client({
          node: `http://localhost:${port}`,
          auth: {
            username: "foo",
            password: "bar",
          },
        });

        client.info(
          {},
          {
            headers: {
              authorization: "hello",
            },
          },
          (err, { body }) => {
            t.error(err);
            t.same(body, { hello: "world" });
            first = false;

            client.info((err, { body }) => {
              t.error(err);
              t.same(body, { hello: "world" });
              server.stop();
            });
          },
        );
      });
      await t.promise;
    });
  });
});

test("Custom headers per request", async () => {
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
    const client = new Client({
      node: `http://foo:bar@localhost:${port}`,
    });

    client.info(
      {},
      {
        headers: {
          "x-foo": "bar",
          "x-baz": "faz",
        },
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

test("Client close", async () => {
  const t = tap(2);

  class MyConnectionPool extends ConnectionPool {
    empty(callback?: () => void) {
      t.ok("called");
      super.empty(callback);
    }
  }

  const client = new Client({
    node: "http://localhost:9200",
    ConnectionPool: MyConnectionPool,
  });

  client.close(() => t.pass());
  await t.promise;
});

test("Client close (promise)", async () => {
  const t = tap(2);

  class MyConnectionPool extends ConnectionPool {
    empty(callback?: () => void) {
      t.ok("called");
      super.empty(callback);
    }
  }

  const client = new Client({
    node: "http://localhost:9200",
    ConnectionPool: MyConnectionPool,
  });

  client.close().then(() => t.pass());
  await t.promise;
});

describe("Extend client APIs", () => {
  test("Extend a single method", async () => {
    const t = tap(5);

    const client = new Client({ node: "http://localhost:9200" }) as LooseClient;
    client.extend(
      "method",
      ({ makeRequest, result, ConfigurationError }: opensearch.ClientExtendsCallbackOptions) => {
        t.type(makeRequest, "function");
        // @ts-expect-error deliberately constructs without the required message
        t.ok(new ConfigurationError() instanceof Error);
        t.same(result, {
          body: null,
          statusCode: null,
          headers: null,
          warnings: null,
        });

        return (params: unknown, options: unknown) => {
          t.same(params, { you_know: "for search" });
          t.same(options, { winter: "is coming" });
        };
      },
    );

    client.method({ you_know: "for search" }, { winter: "is coming" });
    await t.promise;
  });

  test("Create a namespace and a method", async () => {
    const t = tap(5);

    const client = new Client({ node: "http://localhost:9200" }) as LooseClient;
    client.extend(
      "namespace.method",
      ({ makeRequest, result, ConfigurationError }: opensearch.ClientExtendsCallbackOptions) => {
        t.type(makeRequest, "function");
        // @ts-expect-error deliberately constructs without the required message
        t.ok(new ConfigurationError() instanceof Error);
        t.same(result, {
          body: null,
          statusCode: null,
          headers: null,
          warnings: null,
        });

        return (params: unknown, options: unknown) => {
          t.same(params, { you_know: "for search" });
          t.same(options, { winter: "is coming" });
        };
      },
    );

    client.namespace.method({ you_know: "for search" }, { winter: "is coming" });
    await t.promise;
  });

  test("Create a namespace and multiple methods", async () => {
    const t = tap(10);

    const client = new Client({ node: "http://localhost:9200" }) as LooseClient;
    client.extend(
      "namespace.method1",
      ({ makeRequest, result, ConfigurationError }: opensearch.ClientExtendsCallbackOptions) => {
        t.type(makeRequest, "function");
        // @ts-expect-error deliberately constructs without the required message
        t.ok(new ConfigurationError() instanceof Error);
        t.same(result, {
          body: null,
          statusCode: null,
          headers: null,
          warnings: null,
        });

        return (params: unknown, options: unknown) => {
          t.same(params, { you_know: "for search" });
          t.same(options, { winter: "is coming" });
        };
      },
    );

    client.extend(
      "namespace.method2",
      ({ makeRequest, result, ConfigurationError }: opensearch.ClientExtendsCallbackOptions) => {
        t.type(makeRequest, "function");
        // @ts-expect-error deliberately constructs without the required message
        t.ok(new ConfigurationError() instanceof Error);
        t.same(result, {
          body: null,
          statusCode: null,
          headers: null,
          warnings: null,
        });

        return (params: unknown, options: unknown) => {
          t.same(params, { you_know: "for search" });
          t.same(options, { winter: "is coming" });
        };
      },
    );

    client.namespace.method1({ you_know: "for search" }, { winter: "is coming" });
    client.namespace.method2({ you_know: "for search" }, { winter: "is coming" });
    await t.promise;
  });

  test("Cannot override an existing method", async () => {
    const t = tap(1);

    const client = new Client({ node: "http://localhost:9200" });
    try {
      client.extend("index", () => {});
      t.fail("Should throw");
    } catch (err) {
      t.equal((err as Error).message, 'The method "index" already exists');
    }
    await t.promise;
  });

  test("Cannot override an existing namespace and method", async () => {
    const t = tap(1);

    const client = new Client({ node: "http://localhost:9200" });
    try {
      client.extend("indices.delete", () => {});
      t.fail("Should throw");
    } catch (err) {
      t.equal((err as Error).message, 'The method "delete" already exists on namespace "indices"');
    }
    await t.promise;
  });

  test("Can override an existing method with { force: true }", async () => {
    const t = tap(1);

    const client = new Client({ node: "http://localhost:9200" });
    try {
      client.extend("index", { force: true }, () => t.pass());
    } catch {
      t.fail("Should not throw");
    }
    await t.promise;
  });

  test("Can override an existing namespace and method with { force: true }", async () => {
    const t = tap(1);

    const client = new Client({ node: "http://localhost:9200" });
    try {
      client.extend("indices.delete", { force: true }, () => t.pass());
    } catch {
      t.fail("Should not throw");
    }
    await t.promise;
  });

  test("Should call the transport.request method", async () => {
    const t = tap(2);

    class MyTransport extends Transport {
      override request(params: unknown, options?: unknown) {
        t.same(params, { you_know: "for search" });
        t.same(options, { winter: "is coming" });
        return undefined as never;
      }
    }

    const client = new Client({
      node: "http://localhost:9200",
      Transport: MyTransport,
    }) as LooseClient;
    client.extend("method", ({ makeRequest }: opensearch.ClientExtendsCallbackOptions) => {
      return (params: unknown, options: unknown) => makeRequest(params as never, options as never);
    });

    client.method({ you_know: "for search" }, { winter: "is coming" });
    await t.promise;
  });

  test("Should support callbacks", async () => {
    const t = tap(2);

    const client = new Client({ node: "http://localhost:9200" }) as LooseClient;
    client.extend("method", () => {
      return (_params: unknown, _options: unknown, callback: (err: null, res: unknown) => void) => {
        callback(null, { hello: "world" });
      };
    });

    client.method(
      { you_know: "for search" },
      { winter: "is coming" },
      (err: unknown, res: unknown) => {
        t.error(err);
        t.same(res, { hello: "world" });
      },
    );
    await t.promise;
  });

  test("Should support promises", async () => {
    const t = tap(1);

    const client = new Client({ node: "http://localhost:9200" }) as LooseClient;
    client.extend("method", () => {
      return () => {
        return new Promise((resolve) => {
          resolve({ hello: "world" });
        });
      };
    });

    client
      .method({ you_know: "for search" }, { winter: "is coming" })
      .then((res: unknown) => t.same(res, { hello: "world" }))
      .catch((err: unknown) => t.fail(err));
    await t.promise;
  });
});

describe("Opaque Id support", () => {
  test("No opaqueId", async () => {
    const t = tap(3);

    function handler(req: IncomingMessage, res: ServerResponse) {
      t.equal(req.headers["x-opaque-id"], undefined);
      res.setHeader("Content-Type", "application/json;utf=8");
      res.end(JSON.stringify({ hello: "world" }));
    }

    buildServer(handler, ({ port }, server) => {
      const client = new Client({
        node: `http://localhost:${port}`,
      });

      client.search(
        {
          index: "test",
          q: "foo:bar",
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

  test("No prefix", async () => {
    const t = tap(3);

    function handler(req: IncomingMessage, res: ServerResponse) {
      t.equal(req.headers["x-opaque-id"], "bar");
      res.setHeader("Content-Type", "application/json;utf=8");
      res.end(JSON.stringify({ hello: "world" }));
    }

    buildServer(handler, ({ port }, server) => {
      const client = new Client({
        node: `http://localhost:${port}`,
      });

      client.search(
        {
          index: "test",
          q: "foo:bar",
        },
        {
          opaqueId: "bar",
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

  test("With prefix", async () => {
    const t = tap(3);

    function handler(req: IncomingMessage, res: ServerResponse) {
      t.equal(req.headers["x-opaque-id"], "foo-bar");
      res.setHeader("Content-Type", "application/json;utf=8");
      res.end(JSON.stringify({ hello: "world" }));
    }

    buildServer(handler, ({ port }, server) => {
      const client = new Client({
        node: `http://localhost:${port}`,
        opaqueIdPrefix: "foo-",
      });

      client.search(
        {
          index: "test",
          q: "foo:bar",
        },
        {
          opaqueId: "bar",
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

test("Correctly handles the same header cased differently", async () => {
  const t = tap(4);

  function handler(req: IncomingMessage, res: ServerResponse) {
    t.equal(req.headers.authorization, "Basic foobar");
    t.equal(req.headers.foo, "baz");
    res.setHeader("Content-Type", "application/json;utf=8");
    res.end(JSON.stringify({ hello: "world" }));
  }

  buildServer(handler, ({ port }, server) => {
    const client = new Client({
      node: `http://localhost:${port}`,
      auth: {
        username: "hello",
        password: "world",
      },
      headers: {
        Authorization: "Basic foobar",
        Foo: "bar",
      },
    });

    client.search(
      {
        index: "test",
        q: "foo:bar",
      },
      {
        headers: {
          foo: "baz",
        },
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

test("Random selector", async () => {
  const t = tap(2);

  function handler(_req: IncomingMessage, res: ServerResponse) {
    res.setHeader("Content-Type", "application/json;utf=8");
    res.end(JSON.stringify({ hello: "world" }));
  }

  buildServer(handler, ({ port }, server) => {
    const client = new Client({
      node: `http://localhost:${port}`,
      nodeSelector: "random",
    });

    client.search(
      {
        index: "test",
        q: "foo:bar",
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

test("Disable keep alive agent", async () => {
  const t = tap(3);

  function handler(req: IncomingMessage, res: ServerResponse) {
    t.equal(req.headers.connection, "close");
    res.setHeader("Content-Type", "application/json;utf=8");
    res.end(JSON.stringify({ hello: "world" }));
  }

  buildServer(handler, ({ port }, server) => {
    const client = new Client({
      node: `http://localhost:${port}`,
      headers: { connection: "close" },
      agent: false,
    });

    client.search(
      {
        index: "test",
        q: "foo:bar",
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

test("name property as string", async () => {
  const t = tap(1);

  const client = new Client({
    node: "http://localhost:9200",
    name: "client-name",
  });

  t.equal(client.name, "client-name");
  await t.promise;
});

test("name property as symbol", async () => {
  const t = tap(1);

  const symbol = Symbol("client-name");
  const client = new Client({
    node: "http://localhost:9200",
    name: symbol,
  });

  t.equal(client.name, symbol);
  await t.promise;
});

// The nodejs http agent will try to wait for the whole
// body to arrive before closing the request, so this
// test might take some time.
test("Bad content length", async () => {
  const t = tap(3);

  let count = 0;
  function handler(_req: IncomingMessage, res: ServerResponse) {
    count += 1;
    const body = JSON.stringify({ hello: "world" });
    res.setHeader("Content-Type", "application/json;utf=8");
    res.setHeader("Content-Length", body.length + "");
    res.end(body.slice(0, -5));
  }

  buildServer(handler, ({ port }, server) => {
    const client = new Client({ node: `http://localhost:${port}`, maxRetries: 1 });
    client.info((err) => {
      t.ok(err instanceof errors.ConnectionError);
      t.equal((err as Error).message, "Response aborted while reading the body");
      t.equal(count, 2);
      server.stop();
    });
  });
  await t.promise;
}, 90_000);

test("Socket destryed while reading the body", async () => {
  const t = tap(3);

  let count = 0;
  function handler(_req: IncomingMessage, res: ServerResponse) {
    count += 1;
    const body = JSON.stringify({ hello: "world" });
    res.setHeader("Content-Type", "application/json;utf=8");
    res.setHeader("Content-Length", body.length + "");
    res.write(body.slice(0, -5));
    setTimeout(() => {
      res.socket?.destroy();
    }, 500);
  }

  buildServer(handler, ({ port }, server) => {
    const client = new Client({ node: `http://localhost:${port}`, maxRetries: 1 });
    client.info((err) => {
      t.ok(err instanceof errors.ConnectionError);
      t.equal((err as Error).message, "Response aborted while reading the body");
      t.equal(count, 2);
      server.stop();
    });
  });
  await t.promise;
});

test("Content length too big (buffer)", async () => {
  const t = tap(4);

  class MockConnection extends Connection {
    override request(
      _params: Connection.RequestOptions,
      callback: (err: Error | null, response: any) => void,
    ) {
      const stream = intoStream(JSON.stringify({ hello: "world" })) as any;
      stream.statusCode = 200;
      stream.headers = {
        "content-type": "application/json;utf=8",
        "content-encoding": "gzip",
        "content-length": buffer.constants.MAX_LENGTH + 10,
        connection: "keep-alive",
        date: new Date().toISOString(),
      };
      stream.on("close", () => t.pass());
      process.nextTick(callback, null, stream);
      return { abort() {} } as any;
    }
  }

  const client = new Client({ node: "http://localhost:9200", Connection: MockConnection });
  client.info((err, result) => {
    t.ok(err instanceof errors.RequestAbortedError);
    t.equal(
      (err as Error).message,
      `The content length (${buffer.constants.MAX_LENGTH + 10}) is bigger than the maximum allowed buffer (${buffer.constants.MAX_LENGTH})`,
    );
    t.equal(result.meta.attempts, 0);
  });
  await t.promise;
});

test("Content length too big (string)", async () => {
  const t = tap(4);

  class MockConnection extends Connection {
    override request(
      _params: Connection.RequestOptions,
      callback: (err: Error | null, response: any) => void,
    ) {
      const stream = intoStream(JSON.stringify({ hello: "world" })) as any;
      stream.statusCode = 200;
      stream.headers = {
        "content-type": "application/json;utf=8",
        "content-length": buffer.constants.MAX_STRING_LENGTH + 10,
        connection: "keep-alive",
        date: new Date().toISOString(),
      };
      stream.on("close", () => t.pass());
      process.nextTick(callback, null, stream);
      return { abort() {} } as any;
    }
  }

  const client = new Client({ node: "http://localhost:9200", Connection: MockConnection });
  client.info((err, result) => {
    t.ok(err instanceof errors.RequestAbortedError);
    t.equal(
      (err as Error).message,
      `The content length (${buffer.constants.MAX_STRING_LENGTH + 10}) is bigger than the maximum allowed string (${buffer.constants.MAX_STRING_LENGTH})`,
    );
    t.equal(result.meta.attempts, 0);
  });
  await t.promise;
});

test("Content length exceeds max heap limit", async () => {
  const t = tap(4);
  const percentage = 0.01;
  const HEAP_SIZE_LIMIT = v8.getHeapStatistics().heap_size_limit;
  const contentLength = Math.round(HEAP_SIZE_LIMIT * percentage + 1);
  const memoryCircuitBreaker = {
    enabled: true,
    maxPercentage: percentage,
  };

  class MockConnection extends Connection {
    override request(
      _params: Connection.RequestOptions,
      callback: (err: Error | null, response: any) => void,
    ) {
      const stream = intoStream(JSON.stringify({ hello: "world" })) as any;
      stream.statusCode = 200;
      stream.headers = {
        "content-type": "application/json;utf=8",
        "content-length": contentLength,
        connection: "keep-alive",
        date: new Date().toISOString(),
      };
      stream.on("close", () => t.pass());
      process.nextTick(callback, null, stream);
      return { abort() {} } as any;
    }
  }

  const client = new Client({
    node: "http://localhost:9200",
    Connection: MockConnection,
    memoryCircuitBreaker,
  });
  client.info((err, result) => {
    t.ok(err instanceof errors.RequestAbortedError);
    t.equal(
      (err as Error).message,
      `The content length (${contentLength}) is bigger than the maximum allowed heap memory limit.`,
    );
    t.equal(result.meta.attempts, 0);
  });
  await t.promise;
});

test("Prototype poisoning protection enabled by default", async () => {
  const t = tap(1);

  class MockConnection extends Connection {
    override request(
      _params: Connection.RequestOptions,
      callback: (err: Error | null, response: any) => void,
    ) {
      const stream = intoStream('{"__proto__":{"foo":"bar"}}') as any;
      stream.statusCode = 200;
      stream.headers = {
        "content-type": "application/json;utf=8",
        "content-length": "27",
        connection: "keep-alive",
        date: new Date().toISOString(),
      };
      process.nextTick(callback, null, stream);
      return { abort() {} } as any;
    }
  }

  const client = new Client({
    node: "http://localhost:9200",
    Connection: MockConnection,
  });

  client.info((err) => {
    t.ok(err instanceof errors.DeserializationError);
  });
  await t.promise;
});

test("Disable prototype poisoning protection", async () => {
  const t = tap(1);

  class MockConnection extends Connection {
    override request(
      _params: Connection.RequestOptions,
      callback: (err: Error | null, response: any) => void,
    ) {
      const stream = intoStream('{"__proto__":{"foo":"bar"}}') as any;
      stream.statusCode = 200;
      stream.headers = {
        "content-type": "application/json;utf=8",
        "content-length": "27",
        connection: "keep-alive",
        date: new Date().toISOString(),
      };
      process.nextTick(callback, null, stream);
      return { abort() {} } as any;
    }
  }

  const client = new Client({
    node: "http://localhost:9200",
    Connection: MockConnection,
    disablePrototypePoisoningProtection: true,
  });

  client.info((err) => {
    t.error(err);
  });
  await t.promise;
});

test("API compatibility header (json)", async () => {
  const t = tap(4);

  function handler(req: IncomingMessage, res: ServerResponse) {
    t.equal(req.headers.accept, "application/vnd.opensearch+json; compatible-with=7");
    t.equal(req.headers["content-type"], "application/vnd.opensearch+json; compatible-with=7");
    res.setHeader("Content-Type", "application/vnd.opensearch+json; compatible-with=7");
    res.end(JSON.stringify({ hello: "world" }));
  }

  buildServer(handler, ({ port }, server) => {
    process.env.OPENSEARCH_CLIENT_APIVERSIONING = "true";
    const client = new Client({
      node: `http://localhost:${port}`,
    });

    client.index({ index: "foo", body: {} }, (err, { body }) => {
      t.error(err);
      t.same(body, { hello: "world" });
      server.stop();
      delete process.env.OPENSEARCH_CLIENT_APIVERSIONING;
    });
  });
  await t.promise;
});

test("API compatibility header (x-ndjson)", async () => {
  const t = tap(4);

  function handler(req: IncomingMessage, res: ServerResponse) {
    t.equal(req.headers.accept, "application/vnd.opensearch+json; compatible-with=7");
    t.equal(req.headers["content-type"], "application/vnd.opensearch+x-ndjson; compatible-with=7");
    res.setHeader("Content-Type", "application/vnd.opensearch+json; compatible-with=7");
    res.end(JSON.stringify({ hello: "world" }));
  }

  buildServer(handler, ({ port }, server) => {
    process.env.OPENSEARCH_CLIENT_APIVERSIONING = "true";
    const client = new Client({
      node: `http://localhost:${port}`,
    });

    client.bulk({ index: "foo", body: [{}, {}] }, (err, { body }) => {
      t.error(err);
      t.same(body, { hello: "world" });
      server.stop();
      delete process.env.OPENSEARCH_CLIENT_APIVERSIONING;
    });
  });
  await t.promise;
});

test("Issue #253 with promises", async () => {
  const t = tap(1);

  const delay = () => new Promise((resolve) => setTimeout(resolve, 10));

  const MockConnection = buildMockConnection({
    onRequest() {
      return {
        statusCode: 200,
        headers: {},
        body: {},
      };
    },
  });

  class MyTransport extends Transport {
    override request(params: any, options: any = {}, callback?: any) {
      if (typeof options === "function") {
        callback = options;
        options = {};
      }

      if (typeof callback === "undefined") {
        return delay().then(() => super.request(params, options)) as never; // plain Promise, test omits abort()
      }

      delay().then(() => super.request(params, options, callback));
      return undefined as never;
    }
  }

  const client = new ProductClient({
    node: "http://localhost:9200",
    Transport: MyTransport,
    Connection: MockConnection,
  });

  try {
    await client.search({});
    t.pass();
  } catch (err) {
    t.fail(err);
  }
  await t.promise;
});

test("Issue #253 with callbacks", async () => {
  const t = tap(1);

  const delay = () => new Promise((resolve) => setTimeout(resolve, 10));

  const MockConnection = buildMockConnection({
    onRequest() {
      return {
        statusCode: 200,
        headers: {},
        body: {},
      };
    },
  });

  class MyTransport extends Transport {
    override request(params: any, options: any = {}, callback?: any) {
      if (typeof options === "function") {
        callback = options;
        options = {};
      }

      if (typeof callback === "undefined") {
        return delay().then(() => super.request(params, options)) as never; // plain Promise, test omits abort()
      }

      delay().then(() => super.request(params, options, callback));
      return undefined as never;
    }
  }

  const client = new ProductClient({
    node: "http://localhost:9200",
    Transport: MyTransport,
    Connection: MockConnection,
  });

  client.search({}, (err) => {
    t.error(err);
  });
  await t.promise;
});

// 3.10.0 ignores it. The TypeScript types reject it, so only JavaScript callers get here.
test("A string auth option is ignored", () => {
  const client = new Client({ node: "http://localhost:9200", auth: "user:pw" as never });
  expect(client.connectionPool.connections[0].headers).toEqual({});
});
