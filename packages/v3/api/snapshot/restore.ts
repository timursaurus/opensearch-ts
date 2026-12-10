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
import type * as Snapshot_Restore from "../_types/snapshot.restore.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, parsePathParam, handleMissingParam } = utils;

/**
 * Restores a snapshot.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/api-reference/snapshots/restore-snapshot/ - snapshot.restore}
 *
 * @memberOf API-Snapshot
 *
 * @param {object} params
 * @param {string} [params.cluster_manager_timeout] - The amount of time to wait for a response from the cluster manager node. For more information about supported time units, see [Common parameters](https://docs.opensearch.org/latest/api-reference/common-parameters/#time-units).
 * @param {string} [params.master_timeout] DEPRECATED - Explicit operation timeout for connection to cluster-manager node
 * @param {boolean} [params.wait_for_completion=false] - -| Whether to return a response after the restore operation has completed. When `false`, the request returns a response when the restore operation initializes. When `true`, the request returns a response when the restore operation completes.
 * @param {string} params.repository - The name of the repository containing the snapshot
 * @param {string} params.snapshot - The name of the snapshot to restore.
 * @param {object} [params.body] - Determines which settings and indexes to restore when restoring a snapshot
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function restoreFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.repository == null) return handleMissingParam("repository", this, callback);
  if (params.snapshot == null) return handleMissingParam("snapshot", this, callback);

  let { body, repository, snapshot, ...querystring } = params;
  repository = parsePathParam(repository);
  snapshot = parsePathParam(snapshot);

  const path = "/_snapshot/" + repository + "/" + snapshot + "/_restore";
  const method = "POST";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace restoreFunc {
  export interface Snapshot_Restore_Request extends Global.Params {
    body?: Snapshot_Restore_RequestBody;
    cluster_manager_timeout?: Common.Duration;
    master_timeout?: Common.Duration;
    repository: Common.Name;
    snapshot: Common.Name;
    wait_for_completion?: boolean;
  }

  export type Snapshot_Restore_RequestBody = {
    attach_to_data_stream?: boolean;
    ignore_index_settings?: string[];
    ignore_unavailable?: boolean;
    include_aliases?: boolean;
    include_global_state?: boolean;
    index_settings?: Indices_Common.IndexSettings;
    indices?: Common.Indices;
    partial?: boolean;
    rename_alias_pattern?: string;
    rename_alias_replacement?: string;
    rename_pattern?: string;
    rename_replacement?: string;
    source_remote_store_repository?: string;
    storage_type?: string;
  };

  export interface Snapshot_Restore_Response extends Transport.ApiResponse {
    body: Snapshot_Restore_ResponseBody;
  }

  export type Snapshot_Restore_ResponseBody = {
    accepted?: boolean;
    snapshot?: Snapshot_Restore.SnapshotRestore;
  };
}

export = restoreFunc;
