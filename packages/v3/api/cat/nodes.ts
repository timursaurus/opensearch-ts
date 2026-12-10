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
import type * as Cat_Nodes from "../_types/cat.nodes.js";
import type * as Common from "../_types/_common.js";
import type * as Global from "../_types/_global.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments } = utils;

/**
 * Returns basic statistics about the performance of cluster nodes.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/api-reference/cat/cat-nodes/ - cat.nodes}
 *
 * @memberOf API-Cat
 *
 * @param {object} [params]
 * @param {string} [params.bytes] - The units used to display byte values.
 * @param {string} [params.cluster_manager_timeout] - The amount of time allowed to establish a connection to the cluster manager node.
 * @param {string} [params.format=text] - A short version of the `Accept` header, such as `json` or `yaml`.
 * @param {string} [params.full_id] - When `true`, returns the full node ID. When `false`, returns the shortened node ID.
 * @param {array} [params.h] - A comma-separated list of column names to display.
 * @param {boolean} [params.help=false] - Returns help information.
 * @param {boolean} [params.local=false] DEPRECATED - Returns local information but does not retrieve the state from the cluster manager node.
 * @param {string} [params.master_timeout] DEPRECATED - The amount of time allowed to establish a connection to the cluster manager node.
 * @param {array} [params.s] - A comma-separated list of column names or column aliases to sort by.
 * @param {string} [params.time] - Specifies the time units, for example, `5d` or `7h`. For more information, see [Supported units](https://docs.opensearch.org/latest/api-reference/units/).
 * @param {boolean} [params.v=false] - Enables verbose mode, which displays column headers.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function nodesFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, ...querystring } = params;

  const path = "/_cat/nodes";
  const method = "GET";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace nodesFunc {
  export interface Cat_Nodes_Request extends Global.Params {
    bytes?: Common.ByteUnit;
    cluster_manager_timeout?: Common.Duration;
    format?: Cat_Common.ResponseFormat;
    full_id?: Common.StringifiedBoolean;
    h?: string[];
    help?: boolean;
    local?: boolean;
    master_timeout?: Common.Duration;
    s?: string[];
    time?: Common.TimeUnit;
    v?: boolean;
  }

  export interface Cat_Nodes_Response extends Transport.ApiResponse {
    body: Cat_Nodes_ResponseBody;
  }

  export type Cat_Nodes_ResponseBody = Cat_Nodes.NodesRecord[];
}

export = nodesFunc;
