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
import type * as Sm_Common from "../_types/sm._common.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments } = utils;

/**
 * Retrieves all snapshot management policies with optional pagination and filtering.
 * <br/> See Also: {@link undefined - sm.get_policies}
 *
 * @memberOf API-Sm
 *
 * @param {object} [params]
 * @param {number} [params.from=0] - The starting index from which to retrieve snapshot management policies.
 * @param {string} [params.queryString] - The query string to filter the returned snapshot management policies.
 * @param {number} [params.size] - The number of snapshot management policies to return.
 * @param {string} [params.sortField] - The name of the field to sort the snapshot management policies by.
 * @param {string} [params.sortOrder] - The order to sort the snapshot management policies.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function getPoliciesFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, ...querystring } = params;

  const path = "/_plugins/_sm/policies";
  const method = "GET";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace getPoliciesFunc {
  export interface Sm_GetPolicies_Request extends Global.Params {
    from?: number;
    queryString?: string;
    size?: number;
    sortField?: string;
    sortOrder?: Common.SortOrder;
  }

  export interface Sm_GetPolicies_Response extends Transport.ApiResponse {
    body: Sm_GetPolicies_ResponseBody;
  }

  export type Sm_GetPolicies_ResponseBody = Sm_Common.GetPoliciesResponse;
}

export = getPoliciesFunc;
