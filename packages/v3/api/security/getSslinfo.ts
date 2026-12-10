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
import type * as Security_Common from "../_types/security._common.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments } = utils;

/**
 * Retrieves information about the SSL configuration.
 * <br/> See Also: {@link undefined - security.get_sslinfo}
 *
 * @memberOf API-Security
 *
 * @param {object} [params]
 * @param {string} [params.show_dn] - Whether to include all domain names in the response.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function getSslinfoFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, ...querystring } = params;

  const path = "/_opendistro/_security/sslinfo";
  const method = "GET";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace getSslinfoFunc {
  export interface Security_GetSslinfo_Request extends Global.Params {
    show_dn?: Common.StringifiedBoolean;
  }

  export interface Security_GetSslinfo_Response extends Transport.ApiResponse {
    body: Security_GetSslinfo_ResponseBody;
  }

  export type Security_GetSslinfo_ResponseBody = Security_Common.SSLInfo;
}

export = getSslinfoFunc;
