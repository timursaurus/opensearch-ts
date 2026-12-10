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
 * Get a message.
 * <br/> See Also: {@link undefined - ml.get_message}
 *
 * @memberOf API-Ml
 *
 * @param {object} params
 * @param {string} params.message_id
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function getMessageFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.message_id == null) return handleMissingParam("message_id", this, callback);

  let { body, message_id, ...querystring } = params;
  message_id = parsePathParam(message_id);

  const path = "/_plugins/_ml/memory/message/" + message_id;
  const method = "GET";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace getMessageFunc {
  export interface Ml_GetMessage_Request extends Global.Params {
    message_id: string;
  }

  export interface Ml_GetMessage_Response extends Transport.ApiResponse {
    body: Ml_GetMessage_ResponseBody;
  }

  export type Ml_GetMessage_ResponseBody = Ml_Common.Message;
}

export = getMessageFunc;
