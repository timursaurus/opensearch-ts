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
import type * as Cat_Tasks from "../_types/cat.tasks.js";
import type * as Common from "../_types/_common.js";
import type * as Global from "../_types/_global.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments } = utils;

/**
 * Lists the progress of all tasks currently running on the cluster.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/api-reference/cat/cat-tasks/ - cat.tasks}
 *
 * @memberOf API-Cat
 *
 * @param {object} [params]
 * @param {array} [params.actions] - The task action names used to limit the response.
 * @param {boolean} [params.detailed=false] - If `true`, the response includes detailed information about shard recoveries.
 * @param {string} [params.format=text] - A short version of the `Accept` header, such as `json` or `yaml`.
 * @param {array} [params.h] - A comma-separated list of column names to display.
 * @param {boolean} [params.help=false] - Returns help information.
 * @param {array} [params.nodes] - A comma-separated list of node IDs or names used to limit the returned information.  Use `_local` to return information from the node to which you're connecting, specify a specific node from which to get information, or keep the parameter empty to get information from all nodes.
 * @param {string} [params.parent_task_id] - The parent task identifier, which is used to limit the response.
 * @param {array} [params.s] - A comma-separated list of column names or column aliases to sort by.
 * @param {string} [params.time] - Specifies the time units, for example, `5d` or `7h`. For more information, see [Supported units](https://docs.opensearch.org/latest/api-reference/units/).
 * @param {boolean} [params.v=false] - Enables verbose mode, which displays column headers.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function tasksFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, ...querystring } = params;

  const path = "/_cat/tasks";
  const method = "GET";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace tasksFunc {
  export interface Cat_Tasks_Request extends Global.Params {
    actions?: string[];
    detailed?: boolean;
    format?: Cat_Common.ResponseFormat;
    h?: string[];
    help?: boolean;
    nodes?: string[];
    parent_task_id?: string;
    s?: string[];
    time?: Common.TimeUnit;
    v?: boolean;
  }

  export interface Cat_Tasks_Response extends Transport.ApiResponse {
    body: Cat_Tasks_ResponseBody;
  }

  export type Cat_Tasks_ResponseBody = Cat_Tasks.TasksRecord[];
}

export = tasksFunc;
