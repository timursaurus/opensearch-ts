# Phase 4: Client and entry points

Goal: a working `Client` on top of a hand-written slice of the API, plus the package entry points, so client, child, events, and API tests pass before the generator exists.

## Port

| Upstream                            | Lines     | v3 file                            | Export shape                                                                                   |
| ----------------------------------- | --------- | ---------------------------------- | ---------------------------------------------------------------------------------------------- |
| `lib/Client.js` + `lib/Client.d.ts` | 330 + 128 | `lib/Client.ts`                    | `{ Client }`                                                                                   |
| `api/utils.js`                      | 87        | `api/utils.ts`                     | `{ handleMissingParam, parsePathParam, normalizeArguments, noop, kConfigErr, logMemoryUsage }` |
| `api/OpenSearchApi.js` (slice)      | 269       | `api/OpenSearchApi.ts`             | `export = OpenSearchAPI`                                                                       |
| `index.js` + `index.d.ts`           | 56 + 76   | `index.ts`                         | 7 runtime exports, type-only exports                                                           |
| `index.mjs`                         | 41        | `index.mjs` (copied, not compiled) | default + 7 named                                                                              |

`Helpers` is phase 5. Until then `Client` constructs `this.helpers` from a minimal `lib/Helpers.ts` that throws `not ported yet` on every method, and the helper tests stay skipped.

## API slice

Hand-write these operations as TypeScript, copying the runtime body from `upstream/api/**.js` exactly and the types from the matching `.d.ts`. These are what the client, events, child, API, and helper tests call.

| Namespace          | Operations                                                                             | Used by                 |
| ------------------ | -------------------------------------------------------------------------------------- | ----------------------- |
| root (`api/_core`) | `info`, `search`, `index`, `bulk`, `msearch`, `scroll`, `clearScroll`, `count`, `ping` | client, events, helpers |
| `cluster`          | `health`                                                                               | client, child           |
| `cat`              | `health`                                                                               | api                     |

Each file keeps the upstream shape: `function searchFunc(params, options, callback)` that calls `normalizeArguments`, builds `path` and `method`, and returns `this.transport.request({ method, path, querystring, body }, options, callback)`.

Request and response types for the slice: copy only what each `.d.ts` imports from `api/_types`. Anything that pulls in large `_types` trees (search query DSL) can be `Record<string, any>` for now. Phase 7 replaces the slice with generated files, and the oracle type diff checks the real types.

`OpenSearchApi.ts` keeps the upstream lazy namespace pattern from `#1133`: namespaces are getters that construct on first access and cache, bound to the client instance.

## Behavior to preserve

### Client

- Option defaults exactly as upstream (`maxRetries: 3`, `requestTimeout: 30000`, `pingTimeout: 3000`, `sniffEndpoint: '_nodes/_all/http'`, `resurrectStrategy: 'ping'`, `nodeSelector: 'round-robin'`, `name: 'opensearch-js'`, `enableMetaHeader: true`, `enableLongNumeralSupport: false`).
- `cloud` option: `id.split(':')[1]` base64-decoded and split on `$`, `node = https://<es>.<host>`, `compression: 'gzip'`, `suggestCompression: true`, `ssl.secureProtocol: 'TLSv1_2_method'`.
- `Missing node(s) option` `ConfigurationError`.
- Credentials in node URLs move into `auth` (`getAuth`).
- `OPENSEARCH_CLIENT_APIVERSIONING=true` adds the `compatible-with=7` accept header.
- Symbols `kInitialOptions`, `kChild`, `kExtensions`, `kEventEmitter` with the upstream descriptions.
- `on`, `once`, `off`, `emit` are getters returning bound emitter methods.
- `extend(name, opts, fn)`: namespace and root forms, `force`, the `already exists` errors, the `{ makeRequest, result, ConfigurationError }` argument.
- `child(opts)`: shares `connectionPool`, `serializer`, emitter. Copies the transport symbol whose description is `'compatible check'`.
- `close(callback)`: callback or promise.

### Entry points

- `index.ts` uses `export =` an object with exactly `Client`, `Transport`, `ConnectionPool`, `Connection`, `Serializer`, `errors`, `events`.
- `events` values: `response`, `request`, `sniff`, `resurrect`, `serialization`, `deserialization`.
- Type-only exports from `index.d.ts`: `API`, `Types`, `BaseConnectionPool`, `CloudConnectionPool`, `ApiError`, `ApiResponse`, `ResurrectEvent`, `ClientOptions`, `NodeOptions`, `ClientExtendsCallbackOptions`. These go through a `namespace` merge on the exported object.
- `index.mjs` is the upstream file verbatim: `import mod from './index.js'` and re-exports. It is copied to `dist/` by the build, never compiled. One copy of every class serves `import` and `require`.

## Test kit additions

Port `test/utils/index.js` to `test/utils/index.ts`: `skipCompatibleCheck`, `NoCompatibleCheckClient`, and re-exports of the util files from phase 1.

## Tests

| Upstream                                           | Lines     | Notes                                                               |
| -------------------------------------------------- | --------- | ------------------------------------------------------------------- |
| `test/unit/client.test.js`                         | 1271      | 37 `t.plan`. Uses `buildServer`, `MockConnection`                   |
| `test/unit/child.test.js`                          | 320       |                                                                     |
| `test/unit/events.test.js`                         | 326       | Event order and payload shape                                       |
| `test/unit/api.test.js` + `test/unit/api-async.js` | 366 + 105 | Callback, promise, missing-param, abort                             |
| `test/unit/esm/index.test.js` + `index.mjs`        | 29        | Runs against `dist/`. Imports `index.mjs` and asserts named exports |

New tests:

- `test/oracle.test.ts` (from phase 0): runtime export names of `index.ts` equal the oracle's, and the `events` values are equal.
- `test/dual.test.ts` against `dist/`: `(await import('../dist/index.mjs')).errors.ResponseError === require('../dist/index.js').errors.ResponseError`.

## Done when

- All five upstream test files pass. Any test that calls an operation outside the slice is skipped with a `phase 7` comment, and the count of those is written into this file.

Phase 7 skips: **1**

- `test/unit/client.test.ts` — "Cannot override an existing namespace and method" (`indices.delete` is outside the slice)
- Oracle and dual tests pass.
- `node -e "require('@opensearch-ts/v3')"` and `node --input-type=module -e "import('@opensearch-ts/v3')"` both load from a packed tarball.
