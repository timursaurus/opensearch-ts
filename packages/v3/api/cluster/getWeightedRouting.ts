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
import type * as Cluster_WeightedRouting from "../_types/cluster.weighted_routing.js";
import type * as Global from "../_types/_global.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, parsePathParam, handleMissingParam } = utils;

/**
 * Fetches weighted shard routing weights.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/api-reference/cluster-api/cluster-awareness/#example-request-viewing-the-configuration - cluster.get_weighted_routing}
 *
 * @memberOf API-Cluster
 *
 * @param {object} params
 * @param {string} params.attribute - The name of the awareness attribute.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function getWeightedRoutingFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.attribute == null) return handleMissingParam("attribute", this, callback);

  let { body, attribute, ...querystring } = params;
  attribute = parsePathParam(attribute);

  const path = "/_cluster/routing/awareness/" + attribute + "/weights";
  const method = "GET";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace getWeightedRoutingFunc {
  export interface Cluster_GetWeightedRouting_Request extends Global.Params {
    attribute: string;
  }

  export interface Cluster_GetWeightedRouting_Response extends Transport.ApiResponse {
    body: Cluster_GetWeightedRouting_ResponseBody;
  }

  export interface Cluster_GetWeightedRouting_ResponseBody
    extends Cluster_WeightedRouting.WeightsBase {
    discovered_cluster_manager?: boolean;
  }
}

export = getWeightedRoutingFunc;
