# Pinned OpenSearch API spec

This file is the OpenAPI document that produced `@opensearch-project/opensearch` 3.10.0.

- Repository: https://github.com/opensearch-project/opensearch-api-specification
- Commit: `5e65fd814a6997c9877203f2f7243cbcb56d7463`
- Commit date: 2026-09-23T10:31:03-07:00
- Commit subject: Update dependency json-schema-to-typescript to v14.1.0 (#1247)
- Commit URL: https://github.com/opensearch-project/opensearch-api-specification/commit/5e65fd814a6997c9877203f2f7243cbcb56d7463

`opensearch-openapi.yaml` is not stored in that repository. It is the output of `npm run merge` at this commit (`build/opensearch-openapi.yaml`). That merge is what GitHub Pages published to https://api-spec.opensearch.org/opensearch-openapi.yaml, which the 3.10.0 client workflow downloaded on 2026-09-23.

Proof: the unmodified generator from the 3.10.0 worktree (`api_generator`, last source change `f09b334a5`) was run against this file. `diff -rq` against `/tmp/opensearch-js-3.10.0/api` was empty, ignoring the hand-written `utils.js`. No operation allowlist.
