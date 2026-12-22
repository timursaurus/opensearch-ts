import { execFileSync } from "node:child_process";
import { copyFileSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterAll, beforeAll, expect, test } from "vitest";

const packageRoot = path.resolve(__dirname, "../..");
// Upstream 3.10.0 samples/, vendored verbatim.
const samplesDir = path.join(__dirname, "samples");
const requireHere = createRequire(path.join(packageRoot, "package.json"));

const deepPaths = [
  "index.js",
  "lib/Client.js",
  "lib/Helpers.js",
  "lib/Serializer.js",
  "lib/tools.js",
  "lib/Transport.js",
  "lib/Connection.js",
  "lib/errors.js",
  "lib/pool/index.js",
  "api/_core/search.js",
  "api/utils.js",
];

const entryPoints = [".", "./aws", "./aws-v3"] as const;

let temp = "";
let requireInstalled: NodeRequire;

function run(command: string, args: string[], cwd: string, timeout = 240_000) {
  try {
    return execFileSync(command, args, {
      cwd,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
      timeout,
    });
  } catch (err) {
    const error = err as { message?: string; stdout?: string; stderr?: string };
    throw new Error(
      `${error.message ?? "command failed"}\n${error.stdout ?? ""}\n${error.stderr ?? ""}`,
    );
  }
}

type ExportShape = {
  importKeys: string[];
  requireKeys: string[];
  requireSymbols: Array<string | undefined>;
};

type ExportReport = Record<string, ExportShape> & { sameClass?: boolean };

let cachedReport: { installed: ExportReport; oracle: ExportReport } | undefined;

function exportReport() {
  if (cachedReport) return cachedReport;
  const script = `
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const ids = ${JSON.stringify([
    "@opensearch-project/opensearch",
    "@opensearch-project/opensearch/aws",
    "@opensearch-project/opensearch/aws-v3",
    ...deepPaths.map((deep) => `@opensearch-project/opensearch/${deep}`),
  ])};
const out = {};
for (const id of ids) {
  const imported = await import(id);
  const required = require(id);
  out[id] = {
    importKeys: Object.keys(imported).sort(),
    requireKeys: Object.keys(required).sort(),
    requireSymbols: Object.getOwnPropertySymbols(required).map((symbol) => symbol.description).sort(),
  };
}
const root = await import("@opensearch-project/opensearch");
const rootRequired = require("@opensearch-project/opensearch");
out.sameClass =
  root.Client === rootRequired.Client &&
  root.default.Client === rootRequired.Client &&
  root.errors.ResponseError === rootRequired.errors.ResponseError;
process.stdout.write(JSON.stringify(out));
`;
  const installedFile = path.join(temp, "exports-check.mjs");
  const oracleFile = path.join(packageRoot, "exports-check.mjs");
  writeFileSync(installedFile, script);
  writeFileSync(oracleFile, script);
  try {
    cachedReport = {
      installed: JSON.parse(run(process.execPath, [installedFile], temp)),
      oracle: JSON.parse(run(process.execPath, [oracleFile], packageRoot)),
    };
  } finally {
    rmSync(oracleFile, { force: true });
  }
  return cachedReport;
}

// dist/ is built by the `test` script before vitest starts. Rebuilding here
// would delete dist/ while other projects import it.
beforeAll(() => {
  temp = mkdtempSync(path.join(tmpdir(), "opensearch-ts-v3-pack-"));
  run("pnpm", ["pack", "--pack-destination", temp], packageRoot);

  const packedName = "opensearch-ts-v3-3.10.0.tgz";
  writeFileSync(
    path.join(temp, "package.json"),
    JSON.stringify(
      {
        name: "v3-pack-smoke",
        private: true,
        dependencies: {
          "@opensearch-project/opensearch": `file:./${packedName}`,
          esbuild: "0.20.2",
          "aws-sdk": "2.1692.0",
          "@aws-sdk/credential-provider-node": "3.972.0",
        },
      },
      null,
      2,
    ),
  );
  run("npm", ["install", "--no-fund", "--no-audit"], temp, 300_000);
  requireInstalled = createRequire(path.join(temp, "package.json"));
}, 360_000);

