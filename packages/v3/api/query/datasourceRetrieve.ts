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

const { normalizeArguments, parsePathParam, handleMissingParam } = utils;

/**
 * Retrieves a specific data source by name.
 * <br/> See Also: {@link undefined - query.datasource_retrieve}
 *
 * @memberOf API-Query
 *
 * @param {object} params
 * @param {string} params.datasource_name - The name of the data source to retrieve.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function datasourceRetrieveFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.datasource_name == null) return handleMissingParam("datasource_name", this, callback);

  let { body, datasource_name, ...querystring } = params;
  datasource_name = parsePathParam(datasource_name);

  const path = "/_plugins/_query/_datasources/" + datasource_name;
  const method = "GET";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace datasourceRetrieveFunc {
  export interface Query_DatasourceRetrieve_Request extends Global.Params {
    datasource_name: string;
  }

  export interface Query_DatasourceRetrieve_Response extends Transport.ApiResponse {
    body: Query_DatasourceRetrieve_ResponseBody;
  }

  export type Query_DatasourceRetrieve_ResponseBody = Query_Common.DataSourceRetrieve;
}

export = datasourceRetrieveFunc;
