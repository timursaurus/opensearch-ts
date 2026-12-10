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
import type * as Common from "../_types/_common.js";
import type * as Geospatial_Common from "../_types/geospatial._common.js";
import type * as Global from "../_types/_global.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, parsePathParam } = utils;

/**
 * Get one or more IP2Geo data sources, defaulting to returning all if no names specified.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/ingest-pipelines/processors/ip2geo/#sending-a-get-request - geospatial.get_ip2geo_datasource}
 *
 * @memberOf API-Geospatial
 *
 * @param {object} [params]
 * @param {string} [params.name]
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function getIp2GeoDatasourceFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, name, ...querystring } = params;
  name = parsePathParam(name);

  const path = ["/_plugins/geospatial/ip2geo/datasource", name].filter((c) => c != null).join("/");
  const method = "GET";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace getIp2GeoDatasourceFunc {
  export interface Geospatial_GetIp2GeoDatasource_Request extends Global.Params {
    name?: Common.StringOrStringArray;
  }

  export interface Geospatial_GetIp2GeoDatasource_Response extends Transport.ApiResponse {
    body: Geospatial_GetIp2GeoDatasource_ResponseBody;
  }

  export type Geospatial_GetIp2GeoDatasource_ResponseBody = Geospatial_Common.GetDataSourceResponse;
}

export = getIp2GeoDatasourceFunc;
