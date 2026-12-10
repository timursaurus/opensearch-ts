/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 */

import fs from "fs";
import path from "path";
import Generator from "./Generator";

const flag = process.argv.indexOf("--target");
const target = flag >= 0 && process.argv[flag + 1] != null ? process.argv[flag + 1] : "v3";
if (target !== "v3") {
  throw new Error(`unknown generator target ${target}`);
}

const spec_path = path.join(__dirname, "..", "spec", "opensearch-openapi.yaml");
const repo_folder = path.join(__dirname, "..", "..", "v3");
fs.mkdirSync(path.join(repo_folder, "api"), { recursive: true });

const generator = new Generator(spec_path, repo_folder);
generator.generate();
