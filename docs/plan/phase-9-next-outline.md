# Phase 9: v4 plan

Status: proposed 2026-12-22. It replaces the earlier outline and changes some decisions locked in [README](README.md) (HTTP layer, Node floor, dependencies). Update the README once this is approved.

v4 is `packages/next`: a new client, not a port. It never imports from v3.

## Gate: finish v3 first

The release blockers found on 2026-12-22 are fixed: root and helper types, event listener types, string `auth`, ESM deep imports, package metadata, and types for consumers without `esModuleInterop`. `packages/v3/test/package/consumer.ts` guards them. It compiles against upstream and against the packed tarball.

Left before publishing: add an `NPM_TOKEN` repository secret, then push the tag `v3.10.0`, which runs `.github/workflows/release-v3.yml`.

Should have: integration tests against a real OpenSearch server, and Node 18 in CI or a higher `engines` floor.

Not in v3: fixes for bugs inherited from 3.10.0 (bulk uses `PUT` with an index, bulk helper concurrency, retry duplicates, missing aggregation fields). v3 promises 3.10.0 behavior. Take such fixes when upstream releases them. v4 fixes them now.

## Decisions

| Topic            | Decision                                                                                                                                                                                                                       | Reason                                                                                                                                                                                             |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Module format    | ESM only. `exports` uses `types` + `default`, not `import`. No top-level await.                                                                                                                                                | An `import`-only map breaks `require()` with `ERR_PACKAGE_PATH_NOT_EXPORTED`. With `default`, CommonJS users can still `require` it.                                                               |
| Node             | `>=22.19.0`                                                                                                                                                                                                                    | Node 20 is end-of-life. undici 8 needs 22.19.                                                                                                                                                      |
| HTTP             | `undici.request()`, with `allowH2: false` on our own `Agent`                                                                                                                                                                   | Global `fetch` rejects an npm undici 8 `Agent` on Node 22 and 24. `fetch` also forbids GET bodies, ignores a custom `host`, follows redirects and hides compressed sizes.                          |
| Custom transport | A `tls` option for the common case, and a `dispatcher` option (undici 7 or later). Re-export `Agent` and `ProxyAgent`. No `fetch` option in 4.0.                                                                               | Covers TLS, proxies and `MockAgent` tests. A user's dispatcher controls its own protocol. Warn against `RetryAgent`, which bypasses our retry policy. Add `fetch` when someone needs LLRT or edge. |
| Dependencies     | `undici`, `secure-json-parse`                                                                                                                                                                                                  | Node 22 has `JSON.rawJSON` and reviver `context.source`, so `json11` is not needed.                                                                                                                |
| Big integers     | Opt-in `bigint: true`, using the native reviver                                                                                                                                                                                | About 6 times slower than plain parsing, so off by default.                                                                                                                                        |
| Requests         | `client.search({ index, body }, options)`, as in v3                                                                                                                                                                            | Path, query and body keys never collide, and migration is small.                                                                                                                                   |
| Responses        | The parsed body. `{ meta: true }` returns `{ body, statusCode, headers }`. HEAD methods return `boolean`.                                                                                                                      | Callers nearly always want only the body.                                                                                                                                                          |
| Style            | Promises and `AbortSignal` only. No callbacks, `extend()`, `child()` or event emitter.                                                                                                                                         |                                                                                                                                                                                                    |
| Types            | `unknown` for schemaless data, `null` rendered as `null`, `search<TDocument = unknown>`. Open multi-value enums only. Single-value enums and discriminators stay literal.                                                      |                                                                                                                                                                                                    |
| Nodes            | Round-robin. A failed node is skipped for a cooldown. If all are cooling down, use the one that recovers first. Connection errors, resets, 502, 503 and 504 start a cooldown. Timeouts, 429 and other 4xx do not. No sniffing. | Never fail with "no living connections" without trying. One slow query must not remove a healthy node.                                                                                             |
| Auth             | `auth: { username, password }`, `{ bearer: string \| () => Promise<string> }`, or a signer                                                                                                                                     |                                                                                                                                                                                                    |
| AWS              | `@opensearch-ts/next/aws`: a signer that runs on every attempt. Smithy and the credential provider are optional peers.                                                                                                         | Host and date change per retry. The peers weigh about 20 MB.                                                                                                                                       |
| Lifecycle        | `close()` and `Symbol.asyncDispose`. Neither closes a dispatcher the user supplied.                                                                                                                                            |                                                                                                                                                                                                    |
| Raw requests     | `client.request({ method, path, ... })` replaces the `http` namespace. Never replay-safe unless the caller says so.                                                                                                            | A raw path can reach any API, including scroll.                                                                                                                                                    |
| Helpers          | Bulk only                                                                                                                                                                                                                      |                                                                                                                                                                                                    |
| Observability    | One `onRequest` hook with operation name, attempt, node and result. Users can also use undici's `diagnostics_channel`.                                                                                                         |                                                                                                                                                                                                    |

## Retry policy

v3 can write a document four times: one `index` call without an ID was received four times by a fake server after a reset, a timeout, a truncated response, and a 503.

| Failure                                                                               | Replay-safe operation | Other operations |
| ------------------------------------------------------------------------------------- | --------------------- | ---------------- |
| Nothing was sent (`ECONNREFUSED`, `ENOTFOUND`, connect timeout, refused proxy tunnel) | retry                 | retry            |
| Reset, truncated body, 502, 503, 504                                                  | retry                 | fail             |
| Request timeout, 429, other 4xx, size limit, caller abort                             | fail                  | fail             |

