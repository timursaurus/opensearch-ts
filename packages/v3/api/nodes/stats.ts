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
import type * as Nodes_Stats from "../_types/nodes.stats.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, parsePathParam } = utils;

/**
 * Returns statistical information about nodes in the cluster.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/api-reference/nodes-apis/nodes-usage/ - nodes.stats}
 *
 * @memberOf API-Nodes
 *
 * @param {object} [params]
 * @param {string} [params.completion_fields] - A comma-separated list or wildcard expressions of fields to include in field data and suggest statistics.
 * @param {string} [params.fielddata_fields] - A comma-separated list or wildcard expressions of fields to include in field data statistics.
 * @param {string} [params.fields] - A comma-separated list or wildcard expressions of fields to include in the statistics.
 * @param {array} [params.groups] - A comma-separated list of search groups to include in the search statistics.
 * @param {boolean} [params.include_segment_file_sizes=false] - When `true`,  reports the aggregated disk usage of each one of the Lucene index files (only applies if segment stats are requested).
 * @param {string} [params.level] - Indicates whether statistics are aggregated at the cluster, index, or shard level.
 * @param {string} [params.timeout] - The amount of time to wait for a response. If no response is received before the timeout expires, the request fails and returns an error.
 * @param {array} [params.types] - A comma-separated list of document types for the indexing index metric.
 * @param {string} [params.node_id] - A comma-separated list of node IDs or names used to limit returned information.
 * @param {array} [params.metric] - Limit the information returned to the specified metrics.
 * @param {array} [params.index_metric] - Limit the information returned for indexes metric to the specified index metrics. It can be used only if indexes (or all) metric is specified.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function statsFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, node_id, metric, index_metric, ...querystring } = params;
  node_id = parsePathParam(node_id);
  metric = parsePathParam(metric);
  index_metric = parsePathParam(index_metric);

  const path = ["/_nodes", node_id, "stats", metric, index_metric]
    .filter((c) => c != null)
    .join("/");
  const method = "GET";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace statsFunc {
  export interface Nodes_Stats_Request extends Global.Params {
    completion_fields?: Common.Fields;
    fielddata_fields?: Common.Fields;
    fields?: Common.Fields;
    groups?: string[];
    include_segment_file_sizes?: boolean;
    index_metric?: Nodes_Stats.IndexMetric[];
    level?: Common.Level;
    metric?: Nodes_Stats.Metric[];
    node_id?: Common.NodeIds;
    timeout?: Common.Duration;
    types?: string[];
  }

  export interface Nodes_Stats_Response extends Transport.ApiResponse {
    body: Nodes_Stats_ResponseBody;
  }

  export interface Nodes_Stats_ResponseBody extends Nodes_Common.NodesResponseBase {
    cluster_name?: Common.Name;
    nodes: Record<string, Nodes_Stats.Stats>;
  }
}

export = statsFunc;
