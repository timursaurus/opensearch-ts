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

const { normalizeArguments } = utils;

/**
 * Registers a model group.
 * <br/> See Also: {@link undefined - ml.register_model_group}
 *
 * @memberOf API-Ml
 *
 * @param {object} [params]
 * @param {object} [params.body]
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function registerModelGroupFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, ...querystring } = params;

  const path = "/_plugins/_ml/model_groups/_register";
  const method = "POST";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace registerModelGroupFunc {
  export interface Ml_RegisterModelGroup_Request extends Global.Params {
    body?: Ml_RegisterModelGroup_RequestBody;
  }

  export type Ml_RegisterModelGroup_RequestBody = {
    access_mode?: Ml_Common.ModelGroupAccessMode;
    add_all_backend_roles?: boolean;
    backend_roles?: string[];
    description?: string;
    name: string;
  };

  export interface Ml_RegisterModelGroup_Response extends Transport.ApiResponse {
    body: Ml_RegisterModelGroup_ResponseBody;
  }

  export type Ml_RegisterModelGroup_ResponseBody = Ml_Common.ModelGroupRegistration;
}

export = registerModelGroupFunc;
