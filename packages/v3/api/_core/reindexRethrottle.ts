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
import type * as Core_ReindexRethrottle from "../_types/_core.reindex_rethrottle.js";
import type * as Global from "../_types/_global.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, parsePathParam, handleMissingParam } = utils;

/**
 * Changes the number of requests per second for a particular reindex operation.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/ - reindex_rethrottle}
 *
 * @memberOf API-Core
 *
 * @param {object} params
 * @param {number} [params.requests_per_second] - The throttle for this request in sub-requests per second.
 * @param {string} params.task_id - Identifier for the task.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function reindexRethrottleFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.task_id == null) return handleMissingParam("task_id", this, callback);

  let { body, task_id, ...querystring } = params;
  task_id = parsePathParam(task_id);

  const path = "/_reindex/" + task_id + "/_rethrottle";
  const method = "POST";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace reindexRethrottleFunc {
  export interface ReindexRethrottle_Request extends Global.Params {
    requests_per_second?: number;
    task_id: Common.Id;
  }

  export interface ReindexRethrottle_Response extends Transport.ApiResponse {
    body: ReindexRethrottle_ResponseBody;
  }

  export type ReindexRethrottle_ResponseBody = {
    nodes: Record<string, Core_ReindexRethrottle.ReindexNode>;
  };
}

export = reindexRethrottleFunc;
