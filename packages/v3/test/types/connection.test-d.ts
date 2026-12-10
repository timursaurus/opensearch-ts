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

import { URL } from "node:url";
import { expectTypeOf } from "vitest";

// oxlint-disable-next-line import/default -- export = compiles to module.exports
import Connection from "../../lib/Connection.js";

type ConnectionOptions = Connection.ConnectionOptions;

{
  const conn = new Connection({
    url: new URL("http://localhost:9200"),
    ssl: { ca: "string" },
    id: "id",
    headers: {},
    agent: { keepAlive: false },
    status: "alive",
    roles: {},
    auth: { username: "username", password: "password" },
  });

  expectTypeOf(conn).toEqualTypeOf<Connection>();
  expectTypeOf(conn.url).toEqualTypeOf<URL>();
  expectTypeOf(conn.id).toEqualTypeOf<string>();
  expectTypeOf(conn.headers).toEqualTypeOf<Record<string, any>>();
  expectTypeOf(conn.deadCount).toEqualTypeOf<number>();
  expectTypeOf(conn.resurrectTimeout).toEqualTypeOf<number>();
  expectTypeOf(conn.status).toEqualTypeOf<string>();
}

{
  const conn = new Connection({
    url: new URL("http://localhost:9200"),
    agent(opts) {
      expectTypeOf(opts).toEqualTypeOf<ConnectionOptions>();
      return "the agent";
    },
  });
}
