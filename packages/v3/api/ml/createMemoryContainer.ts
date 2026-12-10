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
 * Create a memory container.
 * <br/> See Also: {@link undefined - ml.create_memory_container}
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
function createMemoryContainerFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, ...querystring } = params;

  const path = "/_plugins/_ml/memory_containers/_create";
  const method = "POST";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace createMemoryContainerFunc {
  export interface Ml_CreateMemoryContainer_Request extends Global.Params {
    body?: Ml_CreateMemoryContainer_RequestBody;
  }

  export type Ml_CreateMemoryContainer_RequestBody = {
    configuration: Ml_Common.MemoryContainerConfiguration;
    description?: string;
    name: Common.Name;
  };

  export interface Ml_CreateMemoryContainer_Response extends Transport.ApiResponse {
    body: Ml_CreateMemoryContainer_ResponseBody;
  }

  export type Ml_CreateMemoryContainer_ResponseBody = {
    memory_container_id?: string;
    status?: string;
  };
}

export = createMemoryContainerFunc;
