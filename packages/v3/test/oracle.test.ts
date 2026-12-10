import { createRequire } from "node:module";
import path from "node:path";
import { expect, test } from "vitest";

// oxlint-disable-next-line import/default -- export = compiles to module.exports
import v3 from "../index.js";

// Vitest loads tests as ESM. This package is CommonJS (`module.exports = …`),
// and node16 typecheck rejects `import.meta`, so resolve via createRequire.
const require = createRequire(path.join(process.cwd(), "package.json"));

const opensearch = require("@opensearch-project/opensearch") as {
  Client: unknown;
  Transport: unknown;
  ConnectionPool: unknown;
  Connection: unknown;
  Serializer: unknown;
  errors: unknown;
  events: Record<string, string>;
};

test("oracle exposes the 3.10.0 runtime", () => {
  expect(opensearch.Client).toBeTruthy();
  expect(opensearch.Transport).toBeTruthy();
  expect(opensearch.ConnectionPool).toBeTruthy();
  expect(opensearch.Connection).toBeTruthy();
  expect(opensearch.Serializer).toBeTruthy();
  expect(opensearch.errors).toBeTruthy();
  expect(opensearch.events).toBeTruthy();
});

test("v3 exports match the oracle", () => {
  expect(Object.keys(v3).sort()).toEqual(Object.keys(opensearch).sort());
  expect(v3.events).toEqual(opensearch.events);
});
