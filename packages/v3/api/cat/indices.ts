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
import type * as Cat_Common from "../_types/cat._common.js";
import type * as Cat_Indices from "../_types/cat.indices.js";
import type * as Common from "../_types/_common.js";
import type * as Global from "../_types/_global.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, parsePathParam } = utils;

/**
 * Lists information related to indexes, that is, how much disk space they are using, how many shards they have, their health status, and so on.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/api-reference/cat/cat-indices/ - cat.indices}
 *
 * @memberOf API-Cat
 *
 * @param {object} [params]
 * @param {string} [params.bytes] - The units used to display byte values.
 * @param {string} [params.cluster_manager_timeout] - The amount of time allowed to establish a connection to the cluster manager node.
 * @param {string} [params.expand_wildcards] - Specifies the type of index that wildcard expressions can match. Supports comma-separated values.
 * @param {string} [params.format=text] - A short version of the `Accept` header, such as `json` or `yaml`.
 * @param {array} [params.h] - A comma-separated list of column names to display.
 * @param {string} [params.health] - Limits indexes based on their health status. Supported values are `green`, `yellow`, and `red`.
 * @param {boolean} [params.help=false] - Returns help information.
 * @param {boolean} [params.include_unloaded_segments=false] - Whether to include information from segments not loaded into memory.
 * @param {boolean} [params.local=false] - Returns local information but does not retrieve the state from the cluster manager node.
 * @param {string} [params.master_timeout] DEPRECATED - The amount of time allowed to establish a connection to the cluster manager node.
 * @param {boolean} [params.pri=false] - When `true`, returns information only from the primary shards.
 * @param {array} [params.s] - A comma-separated list of column names or column aliases to sort by.
 * @param {string} [params.time] - Specifies the time units.
 * @param {boolean} [params.v=false] - Enables verbose mode, which displays column headers.
 * @param {string} [params.index] - A comma-separated list of data streams, indexes, and aliases used to limit the request. Supports wildcards (`*`). To target all data streams and indexes, omit this parameter or use `*` or `_all`.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function indicesFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, index, ...querystring } = params;
  index = parsePathParam(index);

  const path = ["/_cat/indices", index].filter((c) => c != null).join("/");
  const method = "GET";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace indicesFunc {
  export interface Cat_Indices_Request extends Global.Params {
    bytes?: Common.ByteUnit;
    cluster_manager_timeout?: Common.Duration;
    expand_wildcards?: Common.ExpandWildcards;
    format?: Cat_Common.ResponseFormat;
    h?: string[];
    health?: Common.HealthStatus;
    help?: boolean;
    include_unloaded_segments?: boolean;
    index?: Common.Indices;
    local?: boolean;
    master_timeout?: Common.Duration;
    pri?: boolean;
    s?: string[];
    time?: Common.TimeUnit;
    v?: boolean;
  }

  export interface Cat_Indices_Response extends Transport.ApiResponse {
    body: Cat_Indices_ResponseBody;
  }

  export type Cat_Indices_ResponseBody = Cat_Indices.IndicesRecord[];
}

export = indicesFunc;
