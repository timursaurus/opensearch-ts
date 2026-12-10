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

import { expect, test, describe, onTestFinished } from "vitest";
import { createReadStream } from "node:fs";
import { join } from "node:path";
import type { IncomingMessage, ServerResponse } from "node:http";
import FakeTimers from "@sinonjs/fake-timers";
// @ts-expect-error -- split2 ships no type declarations and @types/split2 is not installed
import split from "split2";

// oxlint-disable-next-line import/default -- export = compiles to module.exports
import opensearch from "../../../index.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import utils from "../../utils/index.js";

const { errors } = opensearch;
const { Client, buildServer, connection } = utils;

type StartedServer = Exclude<Awaited<ReturnType<typeof buildServer>>, void>;

const dataset = [
  { user: "jon", age: 23 },
  { user: "arya", age: 18 },
  { user: "tyrion", age: 39 },
];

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

describe("bulk index", () => {
  describe("datasource as array", () => {
    test("Should perform a bulk request", async () => {
      let count = 0;
      const MockConnection = connection.buildMockConnection({
        onRequest(params) {
          expect(params.path).toBe("/_bulk");
          expect(params.headers).toMatchObject({
            "content-type": "application/x-ndjson",
          });
          const [action, payload] = (params.body as string).split("\n");
          expect(JSON.parse(action)).toEqual({ index: { _index: "test" } });
          expect(JSON.parse(payload)).toEqual(dataset[count++]);
          return { body: { errors: false, items: [{}] } };
        },
      });

      const client = new Client({
        node: "http://localhost:9200",
        Connection: MockConnection,
      });
      const result = await client.helpers.bulk({
        datasource: dataset.slice(),
        flushBytes: 1,
        concurrency: 1,
        onDocument() {
          return {
            index: { _index: "test" },
          };
        },
        onDrop() {
          expect.fail("This should never be called");
        },
      });

      expect(typeof result.time).toBe("number");
      expect(typeof result.bytes).toBe("number");
      expect(result).toMatchObject({
        total: 3,
        successful: 3,
        retry: 0,
        failed: 0,
        aborted: false,
      });
    });

    test("Should perform a bulk request (with concurrency)", async () => {
      let count = 0;
      const MockConnection = connection.buildMockConnection({
        onRequest(params) {
          expect(params.path).toBe("/_bulk");
          expect(params.headers).toMatchObject({ "content-type": "application/x-ndjson" });
          const [action, payload] = (params.body as string).split("\n");
          expect(JSON.parse(action)).toEqual({ index: { _index: "test" } });
          expect(JSON.parse(payload)).toEqual(dataset[count++]);
          return { body: { errors: false, items: [{}] } };
        },
      });

      const client = new Client({
        node: "http://localhost:9200",
        Connection: MockConnection,
        enableMetaHeader: false,
      });
      const result = await client.helpers.bulk({
        datasource: dataset.slice(),
        flushBytes: 1,
        concurrency: 3,
        onDocument() {
          return {
            index: { _index: "test" },
          };
        },
        onDrop() {
          expect.fail("This should never be called");
        },
      });

      expect(typeof result.time).toBe("number");
      expect(typeof result.bytes).toBe("number");
      expect(result).toMatchObject({
        total: 3,
        successful: 3,
        retry: 0,
        failed: 0,
        aborted: false,
      });
    });

    test("Should perform a bulk request (high flush size)", async () => {
      const MockConnection = connection.buildMockConnection({
        onRequest(params) {
          expect(params.path).toBe("/_bulk");
          expect(params.headers).toMatchObject({ "content-type": "application/x-ndjson" });
          expect((params.body as string).split("\n").filter(Boolean).length).toBe(6);
          return { body: { errors: false, items: new Array(3).fill({}) } };
        },
      });

      const client = new Client({
        node: "http://localhost:9200",
        Connection: MockConnection,
      });
      const result = await client.helpers.bulk({
        datasource: dataset.slice(),
        flushBytes: 5000000,
        concurrency: 1,
        onDocument() {
          return {
            index: { _index: "test" },
          };
        },
        onDrop() {
          expect.fail("This should never be called");
        },
      });

      expect(typeof result.time).toBe("number");
      expect(typeof result.bytes).toBe("number");
      expect(result).toMatchObject({
        total: 3,
        successful: 3,
        retry: 0,
        failed: 0,
        aborted: false,
      });
    });

    test("refreshOnCompletion", async () => {
      let count = 0;
      const MockConnection = connection.buildMockConnection({
        onRequest(params) {
          if (params.method === "GET") {
            expect(params.path).toBe("/_all/_refresh");
            return { body: { acknowledged: true } };
          } else {
            expect(params.path).toBe("/_bulk");
            expect(params.headers).toMatchObject({ "content-type": "application/x-ndjson" });
            const [action, payload] = (params.body as string).split("\n");
            expect(JSON.parse(action)).toEqual({ index: { _index: "test" } });
            expect(JSON.parse(payload)).toEqual(dataset[count++]);
            return { body: { errors: false, items: [{}] } };
          }
        },
      });

      const client = new Client({
        node: "http://localhost:9200",
        Connection: MockConnection,
      });
      const result = await client.helpers.bulk({
        datasource: dataset.slice(),
        flushBytes: 1,
        concurrency: 1,
        refreshOnCompletion: true,
        onDocument() {
          return {
            index: { _index: "test" },
          };
        },
      });

      expect(typeof result.time).toBe("number");
      expect(typeof result.bytes).toBe("number");
      expect(result).toMatchObject({
        total: 3,
        successful: 3,
        retry: 0,
        failed: 0,
        aborted: false,
      });
    });

    test("refreshOnCompletion custom index", async () => {
      let count = 0;
      const MockConnection = connection.buildMockConnection({
        onRequest(params) {
          if (params.method === "GET") {
            expect(params.path).toBe("/test/_refresh");
            return { body: { acknowledged: true } };
          } else {
            expect(params.path).toBe("/_bulk");
            expect(params.headers).toMatchObject({ "content-type": "application/x-ndjson" });
            const [action, payload] = (params.body as string).split("\n");
            expect(JSON.parse(action)).toEqual({ index: { _index: "test" } });
            expect(JSON.parse(payload)).toEqual(dataset[count++]);
            return { body: { errors: false, items: [{}] } };
          }
        },
      });

      const client = new Client({
        node: "http://localhost:9200",
        Connection: MockConnection,
      });
      const result = await client.helpers.bulk({
        datasource: dataset.slice(),
        flushBytes: 1,
        concurrency: 1,
        refreshOnCompletion: "test",
        onDocument() {
          return {
            index: { _index: "test" },
          };
        },
      });

      expect(typeof result.time).toBe("number");
      expect(typeof result.bytes).toBe("number");
      expect(result).toMatchObject({
        total: 3,
        successful: 3,
        retry: 0,
        failed: 0,
        aborted: false,
      });
    });

    test("Should perform a bulk request (custom action)", async () => {
      let count = 0;
      const MockConnection = connection.buildMockConnection({
        onRequest(params) {
          expect(params.path).toBe("/_bulk");
          expect(params.headers).toMatchObject({ "content-type": "application/x-ndjson" });
          const [action, payload] = (params.body as string).split("\n");
          expect(JSON.parse(action)).toEqual({ index: { _index: "test", _id: count } });
          expect(JSON.parse(payload)).toEqual(dataset[count++]);
          return { body: { errors: false, items: [{}] } };
        },
      });

      const client = new Client({
        node: "http://localhost:9200",
        Connection: MockConnection,
      });
      let id = 0;
      const result = await client.helpers.bulk({
        datasource: dataset.slice(),
        flushBytes: 1,
        concurrency: 1,
        onDocument() {
          return {
            index: {
              _index: "test",
              _id: id++,
            },
          };
        },
        onDrop() {
          expect.fail("This should never be called");
        },
      });

      expect(typeof result.time).toBe("number");
      expect(typeof result.bytes).toBe("number");
      expect(result).toMatchObject({
        total: 3,
        successful: 3,
        retry: 0,
        failed: 0,
        aborted: false,
      });
    });

    test("Should perform a bulk request (retry)", async () => {
      async function handler(req: IncomingMessage, res: ServerResponse) {
        expect(req.url).toBe("/_bulk");
        expect(req.headers).toMatchObject({ "content-type": "application/x-ndjson" });

        let body = "";
        req.setEncoding("utf8");
        for await (const chunk of req) {
          body += chunk;
        }
        const [, payload] = body.split("\n");

        res.setHeader("content-type", "application/json");

        if (JSON.parse(payload).user === "arya") {
          res.end(
            JSON.stringify({
              took: 0,
              errors: true,
              items: [
                {
                  index: {
                    status: 429,
                  },
                },
              ],
            }),
          );
        } else {
          res.end(
            JSON.stringify({
              took: 0,
              errors: false,
              items: [{}],
            }),
          );
        }
      }

      const [{ port }, server] = (await buildServer(handler)) as StartedServer;
      const client = new Client({ node: `http://localhost:${port}` });
      const result = await client.helpers.bulk({
        datasource: dataset.slice(),
        flushBytes: 1,
        concurrency: 1,
        wait: 10,
        retries: 1,
        onDocument() {
          return {
            index: { _index: "test" },
          };
        },
        onDrop(doc) {
          expect(doc).toEqual({
            status: 429,
            error: null,
            operation: { index: { _index: "test" } },
            document: { user: "arya", age: 18 },
            retried: true,
          });
        },
      });

      expect(typeof result.time).toBe("number");
      expect(typeof result.bytes).toBe("number");
      expect(result).toMatchObject({
        total: 3,
        successful: 2,
        retry: 2,
        failed: 1,
        aborted: false,
      });
      server.stop();
    });

    test("Should perform a bulk request (retry a single document from batch)", async () => {
      function handler(req: IncomingMessage, res: ServerResponse) {
        res.setHeader("content-type", "application/json");
        res.end(
          JSON.stringify({
            took: 0,
            errors: true,
            items: [
              { index: { status: 200 } },
              { index: { status: 429 } },
              { index: { status: 200 } },
            ],
          }),
        );
      }

      const [{ port }, server] = (await buildServer(handler)) as StartedServer;
      const client = new Client({ node: `http://localhost:${port}` });
      const result = await client.helpers.bulk({
        datasource: dataset.slice(),
        concurrency: 1,
        wait: 10,
        retries: 0,
        onDocument() {
          return {
            index: { _index: "test" },
          };
        },
        onDrop(doc) {
          expect(doc).toEqual({
            status: 429,
            error: null,
            operation: { index: { _index: "test" } },
            document: { user: "arya", age: 18 },
            retried: false,
          });
        },
      });

      expect(typeof result.time).toBe("number");
      expect(typeof result.bytes).toBe("number");
      expect(result).toMatchObject({
        total: 3,
        successful: 2,
        retry: 0,
        failed: 1,
        aborted: false,
      });
      server.stop();
    });

    test("Should perform a bulk request (failure)", async () => {
      async function handler(req: IncomingMessage, res: ServerResponse) {
        expect(req.url).toBe("/_bulk");
        expect(req.headers).toMatchObject({ "content-type": "application/x-ndjson" });

        let body = "";
        req.setEncoding("utf8");
        for await (const chunk of req) {
          body += chunk;
        }
        const [, payload] = body.split("\n");

        res.setHeader("content-type", "application/json");

        if (JSON.parse(payload).user === "arya") {
          res.end(
            JSON.stringify({
              took: 0,
              errors: true,
              items: [
                {
                  index: {
                    status: 400,
                    error: { something: "went wrong" },
                  },
                },
              ],
            }),
          );
        } else {
          res.end(
            JSON.stringify({
              took: 0,
              errors: false,
              items: [{}],
            }),
          );
        }
      }

      const [{ port }, server] = (await buildServer(handler)) as StartedServer;
      const client = new Client({ node: `http://localhost:${port}` });
      const result = await client.helpers.bulk({
        datasource: dataset.slice(),
        flushBytes: 1,
        concurrency: 1,
        wait: 10,
        onDocument() {
          return {
            index: { _index: "test" },
          };
        },
        onDrop(doc) {
          expect(doc).toEqual({
            status: 400,
            error: { something: "went wrong" },
            operation: { index: { _index: "test" } },
            document: { user: "arya", age: 18 },
            retried: false,
          });
        },
      });

      expect(typeof result.time).toBe("number");
      expect(typeof result.bytes).toBe("number");
      expect(result).toMatchObject({
        total: 3,
        successful: 2,
        retry: 0,
        failed: 1,
        aborted: false,
      });
      server.stop();
    });

    test("Server error", async () => {
      const MockConnection = connection.buildMockConnection({
        onRequest() {
          return {
            statusCode: 500,
            body: { somothing: "went wrong" },
          };
        },
      });

      const client = new Client({
        node: "http://localhost:9200",
        Connection: MockConnection,
      });
      const b = client.helpers.bulk({
        datasource: dataset.slice(),
        flushBytes: 1,
        concurrency: 1,
        onDocument() {
          return {
            index: { _index: "test" },
          };
        },
        onDrop() {
          expect.fail("This should never be called");
        },
      });

      try {
        await b;
        expect.fail("Should throw");
      } catch (err) {
        expect(err instanceof errors.ResponseError).toBeTruthy();
      }
    });

    test("Server error (high flush size, to trigger the finish error)", async () => {
      const MockConnection = connection.buildMockConnection({
        onRequest() {
          return {
            statusCode: 500,
            body: { somothing: "went wrong" },
          };
        },
      });

      const client = new Client({
        node: "http://localhost:9200",
        Connection: MockConnection,
      });
      const b = client.helpers.bulk({
        datasource: dataset.slice(),
        flushBytes: 5000000,
        concurrency: 1,
        onDocument() {
          return {
            index: { _index: "test" },
          };
        },
        onDrop() {
          expect.fail("This should never be called");
        },
      });

      try {
        await b;
        expect.fail("Should throw");
      } catch (err) {
        expect(err instanceof errors.ResponseError).toBeTruthy();
      }
    });

    test("Should abort a bulk request", async () => {
      async function handler(req: IncomingMessage, res: ServerResponse) {
        expect(req.url).toBe("/_bulk");
        expect(req.headers).toMatchObject({ "content-type": "application/x-ndjson" });

        let body = "";
        req.setEncoding("utf8");
        for await (const chunk of req) {
          body += chunk;
        }
        const [, payload] = body.split("\n");

        res.setHeader("content-type", "application/json");

        if (JSON.parse(payload).user === "arya") {
          res.end(
            JSON.stringify({
              took: 0,
              errors: true,
              items: [
                {
                  index: {
                    status: 400,
                    error: { something: "went wrong" },
                  },
                },
              ],
            }),
          );
        } else {
          res.end(
            JSON.stringify({
              took: 0,
              errors: false,
              items: [{}],
            }),
          );
        }
      }

      const [{ port }, server] = (await buildServer(handler)) as StartedServer;
      const client = new Client({ node: `http://localhost:${port}` });
      const b = client.helpers.bulk({
        datasource: dataset.slice(),
        flushBytes: 1,
        concurrency: 1,
        wait: 10,
        onDocument() {
          return {
            index: { _index: "test" },
          };
        },
        onDrop() {
          b.abort();
        },
      });

      const result = await b;
      expect(typeof result.time).toBe("number");
      expect(typeof result.bytes).toBe("number");
      expect(result).toMatchObject({
        total: 2,
        successful: 1,
        retry: 0,
        failed: 1,
        aborted: true,
      });
      server.stop();
    });

    test("Invalid operation", async () => {
      const t = tap(2);
      const MockConnection = connection.buildMockConnection({
        onRequest() {
          return { body: { errors: false, items: [{}] } };
        },
      });

      const client = new Client({
        node: "http://localhost:9200",
        Connection: MockConnection,
      });
      client.helpers
        .bulk({
          datasource: dataset.slice(),
          flushBytes: 1,
          concurrency: 1,
          // @ts-expect-error -- deliberately returns an invalid action to trigger ConfigurationError
          onDocument() {
            return {
              foo: { _index: "test" },
            };
          },
        })
        .catch((err) => {
          t.ok(err instanceof errors.ConfigurationError);
          t.equal(err.message, "Bulk helper invalid action: 'foo'");
        });

      await t.promise;
    });

    test("Should use payload returned by `onDocument`", async () => {
      let count = 0;
      const updatedAt = "1970-01-01T12:00:00.000Z";
      const MockConnection = connection.buildMockConnection({
        onRequest(params) {
          expect(params.path).toBe("/_bulk");
          expect(params.headers).toMatchObject({
            "content-type": "application/x-ndjson",
          });
          const [action, payload] = (params.body as string).split("\n");
          expect(JSON.parse(action)).toEqual({ index: { _index: "test" } });
          expect(JSON.parse(payload)).toEqual({ ...dataset[count++], updatedAt });
          return { body: { errors: false, items: [{}] } };
        },
      });

      const client = new Client({
        node: "http://localhost:9200",
        Connection: MockConnection,
      });
      const result = await client.helpers.bulk({
        datasource: dataset.slice(),
        flushBytes: 1,
        concurrency: 1,
        onDocument(doc) {
          return [
            {
              index: {
                _index: "test",
              },
            },
            { ...doc, updatedAt },
          ];
        },
        onDrop() {
          expect.fail("This should never be called");
        },
      });

      expect(typeof result.time).toBe("number");
      expect(typeof result.bytes).toBe("number");
      expect(result).toMatchObject({
        total: 3,
        successful: 3,
        retry: 0,
        failed: 0,
        aborted: false,
      });
    });
  });

  describe("datasource as stream", () => {
    test("Should perform a bulk request", async () => {
      let count = 0;
      const MockConnection = connection.buildMockConnection({
        onRequest(params) {
          expect(params.path).toBe("/_bulk");
          expect(params.headers).toMatchObject({ "content-type": "application/x-ndjson" });
          const [action, payload] = (params.body as string).split("\n");
          expect(JSON.parse(action)).toEqual({ index: { _index: "test", _id: count } });
          expect(JSON.parse(payload)).toEqual(dataset[count++]);
          return { body: { errors: false, items: [{}] } };
        },
      });

      const client = new Client({
        node: "http://localhost:9200",
        Connection: MockConnection,
      });
      const stream = createReadStream(
        join(__dirname, "..", "..", "..", "..", "..", "fixtures", "small-dataset.ndjson"),
        "utf8",
      );

      let id = 0;
      const result = await client.helpers.bulk({
        datasource: stream.pipe(split()),
        flushBytes: 1,
        concurrency: 1,
        onDocument() {
          return {
            index: {
              _index: "test",
              _id: id++,
            },
          };
        },
        onDrop() {
          expect.fail("This should never be called");
        },
      });

      expect(typeof result.time).toBe("number");
      expect(typeof result.bytes).toBe("number");
      expect(result).toMatchObject({
        total: 3,
        successful: 3,
        retry: 0,
        failed: 0,
        aborted: false,
      });
    });
  });

  describe("datasource as async generator", () => {
    test("Should perform a bulk request", async () => {
      let count = 0;
      const MockConnection = connection.buildMockConnection({
        onRequest(params) {
          expect(params.path).toBe("/_bulk");
          expect(params.headers).toMatchObject({ "content-type": "application/x-ndjson" });
          const [action, payload] = (params.body as string).split("\n");
          expect(JSON.parse(action)).toEqual({ index: { _index: "test" } });
          expect(JSON.parse(payload)).toEqual(dataset[count++]);
          return { body: { errors: false, items: [{}] } };
        },
      });

      const client = new Client({
        node: "http://localhost:9200",
        Connection: MockConnection,
      });

      async function* generator() {
        const data = dataset.slice();
        for (const doc of data) {
          yield doc;
        }
      }

      const result = await client.helpers.bulk({
        datasource: generator(),
        flushBytes: 1,
        concurrency: 1,
        onDocument() {
          return {
            index: { _index: "test" },
          };
        },
        onDrop() {
          expect.fail("This should never be called");
        },
      });

      expect(typeof result.time).toBe("number");
      expect(typeof result.bytes).toBe("number");
      expect(result).toMatchObject({
        total: 3,
        successful: 3,
        retry: 0,
        failed: 0,
        aborted: false,
      });
    });
  });
});