afterAll(() => {
  if (temp) rmSync(temp, { recursive: true, force: true });
});

test("require and import entry points", () => {
  const { installed, oracle } = exportReport();
  for (const specifier of entryPoints) {
    const id =
      specifier === "."
        ? "@opensearch-project/opensearch"
        : `@opensearch-project/opensearch/${specifier.slice(2)}`;
    expect(installed[id]).toEqual(oracle[id]);
  }
  expect(installed.sameClass).toBe(true);
});

test("deep path export names match the oracle", () => {
  expect(deepPaths).toHaveLength(11);
  const { installed, oracle } = exportReport();
  for (const deep of deepPaths) {
    const id = `@opensearch-project/opensearch/${deep}`;
    expect(installed[id]).toEqual(oracle[id]);
  }
});

test("package.json is the published manifest", () => {
  const manifest = requireInstalled("@opensearch-project/opensearch/package.json");
  expect(manifest).toMatchObject({ version: "3.10.0", license: "Apache-2.0" });
  expect(manifest.dependencies).toHaveProperty("aws4");
});

test("typescript import compiles for node10, node16, and bundler", () => {
  // consumer.ts also compiles against upstream, in `pnpm typecheck`.
  copyFileSync(path.join(__dirname, "consumer.ts"), path.join(temp, "consumer.ts"));
  const tscBin = (pkg: string) =>
    path.join(path.dirname(requireHere.resolve(`${pkg}/package.json`)), "bin", "tsc");
  const tsc = tscBin("typescript");
  const configs = [
    {
      name: "node10",
      // TypeScript 7 removed node10 resolution; consumers on TS <=6 still use it.
      tsc: tscBin("typescript-5"),
      options: {
        module: "commonjs",
        moduleResolution: "node10",
      },
    },
    {
      // The TS <=6 default for CommonJS. `any` must not leak in here.
      name: "node10-no-interop",
      tsc: tscBin("typescript-5"),
      options: {
        module: "commonjs",
        moduleResolution: "node10",
        esModuleInterop: false,
      },
    },
    {
      name: "node16",
      options: {
        module: "node16",
        moduleResolution: "node16",
      },
    },
    {
      name: "bundler",
      options: {
        module: "esnext",
        moduleResolution: "bundler",
      },
    },
  ];

  for (const config of configs) {
    const tsconfig = {
      compilerOptions: {
        esModuleInterop: true,
        ...config.options,
        strict: true,
        noEmit: true,
        skipLibCheck: true,
        target: "ES2022",
        types: ["node"],
        typeRoots: [path.join(packageRoot, "node_modules/@types")],
      },
      files: ["consumer.ts"],
    };
    const configPath = path.join(temp, `tsconfig.${config.name}.json`);
    writeFileSync(configPath, JSON.stringify(tsconfig));
    const output = run(
      process.execPath,
      ["tsc" in config ? config.tsc! : tsc, "-p", configPath, "--pretty", "false"],
      temp,
    );
    expect(output).not.toMatch(/error TS/);
  }
});

