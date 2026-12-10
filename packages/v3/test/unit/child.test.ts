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

import type { IncomingMessage, ServerResponse } from "node:http";

import { describe, expect, test } from "vitest";

// oxlint-disable-next-line import/default -- export = compiles to module.exports
import opensearch from "../../index.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import utils from "../utils/index.js";

const { errors } = opensearch;
const {
  Client,
  buildServer,
  connection: { MockConnection },
} = utils;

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
    equal(actual: unknown, expected: unknown) {
      check(() => expect(actual).toBe(expected));
    },
    ok(value: unknown) {
      check(() => expect(value).toBeTruthy());
    },
    match(actual: unknown, expected: unknown) {
      check(() => expect(actual).toMatchObject(expected as Record<string, unknown>));
    },
    fail(message?: unknown) {
      const err =
        message instanceof Error ? message : new Error(message == null ? "fail" : String(message));
      reject(err);
      throw err;
    },
  };
}

test("Should create a child client (headers check)", async () => {
  const t = tap(4);

  let count = 0;
  function handler(req: IncomingMessage, res: ServerResponse) {
    if (count++ === 0) {
      t.match(req.headers, { "x-foo": "bar" });
    } else {
      t.match(req.headers, { "x-baz": "faz" });
    }
    res.setHeader("Content-Type", "application/json;utf=8");
    res.end(JSON.stringify({ hello: "world" }));
  }

  buildServer(handler, ({ port }, server) => {
    const client = new Client({
      node: `http://localhost:${port}`,
      headers: { "x-foo": "bar" },
    });
    const child = client.child({
      headers: { "x-baz": "faz" },
    });

    client.info((err) => {
      t.error(err);
      child.info((err) => {
        t.error(err);
        server.stop();
      });
    });
  });
  await t.promise;
});

test("Should create a child client (timeout check)", async () => {
  const t = tap(2);

  function handler(_req: IncomingMessage, res: ServerResponse) {
    setTimeout(() => {
      res.setHeader("Content-Type", "application/json;utf=8");
      res.end(JSON.stringify({ hello: "world" }));
    }, 50);
  }

  buildServer(handler, ({ port }, server) => {
    const client = new Client({ node: `http://localhost:${port}` });
    const child = client.child({ requestTimeout: 25, maxRetries: 0 });

    client.info((err) => {
      t.error(err);
      child.info((err) => {
        t.ok(err instanceof errors.TimeoutError);
        server.stop();
      });
    });
  });
  await t.promise;
});

describe("Client extensions", () => {
  test("One level", async () => {
    const t = tap(1);

    const client = new Client({ node: "http://localhost:9200" }) as opensearch.Client & {
      utility: { index: () => void };
    };
    client.extend("utility.index", () => {
      return () => t.ok("called");
    });

    const child = client.child() as typeof client;
    child.utility.index();
    await t.promise;
  });

  test("Two levels", async () => {
    const t = tap(2);

    const client = new Client({ node: "http://localhost:9200" }) as opensearch.Client & {
      utility: { index: () => void; search: () => void };
    };
    client.extend("utility.index", () => {
      return () => t.ok("called");
    });

    const child = client.child() as typeof client;
    child.extend("utility.search", () => {
      return () => t.ok("called");
    });

    const grandchild = child.child() as typeof client;
    grandchild.utility.index();
    grandchild.utility.search();
    await t.promise;
  });

  test("The child should not extend the parent", async () => {
    const t = tap(1);

    const client = new Client({ node: "http://localhost:9200" }) as opensearch.Client & {
      utility: { index: () => void };
    };
    const child = client.child() as typeof client;

    child.extend("utility.index", () => {
      return () => t.fail("Should not be called");
    });

    try {
      client.utility.index();
    } catch (err) {
      t.ok(err);
    }
    await t.promise;
  });
});

describe("Should share the event emitter", () => {
  test("One level", async () => {
    const t = tap(2);

    const client = new Client({
      node: "http://localhost:9200",
      Connection: MockConnection,
    });
    const child = client.child();

    client.on("response", (err) => {
      t.error(err);
    });

    child.info((err) => {
      t.error(err);
    });
    await t.promise;
  });

  test("Two levels", async () => {
    const t = tap(2);

    const client = new Client({
      node: "http://localhost:9200",
      Connection: MockConnection,
    });
    const child = client.child();
    const grandchild = child.child();

    client.on("response", (err) => {
      t.error(err);
    });

    grandchild.info((err) => {
      t.error(err);
    });
    await t.promise;
  });

  test("Child listener - one level", async () => {
    const t = tap(2);

    const client = new Client({
      node: "http://localhost:9200",
      Connection: MockConnection,
    });
    const child = client.child();

    child.on("response", (err) => {
      t.error(err);
    });

    child.info((err) => {
      t.error(err);
    });
    await t.promise;
  });

  test("Child listener - two levels", async () => {
    const t = tap(2);

    const client = new Client({
      node: "http://localhost:9200",
      Connection: MockConnection,
    });
    const child = client.child();
    const grandchild = child.child();

    child.on("response", (err) => {
      t.error(err);
    });

    grandchild.info((err) => {
      t.error(err);
    });
    await t.promise;
  });
});

test("Should create a child client (generateRequestId check)", async () => {
  const t = tap(6);

  function generateRequestId1() {
    let id = 0;
    return () => `trace-1-${id++}`;
  }

  function generateRequestId2() {
    let id = 0;
    return () => `trace-2-${id++}`;
  }

  const client = new Client({
    node: "http://localhost:9200",
    Connection: MockConnection,
    generateRequestId: generateRequestId1(),
  });
  const child = client.child({
    Connection: MockConnection,
    generateRequestId: generateRequestId2(),
  });

  let count = 0;
  client.on("request", (err, { meta }) => {
    t.error(err);
    t.equal(meta.request.id, count++ === 0 ? "trace-1-0" : "trace-2-0");
  });

  client.info((err) => {
    t.error(err);
    child.info(t.error);
  });
  await t.promise;
});

test("Should create a child client (name check)", async () => {
  const t = tap(8);

  const client = new Client({
    node: "http://localhost:9200",
    Connection: MockConnection,
    name: "parent",
  });
  const child = client.child({
    Connection: MockConnection,
    name: "child",
  });

  t.equal(client.name, "parent");
  t.equal(child.name, "child");

  let count = 0;
  client.on("request", (err, { meta }) => {
    t.error(err);
    t.equal(meta.name, count++ === 0 ? "parent" : "child");
  });

  client.info((err) => {
    t.error(err);
    child.info(t.error);
  });
  await t.promise;
});

test("Should create a child client (auth check)", async () => {
  const t = tap(4);

  function handler(req: IncomingMessage, res: ServerResponse) {
    t.match(req.headers, { authorization: "Basic Zm9vOmJhcg==" });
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
    const child = client.child({
      // @ts-expect-error deliberately omits password to test auth merging
      auth: {
        username: "foobar",
      },
    });

    client.info((err) => {
      t.error(err);
      child.info((err) => {
        t.error(err);
        server.stop();
      });
    });
  });
  await t.promise;
});
