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
 * Updates the individual attributes of a role.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/security/access-control/api/#patch-role - security.patch_role}
 *
 * @memberOf API-Security
 *
 * @param {object} params
 * @param {string} params.role - The name of the role to update.
 * @param {array} params.body
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function patchRoleFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.role == null) return handleMissingParam("role", this, callback);
  if (params.body == null) return handleMissingParam("body", this, callback);

  let { body, role, ...querystring } = params;
  role = parsePathParam(role);

  const path = "/_plugins/_security/api/roles/" + role;
  const method = "PATCH";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace patchRoleFunc {
  export interface Security_PatchRole_Request extends Global.Params {
    body: Security_PatchRole_RequestBody;
    role: string;
  }

  export type Security_PatchRole_RequestBody = Security_Common.PatchOperation[];

  export interface Security_PatchRole_Response extends Transport.ApiResponse {
    body: Security_PatchRole_ResponseBody;
  }

  export type Security_PatchRole_ResponseBody = Security_Common.Ok;
}

export = patchRoleFunc;
