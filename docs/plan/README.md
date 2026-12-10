# opensearch-ts plan

Port `@opensearch-project/opensearch` 3.10.0 to TypeScript as `packages/v3`, then build `packages/next` (v4). v3 comes first. v4 is outlined in phase 9 and starts after v3 is published.

## Locked decisions

- pnpm workspaces, vitest, TypeScript 5.
- Two independent clients. `packages/v3` and `packages/next` never import each other.
- v3 publishes as `@opensearch-ts/v3`. Drop-in for 3.10 users is an npm alias: `"@opensearch-project/opensearch": "npm:@opensearch-ts/v3@^3.10.0"`.
- v3 keeps the 3.10 runtime and type surface, the `./aws`, `./aws-v3`, and `./*` deep paths, and CommonJS with an ESM wrapper.
- v3 raises `engines.node` from `>=14` to `>=18`. That is the only documented break.
- v4 is ESM only, fetch plus an undici dispatcher, promise only. Details in [phase 9](phase-9-next-outline.md).

## Source of truth

`/Users/kaspi/dev/timursaurus/opensearch-js` at tag **`3.10.0`**, not `HEAD`. The local checkout is one commit past the release: `b3a133a83` (#1178) regenerated `api/` (143 files). `lib/`, `index.*`, and `package.json` match the tag.

Read upstream files from a read-only worktree so nobody ports from the wrong commit:

```bash
git -C ../opensearch-js worktree add /tmp/opensearch-js-3.10.0 3.10.0
```

Every phase file below refers to paths in that worktree as `upstream/...`.

## Phases

| Phase | File                                             | Ports                                                       | Upstream tests ported                                                   |
| ----- | ------------------------------------------------ | ----------------------------------------------------------- | ----------------------------------------------------------------------- |
| 0     | [Workspace](phase-0-workspace.md)                | repo skeleton, oracle                                       | none                                                                    |
| 1     | [Foundation](phase-1-foundation.md)              | errors, tools, Serializer, Connection, ProxyAgent, test kit | errors, tools, serializer, connection                                   |
| 2     | [Connection pools](phase-2-pools.md)             | BaseConnectionPool, ConnectionPool, CloudConnectionPool     | base-connection-pool, connection-pool, cloud-connection-pool, selectors |
| 3     | [Transport](phase-3-transport.md)                | Transport                                                   | transport, transport-bounded-decoding                                   |
| 4     | [Client and entry points](phase-4-client.md)     | Client, api/utils, hand-written API slice, index, index.mjs | client, child, events, api, esm                                         |
| 5     | [Helpers](phase-5-helpers.md)                    | Helpers                                                     | helpers/bulk, msearch, scroll, search                                   |
| 6     | [AWS signers](phase-6-aws.md)                    | aws/*                                                       | lib/aws/*                                                               |
| 7     | [Generator and full API](phase-7-generator.md)   | api_generator, pinned spec, all `api/`                      | test/types/*, oracle type diff                                          |
| 8     | [Acceptance and packaging](phase-8-packaging.md) | exports, build, publish dry run                             | acceptance/*                                                            |
| 9     | [v4 outline](phase-9-next-outline.md)            | deferred                                                    | deferred                                                                |

Phases 1 to 6 run in order: each one's tests depend on the previous ones. Phase 6 can run in parallel with phase 5.

## Port rules (every v3 phase)

1. One TypeScript file per upstream JavaScript file, same name, same relative path (`upstream/lib/Transport.js` becomes `packages/v3/lib/Transport.ts`).
2. Keep both Apache-2.0 headers and the upstream comments.
3. No behavior changes. No renames, no reordering of checks, no "while I'm here" cleanups. A divergence needs a failing upstream test that proves the change.
4. Keep the CommonJS shape of each module. `module.exports = Transport` becomes `export = Transport`. Attached properties (`Transport.internals`, `Connection.internals`) stay attached. A `namespace` merge carries the extra types. Where an upstream `.d.ts` says `export default class` but the runtime is `module.exports =` (`Transport.d.ts`, `Helpers.d.ts`), follow the runtime and add the difference to the oracle allowlist in phase 7. The upstream default-import typing never matched what `require` returned.
5. Types come from the upstream `.d.ts` next to each file. The `.d.ts` is the contract. The `.js` is the behavior.
6. `useDefineForClassFields: false`. Subclasses in tests and user code (`MockConnection extends Connection`, `Client extends OpenSearchAPI`) rely on assignment semantics in constructors.
7. No `any` leaking into exported types that the upstream `.d.ts` types more precisely.
8. Upstream dynamic `import()` calls stay real dynamic imports. With `module: commonjs`, TypeScript rewrites `import()` into `require()`. Use `moduleResolution: node16` / `module: node16` for v3, which keeps `import()` in CommonJS output, or wrap it in `new Function('m', 'return import(m)')` as upstream does in tests.

## Test port rules

- One vitest file per upstream tap file, same name with `.test.ts`, under `packages/v3/test/`.
- Mapping: `t.test` to `test`, `t.equal` to `expect().toBe`, `t.same` / `t.deepEqual` to `toEqual`, `t.ok` to `toBeTruthy`, `t.match` to `toMatchObject` or a regex, `t.throws` to `toThrow`, `t.teardown` to `onTestFinished`.
- `t.plan(n)` becomes `expect.assertions(n)`. Callback tests become `await new Promise(...)` that resolves where the tap test called `t.end()` or hit its last planned assertion.
- Keep `@sinonjs/fake-timers` directly. Do not switch to `vi.useFakeTimers`, so timer semantics match upstream.
- A test is skipped only with a comment that names the phase which unskips it.

## Definition of done for v3

- Every upstream unit, acceptance, and type test is ported and green.
- Runtime export names equal `@opensearch-project/opensearch@3.10.0`, for the root and every deep path.
- Generated types are assignable to the 3.10.0 types in both directions.
- `import` and `require` return the same class objects.
- `pnpm pack` output installs under the npm alias and runs the upstream samples.

## Executor note

Phase files are written so a fast model can execute them. Escalate to a planning model when a ported test fails and the cause is not an obvious port typo, or when a type cannot match the oracle.
