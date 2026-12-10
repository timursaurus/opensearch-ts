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
import type * as Common from "../_types/_common.js";
import type * as Global from "../_types/_global.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, parsePathParam, handleMissingParam } = utils;

/**
 * Updates weighted shard routing weights.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/api-reference/cluster-api/cluster-awareness/#example-request-updating-the-configuration - cluster.put_weighted_routing}
 *
 * @memberOf API-Cluster
 *
 * @param {object} params
 * @param {string} params.attribute - The name of awareness attribute, usually `zone`.
 * @param {string} [params.body]
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function putWeightedRoutingFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.attribute == null) return handleMissingParam("attribute", this, callback);

  let { body, attribute, ...querystring } = params;
  attribute = parsePathParam(attribute);

  const path = "/_cluster/routing/awareness/" + attribute + "/weights";
  const method = "PUT";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace putWeightedRoutingFunc {
  export interface Cluster_PutWeightedRouting_Request extends Global.Params {
    attribute: string;
    body?: Cluster_PutWeightedRouting_RequestBody;
  }

  export type Cluster_PutWeightedRouting_RequestBody = Cluster_WeightedRouting.WeightsBase &
    Record<string, any>;

  export interface Cluster_PutWeightedRouting_Response extends Transport.ApiResponse {
    body: Cluster_PutWeightedRouting_ResponseBody;
  }

  export type Cluster_PutWeightedRouting_ResponseBody = Common.AcknowledgedResponseBase;
}

export = putWeightedRoutingFunc;