test("upstream samples typecheck and load against a MockConnection client", () => {
  for (const name of ["search.js", "bulk.js", "msearch.js", "json.js"]) {
    copyFileSync(path.join(samplesDir, name), path.join(temp, name));
  }

  const tsconfig = {
    compilerOptions: {
      allowJs: true,
      checkJs: true,
      noEmit: true,
      strict: false,
      module: "node16",
      moduleResolution: "node16",
      target: "ES2022",
      skipLibCheck: true,
      esModuleInterop: true,
      maxNodeModuleJsDepth: 0,
    },
    files: ["search.js", "bulk.js", "msearch.js", "json.js"],
  };
  const configPath = path.join(temp, "tsconfig.samples.json");
  writeFileSync(configPath, JSON.stringify(tsconfig));
  const tsc = path.join(path.dirname(requireHere.resolve("typescript/package.json")), "bin", "tsc");
  let sampleDiagnostics = "";
  try {
    run(process.execPath, [tsc, "-p", configPath, "--pretty", "false"], temp);
  } catch (err) {
    sampleDiagnostics = (err as Error).message;
  }
  const diagnostics = sampleDiagnostics
    .split("\n")
    .map((line) => line.replace(/^.*\/(search|bulk|msearch|json)\.js/, "$1.js"))
    .filter((line) => line.includes("error TS"));
  // Same checkJs diagnostics as @opensearch-project/opensearch@3.10.0.
  expect(diagnostics.sort()).toEqual(
    [
      "msearch.js(104,57): error TS2339: Property 'hits' does not exist on type 'ResponseItem'.",
      "search.js(75,7): error TS2322: Type 'number' is not assignable to type 'string'.",
    ].sort(),
  );

  const preload = `
const Module = require("module");
const { Readable } = require("stream");
const opensearch = require("@opensearch-project/opensearch");

class MockConnection extends opensearch.Connection {
  request(params, callback) {
    const payload = JSON.stringify({
      hello: "world",
      errors: false,
      items: [],
      hits: { hits: [] },
      responses: [],
      acknowledged: true,
    });
    const stream = Readable.from([payload]);
    stream.statusCode = 200;
    stream.headers = {
      "content-type": "application/json;utf=8",
      connection: "keep-alive",
      "content-length": Buffer.byteLength(payload),
      date: new Date().toISOString(),
    };
    process.nextTick(callback, null, stream);
    return { abort() {} };
  }
}

class Client extends opensearch.Client {
  constructor(opts) {
    super(Object.assign({}, opts, { Connection: MockConnection }));
  }
}

const originalLoad = Module._load;
Module._load = function (request, parent, isMain) {
  if (request === "@opensearch-project/opensearch") {
    return Object.assign({}, opensearch, { Client });
  }
  return originalLoad.call(this, request, parent, isMain);
};
`;
  writeFileSync(path.join(temp, "preload.js"), preload);

  for (const name of ["search.js", "bulk.js", "msearch.js", "json.js"]) {
    const output = run(process.execPath, ["-r", "./preload.js", name], temp);
    expect(output).toEqual(expect.any(String));
  }
});

test("esbuild bundles aws and aws-v3", () => {
  writeFileSync(
    path.join(temp, "aws.js"),
    `'use strict';

const { AwsSigv4Signer } = require('@opensearch-project/opensearch/aws');
const { Client } = require('@opensearch-project/opensearch');

new Client({
  ...AwsSigv4Signer({
    region: 'us-east-1',
    service: 'es',
  }),
  node: 'https://search-xxx.region.es.amazonaws.com',
});
`,
  );
  writeFileSync(
    path.join(temp, "aws-v3.js"),
    `'use strict';

const { AwsSigv4Signer } = require('@opensearch-project/opensearch/aws-v3');
const { Client } = require('@opensearch-project/opensearch');

new Client({
  ...AwsSigv4Signer({
    region: 'us-east-1',
    service: 'es',
  }),
  node: 'https://search-xxx.region.es.amazonaws.com',
});
`,
  );

  const esbuild = path.join(
    path.dirname(requireInstalled.resolve("esbuild/package.json")),
    "bin",
    "esbuild",
  );
  run(
    esbuild,
    ["aws.js", "--bundle", "--platform=node", "--outfile=./bundle-aws.js", "--allow-overwrite"],
    temp,
  );
  run(
    esbuild,
    [
      "aws-v3.js",
      "--bundle",
      "--platform=node",
      "--outfile=./bundle-aws-v3.js",
      "--allow-overwrite",
    ],
    temp,
  );
  run(process.execPath, ["bundle-aws.js"], temp);
  run(process.execPath, ["bundle-aws-v3.js"], temp);
  expect(readFileSync(path.join(temp, "bundle-aws.js"), "utf8").length).toBeGreaterThan(0);
  expect(readFileSync(path.join(temp, "bundle-aws-v3.js"), "utf8").length).toBeGreaterThan(0);
});
