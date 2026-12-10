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

const { normalizeArguments, parsePathParam, handleMissingParam } = utils;

/**
 * Execute an agent in streaming mode.
 * <br/> See Also: {@link undefined - ml.execute_agent_stream}
 *
 * @memberOf API-Ml
 *
 * @param {object} params
 * @param {string} params.agent_id
 * @param {object} [params.body]
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function executeAgentStreamFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.agent_id == null) return handleMissingParam("agent_id", this, callback);

  let { body, agent_id, ...querystring } = params;
  agent_id = parsePathParam(agent_id);

  const path = "/_plugins/_ml/agents/" + agent_id + "/_execute/stream";
  const method = "POST";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace executeAgentStreamFunc {
  export interface Ml_ExecuteAgentStream_Request extends Global.Params {
    agent_id: string;
    body?: Ml_ExecuteAgentStream_RequestBody;
  }

  export type Ml_ExecuteAgentStream_RequestBody = {
    parameters: Ml_Common.Parameters;
  };

  export interface Ml_ExecuteAgentStream_Response extends Transport.ApiResponse {
    body: Ml_ExecuteAgentStream_ResponseBody;
  }

  export type Ml_ExecuteAgentStream_ResponseBody = Record<string, any>;
}

export = executeAgentStreamFunc;
