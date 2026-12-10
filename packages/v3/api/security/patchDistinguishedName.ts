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
 * Updates the distinguished cluster name for the specified cluster. Requires super admin or REST API permissions.
 * <br/> See Also: {@link undefined - security.patch_distinguished_name}
 *
 * @memberOf API-Security
 *
 * @param {object} params
 * @param {string} params.cluster_name - The cluster name to update the `nodesDn` value.
 * @param {array} [params.body]
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function patchDistinguishedNameFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.cluster_name == null) return handleMissingParam("cluster_name", this, callback);

  let { body, cluster_name, ...querystring } = params;
  cluster_name = parsePathParam(cluster_name);

  const path = "/_plugins/_security/api/nodesdn/" + cluster_name;
  const method = "PATCH";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace patchDistinguishedNameFunc {
  export interface Security_PatchDistinguishedName_Request extends Global.Params {
    body?: Security_PatchDistinguishedName_RequestBody;
    cluster_name: string;
  }

  export type Security_PatchDistinguishedName_RequestBody = Security_Common.PatchOperation[];

  export interface Security_PatchDistinguishedName_Response extends Transport.ApiResponse {
    body: Security_PatchDistinguishedName_ResponseBody;
  }

  export type Security_PatchDistinguishedName_ResponseBody = Security_Common.Ok;
}

export = patchDistinguishedNameFunc;
