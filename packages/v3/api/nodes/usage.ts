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
import type * as Nodes_Usage from "../_types/nodes.usage.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, parsePathParam } = utils;

/**
 * Returns low-level information about REST actions usage on nodes.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/ - nodes.usage}
 *
 * @memberOf API-Nodes
 *
 * @param {object} [params]
 * @param {string} [params.timeout] - Period to wait for a response. If no response is received before the timeout expires, the request fails and returns an error.
 * @param {string} [params.node_id] - A comma-separated list of node IDs or names to limit the returned information; use `_local` to return information from the node you're connecting to, leave empty to get information from all nodes
 * @param {array} [params.metric] - Limits the information returned to the specific metrics. A comma-separated list of the following options: `_all`, `rest_actions`.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function usageFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, node_id, metric, ...querystring } = params;
  node_id = parsePathParam(node_id);
  metric = parsePathParam(metric);

  const path = ["/_nodes", node_id, "usage", metric].filter((c) => c != null).join("/");
  const method = "GET";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace usageFunc {
  export interface Nodes_Usage_Request extends Global.Params {
    metric?: Nodes_Usage.Metric[];
    node_id?: Common.NodeIds;
    timeout?: Common.Duration;
  }

  export interface Nodes_Usage_Response extends Transport.ApiResponse {
    body: Nodes_Usage_ResponseBody;
  }

  export interface Nodes_Usage_ResponseBody extends Nodes_Common.NodesResponseBase {
    cluster_name: Common.Name;
    nodes: Record<string, Nodes_Usage.NodeUsage>;
  }
}

export = usageFunc;
