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
import type * as Common_QueryDsl from "../_types/_common.query_dsl.js";
import type * as Global from "../_types/_global.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, parsePathParam } = utils;

/**
 * Creates or updates an alias.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/api-reference/index-apis/update-alias/ - indices.put_alias}
 *
 * @memberOf API-Indices
 *
 * @param {object} [params]
 * @param {string} [params.cluster_manager_timeout] - Operation timeout for connection to cluster-manager node.
 * @param {string} [params.master_timeout] DEPRECATED - Period to wait for a connection to the cluster-manager node. If no response is received before the timeout expires, the request fails and returns an error.
 * @param {string} [params.timeout] - Period to wait for a response. If no response is received before the timeout expires, the request fails and returns an error.
 * @param {string} [params.name] - Alias to update. If the alias doesn't exist, the request creates it. Index alias names support date math.
 * @param {string} [params.index] - A comma-separated list of data streams or indexes to add. Supports wildcards (`*`). Wildcard patterns that match both data streams and indexes return an error.
 * @param {object} [params.body] - The settings for the alias, such as `routing` or `filter`
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function putAliasFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, name, index, ...querystring } = params;
  name = parsePathParam(name);
  index = parsePathParam(index);

  const path = ["", index, "_alias", name].filter((c) => c != null).join("/");
  const method = name == null ? "POST" : "PUT";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace putAliasFunc {
  export interface Indices_PutAlias_Request extends Global.Params {
    body?: Indices_PutAlias_RequestBody;
    cluster_manager_timeout?: Common.Duration;
    index?: Common.Indices;
    master_timeout?: Common.Duration;
    name?: Common.Name;
    timeout?: Common.Duration;
  }

  export type Indices_PutAlias_RequestBody = {
    alias?: string;
    filter?: Common_QueryDsl.QueryContainer;
    index?: string;
    index_routing?: Common.Routing;
    is_hidden?: boolean;
    is_write_index?: boolean;
    routing?: Common.Routing;
    search_routing?: Common.Routing;
  };

  export interface Indices_PutAlias_Response extends Transport.ApiResponse {
    body: Indices_PutAlias_ResponseBody;
  }

  export type Indices_PutAlias_ResponseBody = Common.AcknowledgedResponseBase;
}

export = putAliasFunc;
