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
import type * as Global from "../_types/_global.js";
import type * as Security_Common from "../_types/security._common.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, parsePathParam, handleMissingParam } = utils;

/**
 * Retrieves all node distinguished names. Requires super admin or REST API permissions.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/security/access-control/api/#get-distinguished-names - security.get_distinguished_name}
 *
 * @memberOf API-Security
 *
 * @param {object} params
 * @param {boolean} [params.show_all] - Whether to include or exclude any static node's DN settings from the final result.
 * @param {string} params.cluster_name - The name of the cluster to retrieve that cluster's nodes DN settings.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function getDistinguishedNameFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.cluster_name == null) return handleMissingParam("cluster_name", this, callback);

  let { body, cluster_name, ...querystring } = params;
  cluster_name = parsePathParam(cluster_name);

  const path = "/_plugins/_security/api/nodesdn/" + cluster_name;
  const method = "GET";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace getDistinguishedNameFunc {
  export interface Security_GetDistinguishedName_Request extends Global.Params {
    cluster_name: string;
    show_all?: boolean;
  }

  export interface Security_GetDistinguishedName_Response extends Transport.ApiResponse {
    body: Security_GetDistinguishedName_ResponseBody;
  }

  export type Security_GetDistinguishedName_ResponseBody = Security_Common.DistinguishedNamesMap;
}

export = getDistinguishedNameFunc;
