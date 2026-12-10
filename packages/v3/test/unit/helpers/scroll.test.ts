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

/* oxlint-disable vitest/no-conditional-expect -- upstream asserts inside request handlers and catch branches */

import { expect, test } from "vitest";

// oxlint-disable-next-line import/default -- export = compiles to module.exports
import opensearch from "../../../index.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import utils from "../../utils/index.js";

const { errors } = opensearch;
const { Client, connection } = utils;

test("Scroll search", async () => {
  let count = 0;
  const MockConnection = connection.buildMockConnection({
    onRequest(params) {
      count += 1;
      if (params.method === "POST") {
        expect(params.querystring).toBe("scroll=1m");
      }
      if (count === 4) {
        // final automated clear
        expect(params.method).toBe("DELETE");
      }
      return {
        body: {
          _scroll_id: "id",
          count,
          hits: {
            hits:
              count === 3
                ? []
                : [
                    { _source: { one: "one" } },
                    { _source: { two: "two" } },
                    { _source: { three: "three" } },
                  ],
          },
        },
      };
    },
  });

  const client = new Client({
    node: "http://localhost:9200",
    Connection: MockConnection,
  });

  const scrollSearch = client.helpers.scrollSearch({
    index: "test",
    // @ts-expect-error -- arbitrary body key; upstream tests pass non-schema bodies
    body: { foo: "bar" },
  });

  for await (const result of scrollSearch) {
    expect(result.body.count).toBe(count);
    expect(result.body._scroll_id).toBe("id");
  }
});

test("Clear a scroll search", async () => {
  let count = 0;
  const MockConnection = connection.buildMockConnection({
    onRequest(params) {
      if (params.method === "DELETE") {
        const body = JSON.parse(params.body as string);
        expect(body.scroll_id).toBe("id");
      }
      return {
        body: {
          _scroll_id: count === 3 ? undefined : "id",
          count,
          hits: {
            hits: [
              { _source: { one: "one" } },
              { _source: { two: "two" } },
              { _source: { three: "three" } },
            ],
          },
        },
      };
    },
  });

  const client = new Client({
    node: "http://localhost:9200",
    Connection: MockConnection,
    enableMetaHeader: false,
  });

  const scrollSearch = client.helpers.scrollSearch({
    index: "test",
    // @ts-expect-error -- arbitrary body key; upstream tests pass non-schema bodies
    body: { foo: "bar" },
  });

  for await (const result of scrollSearch) {
    if (count === 2) {
      expect.fail("The scroll search should be cleared");
    }
    expect(result.body.count).toBe(count);
    if (count === 1) {
      await result.clear();
    }
    count += 1;
  }
});

test("Scroll search (retry)", async () => {
  let count = 0;
  const MockConnection = connection.buildMockConnection({
    onRequest(params) {
      count += 1;
      if (count === 1) {
        return { body: {}, statusCode: 429 };
      }
      if (count === 5) {
        // final automated clear
        expect(params.method).toBe("DELETE");
      }
      return {
        statusCode: 200,
        body: {
          _scroll_id: "id",
          count,
          hits: {
            hits:
              count === 4
                ? []
                : [
                    { _source: { one: "one" } },
                    { _source: { two: "two" } },
                    { _source: { three: "three" } },
                  ],
          },
        },
      };
    },
  });

  const client = new Client({
    node: "http://localhost:9200",
    Connection: MockConnection,
  });

  const scrollSearch = client.helpers.scrollSearch(
    {
      index: "test",
      // @ts-expect-error -- arbitrary body key; upstream tests pass non-schema bodies
      body: { foo: "bar" },
    },
    {
      wait: 10,
    },
  );

  for await (const result of scrollSearch) {
    expect(result.body.count).toBe(count);
    expect(result.body.count).not.toBe(1);
    expect(result.body._scroll_id).toBe("id");
  }
});

test("Scroll search (retry throws and maxRetries)", async () => {
  const maxRetries = 5;
  const expectedAttempts = maxRetries + 1;
  let count = 0;
  const MockConnection = connection.buildMockConnection({
    onRequest() {
      count += 1;
      return { body: {}, statusCode: 429 };
    },
  });

  const client = new Client({
    node: "http://localhost:9200",
    Connection: MockConnection,
    maxRetries,
  });

  const scrollSearch = client.helpers.scrollSearch(
    {
      index: "test",
      // @ts-expect-error -- arbitrary body key; upstream tests pass non-schema bodies
      body: { foo: "bar" },
    },
    {
      wait: 10,
      ignore: [404],
    },
  );

  try {
    // eslint-disable-next-line no-unused-vars
    for await (const result of scrollSearch) {
      expect.fail("we should not be here");
    }
  } catch (err) {
    expect(err instanceof errors.ResponseError).toBeTruthy();
    expect((err as { statusCode: number }).statusCode).toBe(429);
    expect(count).toBe(expectedAttempts);
  }
});

