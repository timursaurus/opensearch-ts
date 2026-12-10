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
import type * as Sm_Common from "../_types/sm._common.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, parsePathParam, handleMissingParam } = utils;

/**
 * Updates an existing snapshot management policy. Requires `if_seq_no` and `if_primary_term`.
 * <br/> See Also: {@link undefined - sm.update_policy}
 *
 * @memberOf API-Sm
 *
 * @param {object} params
 * @param {number} params.if_primary_term - The primary term of the policy to update.
 * @param {number} params.if_seq_no - The sequence number of the policy to update.
 * @param {string} params.policy_name - The name of the snapshot management policy to update.
 * @param {object} [params.body]
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function updatePolicyFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.if_primary_term == null) return handleMissingParam("if_primary_term", this, callback);
  if (params.if_seq_no == null) return handleMissingParam("if_seq_no", this, callback);
  if (params.policy_name == null) return handleMissingParam("policy_name", this, callback);

  let { body, policy_name, ...querystring } = params;
  policy_name = parsePathParam(policy_name);

  const path = "/_plugins/_sm/policies/" + policy_name;
  const method = "PUT";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace updatePolicyFunc {
  export interface Sm_UpdatePolicy_Request extends Global.Params {
    body?: Sm_Common.CreateUpdatePolicyRequest;
    if_primary_term: number;
    if_seq_no: number;
    policy_name: string;
  }

  export interface Sm_UpdatePolicy_Response extends Transport.ApiResponse {
    body: Sm_UpdatePolicy_ResponseBody;
  }

  export type Sm_UpdatePolicy_ResponseBody = Sm_Common.PolicyResponse;
}

export = updatePolicyFunc;
