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
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, parsePathParam, handleMissingParam } = utils;

/**
 * Deletes a stored completed task result.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/api-reference/tasks/delete-task/ - tasks.delete}
 *
 * @memberOf API-Tasks
 *
 * @param {object} params
 * @param {string} params.task_id - The ID of the stored completed task result to delete (`node_id:task_number`).
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function deleteFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.task_id == null) return handleMissingParam("task_id", this, callback);

  let { body, task_id, ...querystring } = params;
  task_id = parsePathParam(task_id);

  const path = "/_tasks/" + task_id;
  const method = "DELETE";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace deleteFunc {
  export interface Tasks_Delete_Request extends Global.Params {
    task_id: Common.TaskId;
  }

  export interface Tasks_Delete_Response extends Transport.ApiResponse {
    body: Tasks_Delete_ResponseBody;
  }

  export type Tasks_Delete_ResponseBody = Common.AcknowledgedResponseBase;
}

export = deleteFunc;
