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

const { normalizeArguments, parsePathParam, handleMissingParam } = utils;

/**
 * Predicts new data with trained model.
 * <br/> See Also: {@link undefined - ml.predict}
 *
 * @memberOf API-Ml
 *
 * @param {object} params
 * @param {string} params.algorithm_name
 * @param {string} params.model_id
 * @param {object} [params.body]
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function predictFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.algorithm_name == null) return handleMissingParam("algorithm_name", this, callback);
  if (params.model_id == null) return handleMissingParam("model_id", this, callback);

  let { body, algorithm_name, model_id, ...querystring } = params;
  algorithm_name = parsePathParam(algorithm_name);
  model_id = parsePathParam(model_id);

  const path = "/_plugins/_ml/_predict/" + algorithm_name + "/" + model_id;
  const method = "POST";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace predictFunc {
  export interface Ml_Predict_Request extends Global.Params {
    algorithm_name: string;
    body?: Ml_Predict_RequestBody;
    model_id: string;
  }

  export type Ml_Predict_RequestBody = {
    input_index?: string[];
    input_query?: Ml_Common.InputQuery;
    return_number?: boolean;
    target_response?: string[];
    text_docs?: string[];
  };

  export interface Ml_Predict_Response extends Transport.ApiResponse {
    body: Ml_Predict_ResponseBody;
  }

  export type Ml_Predict_ResponseBody = Ml_Common.PredictResponse;
}

export = predictFunc;
