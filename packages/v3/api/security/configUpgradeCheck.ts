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
 * Checks whether or not an upgrade can be performed and which security resources can be updated.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/security/access-control/api/#configuration-upgrade-check - security.config_upgrade_check}
 *
 * @memberOf API-Security
 *
 * @param {object} [params] - (Unused)
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function configUpgradeCheckFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, ...querystring } = params;

  const path = "/_plugins/_security/api/_upgrade_check";
  const method = "GET";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace configUpgradeCheckFunc {
  export type Security_ConfigUpgradeCheck_Request = Global.Params & Record<string, any>;

  export interface Security_ConfigUpgradeCheck_Response extends Transport.ApiResponse {
    body: Security_ConfigUpgradeCheck_ResponseBody;
  }

  export type Security_ConfigUpgradeCheck_ResponseBody = Security_Common.UpgradeCheck;
}

export = configUpgradeCheckFunc;
