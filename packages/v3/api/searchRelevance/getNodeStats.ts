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
import type * as Nodes_Common from "../_types/nodes._common.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, parsePathParam, handleMissingParam } = utils;

/**
 * Gets stats by node.
 * <br/> See Also: {@link undefined - search_relevance.get_node_stats}
 *
 * @memberOf API-Search-Relevance
 *
 * @param {object} params
 * @param {string} [params.flat_stat_paths] - Requests flattened stat paths as keys
 * @param {string} [params.include_all_nodes] - Whether to include all nodes
 * @param {string} [params.include_individual_nodes] - Whether to include individual nodes
 * @param {string} [params.include_info] - Whether to include info
 * @param {string} [params.include_metadata] - Whether to include metadata
 * @param {string} params.node_id - The node id
 * @param {string} [params.stat] - The statistic to return
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function getNodeStatsFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.node_id == null) return handleMissingParam("node_id", this, callback);

  let { body, node_id, stat, ...querystring } = params;
  node_id = parsePathParam(node_id);
  stat = parsePathParam(stat);

  const path = ["/_plugins/_search_relevance", node_id, "stats", stat]
    .filter((c) => c != null)
    .join("/");
  const method = "GET";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace getNodeStatsFunc {
  export interface SearchRelevance_GetNodeStats_Request extends Global.Params {
    flat_stat_paths?: string;
    include_all_nodes?: string;
    include_individual_nodes?: string;
    include_info?: string;
    include_metadata?: string;
    node_id: string;
    stat?: string;
  }

  export interface SearchRelevance_GetNodeStats_Response extends Transport.ApiResponse {
    body: SearchRelevance_GetNodeStats_ResponseBody;
  }

  export interface SearchRelevance_GetNodeStats_ResponseBody
    extends Nodes_Common.NodesResponseBase {
    all_nodes?: Record<string, any>;
    cluster_name?: Common.Name;
    info?: Record<string, any>;
    nodes: Record<string, any>;
  }
}

export = getNodeStatsFunc;
