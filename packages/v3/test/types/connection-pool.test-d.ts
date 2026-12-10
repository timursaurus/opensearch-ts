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
import { BaseConnectionPool, CloudConnectionPool, ConnectionPool } from "../../lib/pool/index.js";

type ConnectionOptions = Connection.ConnectionOptions;

{
  const pool = new BaseConnectionPool({
    Connection: Connection,
    ssl: { ca: "stirng" },
    emit: (event, ...args) => true,
    agent: { keepAlive: true },
    auth: { username: "username", password: "password" },
  });

  expectTypeOf(pool).toEqualTypeOf<BaseConnectionPool>();
  expectTypeOf(pool.connections).toEqualTypeOf<Connection[]>();
  expectTypeOf(pool.size).toEqualTypeOf<number>();

  expectTypeOf(pool.markAlive(new Connection())).toEqualTypeOf<BaseConnectionPool>();
  expectTypeOf(pool.markDead(new Connection())).toEqualTypeOf<BaseConnectionPool>();
  expectTypeOf(
    pool.getConnection({
      filter(node) {
        return true;
      },
      selector(connections) {
        return connections[0];
      },
      requestId: "id",
      name: "name",
      now: Date.now(),
    }),
  ).toEqualTypeOf<Connection | null>();
  expectTypeOf(pool.createConnection({ url: new URL("url") })).toEqualTypeOf<Connection>();
  expectTypeOf(pool.addConnection({ url: new URL("url") })).toEqualTypeOf<Connection>();
  expectTypeOf(pool.removeConnection(new Connection())).toEqualTypeOf<BaseConnectionPool>();
  expectTypeOf(pool.empty()).toEqualTypeOf<void>();
  expectTypeOf(pool.update([])).toEqualTypeOf<BaseConnectionPool>();
  expectTypeOf(pool.nodesToHost([], "https")).toEqualTypeOf<any[]>();
  expectTypeOf(pool.urlToHost("url")).toEqualTypeOf<ConnectionOptions>();
}

{
  const pool = new ConnectionPool({
    Connection: Connection,
    ssl: { ca: "stirng" },
    emit: (event, ...args) => true,
    agent: { keepAlive: true },
    auth: { username: "username", password: "password" },
    pingTimeout: 1000,
    resurrectStrategy: "ping",
    sniffEnabled: true,
  });

  expectTypeOf(pool).toExtend<ConnectionPool>();
  expectTypeOf(pool.connections).toEqualTypeOf<Connection[]>();
  expectTypeOf(pool.size).toEqualTypeOf<number>();
  expectTypeOf(pool.dead).toEqualTypeOf<string[]>();

  expectTypeOf(pool.markAlive(new Connection())).toExtend<ConnectionPool>();
  expectTypeOf(pool.markDead(new Connection())).toExtend<ConnectionPool>();
  expectTypeOf(
    pool.getConnection({
      filter(node) {
        return true;
      },
      selector(connections) {
        return connections[0];
      },
      requestId: "id",
      name: "name",
      now: Date.now(),
    }),
  ).toEqualTypeOf<Connection | null>();
  expectTypeOf(pool.addConnection({ url: new URL("url") })).toEqualTypeOf<Connection>();
  expectTypeOf(pool.removeConnection(new Connection())).toExtend<ConnectionPool>();
  expectTypeOf(pool.empty()).toEqualTypeOf<void>();
  expectTypeOf(pool.update([])).toExtend<ConnectionPool>();
  expectTypeOf(pool.nodesToHost([], "https")).toEqualTypeOf<any[]>();
  expectTypeOf(pool.urlToHost("url")).toEqualTypeOf<ConnectionOptions>();
  expectTypeOf(
    pool.resurrect({
      now: Date.now(),
      requestId: "id",
      name: "name",
    }),
  ).toEqualTypeOf<void>();
}

{
  const pool = new CloudConnectionPool({
    Connection: Connection,
    ssl: { ca: "stirng" },
    emit: (event, ...args) => true,
    agent: { keepAlive: true },
    auth: { username: "username", password: "password" },
  });

  expectTypeOf(pool).toExtend<CloudConnectionPool>();
  expectTypeOf(pool.cloudConnection).toEqualTypeOf<Connection | null>();
  expectTypeOf(pool.getConnection()).toEqualTypeOf<Connection | null>();
}
