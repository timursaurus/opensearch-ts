# Phase 9: v4 outline (deferred)

Starts after v3 ships. This file records the decisions so far. It gets split into detailed phase files when v4 work begins.

## Decisions

- Package `@opensearch-ts/next`, version `4.0.0`, folder `packages/next`.
- ESM only: `"type": "module"`, one `tsc` emit, `exports` with `import` and `types` only. Target ES2022, `engines.node >=20`, `sideEffects: false`.
- HTTP: global `fetch` with an undici `Agent` / `ProxyAgent` dispatcher built from `ssl` (`ca`, `cert`, `key`, `rejectUnauthorized`) and `proxy` options. A custom `fetch` option overrides it. Streaming request bodies set `duplex: "half"`.
- Failover: round-robin over nodes. Retry the next node on connection errors and `502/503/504` up to `maxRetries`. A failed node is skipped for a cooldown. No sniffing, no resurrect pool.
- Promises only. No callback thenable, `extend()`, or `child()`. Cancellation with `AbortSignal`.
- Typed error classes that carry `Request` and `Response` when available.
- Types match the wire. `_source` and schemaless bodies are `unknown`. Extra response fields pass through. Enums are open (`"a" | "b" | (string & {})`).
- Namespaces are standalone classes built from a transport. `Client` composes them. Subpath exports per namespace.
- AWS SigV4 as a fetch wrapper on AWS SDK v3 only.
- Long numerals: opt-in `BigInt` through `json11`.
- Runtime dependencies: `undici`, `json11`, `secure-json-parse`.
- Helpers: bulk only at first.
- Generated from the same parser in `packages/generator`, with `templates/next/`. v4 may move to a newer spec than v3's pin.

## Rough order

1. Runtime: transport, node selection and failover, errors, serializer, undici dispatcher.
2. Generator target `next` for `ping`, `info`, `search`, `bulk`. Tests against a local HTTPS server with the self-signed fixture, two-node failover, and `AbortSignal`.
3. Full API emit with namespace subpath exports.
4. Bulk helper and AWS fetch wrapper.
5. Packaging and docs.
