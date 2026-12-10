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
import type * as Core_Search from "../_types/_core.search.js";
import type * as Global from "../_types/_global.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, parsePathParam } = utils;

/**
 * Search for feature sets in a feature store.
 * <br/> See Also: {@link undefined - ltr.search_featuresets}
 *
 * @memberOf API-Ltr
 *
 * @param {object} [params]
 * @param {number} [params.from=0] - The offset from the first result (for pagination).
 * @param {string} [params.prefix] - A name prefix to filter feature sets by.
 * @param {number} [params.size=20] - The number of feature sets to return.
 * @param {string} [params.store] - The name of the feature store.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function searchFeaturesetsFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, store, ...querystring } = params;
  store = parsePathParam(store);

  const path = ["/_ltr", store, "_featureset"].filter((c) => c != null).join("/");
  const method = "GET";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace searchFeaturesetsFunc {
  export interface Ltr_SearchFeaturesets_Request extends Global.Params {
    from?: number;
    prefix?: string;
    size?: number;
    store?: string;
  }

  export interface Ltr_SearchFeaturesets_Response extends Transport.ApiResponse {
    body: Ltr_SearchFeaturesets_ResponseBody;
  }

  export type Ltr_SearchFeaturesets_ResponseBody = Core_Search.SearchResultJsonValue &
    Record<string, any>;
}

export = searchFeaturesetsFunc;
