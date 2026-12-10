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
import type * as Query_Common from "../_types/query._common.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments } = utils;

/**
 * Updates an existing query data source.
 * <br/> See Also: {@link undefined - query.datasources_update}
 *
 * @memberOf API-Query
 *
 * @param {object} [params]
 * @param {object} [params.body] - The updated data source configuration.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function datasourcesUpdateFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, ...querystring } = params;

  const path = "/_plugins/_query/_datasources";
  const method = "PUT";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace datasourcesUpdateFunc {
  export interface Query_DatasourcesUpdate_Request extends Global.Params {
    body?: Query_Common.DataSource;
  }

  export interface Query_DatasourcesUpdate_Response extends Transport.ApiResponse {
    body: Query_DatasourcesUpdate_ResponseBody;
  }

  export type Query_DatasourcesUpdate_ResponseBody = string;
}

export = datasourcesUpdateFunc;
