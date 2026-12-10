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
import type * as DanglingIndices_ListDanglingIndices from "../_types/dangling_indices.list_dangling_indices.js";
import type * as Global from "../_types/_global.js";
import type * as Nodes_Common from "../_types/nodes._common.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments } = utils;

/**
 * Returns all dangling indexes.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/api-reference/index-apis/dangling-index/ - dangling_indices.list_dangling_indices}
 *
 * @memberOf API-Dangling-Indices
 *
 * @param {object} [params] - (Unused)
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function listDanglingIndicesFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, ...querystring } = params;

  const path = "/_dangling";
  const method = "GET";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace listDanglingIndicesFunc {
  export type DanglingIndices_ListDanglingIndices_Request = Global.Params & Record<string, any>;

  export interface DanglingIndices_ListDanglingIndices_Response extends Transport.ApiResponse {
    body: DanglingIndices_ListDanglingIndices_ResponseBody;
  }

  export interface DanglingIndices_ListDanglingIndices_ResponseBody
    extends Nodes_Common.NodesResponseBase {
    cluster_name?: Common.Name;
    dangling_indices: DanglingIndices_ListDanglingIndices.DanglingIndex[];
  }
}

export = listDanglingIndicesFunc;
