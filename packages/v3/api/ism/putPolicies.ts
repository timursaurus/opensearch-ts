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
import type * as Ism_Common from "../_types/ism._common.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, handleMissingParam } = utils;

/**
 * Creates or updates policies.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/im-plugin/ism/api/#create-policy - ism.put_policies}
 *
 * @memberOf API-Ism
 *
 * @param {object} params
 * @param {number} [params.if_primary_term] - Only perform the operation if the document has this primary term.
 * @param {number} [params.if_seq_no] - Only perform the operation if the document has this sequence number.
 * @param {string} params.policyID
 * @param {string} [params.body]
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function putPoliciesFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.policyID == null) return handleMissingParam("policyID", this, callback);

  let { body, ...querystring } = params;

  const path = "/_plugins/_ism/policies";
  const method = "PUT";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace putPoliciesFunc {
  export interface Ism_PutPolicies_Request extends Global.Params {
    body?: Ism_Common.PutPolicyRequest;
    if_primary_term?: number;
    if_seq_no?: Common.SequenceNumber;
    policyID: string;
  }

  export interface Ism_PutPolicies_Response extends Transport.ApiResponse {
    body: Ism_PutPolicies_ResponseBody;
  }

  export type Ism_PutPolicies_ResponseBody = Ism_Common.PutPolicyResponse;
}

export = putPoliciesFunc;
