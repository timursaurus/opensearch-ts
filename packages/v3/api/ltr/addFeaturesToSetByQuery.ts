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

const { normalizeArguments, parsePathParam, handleMissingParam } = utils;

/**
 * Add features to an existing feature set in the default feature store.
 * <br/> See Also: {@link undefined - ltr.add_features_to_set_by_query}
 *
 * @memberOf API-Ltr
 *
 * @param {object} params
 * @param {boolean} [params.merge=false] - Whether to merge the feature list or append only.
 * @param {string} [params.routing] - Specific routing value.
 * @param {number} [params.version] - Version check to ensure feature set is modified with expected version.
 * @param {string} params.name - The name of the feature set to add features to.
 * @param {string} params.query - Query string to filter existing features from the store by name. When provided, only features matching this query will be added to the feature set, and no request body should be included.
 * @param {string} [params.store] - The name of the feature store.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function addFeaturesToSetByQueryFunc(
  this: utils.ApiHost,
  params: any,
  options: any,
  callback: any,
) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.name == null) return handleMissingParam("name", this, callback);
  if (params.query == null) return handleMissingParam("query", this, callback);

  let { body, name, query, store, ...querystring } = params;
  name = parsePathParam(name);
  query = parsePathParam(query);
  store = parsePathParam(store);

  const path = ["/_ltr", store, "_featureset", name, "_addfeatures", query]
    .filter((c) => c != null)
    .join("/");
  const method = "POST";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace addFeaturesToSetByQueryFunc {
  export interface Ltr_AddFeaturesToSetByQuery_Request extends Global.Params {
    merge?: boolean;
    name: string;
    query: string;
    routing?: string;
    store?: string;
    version?: number;
  }

  export interface Ltr_AddFeaturesToSetByQuery_Response extends Transport.ApiResponse {
    body: Ltr_AddFeaturesToSetByQuery_ResponseBody;
  }

  export type Ltr_AddFeaturesToSetByQuery_ResponseBody = Common.WriteResponseBase;
}

export = addFeaturesToSetByQueryFunc;
