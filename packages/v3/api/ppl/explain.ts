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
 * Returns the execution plan for a PPL query.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/search-plugins/sql/sql-ppl-api/ - ppl.explain}
 *
 * @memberOf API-Ppl
 *
 * @param {object} params
 * @param {string} [params.format=jdbc] - Specifies the response format (JSON, YAML).
 * @param {boolean} [params.sanitize=true] - Whether to escape special characters in the results.
 * @param {object} params.body - Contains the PPL query to explain.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function explainFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.body == null) return handleMissingParam("body", this, callback);

  let { body, ...querystring } = params;

  const path = "/_plugins/_ppl/_explain";
  const method = "POST";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace explainFunc {
  export interface Ppl_Explain_Request extends Global.Params {
    body: Sql_Common.Explain;
    format?: Ppl_Common.ResponseFormat;
    sanitize?: boolean;
  }

  export interface Ppl_Explain_Response extends Transport.ApiResponse {
    body: Ppl_Explain_ResponseBody;
  }

  export type Ppl_Explain_ResponseBody = Sql_Common.ExplainResponse;
}

export = explainFunc;
