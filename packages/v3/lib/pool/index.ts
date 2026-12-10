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
import type Connection from "../Connection.js";
import type { AwsSigv4Auth, BasicAuth, getConnectionOptions } from "./BaseConnectionPool.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import BaseConnectionPool from "./BaseConnectionPool.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import CloudConnectionPool from "./CloudConnectionPool.js";
import type { ConnectionPoolOptions, ResurrectEvent, resurrectOptions } from "./ConnectionPool.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import ConnectionPool from "./ConnectionPool.js";

// Transport.internals. Phase 3 owns the runtime functions.
declare function defaultNodeFilter(node: Connection): boolean;
declare function roundRobinSelector(): (connections: Connection[]) => Connection;
declare function randomSelector(connections: Connection[]): Connection;

interface internals {
  defaultNodeFilter: typeof defaultNodeFilter;
  roundRobinSelector: typeof roundRobinSelector;
  randomSelector: typeof randomSelector;
}

export {
  // Interfaces
  type ConnectionPoolOptions,
  type getConnectionOptions,
  type BasicAuth,
  type AwsSigv4Auth,
  type internals,
  type resurrectOptions,
  type ResurrectEvent,
  // Classes
  BaseConnectionPool,
  ConnectionPool,
  CloudConnectionPool,
};
