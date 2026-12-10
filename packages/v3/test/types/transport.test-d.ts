/* oxlint-disable no-unused-vars, no-unused-expressions -- ported type tests */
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

import { expectTypeOf } from "vitest";
import { Readable as ReadableStream } from "node:stream";

// oxlint-disable-next-line import/default -- export = compiles to module.exports
import Connection from "../../lib/Connection.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import Serializer from "../../lib/Serializer.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import Transport from "../../lib/Transport.js";
import { ConnectionPool } from "../../lib/pool/index.js";

type TransportRequestParams = Transport.TransportRequestParams;
type TransportRequestOptions = Transport.TransportRequestOptions;
type TransportRequestCallback = Transport.TransportRequestCallback;
type TransportRequestPromise<T> = Transport.TransportRequestPromise<T>;
type ApiResponse = Transport.ApiResponse;
type ApiError = Transport.ApiError;
type RequestBody<T = Record<string, any>> = Transport.RequestBody<T>;
type RequestNDBody<T = Record<string, any>[]> = Transport.RequestNDBody<T>;

const params = {
  method: "POST",
  path: "/search",
  body: { foo: "bar" },
  querystring: { baz: "faz" },
};

const options = {
  ignore: [404],
  requestTimeout: 5000,
  maxRetries: 3,
  asStream: false,
  headers: {},
  querystring: {},
  id: "id",
  context: {},
  warnings: ["warn"],
  opaqueId: "id",
};

const response = {
  body: {},
  statusCode: 200,
  headers: {},
  warnings: null,
  meta: {
    context: {},
    name: "name",
    request: {
      params,
      options,
      id: "id",
    },
    connection: new Connection(),
    attempts: 0,
    aborted: false,
  },
};

expectTypeOf(params).toExtend<TransportRequestParams>();
expectTypeOf({ method: "GET", path: "/" }).toExtend<TransportRequestParams>();
expectTypeOf(options).toExtend<TransportRequestOptions>();
expectTypeOf(response).toExtend<ApiResponse>();
expectTypeOf(response).toExtend<ApiResponse>();

// verify that RequestBody, RequestNDBody and ResponseBody works as expected
interface TestBody {
  hello: string;
}
expectTypeOf({ foo: "bar" }).toExtend<RequestBody>();
expectTypeOf({ hello: "world" }).toExtend<RequestBody<TestBody>>();
// @ts-expect-error
const _badBody: RequestBody<TestBody> = { foo: "bar" };
expectTypeOf("string").toExtend<RequestBody>();
expectTypeOf("string").toExtend<RequestBody<TestBody>>();
expectTypeOf(Buffer.from("hello world")).toExtend<RequestBody>();
expectTypeOf(new ReadableStream()).toExtend<RequestBody>();

expectTypeOf([{ foo: "bar" }]).toExtend<RequestNDBody>();
expectTypeOf([{ hello: "world" }]).toExtend<RequestNDBody<TestBody>[]>();
// @ts-expect-error
const _badNd: RequestNDBody = { foo: "bar" };
// @ts-expect-error
const _badNdItems: RequestNDBody<TestBody>[] = [{ foo: "bar" }];
expectTypeOf(["string"]).toExtend<RequestNDBody>();
expectTypeOf(Buffer.from("hello world")).toExtend<RequestNDBody>();
expectTypeOf(new ReadableStream()).toExtend<RequestNDBody>();

const transport = new Transport({
  emit: (event, ...args) => true,
  serializer: new Serializer(),
  connectionPool: new ConnectionPool(),
  maxRetries: 5,
  requestTimeout: 1000,
  suggestCompression: true,
  compression: "gzip",
  sniffInterval: 1000,
  sniffOnConnectionFault: true,
  sniffEndpoint: "/sniff",
  sniffOnStart: false,
});

expectTypeOf(transport).toEqualTypeOf<Transport>();

expectTypeOf(
  transport.request(params, options, (err, result) => {}),
).toEqualTypeOf<TransportRequestCallback>();

// querystring as string
transport.request(
  {
    method: "GET",
    path: "/search",
    querystring: "baz=faz",
  },
  options,
  (err, result) => {
    expectTypeOf(err).toEqualTypeOf<ApiError>();
    expectTypeOf(result).toEqualTypeOf<ApiResponse>();
  },
);

// body as object
transport.request(params, options, (err, result) => {
  expectTypeOf(err).toEqualTypeOf<ApiError>();
  expectTypeOf(result).toEqualTypeOf<ApiResponse>();
});

// body as string
transport.request(
  {
    method: "POST",
    path: "/search",
    body: "hello world",
    querystring: { baz: "faz" },
  },
  options,
  (err, result) => {
    expectTypeOf(err).toEqualTypeOf<ApiError>();
    expectTypeOf(result).toEqualTypeOf<ApiResponse>();
  },
);

// body as Buffer
transport.request(
  {
    method: "POST",
    path: "/search",
    body: Buffer.from("hello world"),
    querystring: { baz: "faz" },
  },
  options,
  (err, result) => {
    expectTypeOf(err).toEqualTypeOf<ApiError>();
    expectTypeOf(result).toEqualTypeOf<ApiResponse>();
  },
);

// body as ReadableStream
transport.request(
  {
    method: "POST",
    path: "/search",
    body: new ReadableStream(),
    querystring: { baz: "faz" },
  },
  options,
  (err, result) => {
    expectTypeOf(err).toEqualTypeOf<ApiError>();
    expectTypeOf(result).toEqualTypeOf<ApiResponse>();
  },
);

const promise = transport.request(params, options);
expectTypeOf(promise).toEqualTypeOf<TransportRequestPromise<ApiResponse>>();
promise.then((result) => expectTypeOf(result).toEqualTypeOf<ApiResponse>());
void (async () => {
  expectTypeOf(await promise).toEqualTypeOf<ApiResponse>();
})();

// body that does not respect the RequestBody constraint
transport.request({
  method: "POST",
  path: "/",
  // @ts-expect-error
  body: 42,
});
