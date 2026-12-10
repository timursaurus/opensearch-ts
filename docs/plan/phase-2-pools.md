# Phase 2: Connection pools

Goal: port the three pools and their shared index, with pool and selector tests green.

## Port

| Upstream                                    | Lines    | v3 file                           | Export shape                                                  |
| ------------------------------------------- | -------- | --------------------------------- | ------------------------------------------------------------- |
| `lib/pool/BaseConnectionPool.js`            | 286      | `lib/pool/BaseConnectionPool.ts`  | `export = BaseConnectionPool`                                 |
| `lib/pool/ConnectionPool.js`                | 256      | `lib/pool/ConnectionPool.ts`      | `export = ConnectionPool`                                     |
| `lib/pool/CloudConnectionPool.js`           | 74       | `lib/pool/CloudConnectionPool.ts` | `export = CloudConnectionPool`                                |
| `lib/pool/index.js` + `lib/pool/index.d.ts` | 40 + 256 | `lib/pool/index.ts`               | `{ BaseConnectionPool, ConnectionPool, CloudConnectionPool }` |

Pool types live in `lib/pool/index.d.ts` upstream, which exports `ConnectionPoolOptions`, `getConnectionOptions`, `BasicAuth`, `AwsSigv4Auth`, `internals`, `resurrectOptions`, `ResurrectEvent`, and the three classes. Keep exactly that list exported from `lib/pool/index.ts`.

## Behavior to preserve

### BaseConnectionPool

- `addConnection` accepts a string, a URL, an options object, or an array of any of those. Duplicate ids throw `Connection with id '...' is already present`.
- `urlToHost` and `nodesToHost`: the `publish_address` parsing for sniff results, including the `hostname/ip:port` form and IPv6.
- `update()` keeps existing connections whose id matches and closes the rest.
- `empty(callback)` closes every connection, then calls back.

### ConnectionPool

- `markDead`: `deadCount++`, `resurrectTimeout = Date.now() + resurrectTimeout * 2 ** min(deadCount - 1, resurrectTimeoutCutoff)` with `resurrectTimeoutCutoff = 5`, dead list sorted by `resurrectTimeout`.
- The guard that ignores `markDead` for a connection removed by `update()`.
- `resurrect` strategies `none`, `ping`, `optimistic`. An invalid strategy fails the constructor `assert`. Emitted as a `resurrect` event with `{ strategy, name, request: { id }, isAlive, connection }`.
- `getConnection(opts)` runs `resurrect` first, then `opts.filter` (default `() => true`), then `opts.selector`. The default that skips `cluster_manager` / `master`-only nodes is `defaultNodeFilter` in Transport, passed in by Transport.

### Selectors

`roundRobinSelector` and `randomSelector` live on `Transport.internals` upstream, so `selectors.test.js` moves to phase 3.

### CloudConnectionPool

- Holds one connection in `cloudConnection`. `getConnection()` returns it with no filter, selector, or status check.
- `update()` calls the base `update`, then sets `cloudConnection = connections[0]`.
- `empty()` clears `cloudConnection` after the base `empty` finishes.
- `markDead` and `markAlive` are inherited from `BaseConnectionPool`, not overridden.

## Tests

| Upstream                                  | Lines | Phase |
| ----------------------------------------- | ----- | ----- |
| `test/unit/base-connection-pool.test.js`  | 661   | 2     |
| `test/unit/connection-pool.test.js`       | 913   | 2     |
| `test/unit/cloud-connection-pool.test.js` | 67    | 2     |
| `test/unit/selectors.test.js`             | 49    | 3     |

`connection-pool.test.js` uses `@sinonjs/fake-timers` for resurrect timing. Install the clock exactly where upstream does, and uninstall in `onTestFinished`.

## Done when

- The three pool test files pass with the upstream test counts.
- `require('./dist/lib/pool')` exposes exactly `BaseConnectionPool`, `ConnectionPool`, `CloudConnectionPool`.
