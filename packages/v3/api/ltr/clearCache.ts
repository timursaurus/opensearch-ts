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

const { normalizeArguments, parsePathParam } = utils;

/**
 * Clears the store caches.
 * <br/> See Also: {@link undefined - ltr.clear_cache}
 *
 * @memberOf API-Ltr
 *
 * @param {object} [params]
 * @param {string} [params.store] - The name of the feature store for which to clear the cache.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function clearCacheFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, store, ...querystring } = params;
  store = parsePathParam(store);

  const path = ["/_ltr", store, "_clearcache"].filter((c) => c != null).join("/");
  const method = "POST";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace clearCacheFunc {
  export interface Ltr_ClearCache_Request extends Global.Params {
    store?: string;
  }

  export interface Ltr_ClearCache_Response extends Transport.ApiResponse {
    body: Ltr_ClearCache_ResponseBody;
  }

  export type Ltr_ClearCache_ResponseBody = Ltr_Common.AcknowledgedResponse;
}

export = clearCacheFunc;
