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
 * Update a specific memory by its type and ID.
 * <br/> See Also: {@link undefined - ml.update_agentic_memory}
 *
 * @memberOf API-Ml
 *
 * @param {object} params
 * @param {string} params.id
 * @param {string} params.memory_container_id
 * @param {string} params.type
 * @param {object} [params.body]
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function updateAgenticMemoryFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.id == null) return handleMissingParam("id", this, callback);
  if (params.memory_container_id == null)
    return handleMissingParam("memory_container_id", this, callback);
  if (params.type == null) return handleMissingParam("type", this, callback);

  let { body, id, memory_container_id, type, ...querystring } = params;
  id = parsePathParam(id);
  memory_container_id = parsePathParam(memory_container_id);
  type = parsePathParam(type);

  const path =
    "/_plugins/_ml/memory_containers/" + memory_container_id + "/memories/" + type + "/" + id;
  const method = "PUT";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace updateAgenticMemoryFunc {
  export interface Ml_UpdateAgenticMemory_Request extends Global.Params {
    body?: Ml_UpdateAgenticMemory_RequestBody;
    id: string;
    memory_container_id: string;
    type: Ml_Common.MemoryType;
  }

  export type Ml_UpdateAgenticMemory_RequestBody = {
    additional_info?: Ml_Common.AdditionalInfo;
    agents?: Record<string, any>;
    binary_data?: Record<string, any>;
    memory?: string;
    messages?: Ml_Common.Message[];
    metadata?: Ml_Common.Metadata;
    structured_data?: Record<string, any>;
    summary?: string;
    tags?: Record<string, any>;
  };

  export interface Ml_UpdateAgenticMemory_Response extends Transport.ApiResponse {
    body: Ml_UpdateAgenticMemory_ResponseBody;
  }

  export type Ml_UpdateAgenticMemory_ResponseBody = Common.WriteResponseBase;
}

export = updateAgenticMemoryFunc;
