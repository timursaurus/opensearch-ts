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
import type * as Indices_Common from "../_types/indices._common.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, parsePathParam } = utils;

/**
 * The `_upgrade` API is no longer useful and will be removed.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/ - indices.upgrade}
 *
 * @memberOf API-Indices
 *
 * @param {object} [params]
 * @param {boolean} [params.allow_no_indices] - Whether to ignore if a wildcard indexes expression resolves into no concrete indexes. (This includes `_all` string or when no indexes have been specified).
 * @param {string} [params.expand_wildcards] - Whether to expand wildcard expression to concrete indexes that are open, closed or both.
 * @param {boolean} [params.ignore_unavailable] - Whether specified concrete indexes should be ignored when unavailable (missing or closed).
 * @param {boolean} [params.only_ancient_segments] - If `true`, only ancient (an older Lucene major release) segments will be upgraded.
 * @param {boolean} [params.wait_for_completion=false] - Should this request wait until the operation has completed before returning.
 * @param {array} [params.index] - A comma-separated list of indexes; use `_all` or empty string to perform the operation on all indexes.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function upgradeFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, index, ...querystring } = params;
  index = parsePathParam(index);

  const path = ["", index, "_upgrade"].filter((c) => c != null).join("/");
  const method = "POST";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace upgradeFunc {
  export interface Indices_Upgrade_Request extends Global.Params {
    allow_no_indices?: boolean;
    expand_wildcards?: Common.ExpandWildcards;
    ignore_unavailable?: boolean;
    index?: string[];
    only_ancient_segments?: boolean;
    wait_for_completion?: boolean;
  }

  export interface Indices_Upgrade_Response extends Transport.ApiResponse {
    body: Indices_Upgrade_ResponseBody;
  }

  export interface Indices_Upgrade_ResponseBody extends Common.ShardsOperationResponseBase {
    upgraded_indices?: Record<string, Indices_Common.UpgradeVersionStatus>;
  }
}

export = upgradeFunc;
