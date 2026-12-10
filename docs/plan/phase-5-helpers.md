# Phase 5: Helpers

Goal: replace the phase 4 placeholder with the real `client.helpers` and get the 3,003 lines of helper tests green.

## Port

| Upstream                              | Lines     | v3 file          | Export shape       |
| ------------------------------------- | --------- | ---------------- | ------------------ |
| `lib/Helpers.js` + `lib/Helpers.d.ts` | 800 + 171 | `lib/Helpers.ts` | `export = Helpers` |

`Helpers.d.ts` exports `ScrollSearchResponse`, `BulkHelper`, `BulkStats`, `BulkHelperOptions`, `OnDropDocument`, `MsearchHelperOptions`, `MsearchHelper`, and the class as `export default`. The action types (`IndexAction`, `CreateAction`, `UpdateAction`, `DeleteAction`, `Action`) and `callbackFn` are module-private. Keep that split: exported ones through a `namespace Helpers` merge, private ones unexported. The `export default` vs `export =` difference goes on the phase 7 allowlist (port rule 4).

## Behavior to preserve

### Shared

- `kClient` and `kMetaHeader` symbols with upstream descriptions.
- `maxRetries` comes from the client option.

### `search`

Returns `body.hits.hits.map(d => d._source)`. Throws `ResponseError` unless the status is in `ignore`.

### `scrollSearch` and `scrollDocuments`

- Async generators. `scrollSearch` yields the full response with a `clear()` method and `documents`. `scrollDocuments` yields each `_source`.
- Retries `429` with `wait` backoff up to `maxRetries` (helpers retry `429`, unlike Transport).
- Always calls `clearScroll` on exit, including on `break`.

### `msearch`

- Batches by `operations` count and `flushInterval`. `concurrency` caps in-flight requests.
- Callback and promise forms for each `search()` call. `stop(error)` rejects pending searches.
- Retries `429` per batch.

### `bulk`

- Input: array, async iterable, Node `Readable`, or `Buffer` / string lines.
- `onDocument` returns `index`, `create`, `update`, or `delete` actions. Mixed operations in one batch (`#1126`).
- Flushes on `flushBytes` or `flushInterval`. `concurrency` caps in-flight bulks.
- Retries documents with `429` up to `retries` with `wait`, then calls `onDrop`.
- `refreshOnCompletion` with `true` or an index name.
- Result stats: `total`, `failed`, `retry`, `successful`, `noop`, `time`, `bytes`, `aborted`.
- `abort()` stops reading input and resolves with `aborted: true`.

## Tests

| Upstream                            | Lines | Notes                                                                 |
| ----------------------------------- | ----- | --------------------------------------------------------------------- |
| `test/unit/helpers/bulk.test.js`    | 1690  | `into-stream`, `split2`, fixtures `small-dataset.ndjson`, fake timers |
| `test/unit/helpers/msearch.test.js` | 785   | `workq`                                                               |
| `test/unit/helpers/scroll.test.js`  | 414   |                                                                       |
| `test/unit/helpers/search.test.js`  | 114   |                                                                       |

Unskip any phase 4 client test that was waiting on helpers.

## Done when

- The four helper test files pass with upstream test counts.
- No helper test is skipped.