describe("bulk create", () => {
  test("Should perform a bulk request", async () => {
    let count = 0;
    const MockConnection = connection.buildMockConnection({
      onRequest(params) {
        expect(params.path).toBe("/_bulk");
        expect(params.headers).toMatchObject({ "content-type": "application/x-ndjson" });
        const [action, payload] = (params.body as string).split("\n");
        expect(JSON.parse(action)).toEqual({ create: { _index: "test", _id: count } });
        expect(JSON.parse(payload)).toEqual(dataset[count++]);
        return { body: { errors: false, items: [{}] } };
      },
    });

    const client = new Client({
      node: "http://localhost:9200",
      Connection: MockConnection,
    });
    let id = 0;
    const result = await client.helpers.bulk({
      datasource: dataset.slice(),
      flushBytes: 1,
      concurrency: 1,
      onDocument() {
        return {
          create: {
            _index: "test",
            _id: id++,
          },
        };
      },
      onDrop() {
        expect.fail("This should never be called");
      },
    });

    expect(typeof result.time).toBe("number");
    expect(typeof result.bytes).toBe("number");
    expect(result).toMatchObject({
      total: 3,
      successful: 3,
      retry: 0,
      failed: 0,
      aborted: false,
    });
  });

  test("Should perform a bulk request", async () => {
    let count = 0;
    const updatedAt = "1970-01-01T12:00:00.000Z";
    const MockConnection = connection.buildMockConnection({
      onRequest(params) {
        expect(params.path).toBe("/_bulk");
        expect(params.headers).toMatchObject({ "content-type": "application/x-ndjson" });
        const [action, payload] = (params.body as string).split("\n");
        expect(JSON.parse(action)).toEqual({ create: { _index: "test", _id: count } });
        expect(JSON.parse(payload)).toEqual({ ...dataset[count++], updatedAt });
        return { body: { errors: false, items: [{}] } };
      },
    });

    const client = new Client({
      node: "http://localhost:9200",
      Connection: MockConnection,
    });
    let id = 0;
    const result = await client.helpers.bulk({
      datasource: dataset.slice(),
      flushBytes: 1,
      concurrency: 1,
      onDocument(doc) {
        return [
          {
            create: {
              _index: "test",
              _id: id++,
            },
          },
          { ...doc, updatedAt },
        ];
      },
      onDrop() {
        expect.fail("This should never be called");
      },
    });

    expect(typeof result.time).toBe("number");
    expect(typeof result.bytes).toBe("number");
    expect(result).toMatchObject({
      total: 3,
      successful: 3,
      retry: 0,
      failed: 0,
      aborted: false,
    });
  });
});

