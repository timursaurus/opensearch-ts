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
import type * as RemoteStore_Common from "../_types/remote_store._common.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, handleMissingParam } = utils;

/**
 * Restores from remote store.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/tuning-your-cluster/availability-and-recovery/remote-store/index/#restoring-from-a-backup - remote_store.restore}
 *
 * @memberOf API-Remote-Store
 *
 * @param {object} params
 * @param {string} [params.cluster_manager_timeout] - Operation timeout for connection to cluster-manager node.
 * @param {boolean} [params.wait_for_completion=false] - Should this request wait until the operation has completed before returning.
 * @param {object} params.body - Comma-separated list of index IDs
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function restoreFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.body == null) return handleMissingParam("body", this, callback);

  let { body, ...querystring } = params;

  const path = "/_remotestore/_restore";
  const method = "POST";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace restoreFunc {
  export interface RemoteStore_Restore_Request extends Global.Params {
    body: RemoteStore_Restore_RequestBody;
    cluster_manager_timeout?: Common.Duration;
    wait_for_completion?: boolean;
  }

  export type RemoteStore_Restore_RequestBody = {
    indices: string[];
  };

  export interface RemoteStore_Restore_Response extends Transport.ApiResponse {
    body: RemoteStore_Restore_ResponseBody;
  }

  export type RemoteStore_Restore_ResponseBody = {
    accepted?: boolean;
    remote_store?: RemoteStore_Common.RemoteStoreRestoreInfo;
  };
}

export = restoreFunc;
