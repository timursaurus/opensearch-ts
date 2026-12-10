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
 * Creates or replaces the specified user.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/security/access-control/api/#create-user - security.create_user}
 *
 * @memberOf API-Security
 *
 * @param {object} params
 * @param {string} params.username - The name of the user to create.
 * @param {object} params.body
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function createUserFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.username == null) return handleMissingParam("username", this, callback);
  if (params.body == null) return handleMissingParam("body", this, callback);

  let { body, username, ...querystring } = params;
  username = parsePathParam(username);

  const path = "/_plugins/_security/api/internalusers/" + username;
  const method = "PUT";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace createUserFunc {
  export interface Security_CreateUser_Request extends Global.Params {
    body: Security_Common.User;
    username: string;
  }

  export interface Security_CreateUser_Response extends Transport.ApiResponse {
    body: Security_CreateUser_ResponseBody;
  }

  export type Security_CreateUser_ResponseBody = Security_Common.Ok;
}

export = createUserFunc;
