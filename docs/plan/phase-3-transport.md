# Phase 3: Transport

Goal: port `Transport`, the riskiest module, and get its 3,121 lines of tests green before anything is built on top.

## Port

| Upstream                                  | Lines     | v3 file            | Export shape                                                                                                                                                                         |
| ----------------------------------------- | --------- | ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `lib/Transport.js` + `lib/Transport.d.ts` | 782 + 191 | `lib/Transport.ts` | `export = Transport`, plus `Transport.internals = { defaultNodeFilter, roundRobinSelector, randomSelector, generateRequestId, lowerCaseHeaders, toMs }` and `Transport.sniffReasons` |

Port in this order inside the file, running the matching tests after each block:

1. Constructor and option defaults: `Invalid compression` for anything but `'gzip'`, `requestTimeout` through `toMs`, headers merged as `user-agent`, then `accept-encoding: gzip,deflate` when `suggestCompression`, then lower-cased user headers. `sniffInterval`, `_nextSniff`, `sniffOnStart`.
2. `getConnection`, the selectors, `defaultNodeFilter`.
3. `request()` serialization: JSON body, ndjson `bulkBody`, string and stream bodies, `querystring` through `qserialize`, `gzip` request compression and `content-length`.
4. Response handling: decompression, bounded decoding, `HEAD` handling, `ignore`, warnings, `ResponseError`.
5. Retries and sniffing: `maxRetries`, `sniffOnConnectionFault`, `sniff()`.
6. Product check: `kCompatibleCheck`, `kApiVersioning`.

## Behavior to preserve

### Return value

`request(params, options, callback)` returns:

- With a callback: an object `{ then, catch, abort, finally }` that is not a real promise. `abort()` cancels the in-flight request and calls back with `RequestAbortedError`.
- Without a callback: a real `Promise` with an extra `abort()` method, built through the internal `transportReturn` object.

Types follow `TransportRequestCallback` and `TransportRequestPromise<T>` from `Transport.d.ts`.

### Retries

- Retry on `ConnectionError`, `TimeoutError`, and statuses `502`, `503`, `504`. **Not** `429`.
- `maxRetries` per request overrides the client option.
- A failed connection is `markDead` before the retry. A stream body is never retried.

### Response

- `HEAD` returns `body: true` on 2xx and `body: false` on 404.
- `options.ignore` suppresses `ResponseError` for listed statuses.
- JSON is parsed only for `application/json` and `application/vnd.opensearch+json` content types.
- `warnings` comes from the `warning` header split with the upstream regex.
- `meta` carries `context`, `name`, `request.params`, `request.options`, `request.id`, `connection`, `attempts`, `aborted`.

### Bounded decoding (`#1166`)

- Limits from `buffer.constants.MAX_LENGTH`, `MAX_STRING_LENGTH`, and `v8.getHeapStatistics().heap_size_limit`.
- Missing `Content-Length` still caps accumulated size. `unzip` uses `maxOutputLength`.
- `memoryCircuitBreaker: { enabled, maxPercentage }` rejects before buffering a response that would exceed the budget.
- An exceeded limit is a final error, not a retry.

### Product check

- `kCompatibleCheck = Symbol('compatible check')` with states `0` (to be checked), `1` (checking), `2` (checked, ok), `3` (checked, not ok).
- The first request runs `GET /` and accepts `version.distribution === 'opensearch'` or an ODFE `7.x` version. Anything else sets `3` and fails every queued request with `NotCompatibleError`.
- A `401` or `403` on the check sets `2` and emits the "unable to verify the distribution due to security privileges" warning. Other errors reset to `0` so the next request checks again.
- Tests and `child()` locate this symbol by its description. Keep the description string exactly `'compatible check'`.

### Events

`emit` order and payloads: `serialization`, `request`, `deserialization`, `response`, `sniff`. Each carries `(err, result)` where `result.meta` is the same object across events of one request.

### Headers

- `user-agent`: `opensearch-js/<version> (<os> <release>-<arch>; Node.js <version>)`. Read the version from `package.json` at runtime, which now resolves to `@opensearch-ts/v3`'s `3.10.0`.
- `x-opaque-id` from `opaqueIdPrefix` + `options.opaqueId`.
- Host header overwrite from `#1091`.

## Tests

| Upstream                                       | Lines | Notes                                                                |
| ---------------------------------------------- | ----- | -------------------------------------------------------------------- |
| `test/unit/transport.test.js`                  | 2965  | 70 `t.plan` calls. Uses `MockConnection`, `buildServer`, fake timers |
| `test/unit/transport-bounded-decoding.test.js` | 156   | Large payloads. Give it its own fork                                 |
| `test/unit/selectors.test.js`                  | 49    | Moved from phase 2                                                   |

Port `transport.test.js` in the same blocks as the source, so failures point at the block that just changed. Expect this file to take as long as phases 1 and 2 together.

## Done when

- All three test files pass with upstream test counts.
- No `@ts-expect-error` or `any` cast in `lib/Transport.ts` without a comment naming the upstream behavior it preserves.
- `require('./dist/lib/Transport').internals` and `.sniffReasons` match the oracle's keys.
