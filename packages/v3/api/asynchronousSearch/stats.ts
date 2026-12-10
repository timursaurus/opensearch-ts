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
 * Monitors any asynchronous searches that are `running`, `completed`, or `persisted`.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/search-plugins/async/index/#monitor-stats - asynchronous_search.stats}
 *
 * @memberOf API-Asynchronous-Search
 *
 * @param {object} [params] - (Unused)
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function statsFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, ...querystring } = params;

  const path = "/_plugins/_asynchronous_search/stats";
  const method = "GET";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace statsFunc {
  export type AsynchronousSearch_Stats_Request = Global.Params & Record<string, any>;

  export interface AsynchronousSearch_Stats_Response extends Transport.ApiResponse {
    body: AsynchronousSearch_Stats_ResponseBody;
  }

  export type AsynchronousSearch_Stats_ResponseBody = AsynchronousSearch_Common.StatsResponse;
}

export = statsFunc;
