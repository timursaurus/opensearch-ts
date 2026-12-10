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
import type * as Common_QueryDsl from "../_types/_common.query_dsl.js";
import type * as Global from "../_types/_global.js";
import type * as Ml_Common from "../_types/ml._common.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments } = utils;

/**
 * Searches for standalone connectors.
 * <br/> See Also: {@link undefined - ml.search_connectors}
 *
 * @memberOf API-Ml
 *
 * @param {object} [params]
 * @param {object} [params.body]
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function searchConnectorsFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, ...querystring } = params;

  const path = "/_plugins/_ml/connectors/_search";
  const method = body ? "POST" : "GET";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace searchConnectorsFunc {
  export interface Ml_SearchConnectors_Request extends Global.Params {
    body?: Ml_SearchConnectors_RequestBody;
  }

  export type Ml_SearchConnectors_RequestBody = {
    query?: Common_QueryDsl.QueryContainer;
    size?: number;
    sort?: Common.Sort;
  };

  export interface Ml_SearchConnectors_Response extends Transport.ApiResponse {
    body: Ml_SearchConnectors_ResponseBody;
  }

  export type Ml_SearchConnectors_ResponseBody = Ml_Common.SearchConnectorsResponse;
}

export = searchConnectorsFunc;
