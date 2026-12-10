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
import type * as Nodes_Info from "../_types/nodes.info.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, parsePathParam } = utils;

/**
 * Returns information about nodes in the cluster.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/api-reference/nodes-apis/nodes-info/ - nodes.info}
 *
 * @memberOf API-Nodes
 *
 * @param {object} [params]
 * @param {boolean} [params.flat_settings=false] - When `true`, returns settings in flat format.
 * @param {string} [params.timeout] - The amount of time to wait for a response. If no response is received before the timeout expires, the request fails and returns an error.
 * @param {array} [params.metric] - Limits the information returned to the specific metrics. Supports a comma-separated list, such as `http,ingest`.
 * @param {string} [params.node_id] - A comma-separated list of node IDs or names used to limit returned information.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function infoFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, metric, node_id, ...querystring } = params;
  metric = parsePathParam(metric);
  node_id = parsePathParam(node_id);

  const path = ["/_nodes", node_id, metric].filter((c) => c != null).join("/");
  const method = "GET";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace infoFunc {
  export interface Nodes_Info_Request extends Global.Params {
    flat_settings?: boolean;
    metric?: Nodes_Info.Metric[];
    node_id?: Common.NodeIds;
    timeout?: Common.Duration;
  }

  export interface Nodes_Info_Response extends Transport.ApiResponse {
    body: Nodes_Info_ResponseBody;
  }

  export interface Nodes_Info_ResponseBody extends Nodes_Common.NodesResponseBase {
    cluster_name: Common.Name;
    nodes: Record<string, Nodes_Info.NodeInfo>;
  }
}

export = infoFunc;
