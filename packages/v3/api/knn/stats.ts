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
import type * as Knn_Common from "../_types/knn._common.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, parsePathParam } = utils;

/**
 * Provides information about the current status of the k-NN plugin.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/vector-search/api/knn/#stats - knn.stats}
 *
 * @memberOf API-Knn
 *
 * @param {object} [params]
 * @param {string} [params.timeout] - Operation timeout.
 * @param {array} [params.node_id] - A comma-separated list of node IDs or names to limit the returned information; use `_local` to return information from the node you're connecting to, leave empty to get information from all nodes.
 * @param {string} [params.stat] - A comma-separated list of stats to retrieve; use `_all` or empty string to retrieve all stats.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function statsFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, node_id, stat, ...querystring } = params;
  node_id = parsePathParam(node_id);
  stat = parsePathParam(stat);

  const path = ["/_plugins/_knn", node_id, "stats", stat].filter((c) => c != null).join("/");
  const method = "GET";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace statsFunc {
  export interface Knn_Stats_Request extends Global.Params {
    node_id?: string[];
    stat?: Knn_Common.KnnStatName | Knn_Common.KnnStatName[];
    timeout?: Common.Duration;
  }

  export interface Knn_Stats_Response extends Transport.ApiResponse {
    body: Knn_Stats_ResponseBody;
  }

  export type Knn_Stats_ResponseBody = Knn_Common.Stats;
}

export = statsFunc;
