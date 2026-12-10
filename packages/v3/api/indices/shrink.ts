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
import type * as Indices_Common from "../_types/indices._common.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, parsePathParam, handleMissingParam } = utils;

/**
 * Allow to shrink an existing index into a new index with fewer primary shards.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/api-reference/index-apis/shrink-index/ - indices.shrink}
 *
 * @memberOf API-Indices
 *
 * @param {object} params
 * @param {string} [params.cluster_manager_timeout] - Operation timeout for connection to cluster-manager node.
 * @param {boolean} [params.copy_settings=false] - whether or not to copy settings from the source index.
 * @param {string} [params.master_timeout] DEPRECATED - Period to wait for a connection to the cluster-manager node. If no response is received before the timeout expires, the request fails and returns an error.
 * @param {string} [params.task_execution_timeout] - Explicit task execution timeout, only useful when `wait_for_completion` is false, defaults to `1h`.
 * @param {string} [params.timeout] - Period to wait for a response. If no response is received before the timeout expires, the request fails and returns an error.
 * @param {string} [params.wait_for_active_shards] - The number of shard copies that must be active before proceeding with the operation. Set to `all` or any positive integer up to the total number of shards in the index (`number_of_replicas+1`).
 * @param {boolean} [params.wait_for_completion=true] - Should this request wait until the operation has completed before returning.
 * @param {string} params.index - Name of the source index to shrink.
 * @param {string} params.target - Name of the target index to create.
 * @param {object} [params.body] - The configuration for the target index (`settings` and `aliases`)
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function shrinkFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.index == null) return handleMissingParam("index", this, callback);
  if (params.target == null) return handleMissingParam("target", this, callback);

  let { body, index, target, ...querystring } = params;
  index = parsePathParam(index);
  target = parsePathParam(target);

  const path = "/" + index + "/_shrink/" + target;
  const method = "POST";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace shrinkFunc {
  export interface Indices_Shrink_Request extends Global.Params {
    body?: Indices_Shrink_RequestBody;
    cluster_manager_timeout?: Common.Duration;
    copy_settings?: boolean;
    index: Common.IndexName;
    master_timeout?: Common.Duration;
    target: Common.IndexName;
    task_execution_timeout?: Common.Duration;
    timeout?: Common.Duration;
    wait_for_active_shards?: Common.WaitForActiveShards;
    wait_for_completion?: boolean;
  }

  export type Indices_Shrink_RequestBody = {
    aliases?: Record<string, Indices_Common.Alias>;
    settings?: Record<string, any>;
  };

  export interface Indices_Shrink_Response extends Transport.ApiResponse {
    body: Indices_Shrink_ResponseBody;
  }

  export interface Indices_Shrink_ResponseBody extends Common.AcknowledgedResponseBase {
    index: Common.IndexName;
    shards_acknowledged: boolean;
  }
}

export = shrinkFunc;