- Retries use the next node, jittered backoff, and `maxRetries` (default 3). Stream bodies are never retried.
- The generator emits the flag. Safe means the operation offers GET or HEAD, except `scroll` (can skip a page) and `notifications.send_test` (sends twice). Everything else is unsafe.
- POST-only reads such as `sql.query` therefore start as unsafe. Add them to a reviewed list as needed.
- `connectTimeout` is separate from, and shorter than, the attempt deadline. Otherwise a dead node looks like a request timeout and never fails over.
- Detect a caller abort with `signal.aborted`, not the error name: undici also reports a refused proxy tunnel as `AbortError`.
- Callers can override per request with `idempotent: true`, for example for `index` with an explicit ID.

## Phases

Each phase ends green on `lint`, `format`, `typecheck` and `test` for the whole workspace, with no diff in `packages/v3`.

### 9.1 Contract

Hand-write five operations against a stub transport: `search`, `index`, `bulk`, `indices.exists`, `cat.indices`. They cover generics, an unsafe write, ndjson, HEAD, and text responses.

- Files: `packages/next/src/{Client,types}.ts`, `src/api/*` (later replaced by generated files), `test/contract.test-d.ts`.
- `meta` uses overloads: default, `meta: true`, and `meta?: boolean` returning the union. A second inferred type parameter breaks `search<Doc>(params, { meta: true })`.
- Done when: type tests pin narrowing of `mapping.Property`, request, response, `meta: true`, `unknown` and generic behavior, and you have approved the call sites.

This comes first because every later phase copies these shapes 486 times.

### 9.2 Runtime

- Files: `src/{Transport,nodes,errors,serializer}.ts`.
- Once per request: serialize, gzip. Per attempt: pick a node, set `host`, sign, send.
- TypeScript's `esnext` lib lacks `JSON.rawJSON` and the reviver `context`, so declare them locally.
- One deadline per attempt (default 30s) covers connecting and reading the body. Turn off undici's own 300s timers.
- Limit both compressed and decompressed response size.
- Errors: `ConnectionError`, `TimeoutError`, `ResponseError`, `DeserializationError`, `ConfigurationError`. A non-JSON 5xx is a `ResponseError` with raw text. Credentials never appear in an error, including when logged. A caller abort rethrows the signal's reason.
- Move credentials out of node URLs into the auth header.
- Done when these pass against local servers: every cell of the retry table, two-node failover, all nodes down, a slow query that does not cool its node down, connect timeout, refused proxy tunnel, TLS with the fixture certificate, proxy, abort during the body, both size limits, a gzip bomb, `__proto__` payloads, and big integers in both directions.

### 9.3 Generator

- Add a target config: output folder, templates, renderers, spec file. Today `--target` rejects anything but `v3` and the output path is hardcoded. Remove the global `TypesContainer.REPO` state.
- v4 gets its own pinned spec, newer than v3's. It adds at least 13 operations, plus 26 more once upstream PR 1185 lands.
- v4-only type fixes: `anyOf` inside `allOf` dropped (upstream issue 1154, see PR 1162), `null` rendered as `undefined`, schemaless as `any`, closed enums, generics never passed through.
- Choose the method per matched path: with a body, POST if that path accepts it; without one, GET if offered; otherwise the method the spec lists. `indices.put_alias` accepts POST only on the path with a name. This also fixes `bulk` using `PUT` (issue 1171).
- Emit one class per namespace, `Client` composing them, subpath exports, and the replay-safe flag.
- Done when: the five generated operations match the 9.1 contract, all operations type-check, the safe list is snapshotted, and regeneration is checked in CI for both targets.

### 9.4 Bulk helper and AWS

Can run in parallel once 9.2 and the `bulk` operation exist.

- Bulk: accepts `Iterable` or `AsyncIterable`, a FIFO queue with bounded concurrency, flush by bytes and by interval, scripted updates, mixed operations including delete. Reports dropped documents through `onDrop`.
- Bulk retries: items that returned 429, and the whole flush when the request itself returns 429. After a reset, 502, 503 or 504, retry only if the caller set `idempotent`. Otherwise report the flush through `onDrop` as outcome unknown.
- Regression tests for upstream issues 185, 192, 209, 593 and 1061.
- AWS: signatures compared with `aws4` as a dev dependency, re-signing on retry, credential refresh, and the AOSS `x-amz-content-sha256` header. Reject stream bodies: AOSS support for unsigned payloads is unverified.

### 9.5 Real server

- CI job with OpenSearch in Docker: the latest 2.x and 3.x.
- Smoke-test CRUD, search, bulk helper, scroll, HEAD, cat text output, and the six GET-only operations with a body.
- Run this earlier if Docker is already set up for v3. AOSS needs an AWS account, so test it manually before the stable release.

### 9.6 Release

- Pack test: `import` and `require` on Node 22 and 24, each subpath, and types under `nodenext` and `bundler`. CommonJS TypeScript users need `node20` or `nodenext`: `node16` rejects ESM-only packages (TS1479). Say so in the migration guide.
- Migration guide from v3: return values, removed APIs, errors, retries, timeouts.
- Publish `4.0.0-alpha.0`, then collect feedback before `4.0.0`.

## Left out until someone asks

`fetch` option, sniffing, HTTP/2, scroll, search and msearch helpers, OpenTelemetry package, API key auth, event-stream responses, benchmarks.

## Open questions

1. Package name. `@opensearch-ts/next` will look odd once 4.0.0 is stable, and npm names cannot be changed. Decide before the first publish. `@opensearch-ts/client` is an option.
2. Response shape: body only by default, as above, or keep v3's `{ body, statusCode, headers }`? Decide in 9.1.

## Evidence

Tested locally on 2026-12-22: the undici and `fetch` matrix on Node 20 to 26, retry duplicates, `require()` of the exports map, native big integers, Smithy against `aws4`. Not tested: a real OpenSearch server, AOSS, LLRT.
