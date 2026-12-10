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
    same(actual: unknown, expected: unknown) {
      check(() => expect(actual).toEqual(expected));
    },
    ok(value: unknown) {
      check(() => expect(value).toBeTruthy());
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

test("async await (search)", async () => {
  const t = tap(1);

  function handler(_req: unknown, res: import("node:http").ServerResponse) {
    res.setHeader("Content-Type", "application/json;utf=8");
    res.end(JSON.stringify({ hello: "world" }));
  }

  buildServer(handler, async ({ port }, server) => {
    const client = new Client({
      node: `http://localhost:${port}`,
    });

    try {
      const { body } = await client.search({
        index: "test",
        q: "foo:bar",
      });
      t.same(body, { hello: "world" });
    } catch (err) {
      t.fail(err);
    }
    server.stop();
  });
  await t.promise;
});

test("async await (index)", async () => {
  const t = tap(1);

  function handler(_req: unknown, res: import("node:http").ServerResponse) {
    res.setHeader("Content-Type", "application/json;utf=8");
    res.end(JSON.stringify({ hello: "world" }));
  }

  buildServer(handler, async ({ port }, server) => {
    const client = new Client({
      node: `http://localhost:${port}`,
    });

    try {
      await client.index({
        index: "test",
        body: { foo: "bar" },
      });
      t.pass();
    } catch (err) {
      t.fail(err);
    }
    server.stop();
  });
  await t.promise;
});

test("async await (ConfigurationError)", async () => {
  const t = tap(1);

  const client = new Client({
    node: "http://localhost:9200",
  });

  try {
    // @ts-expect-error deliberately omits required `index` to test the ConfigurationError
    await client.index({ body: { foo: "bar" } });
    t.fail("Should throw");
  } catch (err) {
    t.ok(err instanceof errors.ConfigurationError);
  }
  await t.promise;
});