describe("bulk update", () => {
  test("Should perform a bulk request", async () => {
    let count = 0;
    const MockConnection = connection.buildMockConnection({
      onRequest(params) {
        expect(params.path).toBe("/_bulk");
        expect(params.headers).toMatchObject({ "content-type": "application/x-ndjson" });
        const [action, payload] = (params.body as string).split("\n");
        expect(JSON.parse(action)).toEqual({ update: { _index: "test", _id: count } });
        expect(JSON.parse(payload)).toEqual({ doc: dataset[count++], doc_as_upsert: true });
        return { body: { errors: false, items: [{}] } };
      },
    });

    const client = new Client({
      node: "http://localhost:9200",
      Connection: MockConnection,
    });
    let id = 0;
    const result = await client.helpers.bulk({
      datasource: dataset.slice(),
      flushBytes: 1,
      concurrency: 1,
      onDocument() {
        return [
          {
            update: {
              _index: "test",
              _id: id++,
            },
          },
          {
            doc_as_upsert: true,
          },
        ];
      },
      onDrop() {
        expect.fail("This should never be called");
      },
    });

    expect(typeof result.time).toBe("number");
    expect(typeof result.bytes).toBe("number");
    expect(result).toMatchObject({
      total: 3,
      successful: 3,
      retry: 0,
      failed: 0,
      aborted: false,
    });
  });

  test("Should perform a bulk request dataset as string)", async () => {
    let count = 0;
    const MockConnection = connection.buildMockConnection({
      onRequest(params) {
        expect(params.path).toBe("/_bulk");
        expect(params.headers).toMatchObject({ "content-type": "application/x-ndjson" });
        const [action, payload] = (params.body as string).split("\n");
        expect(JSON.parse(action)).toEqual({ update: { _index: "test", _id: count } });
        expect(JSON.parse(payload)).toEqual({ doc: dataset[count++] });
        return { body: { errors: false, items: [{}] } };
      },
    });

    const client = new Client({
      node: "http://localhost:9200",
      Connection: MockConnection,
    });
    let id = 0;
    const result = await client.helpers.bulk({
      datasource: dataset.map((d) => JSON.stringify(d)),
      flushBytes: 1,
      concurrency: 1,
      // @ts-expect-error -- deliberately returns an update action without its doc payload
      onDocument() {
        return [
          {
            update: {
              _index: "test",
              _id: id++,
            },
          },
        ];
      },
      onDrop() {
        expect.fail("This should never be called");
      },
    });

    expect(typeof result.time).toBe("number");
    expect(typeof result.bytes).toBe("number");
    expect(result).toMatchObject({
      total: 3,
      successful: 3,
      retry: 0,
      failed: 0,
      aborted: false,
    });
  });

  test("Should track the number of noop results", async () => {
    let count = 0;
    const MockConnection = connection.buildMockConnection({
      onRequest(params) {
        expect(params.path).toBe("/_bulk");
        expect(params.headers).toMatchObject({ "content-type": "application/x-ndjson" });
        const [action, payload] = (params.body as string).split("\n");
        expect(JSON.parse(action)).toEqual({ update: { _index: "test", _id: count } });
        expect(JSON.parse(payload)).toEqual({ doc: dataset[count++], doc_as_upsert: true });
        return { body: { errors: false, items: [{ update: { result: "noop" } }] } };
      },
    });

    const client = new Client({
      node: "http://localhost:9200",
      Connection: MockConnection,
    });
    let id = 0;
    const result = await client.helpers.bulk({
      datasource: dataset.slice(),
      flushBytes: 1,
      concurrency: 1,
      onDocument() {
        return [
          {
            update: {
              _index: "test",
              _id: id++,
            },
          },
          {
            doc_as_upsert: true,
          },
        ];
      },
      onDrop() {
        expect.fail("This should never be called");
      },
    });

    expect(typeof result.time).toBe("number");
    expect(typeof result.bytes).toBe("number");
    expect(result).toMatchObject({
      total: 3,
      successful: 3,
      noop: 3,
      retry: 0,
      failed: 0,
      aborted: false,
    });
  });
});

