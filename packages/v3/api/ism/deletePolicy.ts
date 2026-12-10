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
import type * as Ism_Common from "../_types/ism._common.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, parsePathParam, handleMissingParam } = utils;

/**
 * Deletes a policy.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/im-plugin/ism/api/#delete-policy - ism.delete_policy}
 *
 * @memberOf API-Ism
 *
 * @param {object} params
 * @param {string} params.policy_id
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function deletePolicyFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.policy_id == null) return handleMissingParam("policy_id", this, callback);

  let { body, policy_id, ...querystring } = params;
  policy_id = parsePathParam(policy_id);

  const path = "/_plugins/_ism/policies/" + policy_id;
  const method = "DELETE";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace deletePolicyFunc {
  export interface Ism_DeletePolicy_Request extends Global.Params {
    policy_id: string;
  }

  export interface Ism_DeletePolicy_Response extends Transport.ApiResponse {
    body: Ism_DeletePolicy_ResponseBody;
  }

  export type Ism_DeletePolicy_ResponseBody = Ism_Common.DeletePolicyResponse;
}

export = deletePolicyFunc;
