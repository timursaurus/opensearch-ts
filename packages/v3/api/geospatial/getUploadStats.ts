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
import type * as Geospatial_Common from "../_types/geospatial._common.js";
import type * as Global from "../_types/_global.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments } = utils;

/**
 * Retrieves statistics for all geospatial uploads.
 * <br/> See Also: {@link undefined - geospatial.get_upload_stats}
 *
 * @memberOf API-Geospatial
 *
 * @param {object} [params] - (Unused)
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function getUploadStatsFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, ...querystring } = params;

  const path = "/_plugins/geospatial/_upload/stats";
  const method = "GET";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace getUploadStatsFunc {
  export type Geospatial_GetUploadStats_Request = Global.Params & Record<string, any>;

  export interface Geospatial_GetUploadStats_Response extends Transport.ApiResponse {
    body: Geospatial_GetUploadStats_ResponseBody;
  }

  export type Geospatial_GetUploadStats_ResponseBody = Geospatial_Common.GeoSpatialUploadStats;
}

export = getUploadStatsFunc;
