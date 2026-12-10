/* oxlint-disable no-unused-vars, no-unused-expressions -- ported type tests */
/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 */

import { expectTypeOf } from "vitest";

// oxlint-disable-next-line import/default -- export = compiles to module.exports
import opensearch from "../../index.js";

const Client = opensearch.Client;
type Client = opensearch.Client;

const client = new Client({ node: "http://localhost:9200" });

// Search hits are an array of hits, not a hit that is also an array (#1112).
(async () => {
  const response = await client.search({ index: "test" });
  const hits = response.body.hits.hits;
  expectTypeOf(hits[0]._id).toExtend<string | undefined>();
  // @ts-expect-error
  hits._source;
})();
