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
 * Update a memory.
 * <br/> See Also: {@link undefined - ml.update_memory}
 *
 * @memberOf API-Ml
 *
 * @param {object} params
 * @param {string} params.memory_id
 * @param {object} [params.body]
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function updateMemoryFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.memory_id == null) return handleMissingParam("memory_id", this, callback);

  let { body, memory_id, ...querystring } = params;
  memory_id = parsePathParam(memory_id);

  const path = "/_plugins/_ml/memory/" + memory_id;
  const method = "PUT";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace updateMemoryFunc {
  export interface Ml_UpdateMemory_Request extends Global.Params {
    body?: Ml_UpdateMemory_RequestBody;
    memory_id: string;
  }

  export type Ml_UpdateMemory_RequestBody = {
    name?: Common.Name;
  };

  export interface Ml_UpdateMemory_Response extends Transport.ApiResponse {
    body: Ml_UpdateMemory_ResponseBody;
  }

  export type Ml_UpdateMemory_ResponseBody = Common.WriteResponseBase;
}

export = updateMemoryFunc;
