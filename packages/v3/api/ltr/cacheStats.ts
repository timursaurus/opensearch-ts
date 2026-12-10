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
import type * as Ltr_Common from "../_types/ltr._common.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments } = utils;

/**
 * Retrieves cache statistics for all feature stores.
 * <br/> See Also: {@link undefined - ltr.cache_stats}
 *
 * @memberOf API-Ltr
 *
 * @param {object} [params] - (Unused)
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function cacheStatsFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, ...querystring } = params;

  const path = "/_ltr/_cachestats";
  const method = "GET";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace cacheStatsFunc {
  export type Ltr_CacheStats_Request = Global.Params & Record<string, any>;

  export interface Ltr_CacheStats_Response extends Transport.ApiResponse {
    body: Ltr_CacheStats_ResponseBody;
  }

  export type Ltr_CacheStats_ResponseBody = Ltr_Common.CacheStatsResponse;
}

export = cacheStatsFunc;
