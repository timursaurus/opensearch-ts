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

/* oxlint-disable vitest/expect-expect, vitest/no-conditional-expect -- tap helper plus upstream asserts inside handlers */

import { expect, test, onTestFinished } from "vitest";
import FakeTimers from "@sinonjs/fake-timers";

// oxlint-disable-next-line import/default -- export = compiles to module.exports
import opensearch from "../../../index.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import utils from "../../utils/index.js";

const { errors } = opensearch;
const { Client, connection } = utils;

type WithDocuments = { documents: unknown[] };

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
    match(actual: unknown, expected: Record<string, unknown>) {
      check(() => expect(actual).toMatchObject(expected));
    },
    type(value: unknown, typeName: string) {
      check(() => expect(typeof value).toBe(typeName));
    },
    not(actual: unknown, expected: unknown) {
      check(() => expect(actual).not.toBe(expected));
    },
    pass(_message?: string) {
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

test("Basic", async () => {
  const MockConnection = connection.buildMockConnection({
    onRequest() {
      return {
        body: {
          responses: [
            {
              status: 200,
              hits: {
                hits: [
                  { _source: { one: "one" } },
                  { _source: { two: "two" } },
                  { _source: { three: "three" } },
                ],
              },
            },
          ],
        },
      };
    },
  });

  const client = new Client({
    node: "http://localhost:9200",
    Connection: MockConnection,
  });

  const m = client.helpers.msearch({ operations: 1 });

  const result = await m.search({ index: "test" }, { query: { match: { foo: "bar" } } });

  expect(result.body).toEqual({
    status: 200,
    hits: {
      hits: [
        { _source: { one: "one" } },
        { _source: { two: "two" } },
        { _source: { three: "three" } },
      ],
    },
  });

  expect((result as typeof result & WithDocuments).documents).toEqual([
    { one: "one" },
    { two: "two" },
    { three: "three" },
  ]);

  onTestFinished(() => m.stop());
});

test("Multiple searches (inside async iterator)", async () => {
  const t = tap(6);
  const MockConnection = connection.buildMockConnection({
    onRequest() {
      return {
        body: {
          responses: [
            {
              status: 200,
              hits: {
                hits: [
                  { _source: { one: "one" } },
                  { _source: { two: "two" } },
                  { _source: { three: "three" } },
                ],
              },
            },
            {
              status: 200,
              hits: {
                hits: [
                  { _source: { four: "four" } },
                  { _source: { five: "five" } },
                  { _source: { six: "six" } },
                ],
              },
            },
          ],
        },
      };
    },
  });

  const client = new Client({
    node: "http://localhost:9200",
    Connection: MockConnection,
  });

  const m = client.helpers.msearch({ operations: 2 });

  m.search({ index: "test" }, { query: { match: { foo: "bar" } } }, (err, result) => {
    t.error(err);
    t.same(result.body, {
      status: 200,
      hits: {
        hits: [
          { _source: { one: "one" } },
          { _source: { two: "two" } },
          { _source: { three: "three" } },
        ],
      },
    });

    t.same((result as typeof result & WithDocuments).documents, [
      { one: "one" },
      { two: "two" },
      { three: "three" },
    ]);
  });

  m.search({ index: "test" }, { query: { match: { foo: "bar" } } }, (err, result) => {
    t.error(err);
    t.same(result.body, {
      status: 200,
      hits: {
        hits: [
          { _source: { four: "four" } },
          { _source: { five: "five" } },
          { _source: { six: "six" } },
        ],
      },
    });

    t.same((result as typeof result & WithDocuments).documents, [
      { four: "four" },
      { five: "five" },
      { six: "six" },
    ]);
  });

  onTestFinished(() => m.stop());

  await t.promise;
});

test("Multiple searches (async iterator exits)", async () => {
  const t = tap(6);
  const MockConnection = connection.buildMockConnection({
    onRequest() {
      return {
        body: {
          responses: [
            {
              status: 200,
              hits: {
                hits: [
                  { _source: { one: "one" } },
                  { _source: { two: "two" } },
                  { _source: { three: "three" } },
                ],
              },
            },
            {
              status: 200,
              hits: {
                hits: [
                  { _source: { four: "four" } },
                  { _source: { five: "five" } },
                  { _source: { six: "six" } },
                ],
              },
            },
          ],
        },
      };
    },
  });

  const client = new Client({
    node: "http://localhost:9200",
    Connection: MockConnection,
  });

  const m = client.helpers.msearch();

  m.search({ index: "test" }, { query: {} }, (err, result) => {
    t.error(err);
    t.same(result.body, {
      status: 200,
      hits: {
        hits: [
          { _source: { one: "one" } },
          { _source: { two: "two" } },
          { _source: { three: "three" } },
        ],
      },
    });

    t.same((result as typeof result & WithDocuments).documents, [
      { one: "one" },
      { two: "two" },
      { three: "three" },
    ]);
  });

  m.search({ index: "test" }, { query: { match: { foo: "bar" } } }, (err, result) => {
    t.error(err);
    t.same(result.body, {
      status: 200,
      hits: {
        hits: [
          { _source: { four: "four" } },
          { _source: { five: "five" } },
          { _source: { six: "six" } },
        ],
      },
    });

    t.same((result as typeof result & WithDocuments).documents, [
      { four: "four" },
      { five: "five" },
      { six: "six" },
    ]);
  });

  setImmediate(() => m.stop());

  await t.promise;
});

test("Stop a msearch processor (promises)", async () => {
  const MockConnection = connection.buildMockConnection({
    onRequest() {
      return {} as { body: unknown };
    },
  });

  const client = new Client({
    node: "http://localhost:9200",
    Connection: MockConnection,
  });

  const m = client.helpers.msearch({ operations: 1 });

  m.stop();

  try {
    await m.search({ index: "test" }, { query: { match: { foo: "bar" } } });
  } catch (err) {
    expect((err as Error).message).toBe("The msearch processor has been stopped");
  }

  onTestFinished(() => m.stop());
});

test("Stop a msearch processor (callbacks)", async () => {
  const t = tap(1);
  const MockConnection = connection.buildMockConnection({
    onRequest() {
      return {} as { body: unknown };
    },
  });

  const client = new Client({
    node: "http://localhost:9200",
    Connection: MockConnection,
  });

  const m = client.helpers.msearch();

  m.stop();

  m.search({ index: "test" }, { query: { match: { foo: "bar" } } }, (err) => {
    t.equal(err.message, "The msearch processor has been stopped");
  });

  await t.promise;
});

test("Bad header", async () => {
  const t = tap(2);
  const MockConnection = connection.buildMockConnection({
    onRequest() {
      return {} as { body: unknown };
    },
  });

  const client = new Client({
    node: "http://localhost:9200",
    Connection: MockConnection,
  });

  const m = client.helpers.msearch();

  // @ts-expect-error -- deliberately passes null to test the invalid header check
  m.search(null, { query: { match: { foo: "bar" } } }, (err) => {
    t.equal(err.message, "The header should be an object");
  });

  // @ts-expect-error -- deliberately passes null to test the invalid header check
  m.search(null, { query: { match: { foo: "bar" } } }).catch((err) => {
    t.equal(err.message, "The header should be an object");
  });

  onTestFinished(() => m.stop());

  await t.promise;
});

test("Bad body", async () => {
  const t = tap(2);
  const MockConnection = connection.buildMockConnection({
    onRequest() {
      return {} as { body: unknown };
    },
  });

  const client = new Client({
    node: "http://localhost:9200",
    Connection: MockConnection,
  });

  const m = client.helpers.msearch();

  // @ts-expect-error -- deliberately passes null to test the invalid body check
  m.search({ index: "test" }, null, (err) => {
    t.equal(err.message, "The body should be an object");
  });

  // @ts-expect-error -- deliberately passes null to test the invalid body check
  m.search({ index: "test" }, null).catch((err) => {
    t.equal(err.message, "The body should be an object");
  });

  onTestFinished(() => m.stop());

  await t.promise;
});

test("Retry on 429", async () => {
  let count = 0;
  const MockConnection = connection.buildMockConnection({
    onRequest() {
      if (count++ === 0) {
        return {
          body: {
            responses: [
              {
                status: 429,
                error: {},
              },
            ],
          },
        };
      } else {
        return {
          body: {
            responses: [
              {
                status: 200,
                hits: {
                  hits: [
                    { _source: { one: "one" } },
                    { _source: { two: "two" } },
                    { _source: { three: "three" } },
                  ],
                },
              },
            ],
          },
        };
      }
    },
  });

  const client = new Client({
    node: "http://localhost:9200",
    Connection: MockConnection,
  });

  const m = client.helpers.msearch({ operations: 1, wait: 10 });

  const result = await m.search({ index: "test" }, { query: { match: { foo: "bar" } } });

  expect(result.body).toEqual({
    status: 200,
    hits: {
      hits: [
        { _source: { one: "one" } },
        { _source: { two: "two" } },
        { _source: { three: "three" } },
      ],
    },
  });

  expect((result as typeof result & WithDocuments).documents).toEqual([
    { one: "one" },
    { two: "two" },
    { three: "three" },
  ]);

  onTestFinished(() => m.stop());
});

test("Single search errors", async () => {
  const MockConnection = connection.buildMockConnection({
    onRequest() {
      return {
        body: {
          responses: [
            {
              status: 400,
              error: { foo: "bar" },
            },
          ],
        },
      };
    },
  });

  const client = new Client({
    node: "http://localhost:9200",
    Connection: MockConnection,
  });

  const m = client.helpers.msearch({ operations: 1 });

  try {
    await m.search({ index: "test" }, { query: { match: { foo: "bar" } } });
  } catch (err) {
    expect(err instanceof errors.ResponseError).toBeTruthy();
  }

  onTestFinished(() => m.stop());
});

test("Entire msearch fails", async () => {
  const t = tap(4);
  const MockConnection = connection.buildMockConnection({
    onRequest() {
      return {
        statusCode: 500,
        body: {
          status: 500,
          error: { foo: "bar" },
        },
      };
    },
  });

  const client = new Client({
    node: "http://localhost:9200",
    Connection: MockConnection,
  });

  const m = client.helpers.msearch({ operations: 1 });

  m.search({ index: "test" }, { query: {} }, (err, result) => {
    t.ok(err instanceof errors.ResponseError);
    t.same((result as typeof result & WithDocuments).documents, []);
  });

  m.search({ index: "test" }, { query: {} }, (err, result) => {
    t.ok(err instanceof errors.ResponseError);
    t.same((result as typeof result & WithDocuments).documents, []);
  });

  onTestFinished(() => m.stop());

  await t.promise;
});

test("Resolves the msearch helper", async () => {
  const t = tap(1);
  const MockConnection = connection.buildMockConnection({
    onRequest() {
      return {} as { body: unknown };
    },
  });

  const client = new Client({
    node: "http://localhost:9200",
    Connection: MockConnection,
  });

  const m = client.helpers.msearch();

  m.stop();

  m.then(
    () => t.pass("called"),
    () => t.fail("Should not fail"),
  );

  m.catch(() => t.fail("Should not fail"));

  await t.promise;
});

test("Stop the msearch helper with an error", async () => {
  const t = tap(3);
  const MockConnection = connection.buildMockConnection({
    onRequest() {
      return {} as { body: unknown };
    },
  });

  const client = new Client({
    node: "http://localhost:9200",
    Connection: MockConnection,
  });

  const m = client.helpers.msearch();

  m.stop(new Error("kaboom"));

  m.then(
    () => t.fail("Should fail"),
    (err) => t.equal(err.message, "kaboom"),
  );

  m.catch((err) => t.equal(err.message, "kaboom"));

  m.search({ index: "test" }, { query: {} }, (err) => {
    t.equal(err.message, "kaboom");
  });

  await t.promise;
});

test("Multiple searches (concurrency = 1)", async () => {
  const t = tap(6);
  const MockConnection = connection.buildMockConnection({
    onRequest() {
      return {
        body: {
          responses: [
            {
              status: 200,
              hits: {
                hits: [
                  { _source: { one: "one" } },
                  { _source: { two: "two" } },
                  { _source: { three: "three" } },
                ],
              },
            },
          ],
        },
      };
    },
  });

  const client = new Client({
    node: "http://localhost:9200",
    Connection: MockConnection,
  });

  const m = client.helpers.msearch({ operations: 1, concurrency: 1 });

  m.search({ index: "test" }, { query: {} }, (err, result) => {
    t.error(err);
    t.same(result.body, {
      status: 200,
      hits: {
        hits: [
          { _source: { one: "one" } },
          { _source: { two: "two" } },
          { _source: { three: "three" } },
        ],
      },
    });

    t.same((result as typeof result & WithDocuments).documents, [
      { one: "one" },
      { two: "two" },
      { three: "three" },
    ]);
  });

  m.search({ index: "test" }, { query: {} }, (err, result) => {
    t.error(err);
    t.same(result.body, {
      status: 200,
      hits: {
        hits: [
          { _source: { one: "one" } },
          { _source: { two: "two" } },
          { _source: { three: "three" } },
        ],
      },
    });

    t.same((result as typeof result & WithDocuments).documents, [
      { one: "one" },
      { two: "two" },
      { three: "three" },
    ]);
  });

  onTestFinished(() => m.stop());

  await t.promise;
});

test("Flush interval", async () => {
  const t = tap(4);
  const clock = FakeTimers.install({ toFake: ["setTimeout", "clearTimeout"] });
  onTestFinished(() => clock.uninstall());

  const MockConnection = connection.buildMockConnection({
    onRequest() {
      return {
        body: {
          responses: [
            {
              status: 200,
              hits: {
                hits: [
                  { _source: { one: "one" } },
                  { _source: { two: "two" } },
                  { _source: { three: "three" } },
                ],
              },
            },
            {
              status: 200,
              hits: {
                hits: [
                  { _source: { four: "four" } },
                  { _source: { five: "five" } },
                  { _source: { six: "six" } },
                ],
              },
            },
          ],
        },
      };
    },
  });

  const client = new Client({
    node: "http://localhost:9200",
    Connection: MockConnection,
  });

  const m = client.helpers.msearch();

  m.search({ index: "test" }, { query: { match: { foo: "bar" } } }, (err, result) => {
    t.error(err);
    t.equal((result as typeof result & WithDocuments).documents.length, 3);
  });

  m.search({ index: "test" }, { query: { match: { foo: "bar" } } }, (err, result) => {
    t.error(err);
    t.equal((result as typeof result & WithDocuments).documents.length, 3);
  });

  setImmediate(clock.next);

  onTestFinished(() => m.stop());

  await t.promise;
});

test("Flush interval - early stop", async () => {
  const t = tap(3);
  const MockConnection = connection.buildMockConnection({
    onRequest() {
      return {
        body: {
          responses: [
            {
              status: 200,
              hits: {
                hits: [
                  { _source: { one: "one" } },
                  { _source: { two: "two" } },
                  { _source: { three: "three" } },
                ],
              },
            },
          ],
        },
      };
    },
  });

  const client = new Client({
    node: "http://localhost:9200",
    Connection: MockConnection,
  });

  const m = client.helpers.msearch();

  m.search({ index: "test" }, { query: { match: { foo: "bar" } } }, (err, result) => {
    t.error(err);
    t.equal((result as typeof result & WithDocuments).documents.length, 3);
  });

  setImmediate(() => {
    m.search({ index: "test" }, { query: { match: { foo: "bar" } } }, (err) => {
      t.ok(err instanceof errors.ConfigurationError);
    });
  });

  m.stop();

  await t.promise;
});

test("Stop should resolve the helper", async () => {
  const t = tap(1);
  const MockConnection = connection.buildMockConnection({
    onRequest() {
      return {
        body: {
          responses: [],
        },
      };
    },
  });

  const client = new Client({
    node: "http://localhost:9200",
    Connection: MockConnection,
  });

  const m = client.helpers.msearch();
  setImmediate(m.stop);

  m.then(() => t.pass("Called")).catch(() => t.fail("Should not fail"));

  await t.promise;
});

test("Stop should resolve the helper (error)", async () => {
  const t = tap(3);
  const MockConnection = connection.buildMockConnection({
    onRequest() {
      return {
        body: {
          responses: [],
        },
      };
    },
  });

  const client = new Client({
    node: "http://localhost:9200",
    Connection: MockConnection,
  });

  const m = client.helpers.msearch();
  setImmediate(m.stop, new Error("kaboom"));

  m.then(() => t.fail("Should not fail")).catch((err) => t.equal(err.message, "kaboom"));

  m.catch((err) => t.equal(err.message, "kaboom"));

  m.then(
    () => t.fail("Should not fail"),
    (err) => t.equal(err.message, "kaboom"),
  );

  await t.promise;
});

test("Should use req options", async () => {
  expect.assertions(1);

  const MockConnection = connection.buildMockConnection({
    onRequest(params) {
      expect(params.headers).toMatchObject({
        foo: "bar",
      });

      return {
        body: {
          responses: [
            {
              status: 200,
              hits: { hits: [] },
            },
          ],
        },
      };
    },
  });

  const client = new Client({
    node: "http://localhost:9200",
    Connection: MockConnection,
  });

  const m = client.helpers.msearch(
    { operations: 1 },
    {
      headers: {
        foo: "bar",
      },
    },
  );

  await m.search({ index: "test" }, { query: { match: { foo: "bar" } } });

  onTestFinished(() => m.stop());
});
