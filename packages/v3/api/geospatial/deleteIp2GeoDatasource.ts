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
import type * as Global from "../_types/_global.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, parsePathParam, handleMissingParam } = utils;

/**
 * Delete a specific IP2Geo data source.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/ingest-pipelines/processors/ip2geo/#deleting-the-ip2geo-data-source - geospatial.delete_ip2geo_datasource}
 *
 * @memberOf API-Geospatial
 *
 * @param {object} params
 * @param {string} params.name
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function deleteIp2GeoDatasourceFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.name == null) return handleMissingParam("name", this, callback);

  let { body, name, ...querystring } = params;
  name = parsePathParam(name);

  const path = "/_plugins/geospatial/ip2geo/datasource/" + name;
  const method = "DELETE";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace deleteIp2GeoDatasourceFunc {
  export interface Geospatial_DeleteIp2GeoDatasource_Request extends Global.Params {
    name: string;
  }

  export interface Geospatial_DeleteIp2GeoDatasource_Response extends Transport.ApiResponse {
    body: Geospatial_DeleteIp2GeoDatasource_ResponseBody;
  }

  export type Geospatial_DeleteIp2GeoDatasource_ResponseBody = Common.AcknowledgedResponseBase;
}

export = deleteIp2GeoDatasourceFunc;
