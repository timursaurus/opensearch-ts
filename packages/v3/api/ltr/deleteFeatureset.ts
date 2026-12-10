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
 * Delete a feature set from the default feature store.
 * <br/> See Also: {@link undefined - ltr.delete_featureset}
 *
 * @memberOf API-Ltr
 *
 * @param {object} params
 * @param {string} params.id - The name of the feature set.
 * @param {string} [params.store] - The name of the feature store.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function deleteFeaturesetFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.id == null) return handleMissingParam("id", this, callback);

  let { body, id, store, ...querystring } = params;
  id = parsePathParam(id);
  store = parsePathParam(store);

  const path = ["/_ltr", store, "_featureset", id].filter((c) => c != null).join("/");
  const method = "DELETE";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace deleteFeaturesetFunc {
  export interface Ltr_DeleteFeatureset_Request extends Global.Params {
    id: string;
    store?: string;
  }

  export interface Ltr_DeleteFeatureset_Response extends Transport.ApiResponse {
    body: Ltr_DeleteFeatureset_ResponseBody;
  }

  export type Ltr_DeleteFeatureset_ResponseBody = Common.WriteResponseBase;
}

export = deleteFeaturesetFunc;
