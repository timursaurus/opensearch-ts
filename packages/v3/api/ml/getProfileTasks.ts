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
import type * as Global from "../_types/_global.js";
import type * as Ml_Common from "../_types/ml._common.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, parsePathParam } = utils;

/**
 * Get a profile tasks.
 * <br/> See Also: {@link undefined - ml.get_profile_tasks}
 *
 * @memberOf API-Ml
 *
 * @param {object} [params]
 * @param {string} [params.task_id]
 * @param {object} [params.body]
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function getProfileTasksFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, task_id, ...querystring } = params;
  task_id = parsePathParam(task_id);

  const path = ["/_plugins/_ml/profile/tasks", task_id].filter((c) => c != null).join("/");
  const method = "GET";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace getProfileTasksFunc {
  export interface Ml_GetProfileTasks_Request extends Global.Params {
    body?: Ml_Common.ProfileRequest;
    task_id?: string;
  }

  export interface Ml_GetProfileTasks_Response extends Transport.ApiResponse {
    body: Ml_GetProfileTasks_ResponseBody;
  }

  export type Ml_GetProfileTasks_ResponseBody = Ml_Common.GetProfileResponse;
}

export = getProfileTasksFunc;
