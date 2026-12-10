/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 */

import path from "node:path";
import { pathToFileURL } from "node:url";
import { expect, test } from "vitest";

test("esm support", async () => {
  const mod = await import(pathToFileURL(path.join(__dirname, "../../../dist/index.mjs")).href);

  expect(mod.Client).toBeTypeOf("function");
  expect(mod.Transport).toBeTypeOf("function");
  expect(mod.ConnectionPool).toBeTypeOf("function");
  expect(mod.Connection).toBeTypeOf("function");
  expect(mod.Serializer).toBeTypeOf("function");
  expect(mod.errors).toBeTruthy();
  expect(mod.events).toEqual({
    RESPONSE: "response",
    REQUEST: "request",
    SNIFF: "sniff",
    RESURRECT: "resurrect",
    SERIALIZATION: "serialization",
    DESERIALIZATION: "deserialization",
  });
  expect(mod.default.Client).toBe(mod.Client);
  expect(mod.default.Transport).toBe(mod.Transport);
  expect(mod.default.ConnectionPool).toBe(mod.ConnectionPool);
  expect(mod.default.Connection).toBe(mod.Connection);
  expect(mod.default.Serializer).toBe(mod.Serializer);
  expect(mod.default.errors).toBe(mod.errors);
  expect(mod.default.events).toBe(mod.events);

  const client = new mod.Client({ node: "http://localhost:9200" });
  expect(client.name).toBe("opensearch-js");
});
