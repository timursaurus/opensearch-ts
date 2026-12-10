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
 * Deletes a snapshot.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/api-reference/snapshots/delete-snapshot/ - snapshot.delete}
 *
 * @memberOf API-Snapshot
 *
 * @param {object} params
 * @param {string} [params.cluster_manager_timeout] - The amount of time to wait for a response from the cluster manager node. For more information about supported time units, see [Common parameters](https://docs.opensearch.org/latest/api-reference/common-parameters/#time-units).
 * @param {string} [params.master_timeout] DEPRECATED - Explicit operation timeout for connection to cluster-manager node
 * @param {string} params.repository - The name of the snapshot repository to delete.
 * @param {string} params.snapshot - A comma-separated list of snapshot names to delete from the repository.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function deleteFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.repository == null) return handleMissingParam("repository", this, callback);
  if (params.snapshot == null) return handleMissingParam("snapshot", this, callback);

  let { body, repository, snapshot, ...querystring } = params;
  repository = parsePathParam(repository);
  snapshot = parsePathParam(snapshot);

  const path = "/_snapshot/" + repository + "/" + snapshot;
  const method = "DELETE";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace deleteFunc {
  export interface Snapshot_Delete_Request extends Global.Params {
    cluster_manager_timeout?: Common.Duration;
    master_timeout?: Common.Duration;
    repository: Common.Name;
    snapshot: Common.Name;
  }

  export interface Snapshot_Delete_Response extends Transport.ApiResponse {
    body: Snapshot_Delete_ResponseBody;
  }

  export type Snapshot_Delete_ResponseBody = Common.AcknowledgedResponseBase;
}

export = deleteFunc;
