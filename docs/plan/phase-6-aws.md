# Phase 6: AWS signers

Goal: port both SigV4 entry points with their tests green. Can run in parallel with phase 5.

## Port

| Upstream                                | Lines   | v3 file                            | Export shape                                                                               |
| --------------------------------------- | ------- | ---------------------------------- | ------------------------------------------------------------------------------------------ |
| `lib/aws/shared.js`                     | 219     | `lib/aws/shared.ts`                | `module.exports.giveAwsCredentialProviderLoader`, `module.exports.giveAwsV4Signer` (named) |
| `lib/aws/errors.js`                     | 24      | `lib/aws/errors.ts`                | `export = AwsSigv4SignerError`                                                             |
| `lib/aws/AwsSigv4Signer.js`             | 52      | `lib/aws/AwsSigv4Signer.ts`        | `export = AwsSigv4Signer`                                                                  |
| `lib/aws/AwsSigv4Signer-sdk-v3.js`      | 32      | `lib/aws/AwsSigv4Signer-sdk-v3.ts` | `export = AwsSigv4Signer`                                                                  |
| `lib/aws/index.js` + `index.d.ts`       | 19 + 40 | `lib/aws/index.ts`                 | `{ AwsSigv4Signer, AwsSigv4SignerError }`                                                  |
| `lib/aws/index-v3.js` + `index-v3.d.ts` | 19 + 20 | `lib/aws/index-v3.ts`              | `{ AwsSigv4Signer, AwsSigv4SignerError }`                                                  |

Types `AwsSigv4SignerOptions` and `AwsSigv4SignerResponse` stay exported from both index files.

## Behavior to preserve

- `giveAwsV4Signer` returns `{ Connection, Transport }` subclasses. The `Connection` subclass signs each request with `aws4.sign` using `service` (`es` default, `aoss` supported), `region`, and the current credentials.
- `aoss` requests: `x-amz-content-sha256` header from the body hash, computed with `crypto`.
- The `Transport` subclass refreshes credentials before a request when they are expired or about to expire.
- Credential shape detection: SDK v2 (`needsRefresh`, `expired`, `expireTime`) vs SDK v3 (`expiration`). Both branches stay.
- `./aws` entry: uses `aws4`. Its default credential loader tries `await import('@aws-sdk/credential-provider-node')` first, then `await import('aws-sdk')`, then throws `Unable to find a valid AWS SDK`.
- `./aws-v3` entry: `await import('@aws-sdk/credential-provider-node')` only, else throws `Missing '@aws-sdk/credential-provider-node' module`.
- These are real dynamic imports. They must survive compilation as `import()`, not become `require()` (port rule 8). Add a test that loads the compiled `dist/lib/aws/AwsSigv4Signer.js` and checks the source still contains `import(`.
- `AwsSigv4SignerError` for missing `region` or `getCredentials`.

## Dependencies

- Runtime: `aws4` (already in v3 dependencies). `crypto` is Node built-in.
- AWS SDKs stay optional. Upstream lists none of them as dependencies and loads them at runtime through `require`. Keep that, and add `@aws-sdk/types` as a dev dependency for types only.
- Test dev dependencies: `@aws-sdk/credential-provider-node` and `aws-sdk` v2 at the versions the upstream tests exercise.

## Tests

| Upstream                                             | Lines |
| ---------------------------------------------------- | ----- |
| `test/unit/lib/aws/awssigv4signer.test.js`           | 895   |
| `test/unit/lib/aws/awssignv4signer-versions.test.js` | 92    |

These tests stub credential providers and check signed headers. They hit `buildServer`, not AWS.

## Done when

- Both test files pass with upstream test counts.
- `require('./dist/lib/aws')` and `require('./dist/lib/aws/index-v3')` expose the same keys as the oracle's `./aws` and `./aws-v3`.
