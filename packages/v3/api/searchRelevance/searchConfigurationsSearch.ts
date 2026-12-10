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
import type * as Core_Search from "../_types/_core.search.js";
import type * as Global from "../_types/_global.js";
import type * as SearchRelevance_Common from "../_types/search_relevance._common.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments } = utils;

/**
 * Searches for search configurations.
 * <br/> See Also: {@link undefined - search_relevance.search_configurations_search}
 *
 * @memberOf API-Search-Relevance
 *
 * @param {object} [params]
 * @param {object} [params.body] - A search request body delegated to SearchSourceBuilder.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function searchConfigurationsSearchFunc(
  this: utils.ApiHost,
  params: any,
  options: any,
  callback: any,
) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, ...querystring } = params;

  const path = "/_plugins/_search_relevance/search_configurations/_search";
  const method = body ? "POST" : "GET";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace searchConfigurationsSearchFunc {
  export interface SearchRelevance_SearchConfigurationsSearch_Request extends Global.Params {
    body?: SearchRelevance_Common.SearchRequest;
  }

  export interface SearchRelevance_SearchConfigurationsSearch_Response
    extends Transport.ApiResponse {
    body: SearchRelevance_SearchConfigurationsSearch_ResponseBody;
  }

  export type SearchRelevance_SearchConfigurationsSearch_ResponseBody = Core_Search.SearchResult;
}

export = searchConfigurationsSearchFunc;
