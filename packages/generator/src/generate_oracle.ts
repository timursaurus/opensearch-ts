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
import TypesContainer from "./renderers/render_types/TypesContainer";

const spec_path = path.join(__dirname, "..", "spec", "opensearch-openapi.yaml");
// Parsing fills the type containers the checks below read.
new Generator(spec_path, path.join(__dirname, "..", "..", "v3"));

const api_names = [
  ...new Set(
    [...TypesContainer.REPO.values()]
      .filter((container) => container.is_function)
      .flatMap((container) => Object.keys(container.schemas)),
  ),
].sort((a, b) => a.localeCompare(b));

const api_checks = api_names
  .map((name) => {
    return [
      `expectTypeOf<import("../../api/index.js").${name}>().toEqualTypeOf<import("@opensearch-project/opensearch").API.${name}>();`,
      `expectTypeOf<import("@opensearch-project/opensearch").API.${name}>().toEqualTypeOf<import("../../api/index.js").${name}>();`,
    ].join("\n");
  })
  .join("\n");

const type_checks = [...TypesContainer.REPO.values()]
  .filter((container) => container.folder_name === "_types")
  .flatMap((container) => {
    const file = container.file_path.replace(/\.d\.ts$/, ".js").replaceAll("\\", "/");
    return Object.keys(container.schemas)
      .filter((name) => !TypesContainer.is_generic_param_ref(`${container.file_name}___${name}`))
      .map((name) => {
        const v3 = `import("../../api/${file}").${name}`;
        const oracle = `import("@opensearch-project/opensearch/api/${file}").${name}`;
        return [
          `expectTypeOf<${v3}>().toEqualTypeOf<${oracle}>();`,
          `expectTypeOf<${oracle}>().toEqualTypeOf<${v3}>();`,
        ].join("\n");
      });
  })
  .join("\n");

const source = `import { expectTypeOf } from "vitest";

// Differences that are not asserted below. SOURCE.md records spec drift (none).
// Transport and Helpers are the port-rule-4 gap: upstream *.d.ts says
// \`export default\`, the runtime is \`module.exports =\`, and v3 follows the runtime.
const allowlist = [
  {
    name: "Transport",
    reason:
      "Upstream lib/Transport.d.ts is export default class. Runtime is module.exports =. Port rule 4 uses export =, so the module type is not a default export.",
  },
  {
    name: "Helpers",
    reason:
      "Upstream lib/Helpers.d.ts is export default class. Runtime is module.exports =. Port rule 4 uses export =, so the module type is not a default export.",
  },
] as const;

type AllowName = (typeof allowlist)[number]["name"];
type KnownDiff = "Transport" | "Helpers";

type ModulePair = {
  Transport: [
    typeof import("../../lib/Transport.js"),
    typeof import("@opensearch-project/opensearch/lib/Transport.js"),
  ];
  Helpers: [
    typeof import("../../lib/Helpers.js"),
    typeof import("@opensearch-project/opensearch/lib/Helpers.js"),
  ];
};

type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2
  ? true
  : false;

// Allowlisted names skip the equality check. Removing a name makes this fail
// when the module shapes still differ.
type Checked<K extends KnownDiff> = K extends AllowName
  ? true
  : Equal<ModulePair[K][0], ModulePair[K][1]>;

const _transport: Checked<"Transport"> = true;
const _helpers: Checked<"Helpers"> = true;
void _transport;
void _helpers;

${api_checks}

${type_checks}
`;

const out = path.join(__dirname, "..", "..", "v3", "test", "types", "oracle.test-d.ts");
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, source);
