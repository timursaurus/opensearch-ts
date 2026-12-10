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
 * Adds or updates the specified distinguished names in the cluster or node allowlist. Requires super admin or REST API permissions.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/security/access-control/api/#update-distinguished-names - security.update_distinguished_name}
 *
 * @memberOf API-Security
 *
 * @param {object} params
 * @param {string} params.cluster_name - The name of the cluster containing the `nodesDn` value to create or update.
 * @param {object} [params.body]
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function updateDistinguishedNameFunc(
  this: utils.ApiHost,
  params: any,
  options: any,
  callback: any,
) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.cluster_name == null) return handleMissingParam("cluster_name", this, callback);

  let { body, cluster_name, ...querystring } = params;
  cluster_name = parsePathParam(cluster_name);

  const path = "/_plugins/_security/api/nodesdn/" + cluster_name;
  const method = "PUT";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace updateDistinguishedNameFunc {
  export interface Security_UpdateDistinguishedName_Request extends Global.Params {
    body?: Security_Common.DistinguishedNames;
    cluster_name: string;
  }

  export interface Security_UpdateDistinguishedName_Response extends Transport.ApiResponse {
    body: Security_UpdateDistinguishedName_ResponseBody;
  }

  export type Security_UpdateDistinguishedName_ResponseBody = Security_Common.Ok;
}

export = updateDistinguishedNameFunc;
