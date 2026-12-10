# Phase 0: Workspace

Goal: an empty pnpm + vitest monorepo where `pnpm install && pnpm -r test && pnpm -r typecheck` pass, the old stub is gone, and the 3.10.0 oracle is installed.

## Delete from the stub

| Path                                                                  | Why                                                                                  |
| --------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| `index.ts` (root)                                                     | Conflicting second `Client`                                                          |
| `src/client.ts`, `src/index.ts`                                       | Empty `Client`, constructor commented out                                            |
| `src/api/`                                                            | Hand-written endpoints with undefined types (`TransportRequestPromise` in `bulk.ts`) |
| `src/transport/transport.ts`                                          | 136-line shell, no `request()`                                                       |
| `src/types/internal.ts`                                               | 10,277-line hand-dumped type blob, not derived from upstream                         |
| `src/types/*`                                                         | Replaced by types inside each ported module                                          |
| `tsconfig.esm.json`, `vitest.config.ts`, `yarn.lock`, `.eslintignore` | Replaced by workspace config                                                         |

## Keep as v3 seeds (moved in phase 1)

`src/errors.ts`, `src/symbols.ts`, `src/constants.ts`, `src/utils.ts`, `src/transport/serializer.ts`, `src/transport/connection.ts`, `tests/fixtures/*`, `tests/utils/server.ts`, `tests/utils/proxy.ts`. Phase 1 diffs each one against upstream before reusing it. Upstream wins on any difference.

Move them to `docs/plan/seeds/` for now (git keeps history), so phase 0 leaves no TypeScript at the root.

## Create

```text
opensearch-ts/
  pnpm-workspace.yaml
  package.json
  tsconfig.base.json
  vitest.workspace.ts
  .npmrc
  .gitignore              # add dist/, coverage/, /tmp worktree note
  fixtures/               # moved from tests/fixtures
  packages/
    v3/
      package.json
      tsconfig.json
      vitest.config.ts
      index.ts            # placeholder: export = {}
      test/smoke.test.ts  # asserts 1 + 1
    next/
      package.json        # private: true until phase 9
      tsconfig.json
      vitest.config.ts
      src/index.ts
      test/smoke.test.ts
```

### `pnpm-workspace.yaml`

- `packages: ["packages/*"]`
- `catalog:` pins `typescript`, `vitest`, `@types/node`, `@sinonjs/fake-timers`.

### Root `package.json`

Private. Scripts: `build`, `test`, `typecheck`, `lint` as `pnpm -r <script>`. `packageManager` field pins pnpm. `engines.node: >=18`.

### `tsconfig.base.json`

`strict`, `noUncheckedIndexedAccess: false` (the port reads arrays the upstream way), `useDefineForClassFields: false`, `skipLibCheck: true`, `declaration: true`, `sourceMap: true`, `target: ES2022`.

### `packages/v3/package.json`

- `name: @opensearch-ts/v3`, `version: 3.10.0`, `license: Apache-2.0`, `engines.node: >=18`.
- `dependencies` (same as upstream): `aws4`, `debug`, `json11`, `ms`, `secure-json-parse`.
- `devDependencies`: `@opensearch-project/opensearch: 3.10.0` (the oracle), `@types/debug`, `@types/ms`, `@types/aws4`, and the test kit deps from phase 1.
- `exports` and `files` stay minimal until phase 8.

### `packages/v3/tsconfig.json`

Extends base. `module: node16`, `moduleResolution: node16`, `outDir: dist`, `rootDir: .`, `include: ["index.ts", "lib", "api"]`. With no `"type": "module"` in `package.json`, `node16` emits CommonJS and keeps dynamic `import()` intact (port rule 8). A second `tsconfig.test.json` adds `test/` with `noEmit`.

### Lint and format

oxlint and oxfmt, repo root only. Delete `.eslintrc.json` and `.prettierrc`.

- `.oxlintrc.json`: plugins `typescript`, `oxc`, `import`, `node`, `vitest`. Category `correctness` is error. Unicorn stays off. The port copies upstream names and CommonJS shape, and unicorn would fight that.
- `.oxfmtrc.json`: `printWidth` 100, otherwise oxfmt defaults.
- Ignore `dist`, `coverage`, `docs/plan/seeds`, `fixtures`.
- Root scripts: `lint` = `oxlint .`, `format` = `oxfmt --check .`, `format:fix` = `oxfmt .`.
- CI runs `pnpm lint` and `pnpm format` before typecheck and test.

### CI

Update `.github/workflows/ci.yml`: pnpm setup, Node 18, 20, 22 matrix, `pnpm install --frozen-lockfile`, `pnpm lint`, `pnpm format`, `pnpm -r typecheck`, `pnpm -r test`.

## Oracle check

Add `packages/v3/test/oracle.test.ts`:

- Imports `@opensearch-project/opensearch` and asserts it exposes `Client`, `Transport`, `ConnectionPool`, `Connection`, `Serializer`, `errors`, `events`.
- Marked `test.todo` for the comparison against v3, unskipped in phase 4.

This proves the oracle installs and loads under pnpm.

## Done when

- `pnpm install` from a clean clone works.
- `pnpm -r test` and `pnpm -r typecheck` pass.
- No `.ts` files remain outside `packages/` and `docs/plan/seeds/`.
- The `/tmp/opensearch-js-3.10.0` worktree exists and is at tag `3.10.0`.
