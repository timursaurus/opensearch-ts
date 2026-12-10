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
import type * as Ism_Common from "../_types/ism._common.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, parsePathParam, handleMissingParam } = utils;

/**
 * Refreshes search analyzers in real time.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/im-plugin/refresh-analyzer/ - ism.refresh_search_analyzers}
 *
 * @memberOf API-Ism
 *
 * @param {object} params
 * @param {string} params.index - A comma-separated list of data streams, indexes, and aliases used to limit the request. Supports wildcards (`*`). To target all data streams and indexes, omit this parameter or use `*` or `_all`.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function refreshSearchAnalyzersFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.index == null) return handleMissingParam("index", this, callback);

  let { body, index, ...querystring } = params;
  index = parsePathParam(index);

  const path = "/_plugins/_refresh_search_analyzers/" + index;
  const method = "POST";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace refreshSearchAnalyzersFunc {
  export interface Ism_RefreshSearchAnalyzers_Request extends Global.Params {
    index: Common.Indices;
  }

  export interface Ism_RefreshSearchAnalyzers_Response extends Transport.ApiResponse {
    body: Ism_RefreshSearchAnalyzers_ResponseBody;
  }

  export type Ism_RefreshSearchAnalyzers_ResponseBody = Ism_Common.RefreshSearchAnalyzersResponse;
}

export = refreshSearchAnalyzersFunc;
