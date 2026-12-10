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
 * Get a message traces.
 * <br/> See Also: {@link undefined - ml.get_message_traces}
 *
 * @memberOf API-Ml
 *
 * @param {object} params
 * @param {number} [params.max_results]
 * @param {number} [params.next_token]
 * @param {string} params.message_id
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function getMessageTracesFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.message_id == null) return handleMissingParam("message_id", this, callback);

  let { body, message_id, ...querystring } = params;
  message_id = parsePathParam(message_id);

  const path = "/_plugins/_ml/memory/message/" + message_id + "/traces";
  const method = "GET";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace getMessageTracesFunc {
  export interface Ml_GetMessageTraces_Request extends Global.Params {
    max_results?: number;
    message_id: string;
    next_token?: number;
  }

  export interface Ml_GetMessageTraces_Response extends Transport.ApiResponse {
    body: Ml_GetMessageTraces_ResponseBody;
  }

  export type Ml_GetMessageTraces_ResponseBody = {
    next_token?: number;
    traces: Ml_Common.Message[];
  };
}

export = getMessageTracesFunc;
