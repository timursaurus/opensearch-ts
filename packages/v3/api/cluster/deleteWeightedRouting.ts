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
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments } = utils;

/**
 * Delete weighted shard routing weights.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/api-reference/cluster-api/cluster-awareness/#example-request-deleting-the-configuration - cluster.delete_weighted_routing}
 *
 * @memberOf API-Cluster
 *
 * @param {object} [params]
 * @param {object} [params.body]
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function deleteWeightedRoutingFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, ...querystring } = params;

  const path = "/_cluster/routing/awareness/weights";
  const method = "DELETE";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace deleteWeightedRoutingFunc {
  export interface Cluster_DeleteWeightedRouting_Request extends Global.Params {
    body?: Cluster_DeleteWeightedRouting_RequestBody;
  }

  export type Cluster_DeleteWeightedRouting_RequestBody = {
    _version?: Common.VersionNumber;
  };

  export interface Cluster_DeleteWeightedRouting_Response extends Transport.ApiResponse {
    body: Cluster_DeleteWeightedRouting_ResponseBody;
  }

  export type Cluster_DeleteWeightedRouting_ResponseBody = Common.AcknowledgedResponseBase;
}

export = deleteWeightedRoutingFunc;