describe("bulk delete", () => {
  test("Should perform a bulk request", async () => {
    let count = 0;
    const MockConnection = connection.buildMockConnection({
      onRequest(params) {
        expect(params.path).toBe("/_bulk");
        expect(params.headers).toMatchObject({ "content-type": "application/x-ndjson" });
        expect(JSON.parse(params.body as string)).toEqual({
          delete: { _index: "test", _id: count++ },
        });
        return { body: { errors: false, items: [{}] } };
      },
    });

    const client = new Client({
      node: "http://localhost:9200",
      Connection: MockConnection,
    });
    let id = 0;
    const result = await client.helpers.bulk({
      datasource: dataset.slice(),
      flushBytes: 1,
      concurrency: 1,
      onDocument() {
        return {
          delete: {
            _index: "test",
            _id: id++,
          },
        };
      },
      onDrop() {
        expect.fail("This should never be called");
      },
    });

    expect(typeof result.time).toBe("number");
    expect(typeof result.bytes).toBe("number");
    expect(result).toMatchObject({
      total: 3,
      successful: 3,
      retry: 0,
      failed: 0,
      aborted: false,
    });
  });

  test("Should perform a bulk request (failure)", async () => {
    async function handler(req: IncomingMessage, res: ServerResponse) {
      expect(req.url).toBe("/_bulk");
      expect(req.headers).toMatchObject({ "content-type": "application/x-ndjson" });

      let body = "";
      req.setEncoding("utf8");
      for await (const chunk of req) {
        body += chunk;
      }

      res.setHeader("content-type", "application/json");

      if (JSON.parse(body).delete._id === 1) {
        res.end(
          JSON.stringify({
            took: 0,
            errors: true,
            items: [
              {
                delete: {
                  status: 400,
                  error: { something: "went wrong" },
                },
              },
            ],
          }),
        );
      } else {
        res.end(
          JSON.stringify({
            took: 0,
            errors: false,
            items: [{}],
          }),
        );
      }
    }

    const [{ port }, server] = (await buildServer(handler)) as StartedServer;
    const client = new Client({ node: `http://localhost:${port}` });
    let id = 0;
    const result = await client.helpers.bulk({
      datasource: dataset.slice(),
      flushBytes: 1,
      concurrency: 1,
      wait: 10,
      onDocument() {
        return {
          delete: {
            _index: "test",
            _id: id++,
          },
        };
      },
      onDrop(doc) {
        expect(doc).toEqual({
          status: 400,
          error: { something: "went wrong" },
          operation: { delete: { _index: "test", _id: 1 } },
          document: null,
          retried: false,
        });
      },
    });

    expect(typeof result.time).toBe("number");
    expect(typeof result.bytes).toBe("number");
    expect(result).toMatchObject({
      total: 3,
      successful: 2,
      retry: 0,
      failed: 1,
      aborted: false,
    });
    server.stop();
  });
});

