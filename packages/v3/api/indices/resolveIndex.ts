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
import type * as Indices_ResolveIndex from "../_types/indices.resolve_index.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, parsePathParam, handleMissingParam } = utils;

/**
 * Returns information about any matching indexes, aliases, and data streams.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/ - indices.resolve_index}
 *
 * @memberOf API-Indices
 *
 * @param {object} params
 * @param {string} [params.expand_wildcards] - Type of index that wildcard patterns can match. If the request can target data streams, this argument determines whether wildcard expressions match hidden data streams. Supports comma-separated values, such as `open,hidden`. Valid values are: `all`, `open`, `closed`, `hidden`, `none`.
 * @param {string} params.name - Comma-separated name(s) or index pattern(s) of the indexes, aliases, and data streams to resolve. Resources on remote clusters can be specified using the `<cluster>`:`<name>` syntax.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function resolveIndexFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.name == null) return handleMissingParam("name", this, callback);

  let { body, name, ...querystring } = params;
  name = parsePathParam(name);

  const path = "/_resolve/index/" + name;
  const method = "GET";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace resolveIndexFunc {
  export interface Indices_ResolveIndex_Request extends Global.Params {
    expand_wildcards?: Common.ExpandWildcards;
    name: Common.Names;
  }

  export interface Indices_ResolveIndex_Response extends Transport.ApiResponse {
    body: Indices_ResolveIndex_ResponseBody;
  }

  export type Indices_ResolveIndex_ResponseBody = {
    aliases: Indices_ResolveIndex.ResolveIndexAliasItem[];
    data_streams: Indices_ResolveIndex.ResolveIndexDataStreamsItem[];
    indices: Indices_ResolveIndex.ResolveIndexItem[];
  };
}

export = resolveIndexFunc;
