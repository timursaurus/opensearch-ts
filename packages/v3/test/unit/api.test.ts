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

import { expect, test } from "vitest";

// oxlint-disable-next-line import/default -- export = compiles to module.exports
import opensearch from "../../index.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import utils from "../utils/index.js";

const { errors } = opensearch;
const { Client, buildServer } = utils;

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

test("Basic (callback)", async () => {
  const t = tap(2);

  function handler(_req: unknown, res: import("node:http").ServerResponse) {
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

test("Basic (promises)", async () => {
  const t = tap(1);

  function handler(_req: unknown, res: import("node:http").ServerResponse) {
    res.setHeader("Content-Type", "application/json;utf=8");
    res.end(JSON.stringify({ hello: "world" }));
  }

  buildServer(handler, ({ port }, server) => {
    const client = new Client({
      node: `http://localhost:${port}`,
    });

    client
      .search({
        index: "test",
        q: "foo:bar",
      })
      .then(({ body }) => {
        t.same(body, { hello: "world" });
        server.stop();
      })
      .catch(t.fail);
  });
  await t.promise;
});

test("Error (callback)", async () => {
  const t = tap(1);

  function handler(_req: unknown, res: import("node:http").ServerResponse) {
    res.statusCode = 500;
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
      (err) => {
        t.ok(err);
        server.stop();
      },
    );
  });
  await t.promise;
});

test("Error (promises)", async () => {
  const t = tap(1);

  function handler(_req: unknown, res: import("node:http").ServerResponse) {
    res.statusCode = 500;
    res.setHeader("Content-Type", "application/json;utf=8");
    res.end(JSON.stringify({ hello: "world" }));
  }

  buildServer(handler, ({ port }, server) => {
    const client = new Client({
      node: `http://localhost:${port}`,
    });

    client
      .search({
        index: "test",
        q: "foo:bar",
      })
      .then(() => t.fail())
      .catch((err) => {
        t.ok(err);
        server.stop();
      });
  });
  await t.promise;
});

test("Finally method (promises)", async () => {
  const t = tap(1);

  function handler(_req: unknown, res: import("node:http").ServerResponse) {
    res.setHeader("Content-Type", "application/json;utf=8");
    res.end(JSON.stringify({ hello: "world" }));
  }

  buildServer(handler, ({ port }, server) => {
    const client = new Client({
      node: `http://localhost:${port}`,
    });

    const request = client.search({
      index: "test",
      q: "foo:bar",
    });

    t.type(request.finally, "function");

    request.finally(() => {
      server.stop();
    });
  });
  await t.promise;
});

test("Abort method (callback)", async () => {
  const t = tap(3);

  function handler(_req: unknown, res: import("node:http").ServerResponse) {
    res.setHeader("Content-Type", "application/json;utf=8");
    res.end(JSON.stringify({ hello: "world" }));
  }

  buildServer(handler, ({ port }, server) => {
    const client = new Client({
      node: `http://localhost:${port}`,
    });

    const request = client.search(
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

    t.type(request.abort, "function");
  });
  await t.promise;
});

test("Abort method (promises)", async () => {
  const t = tap(2);

  function handler(_req: unknown, res: import("node:http").ServerResponse) {
    res.setHeader("Content-Type", "application/json;utf=8");
    res.end(JSON.stringify({ hello: "world" }));
  }

  buildServer(handler, ({ port }, server) => {
    const client = new Client({
      node: `http://localhost:${port}`,
    });

    const request = client.search({
      index: "test",
      q: "foo:bar",
    });

    request
      .then(({ body }) => {
        t.same(body, { hello: "world" });
        server.stop();
      })
      .catch(t.fail);

    t.type(request.abort, "function");
  });
  await t.promise;
});

test("Basic (options and callback)", async () => {
  const t = tap(2);

  function handler(_req: unknown, res: import("node:http").ServerResponse) {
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
        requestTimeout: 10000,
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

test("Basic (options and promises)", async () => {
  const t = tap(1);

  function handler(_req: unknown, res: import("node:http").ServerResponse) {
    res.setHeader("Content-Type", "application/json;utf=8");
    res.end(JSON.stringify({ hello: "world" }));
  }

  buildServer(handler, ({ port }, server) => {
    const client = new Client({
      node: `http://localhost:${port}`,
    });

    client
      .search(
        {
          index: "test",
          q: "foo:bar",
        },
        {
          requestTimeout: 10000,
        },
      )
      .then(({ body }) => {
        t.same(body, { hello: "world" });
        server.stop();
      })
      .catch(t.fail);
  });
  await t.promise;
});

test("If the API uses the same key for both url and query parameter, the url should win", async () => {
  const t = tap(2);

  function handler(
    req: import("node:http").IncomingMessage,
    res: import("node:http").ServerResponse,
  ) {
    t.equal(req.url, "/index/_bulk");
    res.setHeader("Content-Type", "application/json;utf=8");
    res.end(JSON.stringify({ hello: "world" }));
  }

  buildServer(handler, ({ port }, server) => {
    const client = new Client({
      node: `http://localhost:${port}`,
    });

    // bulk has two `type` parameters
    client.bulk(
      {
        index: "index",
        body: [],
      },
      (err) => {
        t.error(err);
        server.stop();
      },
    );
  });
  await t.promise;
});

test("ConfigurationError (callback)", async () => {
  const t = tap(1);

  const client = new Client({
    node: "http://localhost:9200",
  });

  client.index(
    // @ts-expect-error deliberately omits required `index` to test the ConfigurationError
    {
      body: { foo: "bar" },
    },
    (err) => {
      t.ok(err instanceof errors.ConfigurationError);
    },
  );
  await t.promise;
});

test("ConfigurationError (promises)", async () => {
  const t = tap(1);

  const client = new Client({
    node: "http://localhost:9200",
  });

  client
    // @ts-expect-error deliberately omits required `index` to test the ConfigurationError
    .index({ body: { foo: "bar" } })
    .then(() => t.fail())
    .catch((err) => {
      t.ok(err instanceof errors.ConfigurationError);
    });
  await t.promise;
});

test("The callback with a sync error should be called in the next tick", async () => {
  const t = tap(4);

  const client = new Client({
    node: "http://localhost:9200",
  });

  // @ts-expect-error deliberately omits required `index` to test the ConfigurationError
  const transportReturn = client.index({ body: { foo: "bar" } }, (err) => {
    t.ok(err instanceof errors.ConfigurationError);
  });

  t.type(transportReturn.then, "function");
  t.type(transportReturn.catch, "function");
  t.type(transportReturn.abort, "function");
  await t.promise;
});
