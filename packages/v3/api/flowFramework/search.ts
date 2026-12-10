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

const { normalizeArguments, handleMissingParam } = utils;

/**
 * Search for workflows by using a query matching a field.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/automating-configurations/api/provision-workflow/ - flow_framework.search}
 *
 * @memberOf API-Flow-Framework
 *
 * @param {object} params
 * @param {object} params.body
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function searchFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.body == null) return handleMissingParam("body", this, callback);

  let { body, ...querystring } = params;

  const path = "/_plugins/_flow_framework/workflow/_search";
  const method = body ? "POST" : "GET";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace searchFunc {
  export interface FlowFramework_Search_Request extends Global.Params {
    body: FlowFramework_Common.SearchWorkflowRequest;
  }

  export interface FlowFramework_Search_Response extends Transport.ApiResponse {
    body: FlowFramework_Search_ResponseBody;
  }

  export type FlowFramework_Search_ResponseBody = FlowFramework_Common.WorkflowSearchResponse;
}

export = searchFunc;
