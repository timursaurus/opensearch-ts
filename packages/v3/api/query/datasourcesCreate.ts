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
 * Creates a new query data source.
 * <br/> See Also: {@link undefined - query.datasources_create}
 *
 * @memberOf API-Query
 *
 * @param {object} [params]
 * @param {object} [params.body] - The data source configuration to create.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function datasourcesCreateFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, ...querystring } = params;

  const path = "/_plugins/_query/_datasources";
  const method = "POST";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace datasourcesCreateFunc {
  export interface Query_DatasourcesCreate_Request extends Global.Params {
    body?: Query_Common.DataSource;
  }

  export interface Query_DatasourcesCreate_Response extends Transport.ApiResponse {
    body: Query_DatasourcesCreate_ResponseBody;
  }

  export type Query_DatasourcesCreate_ResponseBody = string;
}

export = datasourcesCreateFunc;
