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
import type * as Ml_Common from "../_types/ml._common.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, parsePathParam } = utils;

/**
 * Get stats.
 * <br/> See Also: {@link undefined - ml.get_stats}
 *
 * @memberOf API-Ml
 *
 * @param {object} [params]
 * @param {string} [params.node_id]
 * @param {string} [params.stat]
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function getStatsFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, node_id, stat, ...querystring } = params;
  node_id = parsePathParam(node_id);
  stat = parsePathParam(stat);

  const path = ["/_plugins/_ml", node_id, "stats", stat].filter((c) => c != null).join("/");
  const method = "GET";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace getStatsFunc {
  export interface Ml_GetStats_Request extends Global.Params {
    node_id?: string;
    stat?: Ml_Common.MlStatName | Ml_Common.MlStatName[];
  }

  export interface Ml_GetStats_Response extends Transport.ApiResponse {
    body: Ml_GetStats_ResponseBody;
  }

  export type Ml_GetStats_ResponseBody = Ml_Common.GetStatsResponse;
}

export = getStatsFunc;
