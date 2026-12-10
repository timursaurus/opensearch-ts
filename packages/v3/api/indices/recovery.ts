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
import type * as Indices_Recovery from "../_types/indices.recovery.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, parsePathParam } = utils;

/**
 * Returns information about ongoing index shard recoveries.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/ - indices.recovery}
 *
 * @memberOf API-Indices
 *
 * @param {object} [params]
 * @param {boolean} [params.active_only=false] - If `true`, the response only includes ongoing shard recoveries.
 * @param {boolean} [params.detailed=false] - If `true`, the response includes detailed information about shard recoveries.
 * @param {string} [params.index] - A comma-separated list of data streams, indexes, and aliases used to limit the request. Supports wildcards (`*`). To target all data streams and indexes, omit this parameter or use `*` or `_all`.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function recoveryFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, index, ...querystring } = params;
  index = parsePathParam(index);

  const path = ["", index, "_recovery"].filter((c) => c != null).join("/");
  const method = "GET";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace recoveryFunc {
  export interface Indices_Recovery_Request extends Global.Params {
    active_only?: boolean;
    detailed?: boolean;
    index?: Common.Indices;
  }

  export interface Indices_Recovery_Response extends Transport.ApiResponse {
    body: Indices_Recovery_ResponseBody;
  }

  export type Indices_Recovery_ResponseBody = Record<string, Indices_Recovery.RecoveryStatus>;
}

export = recoveryFunc;
