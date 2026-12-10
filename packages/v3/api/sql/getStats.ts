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
 * Retrieves performance metrics for the SQL plugin.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/search-plugins/sql/monitoring/ - sql.get_stats}
 *
 * @memberOf API-Sql
 *
 * @param {object} [params]
 * @param {string} [params.format=jdbc] - Specifies the response format (JSON or YAML).
 * @param {boolean} [params.sanitize=true] - Whether to escape special characters in the results.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function getStatsFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, ...querystring } = params;

  const path = "/_plugins/_sql/stats";
  const method = "GET";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace getStatsFunc {
  export interface Sql_GetStats_Request extends Global.Params {
    format?: Sql_Common.ResponseFormat;
    sanitize?: boolean;
  }

  export interface Sql_GetStats_Response extends Transport.ApiResponse {
    body: Sql_GetStats_ResponseBody;
  }

  export type Sql_GetStats_ResponseBody = Record<string, any>;
}

export = getStatsFunc;
