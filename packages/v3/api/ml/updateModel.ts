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
import type * as Ml_Common from "../_types/ml._common.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, parsePathParam, handleMissingParam } = utils;

/**
 * Updates a model.
 * <br/> See Also: {@link undefined - ml.update_model}
 *
 * @memberOf API-Ml
 *
 * @param {object} params
 * @param {string} params.model_id
 * @param {object} [params.body]
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function updateModelFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.model_id == null) return handleMissingParam("model_id", this, callback);

  let { body, model_id, ...querystring } = params;
  model_id = parsePathParam(model_id);

  const path = "/_plugins/_ml/models/" + model_id;
  const method = "PUT";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace updateModelFunc {
  export interface Ml_UpdateModel_Request extends Global.Params {
    body?: Ml_UpdateModel_RequestBody;
    model_id: string;
  }

  export type Ml_UpdateModel_RequestBody = {
    connector?: Record<string, any>;
    connector_id?: string;
    description?: string;
    guardrails?: Ml_Common.Guardrails;
    interface?: Record<string, any>;
    is_enabled?: boolean;
    model_config?: Ml_Common.ModelConfig;
    name?: string;
    rate_limiter?: Ml_Common.RateLimiter;
  };

  export interface Ml_UpdateModel_Response extends Transport.ApiResponse {
    body: Ml_UpdateModel_ResponseBody;
  }

  export type Ml_UpdateModel_ResponseBody = Common.WriteResponseBase;
}

export = updateModelFunc;
