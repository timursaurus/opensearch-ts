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
 * Checks to see if the Security plugin is running.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/security/access-control/api/#health-check - security.health}
 *
 * @memberOf API-Security
 *
 * @param {object} [params]
 * @param {string} [params.mode] - A flag that determines whether to consider the security status before returning a response for a health query response. For example, `strict` mode indicates service should check the Security plugin status.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function healthFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, ...querystring } = params;

  const path = "/_plugins/_security/health";
  const method = body ? "POST" : "GET";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace healthFunc {
  export interface Security_Health_Request extends Global.Params {
    mode?: string;
  }

  export interface Security_Health_Response extends Transport.ApiResponse {
    body: Security_Health_ResponseBody;
  }

  export type Security_Health_ResponseBody = Security_Common.HealthInfo;
}

export = healthFunc;
