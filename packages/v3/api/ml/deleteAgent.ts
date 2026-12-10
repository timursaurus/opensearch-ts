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
 * Delete an agent.
 * <br/> See Also: {@link undefined - ml.delete_agent}
 *
 * @memberOf API-Ml
 *
 * @param {object} params
 * @param {string} params.agent_id
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function deleteAgentFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.agent_id == null) return handleMissingParam("agent_id", this, callback);

  let { body, agent_id, ...querystring } = params;
  agent_id = parsePathParam(agent_id);

  const path = "/_plugins/_ml/agents/" + agent_id;
  const method = "DELETE";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace deleteAgentFunc {
  export interface Ml_DeleteAgent_Request extends Global.Params {
    agent_id: string;
  }

  export interface Ml_DeleteAgent_Response extends Transport.ApiResponse {
    body: Ml_DeleteAgent_ResponseBody;
  }

  export type Ml_DeleteAgent_ResponseBody = Common.WriteResponseBase;
}

export = deleteAgentFunc;
