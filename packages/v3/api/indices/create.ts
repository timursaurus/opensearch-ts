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
import type * as Common_Mapping from "../_types/_common.mapping.js";
import type * as Global from "../_types/_global.js";
import type * as Indices_Common from "../_types/indices._common.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, parsePathParam, handleMissingParam } = utils;

/**
 * Creates an index with optional settings and mappings.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/api-reference/index-apis/create-index/ - indices.create}
 *
 * @memberOf API-Indices
 *
 * @param {object} params
 * @param {string} [params.cluster_manager_timeout] - Operation timeout for connection to cluster-manager node.
 * @param {string} [params.master_timeout] DEPRECATED - Period to wait for a connection to the cluster-manager node. If no response is received before the timeout expires, the request fails and returns an error.
 * @param {string} [params.timeout] - Period to wait for a response. If no response is received before the timeout expires, the request fails and returns an error.
 * @param {string} [params.wait_for_active_shards] - The number of shard copies that must be active before proceeding with the operation.  Set to `all` or any positive integer up to the total number of shards in the index (`number_of_replicas+1`).
 * @param {string} params.index - The name of the index you wish to create.
 * @param {object} [params.body] - The configuration for the index (`settings` and `mappings`)
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function createFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.index == null) return handleMissingParam("index", this, callback);

  let { body, index, ...querystring } = params;
  index = parsePathParam(index);

  const path = "/" + index;
  const method = "PUT";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace createFunc {
  export interface Indices_Create_Request extends Global.Params {
    body?: Indices_Create_RequestBody;
    cluster_manager_timeout?: Common.Duration;
    index: Common.IndexName;
    master_timeout?: Common.Duration;
    timeout?: Common.Duration;
    wait_for_active_shards?: Common.WaitForActiveShards;
  }

  export type Indices_Create_RequestBody = {
    aliases?: Record<string, Indices_Common.Alias>;
    mappings?: Common_Mapping.TypeMapping;
    settings?: Indices_Common.IndexSettings;
  };

  export interface Indices_Create_Response extends Transport.ApiResponse {
    body: Indices_Create_ResponseBody;
  }

  export type Indices_Create_ResponseBody = {
    acknowledged: boolean;
    index: Common.IndexName;
    shards_acknowledged: boolean;
  };
}

export = createFunc;
