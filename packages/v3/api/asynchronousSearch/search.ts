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
import type * as AsynchronousSearch_Common from "../_types/asynchronous_search._common.js";
import type * as Global from "../_types/_global.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments } = utils;

/**
 * Performs an asynchronous search.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/search-plugins/async/index/#rest-api - asynchronous_search.search}
 *
 * @memberOf API-Asynchronous-Search
 *
 * @param {object} [params]
 * @param {string} [params.index] - The name of the index to be searched. Can be an individual name, a comma-separated list of indexes, or a wildcard expression of index names.
 * @param {string} [params.keep_alive] - The amount of time that the result is saved in the cluster. For example, `2d` means that the results are stored in the cluster for 48 hours.  The saved search results are deleted after this period or if the search is canceled. Note that this includes the query execution time.  If the query exceeds this amount of time, the process cancels this query automatically.
 * @param {boolean} [params.keep_on_completion] - Whether to save the results in the cluster after the search is complete. You can examine the stored results at a later time.
 * @param {string} [params.wait_for_completion_timeout] - The amount of time to wait for the results. You can poll the remaining results based on an ID. The maximum value is 300 seconds. Default is `1s`.
 * @param {object} [params.body] - The search definition using the Query DSL.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function searchFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, ...querystring } = params;

  const path = "/_plugins/_asynchronous_search";
  const method = "POST";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace searchFunc {
  export interface AsynchronousSearch_Search_Request extends Global.Params {
    body?: AsynchronousSearch_Common.Search;
    index?: string;
    keep_alive?: string;
    keep_on_completion?: boolean;
    wait_for_completion_timeout?: string;
  }

  export interface AsynchronousSearch_Search_Response extends Transport.ApiResponse {
    body: AsynchronousSearch_Search_ResponseBody;
  }

  export type AsynchronousSearch_Search_ResponseBody = AsynchronousSearch_Common.ResponseBody;
}

export = searchFunc;
