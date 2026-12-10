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
 * Checks whether the v6 security configuration is valid and ready to be migrated to v7.
 * <br/> See Also: {@link undefined - security.validate}
 *
 * @memberOf API-Security
 *
 * @param {object} [params]
 * @param {boolean} [params.accept_invalid] - Whether an invalid v6 configuration should be allowed.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function validateFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, ...querystring } = params;

  const path = "/_plugins/_security/api/validate";
  const method = "GET";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace validateFunc {
  export interface Security_Validate_Request extends Global.Params {
    accept_invalid?: boolean;
  }

  export interface Security_Validate_Response extends Transport.ApiResponse {
    body: Security_Validate_ResponseBody;
  }

  export type Security_Validate_ResponseBody = Security_Common.Ok;
}

export = validateFunc;
