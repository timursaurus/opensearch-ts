# Phase 1: Foundation

Goal: port the modules everything else depends on, plus the test kit, with their upstream tests green.

## Port

| Upstream (`upstream/`)                      | Lines | v3 file             | Export shape                                                            |
| ------------------------------------------- | ----- | ------------------- | ----------------------------------------------------------------------- |
| `lib/errors.js` + `lib/errors.d.ts`         | 171   | `lib/errors.ts`     | named classes                                                           |
| `lib/tools.js` + `lib/tools.d.ts`           | 21    | `lib/tools.ts`      | `{ strongPasswordRequired }`                                            |
| `lib/Serializer.js` + `lib/Serializer.d.ts` | 179   | `lib/Serializer.ts` | `export = Serializer`                                                   |
| `lib/ProxyAgent.js`                         | 125   | `lib/ProxyAgent.ts` | `{ HttpProxyAgent, HttpsProxyAgent }`                                   |
| `lib/Connection.js` + `lib/Connection.d.ts` | 343   | `lib/Connection.ts` | `export = Connection`, plus `Connection.internals = { prepareHeaders }` |

Order: errors, tools, Serializer, ProxyAgent, Connection.

### Seeds

Diff before reuse. Upstream wins on every difference.

- `docs/plan/seeds/errors.ts` has the 10 error classes. Check `name`, `message` defaults, `meta` and `body` fields, and `Error.captureStackTrace` against upstream.
- `seeds/serializer.ts` and `seeds/connection.ts` are partial. Use them for type hints only.
- `seeds/symbols.ts`, `seeds/constants.ts`, `seeds/utils.ts`: drop anything upstream does not define. Upstream keeps symbols local to each module (`kJsonOptions` in Serializer), so do the same.

## Behavior to preserve

### errors

- Class names and inheritance: `OpenSearchClientError` is the base of `TimeoutError`, `ConnectionError`, `NoLivingConnectionsError`, `SerializationError`, `DeserializationError`, `ConfigurationError`, `ResponseError`, `RequestAbortedError`, `NotCompatibleError`.
- `ResponseError` message: `meta.body.error.type`, plus `: [type] Reason: reason; ...` from `root_cause` when it is an array, else `'Response Error'`. Getters `body`, `statusCode` (prefers `meta.body.status` when it is a number), `headers`. `toString()` returns `JSON.stringify(meta.body)`.

### Serializer

- `secure-json-parse` with `protoAction` and `constructorAction` set from `disablePrototypePoisoningProtection`.
- `enableLongNumeralSupport` switches parse and stringify to `json11` with `BigInt`. The fallback when `BigInt` is missing stays.
- `qserialize` mutates its argument: deletes `undefined` keys and joins arrays with `,`. Do not clone.
- `ndserialize` throws `SerializationError` on a non-array.

### Connection

- `INVALID_PATH_REGEX` check, IPv6 bracket stripping on the hostname.
- Agent selection: `agent` function, `agent: false`, proxy agents, then `http.Agent` / `https.Agent` merged with `ssl`.
- Status: `alive`, `dead`, `checked`. `resurrectTimeout`, `deadCount`.
- `util.inspect.custom` and `toJSON` hide `auth` and `url.password`.
- `prepareHeaders` builds basic auth from `url.username` / `url.password` or `auth`.
- `request()` returns the `ClientRequest` and calls back once. Keep the `pipeline` error path.

### Types

`Connection.d.ts` declares `agent` (not `_agent`, fixed upstream in #1146). Keep `ConnectionOptions`, `ConnectionRoles`, `AgentOptions`, `agentFn` exported through a `namespace Connection` merge so `import Connection, { ConnectionOptions }` still works.

## Test kit

Port into `packages/v3/test/utils/`, one file each:

| Upstream                             | v3                  |
| ------------------------------------ | ------------------- |
| `test/utils/MockConnection.js` (196) | `MockConnection.ts` |
| `test/utils/buildServer.js` (83)     | `buildServer.ts`    |
| `test/utils/buildProxy.js` (70)      | `buildProxy.ts`     |
| `test/utils/buildCluster.js` (120)   | `buildCluster.ts`   |

`fixtures/https.cert`, `fixtures/https.key`, and the `.ndjson` files are shared from the repo root.

Trap: upstream `test/utils/index.js` imports `Client` from the package root. Do **not** port that index in this phase. Tests here import each util file directly. `test/utils/index.ts` (with `NoCompatibleCheckClient` and `skipCompatibleCheck`) arrives in phase 4.

Test dev dependencies: `into-stream`, `stoppable`, `proxy`, `workq`, `split2`, `semver`, `@sinonjs/fake-timers`. Match the upstream major versions in `upstream/package.json`.

## Tests

| Upstream                       | Lines |
| ------------------------------ | ----- |
| `test/unit/errors.test.js`     | 223   |
| `test/unit/tools.test.js`      | 30    |
| `test/unit/serializer.test.js` | 304   |
| `test/unit/connection.test.js` | 1150  |

`connection.test.js` starts real HTTP and HTTPS servers through `buildServer` and uses the proxy fixture. Run these test files with vitest `pool: "forks"` so server ports and agents do not leak between files.

## Done when

- The four test files pass with the same test count as upstream.
- `require('./dist/lib/Connection')` after `tsc` is the class itself, and `.internals.prepareHeaders` is a function.
- `require('./dist/lib/Serializer')` is the class itself.
