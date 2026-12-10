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
 * Update a message.
 * <br/> See Also: {@link undefined - ml.update_message}
 *
 * @memberOf API-Ml
 *
 * @param {object} params
 * @param {string} params.message_id
 * @param {object} [params.body]
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function updateMessageFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.message_id == null) return handleMissingParam("message_id", this, callback);

  let { body, message_id, ...querystring } = params;
  message_id = parsePathParam(message_id);

  const path = "/_plugins/_ml/memory/message/" + message_id;
  const method = "PUT";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace updateMessageFunc {
  export interface Ml_UpdateMessage_Request extends Global.Params {
    body?: Ml_UpdateMessage_RequestBody;
    message_id: string;
  }

  export type Ml_UpdateMessage_RequestBody = {
    additional_info?: Ml_Common.AdditionalInfo;
    input?: string;
    origin?: string;
    prompt_template?: string;
    response?: string;
  };

  export interface Ml_UpdateMessage_Response extends Transport.ApiResponse {
    body: Ml_UpdateMessage_ResponseBody;
  }

  export type Ml_UpdateMessage_ResponseBody = Common.WriteResponseBase;
}

export = updateMessageFunc;
