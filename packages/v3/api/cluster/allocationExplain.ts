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
import type * as Cluster_AllocationExplain from "../_types/cluster.allocation_explain.js";
import type * as Common from "../_types/_common.js";
import type * as Global from "../_types/_global.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments } = utils;

/**
 * Explains how shards are allocated in the current cluster and provides an explanation for why unassigned shards can't be allocated to a node.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/api-reference/cluster-api/cluster-allocation/ - cluster.allocation_explain}
 *
 * @memberOf API-Cluster
 *
 * @param {object} [params]
 * @param {boolean} [params.include_disk_info=false] - When `true`, returns information about disk usage and shard sizes.
 * @param {boolean} [params.include_yes_decisions=false] - When `true`, returns any `YES` decisions in the allocation explanation. `YES` decisions indicate when a particular shard allocation attempt was successful for the given node.
 * @param {object} [params.body] - The index, shard, and primary flag for which to generate an explanation. Leave this empty to generate an explanation for the first unassigned shard.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function allocationExplainFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, ...querystring } = params;

  const path = "/_cluster/allocation/explain";
  const method = body ? "POST" : "GET";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace allocationExplainFunc {
  export interface Cluster_AllocationExplain_Request extends Global.Params {
    body?: Cluster_AllocationExplain_RequestBody;
    include_disk_info?: boolean;
    include_yes_decisions?: boolean;
  }

  export type Cluster_AllocationExplain_RequestBody = {
    current_node?: string;
    index?: Common.IndexName;
    primary?: boolean;
    shard?: number;
  };

  export interface Cluster_AllocationExplain_Response extends Transport.ApiResponse {
    body: Cluster_AllocationExplain_ResponseBody;
  }

  export type Cluster_AllocationExplain_ResponseBody = {
    allocate_explanation?: string;
    allocation_delay?: Common.Duration;
    allocation_delay_in_millis?: Common.DurationValueUnitMillis;
    can_allocate?: Cluster_AllocationExplain.Decision;
    can_move_to_other_node?: Cluster_AllocationExplain.Decision;
    can_rebalance_cluster?: Cluster_AllocationExplain.Decision;
    can_rebalance_cluster_decisions?: Cluster_AllocationExplain.AllocationDecision[];
    can_rebalance_to_other_node?: Cluster_AllocationExplain.Decision;
    can_remain_decisions?: Cluster_AllocationExplain.AllocationDecision[];
    can_remain_on_current_node?: Cluster_AllocationExplain.Decision;
    cluster_info?: Cluster_AllocationExplain.ClusterInfo;
    configured_delay?: Common.Duration;
    configured_delay_in_millis?: Common.DurationValueUnitMillis;
    current_node?: Cluster_AllocationExplain.CurrentNode;
    current_state: string;
    index: Common.IndexName;
    move_explanation?: string;
    node_allocation_decisions?: Cluster_AllocationExplain.NodeAllocationExplanation[];
    note?: string;
    primary: boolean;
    rebalance_explanation?: string;
    remaining_delay?: Common.Duration;
    remaining_delay_in_millis?: Common.DurationValueUnitMillis;
    shard: number;
    unassigned_info?: Cluster_AllocationExplain.UnassignedInformation;
  };
}

export = allocationExplainFunc;
