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
import type * as Core_ScriptsPainlessExecute from "../_types/_core.scripts_painless_execute.js";
import type * as Global from "../_types/_global.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments } = utils;

/**
 * Allows an arbitrary script to be executed and a result to be returned.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/api-reference/script-apis/exec-script/ - scripts_painless_execute}
 *
 * @memberOf API-Core
 *
 * @param {object} [params]
 * @param {object} [params.body] - The script to execute
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function scriptsPainlessExecuteFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, ...querystring } = params;

  const path = "/_scripts/painless/_execute";
  const method = body ? "POST" : "GET";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace scriptsPainlessExecuteFunc {
  export interface ScriptsPainlessExecute_Request extends Global.Params {
    body?: ScriptsPainlessExecute_RequestBody;
  }

  export type ScriptsPainlessExecute_RequestBody = {
    context?: string;
    context_setup?: Core_ScriptsPainlessExecute.PainlessContextSetup;
    script?: Common.InlineScript;
  };

  export interface ScriptsPainlessExecute_Response extends Transport.ApiResponse {
    body: ScriptsPainlessExecute_ResponseBody;
  }

  export type ScriptsPainlessExecute_ResponseBody = {
    result: any;
  };
}

export = scriptsPainlessExecuteFunc;
