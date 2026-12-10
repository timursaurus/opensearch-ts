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

const { normalizeArguments, parsePathParam } = utils;

/**
 * Returns information about a snapshot repository.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/api-reference/snapshots/get-snapshot-repository/ - snapshot.get_repository}
 *
 * @memberOf API-Snapshot
 *
 * @param {object} [params]
 * @param {string} [params.cluster_manager_timeout] - The amount of time to wait for a response from the cluster manager node. For more information about supported time units, see [Common parameters](https://docs.opensearch.org/latest/api-reference/common-parameters/#time-units).
 * @param {boolean} [params.local=false] - Whether to get information from the local node.
 * @param {string} [params.master_timeout] DEPRECATED - Explicit operation timeout for connection to cluster-manager node
 * @param {string} [params.repository] - A comma-separated list of repository names.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function getRepositoryFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, repository, ...querystring } = params;
  repository = parsePathParam(repository);

  const path = ["/_snapshot", repository].filter((c) => c != null).join("/");
  const method = "GET";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace getRepositoryFunc {
  export interface Snapshot_GetRepository_Request extends Global.Params {
    cluster_manager_timeout?: Common.Duration;
    local?: boolean;
    master_timeout?: Common.Duration;
    repository?: Common.Names;
  }

  export interface Snapshot_GetRepository_Response extends Transport.ApiResponse {
    body: Snapshot_GetRepository_ResponseBody;
  }

  export type Snapshot_GetRepository_ResponseBody = Record<string, Snapshot_Common.Repository>;
}

export = getRepositoryFunc;
