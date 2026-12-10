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
import type * as Ppl_Common from "../_types/ppl._common.js";
import type * as Sql_Common from "../_types/sql._common.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, handleMissingParam } = utils;

/**
 * Retrieves filtered performance metrics for the PPL plugin.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/search-plugins/sql/monitoring/ - ppl.post_stats}
 *
 * @memberOf API-Ppl
 *
 * @param {object} params
 * @param {string} [params.format=jdbc] - Specifies the response format (JSON, YAML).
 * @param {boolean} [params.sanitize=true] - Whether to escape special characters in the results.
 * @param {object} params.body - Defines the statistics collection parameters.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function postStatsFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.body == null) return handleMissingParam("body", this, callback);

  let { body, ...querystring } = params;

  const path = "/_plugins/_ppl/stats";
  const method = "POST";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace postStatsFunc {
  export interface Ppl_PostStats_Request extends Global.Params {
    body: Sql_Common.Stats;
    format?: Ppl_Common.ResponseFormat;
    sanitize?: boolean;
  }

  export interface Ppl_PostStats_Response extends Transport.ApiResponse {
    body: Ppl_PostStats_ResponseBody;
  }

  export type Ppl_PostStats_ResponseBody = Record<string, any>;
}

export = postStatsFunc;
