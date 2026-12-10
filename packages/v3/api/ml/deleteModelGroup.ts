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
 * Deletes a model group.
 * <br/> See Also: {@link undefined - ml.delete_model_group}
 *
 * @memberOf API-Ml
 *
 * @param {object} params
 * @param {string} params.model_group_id
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function deleteModelGroupFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.model_group_id == null) return handleMissingParam("model_group_id", this, callback);

  let { body, model_group_id, ...querystring } = params;
  model_group_id = parsePathParam(model_group_id);

  const path = "/_plugins/_ml/model_groups/" + model_group_id;
  const method = "DELETE";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace deleteModelGroupFunc {
  export interface Ml_DeleteModelGroup_Request extends Global.Params {
    model_group_id: string;
  }

  export interface Ml_DeleteModelGroup_Response extends Transport.ApiResponse {
    body: Ml_DeleteModelGroup_ResponseBody;
  }

  export type Ml_DeleteModelGroup_ResponseBody = Common.WriteResponseBase;
}

export = deleteModelGroupFunc;
