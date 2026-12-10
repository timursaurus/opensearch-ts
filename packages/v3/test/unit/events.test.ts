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
import { TimeoutError } from "../../lib/errors.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import utils from "../utils/index.js";

const { events } = opensearch;
const {
  Client,
  connection: { MockConnection, MockConnectionTimeout },
} = utils;

function tapMatch(actual: unknown, expected: unknown) {
  if (expected instanceof RegExp) {
    expect(actual).toMatch(expected);
    return;
  }
  if (typeof expected === "string" && typeof actual === "string") {
    expect(actual.includes(expected)).toBe(true);
    return;
  }
  if (
    expected != null &&
    actual != null &&
    typeof expected === "object" &&
    typeof actual === "object"
  ) {
    for (const key of Object.keys(expected as object)) {
      tapMatch(
        (actual as Record<string, unknown>)[key],
        (expected as Record<string, unknown>)[key],
      );
    }
    return;
  }
  expect(actual).toEqual(expected);
}

function tap(planned: number) {
  // Nested tapMatch expects would blow expect.assertions. The plan is the remaining counter.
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
    ok(value: unknown) {
      check(() => expect(value).toBeTruthy());
    },
    match(actual: unknown, expected: unknown) {
      // tap t.match is a partial compare, and string patterns succeed when the value contains them.
      check(() => tapMatch(actual, expected));
    },
  };
}

const requestShape = {
  body: null,
  statusCode: null,
  headers: null,
  warnings: null,
  meta: {
    context: null,
    name: "opensearch-js",
    request: {
      params: {
        method: "GET",
        path: "/test/_search",
        body: "",
        querystring: "q=foo%3Abar",
      },
      options: {},
      id: 1,
    },
    connection: {
      id: "http://localhost:9200",
    },
    attempts: 0,
    aborted: false,
  },
};

test("Should emit a request event when a request is performed", async () => {
  const t = tap(3);

  const client = new Client({
    node: "http://localhost:9200",
    Connection: MockConnection,
  });

  client.on(events.REQUEST, (err, request) => {
    t.error(err);
    t.match(request, requestShape);
  });

  client.search(
    {
      index: "test",
      q: "foo:bar",
    },
    (err) => {
      t.error(err);
    },
  );
  await t.promise;
});

test("Should emit a request event once when a request is performed", async () => {
  const t = tap(4);

  const client = new Client({
    node: "http://localhost:9200",
    Connection: MockConnection,
  });

  client.once(events.REQUEST, (err, request) => {
    t.error(err);
    t.match(request, requestShape);
  });

  client.search(
    {
      index: "test",
      q: "foo:bar",
    },
    (err) => {
      t.error(err);
    },
  );

  client.search(
    {
      index: "test",
      q: "foo:bar",
    },
    (err) => {
      t.error(err);
    },
  );
  await t.promise;
});

test("Remove an event", async () => {
  const t = tap(4);

  const client = new Client({
    node: "http://localhost:9200",
    Connection: MockConnection,
  });

  client.on(events.REQUEST, onRequest);
  function onRequest(err: unknown, request: unknown) {
    t.error(err);
    t.match(request, requestShape);

    client.off("request", onRequest);
  }

  client.search(
    {
      index: "test",
      q: "foo:bar",
    },
    (err) => {
      t.error(err);
    },
  );

  client.search(
    {
      index: "test",
      q: "foo:bar",
    },
    (err) => {
      t.error(err);
    },
  );
  await t.promise;
});

test("Should emit a response event in case of a successful response", async () => {
  const t = tap(3);

  const client = new Client({
    node: "http://localhost:9200",
    Connection: MockConnection,
  });

  client.on(events.RESPONSE, (err, request) => {
    t.error(err);
    t.match(request, {
      body: { hello: "world" },
      statusCode: 200,
      headers: {
        "content-type": "application/json;utf=8",
        connection: "keep-alive",
      },
      warnings: null,
      meta: requestShape.meta,
    });
  });

  client.search(
    {
      index: "test",
      q: "foo:bar",
    },
    (err) => {
      t.error(err);
    },
  );
  await t.promise;
});

test("Should emit a response event with the error set", async () => {
  const t = tap(3);

  const client = new Client({
    node: "http://localhost:9200",
    Connection: MockConnectionTimeout,
    maxRetries: 0,
  });

  client.on(events.RESPONSE, (err, request) => {
    t.ok(err instanceof TimeoutError);
    t.match(request, {
      body: null,
      statusCode: null,
      headers: null,
      warnings: null,
      meta: {
        context: null,
        name: "opensearch-js",
        request: {
          params: {
            method: "GET",
            path: "/test/_search",
            body: "",
            querystring: "q=foo%3Abar",
          },
          options: {
            requestTimeout: 500,
          },
          id: 1,
        },
        connection: {
          id: "http://localhost:9200",
        },
        attempts: 0,
        aborted: false,
      },
    });
  });

  client.search(
    {
      index: "test",
      q: "foo:bar",
    },
    {
      requestTimeout: 500,
    },
    (err) => {
      t.ok(err instanceof TimeoutError);
    },
  );
  await t.promise;
});

test("Emit event", async () => {
  const t = tap(2);

  const client = new Client({
    node: "http://localhost:9200",
    Connection: MockConnection,
  });

  client.on(events.REQUEST, (err, request) => {
    t.error(err);
    t.same(request, { hello: "world" });
  });

  client.emit(events.REQUEST, null, { hello: "world" });
  await t.promise;
});