describe("bulk mixed operations", () => {
  test("Mixed index/delete/index response errors map each failing operation/document correctly", async () => {
    let dropCount = 0;
    const MockConnection = connection.buildMockConnection({
      onRequest(params) {
        expect(params.path).toBe("/_bulk");
        return {
          body: {
            took: 0,
            errors: true,
            items: [
              { index: { status: 400, error: { something: "went wrong" } } },
              { delete: { status: 400, error: { something: "went wrong" } } },
              { index: { status: 400, error: { something: "went wrong" } } },
            ],
          },
        };
      },
    });

    const client = new Client({
      node: "http://localhost:9200",
      Connection: MockConnection,
    });
    const result = await client.helpers.bulk({
      datasource: dataset.slice(),
      flushBytes: 5000000,
      concurrency: 1,
      onDocument(doc) {
        if (doc.user === "arya") {
          return {
            delete: { _index: "test", _id: 1 },
          };
        }
        return {
          index: { _index: "test" },
        };
      },
      onDrop(doc) {
        dropCount++;
        if (dropCount === 1) {
          expect(doc).toEqual({
            status: 400,
            error: { something: "went wrong" },
            operation: { index: { _index: "test" } },
            document: { user: "jon", age: 23 },
            retried: false,
          });
        } else if (dropCount === 2) {
          expect(doc).toEqual({
            status: 400,
            error: { something: "went wrong" },
            operation: { delete: { _index: "test", _id: 1 } },
            document: null,
            retried: false,
          });
        } else if (dropCount === 3) {
          expect(doc).toEqual({
            status: 400,
            error: { something: "went wrong" },
            operation: { index: { _index: "test" } },
            document: { user: "tyrion", age: 39 },
            retried: false,
          });
        }
      },
    });

    expect(dropCount).toBe(3);
    expect(typeof result.time).toBe("number");
    expect(typeof result.bytes).toBe("number");
    expect(result).toMatchObject({
      total: 3,
      successful: 0,
      retry: 0,
      failed: 3,
      aborted: false,
    });
  });

  test("Mixed 429 retry exhaustion preserves exact retry body and onDrop mappings", async () => {
    let requestCount = 0;
    let dropCount = 0;
    const MockConnection = connection.buildMockConnection({
      onRequest(params) {
        expect(params.path).toBe("/_bulk");
        requestCount++;
        if (requestCount === 2) {
          const lines = (params.body as string).split("\n").filter(Boolean);
          expect(lines.length).toBe(5);
          expect(JSON.parse(lines[0])).toEqual({ index: { _index: "test" } });
          expect(JSON.parse(lines[1])).toEqual({ user: "jon", age: 23 });
          expect(JSON.parse(lines[2])).toEqual({ delete: { _index: "test", _id: 1 } });
          expect(JSON.parse(lines[3])).toEqual({ index: { _index: "test" } });
          expect(JSON.parse(lines[4])).toEqual({ user: "tyrion", age: 39 });
        }
        return {
          body: {
            took: 0,
            errors: true,
            items: [
              { index: { status: 429 } },
              { delete: { status: 429 } },
              { index: { status: 429 } },
            ],
          },
        };
      },
    });

    const client = new Client({
      node: "http://localhost:9200",
      Connection: MockConnection,
    });
    const result = await client.helpers.bulk({
      datasource: dataset.slice(),
      flushBytes: 5000000,
      concurrency: 1,
      wait: 10,
      retries: 1,
      onDocument(doc) {
        if (doc.user === "arya") {
          return {
            delete: { _index: "test", _id: 1 },
          };
        }
        return {
          index: { _index: "test" },
        };
      },
      onDrop(doc) {
        dropCount++;
        if (dropCount === 1) {
          expect(doc).toEqual({
            status: 429,
            error: null,
            operation: { index: { _index: "test" } },
            document: { user: "jon", age: 23 },
            retried: true,
          });
        } else if (dropCount === 2) {
          expect(doc).toEqual({
            status: 429,
            error: null,
            operation: { delete: { _index: "test", _id: 1 } },
            document: null,
            retried: true,
          });
        } else if (dropCount === 3) {
          expect(doc).toEqual({
            status: 429,
            error: null,
            operation: { index: { _index: "test" } },
            document: { user: "tyrion", age: 39 },
            retried: true,
          });
        }
      },
    });

    expect(requestCount).toBe(2);
    expect(dropCount).toBe(3);
    expect(typeof result.time).toBe("number");
    expect(typeof result.bytes).toBe("number");
    expect(result).toMatchObject({
      total: 3,
      successful: 0,
      retry: 5,
      failed: 3,
      aborted: false,
    });
  });
});

