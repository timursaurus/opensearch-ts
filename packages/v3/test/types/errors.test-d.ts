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

import * as errors from "../../lib/errors.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import Connection from "../../lib/Connection.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import Transport from "../../lib/Transport.js";

type ApiResponse = Transport.ApiResponse;

const response = {
  body: {},
  statusCode: 200,
  headers: {},
  warnings: null,
  meta: {
    context: {},
    name: "name",
    request: {
      params: { method: "GET", path: "/" },
      options: {},
      id: 42,
    },
    connection: new Connection(),
    attempts: 0,
    aborted: false,
  },
};

{
  const err = new errors.OpenSearchClientError();
  expectTypeOf(err.name).toEqualTypeOf<string>();
  expectTypeOf(err.message).toEqualTypeOf<string>();
}

{
  const err = new errors.TimeoutError("message", response);
  expectTypeOf(err.name).toEqualTypeOf<string>();
  expectTypeOf(err.message).toEqualTypeOf<string>();
  expectTypeOf(err.meta.statusCode).toEqualTypeOf<ApiResponse["statusCode"]>();
  expectTypeOf(err.meta.body).toEqualTypeOf<ApiResponse["body"]>();
}

{
  const err = new errors.ConnectionError("message", response);
  expectTypeOf(err.name).toEqualTypeOf<string>();
  expectTypeOf(err.message).toEqualTypeOf<string>();
  expectTypeOf(err.meta.statusCode).toEqualTypeOf<ApiResponse["statusCode"]>();
  expectTypeOf(err.meta.body).toEqualTypeOf<ApiResponse["body"]>();
}

{
  const err = new errors.NoLivingConnectionsError("message", response);
  expectTypeOf(err.name).toEqualTypeOf<string>();
  expectTypeOf(err.message).toEqualTypeOf<string>();
  expectTypeOf(err.meta.statusCode).toEqualTypeOf<ApiResponse["statusCode"]>();
  expectTypeOf(err.meta.body).toEqualTypeOf<ApiResponse["body"]>();
}

{
  const err = new errors.SerializationError("message", {});
  expectTypeOf(err.name).toEqualTypeOf<string>();
  expectTypeOf(err.message).toEqualTypeOf<string>();
  expectTypeOf(err.data).toEqualTypeOf<any>();
}

{
  const err = new errors.DeserializationError("message", "data");
  expectTypeOf(err.name).toEqualTypeOf<string>();
  expectTypeOf(err.message).toEqualTypeOf<string>();
  expectTypeOf(err.data).toEqualTypeOf<string>();
}

{
  const err = new errors.ConfigurationError("message");
  expectTypeOf(err.name).toEqualTypeOf<string>();
  expectTypeOf(err.message).toEqualTypeOf<string>();
}

{
  const err = new errors.ResponseError(response);
  expectTypeOf(err.name).toEqualTypeOf<string>();
  expectTypeOf(err.message).toEqualTypeOf<string>();
  expectTypeOf(err.meta.statusCode).toEqualTypeOf<ApiResponse["statusCode"]>();
  expectTypeOf(err.meta.body).toEqualTypeOf<ApiResponse["body"]>();
  expectTypeOf(err.body).toEqualTypeOf<Record<string, any>>();
  expectTypeOf(err.statusCode).toEqualTypeOf<number>();
  expectTypeOf(err.headers).toEqualTypeOf<Record<string, any>>();
}

{
  const err = new errors.RequestAbortedError("message", response);
  expectTypeOf(err.name).toEqualTypeOf<string>();
  expectTypeOf(err.message).toEqualTypeOf<string>();
  expectTypeOf(err.meta.statusCode).toEqualTypeOf<ApiResponse["statusCode"]>();
  expectTypeOf(err.meta.body).toEqualTypeOf<ApiResponse["body"]>();
}