test("Scroll search (retry throws later)", async () => {
  const maxRetries = 5;
  const expectedAttempts = maxRetries + 2;
  let count = 0;
  const MockConnection = connection.buildMockConnection({
    onRequest(params) {
      count += 1;
      // filter_path should not be added if is not already present
      expect(params.querystring).toBe("scroll=1m");
      if (count > 1) {
        return { body: {}, statusCode: 429 };
      }
      return {
        statusCode: 200,
        body: {
          _scroll_id: "id",
          count,
          hits: {
            hits: [
              { _source: { one: "one" } },
              { _source: { two: "two" } },
              { _source: { three: "three" } },
            ],
          },
        },
      };
    },
  });

  const client = new Client({
    node: "http://localhost:9200",
    Connection: MockConnection,
    maxRetries,
  });

  const scrollSearch = client.helpers.scrollSearch(
    {
      index: "test",
      // @ts-expect-error -- arbitrary body key; upstream tests pass non-schema bodies
      body: { foo: "bar" },
    },
    {
      wait: 10,
    },
  );

  try {
    for await (const result of scrollSearch) {
      // eslint-disable-line
      expect(result.body.count).toBe(count);
    }
  } catch (err) {
    expect(err instanceof errors.ResponseError).toBeTruthy();
    expect((err as { statusCode: number }).statusCode).toBe(429);
    expect(count).toBe(expectedAttempts);
  }
});

test("Scroll search documents", async () => {
  let count = 0;
  const MockConnection = connection.buildMockConnection({
    onRequest(params) {
      if (count === 0) {
        expect(params.querystring).toBe("filter_path=hits.hits._source%2C_scroll_id&scroll=1m");
      } else {
        if (params.method !== "DELETE") {
          expect(params.querystring).toBe("scroll=1m");
          expect(params.body).toBe('{"scroll_id":"id"}');
        }
      }
      return {
        body: {
          _scroll_id: "id",
          count,
          hits: {
            hits:
              count === 3
                ? []
                : [
                    { _source: { val: 1 * count } },
                    { _source: { val: 2 * count } },
                    { _source: { val: 3 * count } },
                  ],
          },
        },
      };
    },
  });

  const client = new Client({
    node: "http://localhost:9200",
    Connection: MockConnection,
  });

  const scrollSearch = client.helpers.scrollDocuments({
    index: "test",
    // @ts-expect-error -- arbitrary body key; upstream tests pass non-schema bodies
    body: { foo: "bar" },
  });

  let n = 1;
  for await (const hit of scrollSearch) {
    expect(hit).toEqual({ val: n * count });
    n += 1;
    if (n === 4) {
      count += 1;
      n = 1;
    }
  }
});

test("Should not retry if maxRetries = 0", async () => {
  const maxRetries = 0;
  const expectedAttempts = 1;
  let count = 0;
  const MockConnection = connection.buildMockConnection({
    onRequest() {
      count += 1;
      return { body: {}, statusCode: 429 };
    },
  });

  const client = new Client({
    node: "http://localhost:9200",
    Connection: MockConnection,
    maxRetries,
  });

  const scrollSearch = client.helpers.scrollSearch(
    {
      index: "test",
      // @ts-expect-error -- arbitrary body key; upstream tests pass non-schema bodies
      body: { foo: "bar" },
    },
    {
      wait: 10,
      ignore: [404],
    },
  );

  try {
    // eslint-disable-next-line no-unused-vars
    for await (const result of scrollSearch) {
      expect.fail("we should not be here");
    }
  } catch (err) {
    expect(err instanceof errors.ResponseError).toBeTruthy();
    expect((err as { statusCode: number }).statusCode).toBe(429);
    expect(count).toBe(expectedAttempts);
  }
});

test("Fix querystring for scroll search", async () => {
  let count = 0;
  const MockConnection = connection.buildMockConnection({
    onRequest(params) {
      if (count === 0) {
        expect(params.querystring).toBe("size=1&scroll=1m");
      } else {
        if (params.method !== "DELETE") {
          expect(params.querystring).toBe("scroll=1m");
        }
      }
      return {
        body: {
          _scroll_id: "id",
          hits: {
            hits: count === 3 ? [] : [{ _source: { val: count } }],
          },
        },
      };
    },
  });

  const client = new Client({
    node: "http://localhost:9200",
    Connection: MockConnection,
  });

  const scrollSearch = client.helpers.scrollSearch({
    index: "test",
    size: 1,
    // @ts-expect-error -- arbitrary body key; upstream tests pass non-schema bodies
    body: { foo: "bar" },
  });

  for await (const response of scrollSearch) {
    expect(response.body.hits.hits.length).toBe(1);
    count += 1;
  }
});