describe("transport options", () => {
  test("Should pass transport options in request", async () => {
    let count = 0;
    const MockConnection = connection.buildMockConnection({
      onRequest(params) {
        count++;

        if (params.path === "/_bulk") {
          expect(params.headers).toMatchObject({
            "content-type": "application/x-ndjson",
            foo: "bar",
          });
          return { body: { errors: false, items: [{}] } };
        }

        expect(params.path).toBe("/_all/_refresh");
        expect(params.headers).toMatchObject({
          foo: "bar",
        });
        return { body: {} };
      },
    });

    const client = new Client({
      node: "http://localhost:9200",
      Connection: MockConnection,
    });

    const result = await client.helpers.bulk(
      {
        datasource: dataset.slice(),
        flushBytes: 1,
        concurrency: 1,
        onDocument() {
          return { index: { _index: "test" } };
        },
        onDrop() {
          expect.fail("This should never be called");
        },
        refreshOnCompletion: true,
      },
      {
        headers: {
          foo: "bar",
        },
      },
    );

    expect(count).toBe(4); // three bulk requests, one refresh
    expect(typeof result.time).toBe("number");
    expect(typeof result.bytes).toBe("number");
    expect(result).toMatchObject({
      total: 3,
      successful: 3,
      retry: 0,
      failed: 0,
      aborted: false,
    });
  });
});

