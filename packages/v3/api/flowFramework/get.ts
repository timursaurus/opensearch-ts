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
import type * as FlowFramework_Common from "../_types/flow_framework.common.js";
import type * as Global from "../_types/_global.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, parsePathParam, handleMissingParam } = utils;

/**
 * Retrieves a workflow template.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/automating-configurations/api/get-workflow/ - flow_framework.get}
 *
 * @memberOf API-Flow-Framework
 *
 * @param {object} params
 * @param {string} params.workflow_id - The ID of the workflow.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function getFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.workflow_id == null) return handleMissingParam("workflow_id", this, callback);

  let { body, workflow_id, ...querystring } = params;
  workflow_id = parsePathParam(workflow_id);

  const path = "/_plugins/_flow_framework/workflow/" + workflow_id;
  const method = "GET";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace getFunc {
  export interface FlowFramework_Get_Request extends Global.Params {
    workflow_id: FlowFramework_Common.WorkflowID;
  }

  export interface FlowFramework_Get_Response extends Transport.ApiResponse {
    body: FlowFramework_Get_ResponseBody;
  }

  export type FlowFramework_Get_ResponseBody = FlowFramework_Common.FlowFrameworkGetResponse;
}

export = getFunc;
