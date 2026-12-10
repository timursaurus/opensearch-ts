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
 * Closes an open cursor to free server-side resources.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/search-plugins/sql/sql-ppl-api/ - sql.close}
 *
 * @memberOf API-Sql
 *
 * @param {object} [params]
 * @param {string} [params.format=jdbc] - Specifies the response format (JSON or YAML).
 * @param {boolean} [params.sanitize=true] - Whether to escape special characters in the results.
 * @param {object} [params.body] - Contains the cursor identifier to close.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function closeFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, ...querystring } = params;

  const path = "/_plugins/_sql/close";
  const method = "POST";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace closeFunc {
  export interface Sql_Close_Request extends Global.Params {
    body?: Sql_Common.SqlClose;
    format?: Sql_Common.ResponseFormat;
    sanitize?: boolean;
  }

  export interface Sql_Close_Response extends Transport.ApiResponse {
    body: Sql_Close_ResponseBody;
  }

  export type Sql_Close_ResponseBody = Sql_Common.SqlCloseResponse;
}

export = closeFunc;