describe("errors", () => {
  test("datasource type", async () => {
    const client = new Client({
      node: "http://localhost:9200",
    });
    try {
      await client.helpers.bulk({
        // @ts-expect-error -- deliberately passes an invalid datasource type
        datasource: "hello",
        onDocument() {
          return {
            index: { _index: "test" },
          };
        },
      });
    } catch (err) {
      expect(err instanceof errors.ConfigurationError).toBeTruthy();
      expect((err as Error).message).toBe(
        "bulk helper: the datasource must be an array or a buffer or a readable stream or an async generator",
      );
    }
  });

  test("missing datasource", async () => {
    const client = new Client({
      node: "http://localhost:9200",
    });
    try {
      // @ts-expect-error -- deliberately omits the required datasource option
      await client.helpers.bulk({
        onDocument() {
          return {
            index: { _index: "test" },
          };
        },
      });
    } catch (err) {
      expect(err instanceof errors.ConfigurationError).toBeTruthy();
      expect((err as Error).message).toBe("bulk helper: the datasource is required");
    }
  });

  test("missing onDocument", async () => {
    const client = new Client({
      node: "http://localhost:9200",
    });
    try {
      // @ts-expect-error -- deliberately omits the required onDocument option
      await client.helpers.bulk({
        datasource: dataset.slice(),
      });
    } catch (err) {
      expect(err instanceof errors.ConfigurationError).toBeTruthy();
      expect((err as Error).message).toBe("bulk helper: the onDocument callback is required");
    }
  });
});

