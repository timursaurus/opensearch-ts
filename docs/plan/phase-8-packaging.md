# Phase 8: Acceptance and packaging

Goal: acceptance tests green, a published layout that matches 3.10.0 for every entry point and deep path, and a dry-run release.

## Acceptance tests

| Upstream `test/acceptance/` | Lines | Covers                                                                        |
| --------------------------- | ----- | ----------------------------------------------------------------------------- |
| `events-order.test.js`      | 436   | Event order across retries, aborts, sniff                                     |
| `observability.test.js`     | 422   | `context`, `name`, request id, child names in `meta`                          |
| `sniff.test.js`             | 323   | `sniffOnStart`, `sniffInterval`, `sniffOnConnectionFault` with `buildCluster` |
| `resurrect.test.js`         | 232   | Resurrect strategies against a cluster that goes down and up                  |
| `proxy.test.js`             | 231   | HTTP and HTTPS through `buildProxy`                                           |

These run real local servers and fake timers. Separate vitest project `v3-acceptance` with `pool: "forks"` and a longer timeout.

## Package layout

Build output in `packages/v3/dist/` mirrors the upstream package root:

```text
dist/
  index.js  index.d.ts  index.mjs
  lib/**.js  lib/**.d.ts
  api/**.js  api/**.d.ts
```

`package.json`:

```json
{
  "name": "@opensearch-ts/v3",
  "version": "3.10.0",
  "main": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "require": "./dist/index.js",
      "import": "./dist/index.mjs"
    },
    "./aws": "./dist/lib/aws/index.js",
    "./aws-v3": "./dist/lib/aws/index-v3.js",
    "./*": "./dist/*"
  },
  "typesVersions": {
    "*": {
      ".": ["dist/index.d.ts"],
      "aws": ["dist/lib/aws/index.d.ts"],
      "aws-v3": ["dist/lib/aws/index-v3.d.ts"],
      "*": ["dist/*"]
    }
  },
  "files": ["dist", "README.md", "LICENSE.txt", "NOTICE.txt"]
}
```

`"./*": "./dist/*"` keeps upstream deep paths working with the same rules as upstream's `"./*": "./*"`: `require('@opensearch-ts/v3/lib/Transport.js')` resolves, and so does `.../api/_types/_common.js` for types. Upstream also required the explicit extension, so behavior is unchanged.

Build script: `tsc -p tsconfig.json` to `dist/`, then copy `index.mjs`, `LICENSE.txt`, `NOTICE.txt` from upstream.

## Packaging tests

`test/package/` packs v3 with `pnpm pack`, then installs the tarball into a temp project under the upstream name, the same way the published alias would land in `node_modules/@opensearch-project/opensearch`:

```json
{ "dependencies": { "@opensearch-project/opensearch": "file:./opensearch-ts-v3-3.10.0.tgz" } }
```

After publishing, the same project switches to `"npm:@opensearch-ts/v3@3.10.0"` as a post-release smoke check. Checks:

- `require` and `import` of `.`, `./aws`, `./aws-v3`.
- Deep paths: `lib/Transport.js`, `lib/Connection.js`, `lib/errors.js`, `lib/pool/index.js`, `api/_core/search.js`, `api/utils.js`. Export names equal the oracle's for each.
- A TypeScript file using `import { Client, ApiResponse } from '@opensearch-project/opensearch'` compiles with `moduleResolution` `node10`, `node16`, and `bundler`.
- Upstream `samples/*.js` (`search`, `bulk`, `msearch`, `json`) type-check and load against a `MockConnection` client.

Upstream bundler tests (`test/bundlers/` for webpack, rollup, parcel, esbuild) are optional here. Port only `esbuild-test` (including `aws.js` and `aws-v3.js`), because it covers the AWS entry points.

## Docs

- `packages/v3/README.md`: install with the alias, the Node 18 floor, link to upstream docs for the API.
- `packages/v3/CHANGELOG.md`: `3.10.0`, TypeScript port of `@opensearch-project/opensearch` 3.10.0, `engines.node` raised to 18.
- Copy `LICENSE.txt` and `NOTICE.txt` from upstream.

## Release dry run

- `pnpm --filter @opensearch-ts/v3 publish --dry-run --no-git-checks`.
- Inspect the file list: no `test/`, no `.ts` sources besides `.d.ts`, no source maps referencing missing files.
- Compare tarball size with `npm pack @opensearch-project/opensearch@3.10.0`. Large differences need an explanation.

## Done when

- All acceptance tests pass.
- Packaging tests pass for every entry point and deep path.
- Dry-run publish file list reviewed.
- v3 definition of done in [README](README.md) is met.
