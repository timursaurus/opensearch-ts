const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");

// index.mjs is upstream 3.10.0 verbatim; LICENSE.txt and NOTICE.txt are checked in.
fs.copyFileSync(path.join(root, "index.mjs"), path.join(root, "dist/index.mjs"));

const pkg = require(path.join(root, "package.json"));
fs.writeFileSync(
  path.join(root, "dist/package.json"),
  JSON.stringify({ name: pkg.name, version: pkg.version }),
);

// Upstream assigns `module.exports.internals` after `module.exports = Class`.
// That is what Node's CJS named-export detector sees. `Class.internals =` is not.
function exposeInternals(relativeFile) {
  const file = path.join(root, relativeFile);
  const src = fs.readFileSync(file, "utf8");
  if (src.includes("module.exports.internals =")) return;
  const exportLine = src.match(/module\.exports = (\w+);/);
  if (!exportLine) throw new Error(`No module.exports assignment in ${relativeFile}`);
  fs.writeFileSync(file, `${src}\nmodule.exports.internals = ${exportLine[1]}.internals;\n`);
}

exposeInternals("dist/lib/Transport.js");
exposeInternals("dist/lib/Connection.js");

// `module.exports = utils` hides the object keys from Node's CJS named-export detector.
// Upstream writes `module.exports = { handleMissingParam, ... }`, which the detector sees.
function exposeObjectKeys(relativeFile, localName) {
  const file = path.join(root, relativeFile);
  const src = fs.readFileSync(file, "utf8");
  const match = src.match(
    new RegExp(`const ${localName} = \\{([\\s\\S]*?)\\};\\s*module\\.exports = ${localName};`),
  );
  if (!match) throw new Error(`Cannot find ${localName} object in ${relativeFile}`);
  const keys = [...match[1].matchAll(/^\s*([A-Za-z0-9_]+),?\s*$/gm)].map((found) => found[1]);
  if (keys.length === 0) throw new Error(`No keys for ${localName} in ${relativeFile}`);
  const lines = keys.map((key) => `module.exports.${key} = ${localName}.${key};`).join("\n");
  fs.writeFileSync(file, `${src}\n${lines}\n`);
}

exposeObjectKeys("dist/api/utils.js", "utils");

// `module.exports = opensearch` hides the root keys, and `const ClientModule = { Client }` hides
// `Client`. Upstream's object literals are visible to the detector.
function exposeKeys(relativeFile, keys) {
  const file = path.join(root, relativeFile);
  const lines = keys.map((key) => `module.exports.${key} = module.exports.${key};`).join("\n");
  fs.appendFileSync(file, `\n${lines}\n`);
}

exposeKeys("dist/index.js", [
  "Client",
  "Transport",
  "ConnectionPool",
  "Connection",
  "Serializer",
  "events",
  "errors",
]);
exposeKeys("dist/lib/Client.js", ["Client"]);

// __importStar copies a module that has no `__esModule` flag. Use the module object itself, so
// `errors` from the root is the same object as `lib/errors.js`.
const indexFile = path.join(root, "dist/index.js");
fs.writeFileSync(
  indexFile,
  fs.readFileSync(indexFile, "utf8").replace(/__importStar\((require\("[^"]+"\))\)/g, "$1"),
);

// Upstream modules are plain CommonJS. An `__esModule` flag makes a consumer's
// `import aws from ".../aws"` read a missing `default` instead of the module.
for (const file of [
  "lib/tools.js",
  "lib/errors.js",
  "lib/pool/index.js",
  "lib/aws/index.js",
  "lib/aws/index-v3.js",
  "lib/aws/shared.js",
]) {
  const target = path.join(root, "dist", file);
  const src = fs.readFileSync(target, "utf8");
  const flag = 'Object.defineProperty(exports, "__esModule", { value: true });\n';
  if (!src.includes(flag)) throw new Error(`No __esModule flag in ${file}`);
  fs.writeFileSync(target, src.replace(flag, ""));
}

// `import X from "./X.js"` of an `export =` module needs esModuleInterop. Without it, every type
// silently becomes `any` in the consumer's project. `import X = require()` works either way.
for (const entry of fs.readdirSync(path.join(root, "dist"), { recursive: true })) {
  if (!entry.endsWith(".d.ts")) continue;
  const file = path.join(root, "dist", entry);
  const src = fs.readFileSync(file, "utf8");
  const out = src.replace(
    /^import (type )?(\w+) from "(\.[^"]+)\.js";$/gm,
    (_line, type = "", name, target) => {
      const declaration = path.join(path.dirname(file), `${target}.d.ts`);
      if (!/^export = /m.test(fs.readFileSync(declaration, "utf8"))) {
        throw new Error(`${entry}: ${target} has no export assignment`);
      }
      return `import ${type}${name} = require("${target}.js");`;
    },
  );
  if (/^import (type )?\w+(, \{.*)? from "\./m.test(out)) {
    throw new Error(`${entry} still has a relative default import`);
  }
  if (out !== src) fs.writeFileSync(file, out);
}
