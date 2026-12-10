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
import clientMod from "./lib/Client.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import Connection from "./lib/Connection.js";
import * as errors from "./lib/errors.js";
import {
  BaseConnectionPool as BaseConnectionPoolClass,
  CloudConnectionPool as CloudConnectionPoolClass,
  ConnectionPool,
  type ResurrectEvent as ResurrectEventType,
} from "./lib/pool/index.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import Serializer from "./lib/Serializer.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import Transport from "./lib/Transport.js";

const events = {
  RESPONSE: "response",
  REQUEST: "request",
  SNIFF: "sniff",
  RESURRECT: "resurrect",
  SERIALIZATION: "serialization",
  DESERIALIZATION: "deserialization",
};

const opensearch = {
  Client: clientMod.Client,
  Transport,
  ConnectionPool,
  Connection,
  Serializer,
  errors,
  events,
};

namespace opensearch {
  // API request and response types live on api/index.ts.
  // Component types live on api/_types/index.ts.
  // BEGIN GENERATED NAMESPACES
  export type API = typeof import("./api/index.js");
  export type Types = typeof import("./api/_types/index.js");
  // END GENERATED NAMESPACES
  // The value is the constructor. The type is the instance, matching `export { Client }`.
  export type Client = InstanceType<typeof clientMod.Client>;

  export type BaseConnectionPool = BaseConnectionPoolClass;
  export type CloudConnectionPool = CloudConnectionPoolClass;
  export type ApiError = Transport.ApiError;
  export type ApiResponse = Transport.ApiResponse;
  export type ResurrectEvent = ResurrectEventType;
  export type ClientOptions = clientMod.ClientOptions;
  export type NodeOptions = clientMod.NodeOptions;
  export type ClientExtendsCallbackOptions = clientMod.ClientExtendsCallbackOptions;
}

export = opensearch;
