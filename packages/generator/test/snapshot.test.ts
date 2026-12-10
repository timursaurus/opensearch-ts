import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { expect, test } from "vitest";

import Generator from "../src/Generator";

const operations = ["_core/count.ts", "cat/health.ts", "indices/create.ts"];

test("snapshots count, cat.health, and indices.create", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "opensearch-ts-gen-"));
  fs.mkdirSync(path.join(root, "api"));
  const spec = path.join(__dirname, "..", "spec", "opensearch-openapi.yaml");
  new Generator(spec, root).generate();
  for (const relative of operations) {
    const source = fs.readFileSync(path.join(root, "api", relative), "utf8");
    expect(source).toMatchSnapshot(relative);
  }
});
