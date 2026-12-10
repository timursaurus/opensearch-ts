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
 * Provisioning a workflow. This API is also executed when the Create or Update Workflow API is called with the provision parameter set to true.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/automating-configurations/api/provision-workflow/ - flow_framework.provision}
 *
 * @memberOf API-Flow-Framework
 *
 * @param {object} params
 * @param {string} params.workflow_id - The ID of the workflow.
 * @param {object} [params.body] - A map of user-provided substitution expressions and their values.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function provisionFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.workflow_id == null) return handleMissingParam("workflow_id", this, callback);

  let { body, workflow_id, ...querystring } = params;
  workflow_id = parsePathParam(workflow_id);

  const path = "/_plugins/_flow_framework/workflow/" + workflow_id + "/_provision";
  const method = "POST";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace provisionFunc {
  export interface FlowFramework_Provision_Request extends Global.Params {
    body?: FlowFramework_Common.UserProvidedSubstitutionExpressions;
    workflow_id: FlowFramework_Common.WorkflowID;
  }

  export interface FlowFramework_Provision_Response extends Transport.ApiResponse {
    body: FlowFramework_Provision_ResponseBody;
  }

  export type FlowFramework_Provision_ResponseBody = FlowFramework_Common.WorkflowIDResponse;
}

export = provisionFunc;
