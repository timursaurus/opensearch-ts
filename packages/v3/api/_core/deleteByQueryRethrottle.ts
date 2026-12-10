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
import type * as Tasks_Common from "../_types/tasks._common.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, parsePathParam, handleMissingParam } = utils;

/**
 * Changes the number of requests per second for a particular Delete By Query operation.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/ - delete_by_query_rethrottle}
 *
 * @memberOf API-Core
 *
 * @param {object} params
 * @param {number} [params.requests_per_second] - The throttle for this request in sub-requests per second.
 * @param {string} params.task_id - The ID for the task.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function deleteByQueryRethrottleFunc(
  this: utils.ApiHost,
  params: any,
  options: any,
  callback: any,
) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.task_id == null) return handleMissingParam("task_id", this, callback);

  let { body, task_id, ...querystring } = params;
  task_id = parsePathParam(task_id);

  const path = "/_delete_by_query/" + task_id + "/_rethrottle";
  const method = "POST";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace deleteByQueryRethrottleFunc {
  export interface DeleteByQueryRethrottle_Request extends Global.Params {
    requests_per_second?: number;
    task_id: Common.TaskId;
  }

  export interface DeleteByQueryRethrottle_Response extends Transport.ApiResponse {
    body: DeleteByQueryRethrottle_ResponseBody;
  }

  export type DeleteByQueryRethrottle_ResponseBody = Tasks_Common.TaskListResponseBase;
}

export = deleteByQueryRethrottleFunc;
