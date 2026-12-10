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
import type * as Global from "../_types/_global.js";
import type * as Insights_Common from "../_types/insights._common.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, handleMissingParam } = utils;

/**
 * Retrieves the top queries based on the given metric type (latency, CPU, or memory).
 * <br/> See Also: {@link undefined - insights.top_queries}
 *
 * @memberOf API-Insights
 *
 * @param {object} params
 * @param {string} params.type - Get top n queries by a specific metric.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function topQueriesFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.type == null) return handleMissingParam("type", this, callback);

  let { body, ...querystring } = params;

  const path = "/_insights/top_queries";
  const method = "GET";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace topQueriesFunc {
  export interface Insights_TopQueries_Request extends Global.Params {
    type: Insights_Common.MetricType;
  }

  export interface Insights_TopQueries_Response extends Transport.ApiResponse {
    body: Insights_TopQueries_ResponseBody;
  }

  export type Insights_TopQueries_ResponseBody = Insights_Common.TopQueriesResponse;
}

export = topQueriesFunc;
