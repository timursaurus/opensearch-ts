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
import type * as SearchPipeline_Common from "../_types/search_pipeline._common.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, parsePathParam } = utils;

/**
 * Retrieves information about a specified search pipeline.
 * <br/> See Also: {@link undefined - search_pipeline.get}
 *
 * @memberOf API-Search-Pipeline
 *
 * @param {object} [params]
 * @param {string} [params.cluster_manager_timeout] - operation timeout for connection to cluster-manager node.
 * @param {string} [params.id] - Comma-separated list of search pipeline ids. Wildcards supported.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function getFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, id, ...querystring } = params;
  id = parsePathParam(id);

  const path = ["/_search/pipeline", id].filter((c) => c != null).join("/");
  const method = "GET";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace getFunc {
  export interface SearchPipeline_Get_Request extends Global.Params {
    cluster_manager_timeout?: Common.Duration;
    id?: string;
  }

  export interface SearchPipeline_Get_Response extends Transport.ApiResponse {
    body: SearchPipeline_Get_ResponseBody;
  }

  export type SearchPipeline_Get_ResponseBody = SearchPipeline_Common.SearchPipelineMap;
}

export = getFunc;
