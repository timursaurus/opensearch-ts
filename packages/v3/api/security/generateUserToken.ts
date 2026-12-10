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
 * Generates an authorization token for the specified user.
 * <br/> See Also: {@link undefined - security.generate_user_token}
 *
 * @memberOf API-Security
 *
 * @param {object} params
 * @param {string} params.username - The name of the user for whom to issue an authorization token.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function generateUserTokenFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.username == null) return handleMissingParam("username", this, callback);

  let { body, username, ...querystring } = params;
  username = parsePathParam(username);

  const path = "/_plugins/_security/api/internalusers/" + username + "/authtoken";
  const method = "POST";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace generateUserTokenFunc {
  export interface Security_GenerateUserToken_Request extends Global.Params {
    username: string;
  }

  export interface Security_GenerateUserToken_Response extends Transport.ApiResponse {
    body: Security_GenerateUserToken_ResponseBody;
  }

  export type Security_GenerateUserToken_ResponseBody = Security_Common.Ok;
}

export = generateUserTokenFunc;
