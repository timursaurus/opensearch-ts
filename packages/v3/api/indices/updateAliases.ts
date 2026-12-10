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
import type * as Indices_UpdateAliases from "../_types/indices.update_aliases.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, handleMissingParam } = utils;

/**
 * Updates index aliases.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/api-reference/index-apis/alias/ - indices.update_aliases}
 *
 * @memberOf API-Indices
 *
 * @param {object} params
 * @param {string} [params.cluster_manager_timeout] - Operation timeout for connection to cluster-manager node.
 * @param {string} [params.master_timeout] DEPRECATED - Period to wait for a connection to the cluster-manager node. If no response is received before the timeout expires, the request fails and returns an error.
 * @param {string} [params.timeout] - Period to wait for a response. If no response is received before the timeout expires, the request fails and returns an error.
 * @param {object} params.body - The definition of `actions` to perform
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function updateAliasesFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.body == null) return handleMissingParam("body", this, callback);

  let { body, ...querystring } = params;

  const path = "/_aliases";
  const method = "POST";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace updateAliasesFunc {
  export interface Indices_UpdateAliases_Request extends Global.Params {
    body: Indices_UpdateAliases_RequestBody;
    cluster_manager_timeout?: Common.Duration;
    master_timeout?: Common.Duration;
    timeout?: Common.Duration;
  }

  export type Indices_UpdateAliases_RequestBody = {
    actions?: Indices_UpdateAliases.Action[];
  };

  export interface Indices_UpdateAliases_Response extends Transport.ApiResponse {
    body: Indices_UpdateAliases_ResponseBody;
  }

  export type Indices_UpdateAliases_ResponseBody = Common.AcknowledgedResponseBase;
}

export = updateAliasesFunc;
