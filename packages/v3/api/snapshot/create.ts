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
import type * as Snapshot_Common from "../_types/snapshot._common.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, parsePathParam, handleMissingParam } = utils;

/**
 * Creates a snapshot within an existing repository.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/api-reference/snapshots/create-snapshot/ - snapshot.create}
 *
 * @memberOf API-Snapshot
 *
 * @param {object} params
 * @param {string} [params.cluster_manager_timeout] - The amount of time to wait for a response from the cluster manager node. For more information about supported time units, see [Common parameters](https://docs.opensearch.org/latest/api-reference/common-parameters/#time-units).
 * @param {string} [params.master_timeout] DEPRECATED - Period to wait for a connection to the cluster-manager node. If no response is received before the timeout expires, the request fails and returns an error.
 * @param {boolean} [params.wait_for_completion=false] - When `true`, the request returns a response when the snapshot is complete. When `false`, the request returns a response when the snapshot initializes.
 * @param {string} params.repository - The name of the repository where the snapshot will be stored.
 * @param {string} params.snapshot - The name of the snapshot. Must be unique in the repository.
 * @param {object} [params.body] - The snapshot definition.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function createFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.repository == null) return handleMissingParam("repository", this, callback);
  if (params.snapshot == null) return handleMissingParam("snapshot", this, callback);

  let { body, repository, snapshot, ...querystring } = params;
  repository = parsePathParam(repository);
  snapshot = parsePathParam(snapshot);

  const path = "/_snapshot/" + repository + "/" + snapshot;
  const method = "POST";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace createFunc {
  export interface Snapshot_Create_Request extends Global.Params {
    body?: Snapshot_Create_RequestBody;
    cluster_manager_timeout?: Common.Duration;
    master_timeout?: Common.Duration;
    repository: Common.Name;
    snapshot: Common.Name;
    wait_for_completion?: boolean;
  }

  export type Snapshot_Create_RequestBody = {
    feature_states?: string[];
    ignore_unavailable?: boolean;
    include_global_state?: boolean;
    indices?: Common.Indices;
    metadata?: Common.Metadata;
    partial?: boolean;
  };

  export interface Snapshot_Create_Response extends Transport.ApiResponse {
    body: Snapshot_Create_ResponseBody;
  }

  export type Snapshot_Create_ResponseBody = {
    accepted?: boolean;
    snapshot?: Snapshot_Common.SnapshotInfo;
  };
}

export = createFunc;
