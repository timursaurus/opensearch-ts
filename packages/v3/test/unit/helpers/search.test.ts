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

import { expect, test } from "vitest";

// oxlint-disable-next-line import/default -- export = compiles to module.exports
import utils from "../../utils/index.js";

const { Client, connection } = utils;

test("Search should have an additional documents property", async () => {
  const MockConnection = connection.buildMockConnection({
    onRequest(params) {
      expect(params.querystring).toBe("filter_path=hits.hits._source");
      return {
        body: {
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
  });

  const result = await client.helpers.search({
    index: "test",
    // @ts-expect-error -- arbitrary body key; upstream tests pass non-schema bodies
    body: { foo: "bar" },
  });
  expect(result).toEqual([{ one: "one" }, { two: "two" }, { three: "three" }]);
});

test("kGetHits fallback", async () => {
  const MockConnection = connection.buildMockConnection({
    onRequest(params) {
      expect(params.querystring).toBe("filter_path=hits.hits._source");
      return { body: {} };
    },
  });

  const client = new Client({
    node: "http://localhost:9200",
    Connection: MockConnection,
  });

  const result = await client.helpers.search({
    index: "test",
    // @ts-expect-error -- arbitrary body key; upstream tests pass non-schema bodies
    body: { foo: "bar" },
  });
  expect(result).toEqual([]);
});

test("Merge filter paths", async () => {
  const MockConnection = connection.buildMockConnection({
    onRequest(params) {
      expect(params.querystring).toBe("filter_path=foo%2Chits.hits._source");
      return {
        body: {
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
  });

  const result = await client.helpers.search({
    index: "test",
    filter_path: "foo",
    // @ts-expect-error -- arbitrary body key; upstream tests pass non-schema bodies
    body: { foo: "bar" },
  });
  expect(result).toEqual([{ one: "one" }, { two: "two" }, { three: "three" }]);
});
