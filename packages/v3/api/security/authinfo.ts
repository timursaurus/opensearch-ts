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

const { normalizeArguments } = utils;

/**
 * Returns or updates authentication information for the currently authenticated user.
 * <br/> See Also: {@link undefined - security.authinfo}
 *
 * @memberOf API-Security
 *
 * @param {object} [params]
 * @param {string} [params.auth_type] - The type of the current authentication request.
 * @param {boolean} [params.verbose] - Whether to return a verbose response.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function authinfoFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, ...querystring } = params;

  const path = "/_plugins/_security/authinfo";
  const method = body ? "POST" : "GET";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace authinfoFunc {
  export interface Security_Authinfo_Request extends Global.Params {
    auth_type?: string;
    verbose?: boolean;
  }

  export interface Security_Authinfo_Response extends Transport.ApiResponse {
    body: Security_Authinfo_ResponseBody;
  }

  export type Security_Authinfo_ResponseBody = Security_Common.AuthInfo;
}

export = authinfoFunc;
