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

"use strict";

// oxlint-disable-next-line import/default -- export = compiles to module.exports
import opensearch from "../../index.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import buildCluster from "./buildCluster.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import buildProxy from "./buildProxy.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import buildServer from "./buildServer.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import connection from "./MockConnection.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Connection from "../../lib/Connection.js";

const { Client } = opensearch;

function skipCompatibleCheck(client: { transport?: object } | object) {
  const target = ("transport" in client && client.transport ? client.transport : client) as object;
  const tSymbol = Object.getOwnPropertySymbols(target).filter(
    (symbol) => symbol.description === "compatible check",
  )[0];
  (target as Record<symbol, number>)[tSymbol] = 2;
}

class NoCompatibleCheckClient extends Client {
  constructor(opts?: ConstructorParameters<typeof Client>[0]) {
    super(opts);
    skipCompatibleCheck(this);
  }
}

// Named shapes so the default export's declaration emit does not reference private
// names (MockOnRequestResult, node:util inspect) from MockConnection.ts / lib/Connection.ts.
interface MockOnRequestResult {
  body: unknown;
  statusCode?: number;
  headers?: import("node:http").IncomingHttpHeaders;
}

interface MockConnectionModule {
  MockConnection: typeof Connection;
  MockConnectionTimeout: typeof Connection;
  MockConnectionError: typeof Connection;
  MockConnectionSniff: typeof Connection;
  buildMockConnection(opts: {
    onRequest: (params: Connection.RequestOptions) => MockOnRequestResult;
  }): typeof Connection;
}

export = {
  buildServer,
  buildCluster,
  buildProxy,
  connection: connection as MockConnectionModule,
  skipCompatibleCheck,
  Client: NoCompatibleCheckClient,
};
