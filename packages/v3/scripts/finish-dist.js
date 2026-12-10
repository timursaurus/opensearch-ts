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
