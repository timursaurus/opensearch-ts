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
import type * as Sql_Common from "../_types/sql._common.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments } = utils;

/**
 * Updates SQL plugin settings in the OpenSearch cluster configuration.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/search-plugins/sql/settings/ - sql.settings}
 *
 * @memberOf API-Sql
 *
 * @param {object} [params]
 * @param {string} [params.format=jdbc] - Specifies the response format (JSON or YAML).
 * @param {string} [params.body] - Contains SQL plugin configuration settings.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function settingsFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, ...querystring } = params;

  const path = "/_plugins/_query/settings";
  const method = "PUT";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace settingsFunc {
  export interface Sql_Settings_Request extends Global.Params {
    body?: Sql_Settings_RequestBody;
    format?: Sql_Common.ResponseFormat;
  }

  export type Sql_Settings_RequestBody = Sql_Common.SqlSettingsPlain | Sql_Common.SqlSettings;

  export interface Sql_Settings_Response extends Transport.ApiResponse {
    body: Sql_Settings_ResponseBody;
  }

  export type Sql_Settings_ResponseBody = Sql_Common.SqlSettingsResponse;
}

export = settingsFunc;
