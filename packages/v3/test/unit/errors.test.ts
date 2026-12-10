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

/* eslint no-prototype-builtins: 0 */

import { expect, test } from "vitest";
import * as errors from "../../lib/errors.js";

test("OpenSearchClientError", () => {
  const err = new errors.OpenSearchClientError();
  expect(err instanceof Error).toBeTruthy();
});

test("TimeoutError", () => {
  // @ts-expect-error 3.10.0 constructs TimeoutError with no arguments
  const err = new errors.TimeoutError();
  expect(err instanceof Error).toBeTruthy();
  expect(err instanceof errors.OpenSearchClientError).toBeTruthy();
  expect(err.hasOwnProperty("meta")).toBeTruthy();
});

test("ConnectionError", () => {
  // @ts-expect-error 3.10.0 constructs ConnectionError with no arguments
  const err = new errors.ConnectionError();
  expect(err instanceof Error).toBeTruthy();
  expect(err instanceof errors.OpenSearchClientError).toBeTruthy();
  expect(err.hasOwnProperty("meta")).toBeTruthy();
});

test("NoLivingConnectionsError", () => {
  // @ts-expect-error 3.10.0 constructs NoLivingConnectionsError with no arguments
  const err = new errors.NoLivingConnectionsError();
  expect(err instanceof Error).toBeTruthy();
  expect(err instanceof errors.OpenSearchClientError).toBeTruthy();
  expect(err.hasOwnProperty("meta")).toBeTruthy();
});

test("NotCompatibleError", () => {
  // @ts-expect-error 3.10.0 constructs NotCompatibleError with no arguments
  const err = new errors.NotCompatibleError();
  expect(err instanceof Error).toBeTruthy();
  expect(err instanceof errors.OpenSearchClientError).toBeTruthy();
  expect(err.hasOwnProperty("meta")).toBeTruthy();
});

test("SerializationError", () => {
  // @ts-expect-error 3.10.0 constructs SerializationError with no arguments
  const err = new errors.SerializationError();
  expect(err instanceof Error).toBeTruthy();
  expect(err instanceof errors.OpenSearchClientError).toBeTruthy();
  expect(err.hasOwnProperty("meta")).toBeFalsy();
  expect(err.hasOwnProperty("data")).toBeTruthy();
});

test("DeserializationError", () => {
  // @ts-expect-error 3.10.0 constructs DeserializationError with no arguments
  const err = new errors.DeserializationError();
  expect(err instanceof Error).toBeTruthy();
  expect(err instanceof errors.OpenSearchClientError).toBeTruthy();
  expect(err.hasOwnProperty("meta")).toBeFalsy();
  expect(err.hasOwnProperty("data")).toBeTruthy();
});

test("ConfigurationError", () => {
  // @ts-expect-error 3.10.0 constructs ConfigurationError with no arguments
  const err = new errors.ConfigurationError();
  expect(err instanceof Error).toBeTruthy();
  expect(err instanceof errors.OpenSearchClientError).toBeTruthy();
  expect(err.hasOwnProperty("meta")).toBeFalsy();
});

test("ResponseError", () => {
  const meta = {
    body: 1,
    statusCode: 1,
    headers: 1,
  };
  const err = new errors.ResponseError(meta as never);
  expect(err instanceof Error).toBeTruthy();
  expect(err instanceof errors.OpenSearchClientError).toBeTruthy();
  expect(err.hasOwnProperty("meta")).toBeTruthy();
  expect(err.body).toBeTruthy();
  expect(err.statusCode).toBeTruthy();
  expect(err.headers).toBeTruthy();
});

test("RequestAbortedError", () => {
  // @ts-expect-error 3.10.0 constructs RequestAbortedError with no arguments
  const err = new errors.RequestAbortedError();
  expect(err instanceof Error).toBeTruthy();
  expect(err instanceof errors.OpenSearchClientError).toBeTruthy();
  expect(err.hasOwnProperty("meta")).toBeTruthy();
});

test("ResponseError with meaningful message / 1", () => {
  const meta = {
    body: {
      error: {
        root_cause: [
          {
            type: "index_not_found_exception",
            reason: "no such index [foo]",
            "resource.type": "index_expression",
            "resource.id": "foo",
            index_uuid: "_na_",
            index: "foo",
          },
        ],
        type: "index_not_found_exception",
        reason: "no such index [foo]",
        "resource.type": "index_expression",
        "resource.id": "foo",
        index_uuid: "_na_",
        index: "foo",
      },
      status: 404,
    },
    statusCode: 404,
    headers: {},
  };
  const err = new errors.ResponseError(meta as never);
  expect(err.message).toBe(
    "index_not_found_exception: [index_not_found_exception] Reason: no such index [foo]",
  );
  expect(err.toString()).toBe(JSON.stringify(meta.body));
});

test("ResponseError with meaningful message / 2", () => {
  const meta = {
    body: {
      error: {
        root_cause: [
          {
            type: "index_not_found_exception",
            reason: "no such index [foo]",
            "resource.type": "index_expression",
            "resource.id": "foo",
            index_uuid: "_na_",
            index: "foo",
          },
          {
            type: "nested_cause",
            reason: "this is a nested cause",
            "resource.type": "index_expression",
            "resource.id": "foo",
            index_uuid: "_na_",
            index: "foo",
          },
        ],
        type: "index_not_found_exception",
        reason: "no such index [foo]",
        "resource.type": "index_expression",
        "resource.id": "foo",
        index_uuid: "_na_",
        index: "foo",
      },
      status: 404,
    },
    statusCode: 404,
    headers: {},
  };
  const err = new errors.ResponseError(meta as never);
  expect(err.message).toBe(
    "index_not_found_exception: [index_not_found_exception] Reason: no such index [foo]; [nested_cause] Reason: this is a nested cause",
  );
  expect(err.toString()).toBe(JSON.stringify(meta.body));
});

test("ResponseError with meaningful message / 3", () => {
  const meta = {
    body: {
      error: {
        type: "index_not_found_exception",
        reason: "no such index [foo]",
        "resource.type": "index_expression",
        "resource.id": "foo",
        index_uuid: "_na_",
        index: "foo",
      },
      status: 404,
    },
    statusCode: 404,
    headers: {},
  };
  const err = new errors.ResponseError(meta as never);
  expect(err.message).toBe("index_not_found_exception");
  expect(err.toString()).toBe(JSON.stringify(meta.body));
});
