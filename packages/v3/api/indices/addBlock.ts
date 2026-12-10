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
import type * as Indices_AddBlock from "../_types/indices.add_block.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, parsePathParam, handleMissingParam } = utils;

/**
 * Adds a block to an index.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/ - indices.add_block}
 *
 * @memberOf API-Indices
 *
 * @param {object} params
 * @param {boolean} [params.allow_no_indices] - Whether to ignore if a wildcard indexes expression resolves into no concrete indexes. (This includes `_all` string or when no indexes have been specified).
 * @param {string} [params.cluster_manager_timeout] - Operation timeout for connection to cluster-manager node.
 * @param {string} [params.expand_wildcards] - Whether to expand wildcard expression to concrete indexes that are open, closed or both.
 * @param {boolean} [params.ignore_unavailable] - Whether specified concrete indexes should be ignored when unavailable (missing or closed).
 * @param {string} [params.master_timeout] DEPRECATED - Specify timeout for connection to cluster manager.
 * @param {string} [params.timeout] - Explicit operation timeout
 * @param {string} params.block - The block to add (one of `read`, `write`, `read_only` or `metadata`).
 * @param {string} params.index - A comma separated list of indexes to add a block to.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function addBlockFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.block == null) return handleMissingParam("block", this, callback);
  if (params.index == null) return handleMissingParam("index", this, callback);

  let { body, block, index, ...querystring } = params;
  block = parsePathParam(block);
  index = parsePathParam(index);

  const path = "/" + index + "/_block/" + block;
  const method = "PUT";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace addBlockFunc {
  export interface Indices_AddBlock_Request extends Global.Params {
    allow_no_indices?: boolean;
    block: Indices_AddBlock.IndicesBlockOptions;
    cluster_manager_timeout?: Common.Duration;
    expand_wildcards?: Common.ExpandWildcards;
    ignore_unavailable?: boolean;
    index: Common.Indices;
    master_timeout?: Common.Duration;
    timeout?: Common.Duration;
  }

  export interface Indices_AddBlock_Response extends Transport.ApiResponse {
    body: Indices_AddBlock_ResponseBody;
  }

  export interface Indices_AddBlock_ResponseBody extends Common.AcknowledgedResponseBase {
    indices: Indices_AddBlock.IndicesBlockStatus[];
    shards_acknowledged: boolean;
  }
}

export = addBlockFunc;
