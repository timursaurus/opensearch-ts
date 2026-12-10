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
 * Deletes a snapshot management policy.
 * <br/> See Also: {@link undefined - sm.delete_policy}
 *
 * @memberOf API-Sm
 *
 * @param {object} params
 * @param {string} params.policy_name - The name of the snapshot management policy to delete.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function deletePolicyFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.policy_name == null) return handleMissingParam("policy_name", this, callback);

  let { body, policy_name, ...querystring } = params;
  policy_name = parsePathParam(policy_name);

  const path = "/_plugins/_sm/policies/" + policy_name;
  const method = "DELETE";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace deletePolicyFunc {
  export interface Sm_DeletePolicy_Request extends Global.Params {
    policy_name: string;
  }

  export interface Sm_DeletePolicy_Response extends Transport.ApiResponse {
    body: Sm_DeletePolicy_ResponseBody;
  }

  export type Sm_DeletePolicy_ResponseBody = Common.WriteResponseBase;
}

export = deletePolicyFunc;
