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

import { expect, test } from "vitest";

// oxlint-disable-next-line import/default -- export = compiles to module.exports
import Connection from "../../lib/Connection.js";
import { CloudConnectionPool } from "../../lib/pool/index.js";

test("Should expose a cloudConnection property", () => {
  const pool = new CloudConnectionPool({ Connection });
  pool.addConnection("http://localhost:9200/");
  expect(pool.cloudConnection instanceof Connection).toBeTruthy();
});

test("Get connection should always return cloudConnection", () => {
  const pool = new CloudConnectionPool({ Connection });
  const conn = pool.addConnection("http://localhost:9200/");
  expect(pool.getConnection()).toEqual(conn);
});

test("pool.empty should reset cloudConnection", async () => {
  const pool = new CloudConnectionPool({ Connection });
  pool.addConnection("http://localhost:9200/");
  expect(pool.cloudConnection instanceof Connection).toBeTruthy();
  await new Promise<void>((resolve) => {
    pool.empty(() => {
      expect(pool.cloudConnection).toBe(null);
      resolve();
    });
  });
});

test("empty with no callback", () => {
  const pool = new CloudConnectionPool({ Connection });
  pool.addConnection("http://localhost:9200/");
  expect(pool.cloudConnection instanceof Connection).toBeTruthy();
  pool.empty();
  expect(pool.cloudConnection).toBe(null);
});
