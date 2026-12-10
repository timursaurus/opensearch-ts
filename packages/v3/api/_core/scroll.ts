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
import type * as Core_Search from "../_types/_core.search.js";
import type * as Global from "../_types/_global.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, parsePathParam } = utils;

/**
 * Allows to retrieve a large numbers of results from a single search request.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/api-reference/search-apis/scroll/#endpoints - scroll}
 *
 * @memberOf API-Core
 *
 * @param {object} [params]
 * @param {boolean} [params.rest_total_hits_as_int=false] - If `true`, the API response's `hit.total` property is returned as an integer. If `false`, the API response's `hit.total` property is returned as an object.
 * @param {string} [params.scroll] - Period to retain the search context for scrolling.
 * @param {string} [params.scroll_id] DEPRECATED - The scroll ID
 * @param {object} [params.body]
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function scrollFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, scroll_id, ...querystring } = params;
  scroll_id = parsePathParam(scroll_id);

  const path = ["/_search/scroll", scroll_id].filter((c) => c != null).join("/");
  const method = body ? "POST" : "GET";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace scrollFunc {
  export interface Scroll_Request extends Global.Params {
    body?: Scroll_RequestBody;
    rest_total_hits_as_int?: boolean;
    scroll?: Common.Duration;
    scroll_id?: Common.ScrollId;
  }

  export type Scroll_RequestBody = {
    scroll?: Common.Duration;
    scroll_id?: Common.ScrollId;
  };

  export interface Scroll_Response extends Transport.ApiResponse {
    body: Scroll_ResponseBody;
  }

  export type Scroll_ResponseBody = Core_Search.SearchResponse;
}

export = scrollFunc;
