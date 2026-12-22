# @opensearch-ts/v3

TypeScript port of [@opensearch-project/opensearch](https://github.com/opensearch-project/opensearch-js) 3.10.0.

Requires Node.js 18 or newer.

Install it under the upstream name with an npm alias:

```json
{
  "dependencies": {
    "@opensearch-project/opensearch": "npm:@opensearch-ts/v3@^3.10.0"
  }
}
```

The [changelog](CHANGELOG.md) lists the few type differences. Otherwise the API matches 3.10.0, including `./aws`, `./aws-v3`, and deep paths such as `lib/Transport.js`. See the [upstream user guide](https://github.com/opensearch-project/opensearch-js/blob/3.10.0/USER_GUIDE.md) and the [OpenSearch documentation](https://opensearch.org/docs/latest/).
