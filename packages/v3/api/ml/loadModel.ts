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
 * Deploys a model.
 * <br/> See Also: {@link undefined - ml.load_model}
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
function loadModelFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.model_id == null) return handleMissingParam("model_id", this, callback);

  let { body, model_id, ...querystring } = params;
  model_id = parsePathParam(model_id);

  const path = "/_plugins/_ml/models/" + model_id + "/_load";
  const method = "POST";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace loadModelFunc {
  export interface Ml_LoadModel_Request extends Global.Params {
    model_id: string;
  }

  export interface Ml_LoadModel_Response extends Transport.ApiResponse {
    body: Ml_LoadModel_ResponseBody;
  }

  export type Ml_LoadModel_ResponseBody = {
    status: string;
    task_id: string;
    task_type: Ml_Common.MlTaskType;
  };
}

export = loadModelFunc;
