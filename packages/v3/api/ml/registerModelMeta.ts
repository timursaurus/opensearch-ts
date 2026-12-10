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

const { normalizeArguments } = utils;

/**
 * Registers model metadata.
 * <br/> See Also: {@link undefined - ml.register_model_meta}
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
function registerModelMetaFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, ...querystring } = params;

  const path = "/_plugins/_ml/models/_register_meta";
  const method = "POST";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace registerModelMetaFunc {
  export interface Ml_RegisterModelMeta_Request extends Global.Params {
    body?: Ml_RegisterModelMeta_RequestBody;
  }

  export type Ml_RegisterModelMeta_RequestBody = {
    description?: string;
    function_name?: Ml_Common.FunctionName;
    model_config: Ml_Common.ModelConfig;
    model_content_hash_value: string;
    model_format: Ml_Common.ModelFormat;
    model_group_id?: Common.Id;
    name: string;
    total_chunks: number;
    url?: string;
    version: Common.VersionString;
  };

  export interface Ml_RegisterModelMeta_Response extends Transport.ApiResponse {
    body: Ml_RegisterModelMeta_ResponseBody;
  }

  export type Ml_RegisterModelMeta_ResponseBody = {
    model_id: string;
    status: string;
  };
}

export = registerModelMetaFunc;
