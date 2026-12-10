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
 * Create a model from an existing feature set in the default feature store.
 * <br/> See Also: {@link undefined - ltr.create_model_from_set}
 *
 * @memberOf API-Ltr
 *
 * @param {object} params
 * @param {string} [params.routing] - Specific routing value.
 * @param {string} params.name - The name of the feature set to use for creating the model.
 * @param {string} [params.store] - The name of the feature store.
 * @param {object} params.body - The model definition for creating from a feature set.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function createModelFromSetFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.name == null) return handleMissingParam("name", this, callback);
  if (params.body == null) return handleMissingParam("body", this, callback);

  let { body, name, store, ...querystring } = params;
  name = parsePathParam(name);
  store = parsePathParam(store);

  const path = ["/_ltr", store, "_featureset", name, "_createmodel"]
    .filter((c) => c != null)
    .join("/");
  const method = "POST";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace createModelFromSetFunc {
  export interface Ltr_CreateModelFromSet_Request extends Global.Params {
    body: Ltr_CreateModelFromSet_RequestBody;
    name: string;
    routing?: string;
    store?: string;
  }

  export type Ltr_CreateModelFromSet_RequestBody = Record<string, any>;

  export interface Ltr_CreateModelFromSet_Response extends Transport.ApiResponse {
    body: Ltr_CreateModelFromSet_ResponseBody;
  }

  export type Ltr_CreateModelFromSet_ResponseBody = Common.WriteResponseBase;
}

export = createModelFromSetFunc;