describe("Flush interval", () => {
  test("Slow producer", async () => {
    const clock = FakeTimers.install({ toFake: ["setTimeout", "clearTimeout"] });
    onTestFinished(() => clock.uninstall());

    let count = 0;
    const MockConnection = connection.buildMockConnection({
      onRequest(params) {
        expect(params.path).toBe("/_bulk");
        expect(params.headers).toMatchObject({ "content-type": "application/x-ndjson" });
        const [action, payload] = (params.body as string).split("\n");
        expect(JSON.parse(action)).toEqual({ index: { _index: "test" } });
        expect(JSON.parse(payload)).toEqual(dataset[count++]);
        return { body: { errors: false, items: [{}] } };
      },
    });

    const client = new Client({
      node: "http://localhost:9200",
      Connection: MockConnection,
    });

    const result = await client.helpers.bulk({
      datasource: (async function* generator() {
        for (const chunk of dataset) {
          await clock.nextAsync();
          yield chunk;
        }
      })(),
      flushBytes: 5000000,
      concurrency: 1,
      onDocument() {
        return {
          index: { _index: "test" },
        };
      },
      onDrop() {
        expect.fail("This should never be called");
      },
    });

    expect(typeof result.time).toBe("number");
    expect(typeof result.bytes).toBe("number");
    expect(result).toMatchObject({
      total: 3,
      successful: 3,
      retry: 0,
      failed: 0,
      aborted: false,
    });
  });

  test("Abort operation", async () => {
    const clock = FakeTimers.install({ toFake: ["setTimeout", "clearTimeout"] });
    onTestFinished(() => clock.uninstall());

    let count = 0;
    const MockConnection = connection.buildMockConnection({
      onRequest(params) {
        expect(count < 2).toBeTruthy();
        expect(params.path).toBe("/_bulk");
        expect(params.headers).toMatchObject({ "content-type": "application/x-ndjson" });
        const [action, payload] = (params.body as string).split("\n");
        expect(JSON.parse(action)).toEqual({ index: { _index: "test" } });
        expect(JSON.parse(payload)).toEqual(dataset[count++]);
        return { body: { errors: false, items: [{}] } };
      },
    });

    const client = new Client({
      node: "http://localhost:9200",
      Connection: MockConnection,
    });

    const b = client.helpers.bulk({
      datasource: (async function* generator() {
        for (const chunk of dataset) {
          await clock.nextAsync();
          if (chunk.user === "tyrion") {
            // Needed otherwise in Node.js 10
            // the second request will never be sent
            await Promise.resolve();
            // @ts-expect-error -- b is assigned after bulk() returns; the generator body only runs later
            b.abort();
          }
          yield chunk;
        }
      })(),
      flushBytes: 5000000,
      concurrency: 1,
      onDocument() {
        return {
          index: { _index: "test" },
        };
      },
      onDrop() {
        expect.fail("This should never be called");
      },
    });

    const result = await b;

    expect(typeof result.time).toBe("number");
    expect(typeof result.bytes).toBe("number");
    expect(result).toMatchObject({
      total: 2,
      successful: 2,
      retry: 0,
      failed: 0,
      aborted: true,
    });
  });

  test("Operation stats", async () => {
    let count = 0;
    const MockConnection = connection.buildMockConnection({
      onRequest(params) {
        expect(params.path).toBe("/_bulk");
        expect(params.headers).toMatchObject({
          "content-type": "application/x-ndjson",
        });
        const [action, payload] = (params.body as string).split("\n");
        expect(JSON.parse(action)).toEqual({ index: { _index: "test" } });
        expect(JSON.parse(payload)).toEqual(dataset[count++]);
        return { body: { errors: false, items: [{}] } };
      },
    });

    const client = new Client({
      node: "http://localhost:9200",
      Connection: MockConnection,
    });
    const b = client.helpers.bulk({
      datasource: dataset.slice(),
      flushBytes: 1,
      concurrency: 1,
      onDocument() {
        return {
          index: { _index: "test" },
        };
      },
      onDrop() {
        expect.fail("This should never be called");
      },
    });
    const result = await b;

    expect(typeof result.time).toBe("number");
    expect(typeof result.bytes).toBe("number");
    expect(result).toMatchObject(b.stats);
    expect(result).toMatchObject({
      total: 3,
      successful: 3,
      retry: 0,
      failed: 0,
      aborted: false,
    });
  });
});
