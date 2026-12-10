import { createRequire } from "node:module";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { expect, test } from "vitest";

// Relative to this file: packages/v3/test -> packages/v3/dist.
const require = createRequire(__filename);

test("ESM and CJS share ResponseError", async () => {
  const esm = await import(pathToFileURL(path.join(__dirname, "../dist/index.mjs")).href);
  const cjs = require("../dist/index.js");
  expect(esm.errors.ResponseError).toBe(cjs.errors.ResponseError);
});
