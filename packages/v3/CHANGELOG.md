# Changelog

## 3.10.0

TypeScript port of `@opensearch-project/opensearch` 3.10.0.

Breaking:

- `engines.node` is raised from `>=14` to `>=18`.

Type differences from 3.10.0:

- `BaseConnectionPool` and `CloudConnectionPool` are exported from the root as types only. Upstream declares them as values there, but they are `undefined` at runtime. Import the classes from `lib/pool/index.js`.
- `events` has literal types, and `client.on` accepts `serialization` and `deserialization`. `client.on(events.RESPONSE, ...)` now type-checks.
- The `ConfigurationError` passed to `extend` callbacks is typed as the class it is, not as an instance.
