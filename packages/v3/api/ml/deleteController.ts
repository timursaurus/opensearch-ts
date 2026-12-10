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
 * Deletes a controller.
 * <br/> See Also: {@link undefined - ml.delete_controller}
 *
 * @memberOf API-Ml
 *
 * @param {object} params
 * @param {string} params.model_id
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function deleteControllerFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.model_id == null) return handleMissingParam("model_id", this, callback);

  let { body, model_id, ...querystring } = params;
  model_id = parsePathParam(model_id);

  const path = "/_plugins/_ml/controllers/" + model_id;
  const method = "DELETE";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace deleteControllerFunc {
  export interface Ml_DeleteController_Request extends Global.Params {
    model_id: string;
  }

  export interface Ml_DeleteController_Response extends Transport.ApiResponse {
    body: Ml_DeleteController_ResponseBody;
  }

  export type Ml_DeleteController_ResponseBody = Common.WriteResponseBase;
}

export = deleteControllerFunc;
