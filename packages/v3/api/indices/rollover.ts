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
import type * as Indices_Rollover from "../_types/indices.rollover.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, parsePathParam, handleMissingParam } = utils;

/**
 * Updates an alias to point to a new index when the existing index
is considered to be too large or too old.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/dashboards/im-dashboards/rollover/ - indices.rollover}
 *
 * @memberOf API-Indices
 *
 * @param {object} params
 * @param {string} [params.cluster_manager_timeout] - Operation timeout for connection to cluster-manager node.
 * @param {boolean} [params.dry_run=false] - If `true`, checks whether the current index satisfies the specified conditions but does not perform a rollover.
 * @param {string} [params.master_timeout] DEPRECATED - Period to wait for a connection to the cluster-manager node. If no response is received before the timeout expires, the request fails and returns an error.
 * @param {string} [params.timeout] - Period to wait for a response. If no response is received before the timeout expires, the request fails and returns an error.
 * @param {string} [params.wait_for_active_shards] - The number of shard copies that must be active before proceeding with the operation. Set to all or any positive integer up to the total number of shards in the index (`number_of_replicas+1`).
 * @param {string} params.alias - Name of the data stream or index alias to roll over.
 * @param {string} [params.new_index] - The name of the index to create. Supports date math. Data streams do not support this parameter.
 * @param {object} [params.body] - The conditions that needs to be met for executing rollover
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function rolloverFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.alias == null) return handleMissingParam("alias", this, callback);

  let { body, alias, new_index, ...querystring } = params;
  alias = parsePathParam(alias);
  new_index = parsePathParam(new_index);

  const path = ["", alias, "_rollover", new_index].filter((c) => c != null).join("/");
  const method = "POST";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace rolloverFunc {
  export interface Indices_Rollover_Request extends Global.Params {
    alias: Common.IndexAlias;
    body?: Indices_Rollover_RequestBody;
    cluster_manager_timeout?: Common.Duration;
    dry_run?: boolean;
    master_timeout?: Common.Duration;
    new_index?: Common.IndexName;
    timeout?: Common.Duration;
    wait_for_active_shards?: Common.WaitForActiveShards;
  }

  export type Indices_Rollover_RequestBody = {
    aliases?: Record<string, Indices_Common.Alias>;
    conditions?: Indices_Rollover.RolloverConditions;
    mappings?: Common_Mapping.TypeMapping;
    settings?: Record<string, any>;
  };

  export interface Indices_Rollover_Response extends Transport.ApiResponse {
    body: Indices_Rollover_ResponseBody;
  }

  export interface Indices_Rollover_ResponseBody extends Common.AcknowledgedResponseBase {
    conditions: Record<string, boolean>;
    dry_run: boolean;
    new_index: string;
    old_index: string;
    rolled_over: boolean;
    shards_acknowledged: boolean;
  }
}

export = rolloverFunc;
