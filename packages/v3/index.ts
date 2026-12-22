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

import * as ApiTypes from "./api/index.js";
import * as ComponentTypes from "./api/_types/index.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import clientMod from "./lib/Client.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import ConnectionClass from "./lib/Connection.js";
import * as errorsMod from "./lib/errors.js";
import * as pool from "./lib/pool/index.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import SerializerClass from "./lib/Serializer.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import TransportClass from "./lib/Transport.js";

// `export import` carries the value, the type and the namespace meaning of each name, so
// `Transport`, `errors.ResponseError` and `API.Search_Request` all work as they do in 3.10.0.
namespace opensearch {
  export const Client: typeof clientMod.Client = clientMod.Client;
  export type Client = clientMod.Client;
  export import Transport = TransportClass;
  export import ConnectionPool = pool.ConnectionPool;
  export import Connection = ConnectionClass;
  export import Serializer = SerializerClass;
  export import errors = errorsMod;
  // Literal types, so `client.on(events.RESPONSE, ...)` type-checks.
  export const events = {
    RESPONSE: "response",
    REQUEST: "request",
    SNIFF: "sniff",
    RESURRECT: "resurrect",
    SERIALIZATION: "serialization",
    DESERIALIZATION: "deserialization",
  } as const;

  // 3.10.0 declares these two as values, but its index.js does not export them.
  export type BaseConnectionPool = pool.BaseConnectionPool;
  export type CloudConnectionPool = pool.CloudConnectionPool;

  export type ApiError = TransportClass.ApiError;
  export type ApiResponse = TransportClass.ApiResponse;
  export type ResurrectEvent = pool.ResurrectEvent;
  export type ClientOptions = clientMod.ClientOptions;
  export type NodeOptions = clientMod.NodeOptions;
  export type ClientExtendsCallbackOptions = clientMod.ClientExtendsCallbackOptions;
}

// `declare`, so these add no runtime exports.
// API request and response types live on api/index.ts, component types on api/_types/index.ts.
declare namespace opensearch {
  export import API = ApiTypes;
  export import Types = ComponentTypes;
}

export = opensearch;
