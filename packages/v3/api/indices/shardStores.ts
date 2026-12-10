/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 */

/*
 * This file was generated from the OpenSearch API Spec. Do NOT edit it
 * manually. If you want to make changes, either update the spec or
 * modify the API generator.
 */

"use strict";

// oxlint-disable-next-line import/default -- export = compiles to module.exports
import utils from "../utils.js";
import type * as Common from "../_types/_common.js";
import type * as Global from "../_types/_global.js";
import type * as Indices_ShardStores from "../_types/indices.shard_stores.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, parsePathParam } = utils;

/**
 * Provides store information for shard copies of indexes.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/ - indices.shard_stores}
 *
 * @memberOf API-Indices
 *
 * @param {object} [params]
 * @param {boolean} [params.allow_no_indices=false] - If `false`, the request returns an error if any wildcard expression, index alias, or `_all` value targets only missing or closed indexes. This behavior applies even if the request targets other open indexes.
 * @param {string} [params.expand_wildcards] - Type of index that wildcard patterns can match. If the request can target data streams, this argument determines whether wildcard expressions match hidden data streams.
 * @param {boolean} [params.ignore_unavailable=false] - If `true`, missing or closed indexes are not included in the response.
 * @param {string} [params.status=yellow,red] - A list of shard health statuses used to limit the request.
 * @param {string} [params.index] - Limits health reporting to a specific source. Can be a single source or a comma-separated list of sources (comprised of data streams, indexes, and aliases).
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function shardStoresFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, index, ...querystring } = params;
  index = parsePathParam(index);

  const path = ["", index, "_shard_stores"].filter((c) => c != null).join("/");
  const method = "GET";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace shardStoresFunc {
  export interface Indices_ShardStores_Request extends Global.Params {
    allow_no_indices?: boolean;
    expand_wildcards?: Common.ExpandWildcards;
    ignore_unavailable?: boolean;
    index?: Common.Indices;
    status?: Indices_ShardStores.ShardStoreStatus | Indices_ShardStores.ShardStoreStatus[];
  }

  export interface Indices_ShardStores_Response extends Transport.ApiResponse {
    body: Indices_ShardStores_ResponseBody;
  }

  export type Indices_ShardStores_ResponseBody = {
    indices: Record<string, Indices_ShardStores.IndicesShardStores>;
  };
}

export = shardStoresFunc;
