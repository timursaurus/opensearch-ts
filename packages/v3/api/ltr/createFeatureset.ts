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
 * Create or update a feature set in the default feature store.
 * <br/> See Also: {@link undefined - ltr.create_featureset}
 *
 * @memberOf API-Ltr
 *
 * @param {object} params
 * @param {string} [params.routing] - Specific routing value.
 * @param {string} params.id - The name of the feature set.
 * @param {string} [params.store] - The name of the feature store.
 * @param {object} params.body - The feature set definition.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function createFeaturesetFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.id == null) return handleMissingParam("id", this, callback);
  if (params.body == null) return handleMissingParam("body", this, callback);

  let { body, id, store, ...querystring } = params;
  id = parsePathParam(id);
  store = parsePathParam(store);

  const path = ["/_ltr", store, "_featureset", id].filter((c) => c != null).join("/");
  const method = "PUT";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace createFeaturesetFunc {
  export interface Ltr_CreateFeatureset_Request extends Global.Params {
    body: Ltr_CreateFeatureset_RequestBody;
    id: string;
    routing?: string;
    store?: string;
  }

  export type Ltr_CreateFeatureset_RequestBody = Record<string, any>;

  export interface Ltr_CreateFeatureset_Response extends Transport.ApiResponse {
    body: Ltr_CreateFeatureset_ResponseBody;
  }

  export type Ltr_CreateFeatureset_ResponseBody = Common.WriteResponseBase;
}

export = createFeaturesetFunc;
