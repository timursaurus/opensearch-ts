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
import type * as Rollups_Common from "../_types/rollups._common.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, parsePathParam, handleMissingParam } = utils;

/**
 * Retrieves the execution status information for an index rollup job.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/im-plugin/index-rollups/rollup-api/#explain-an-index-rollup-job - rollups.explain}
 *
 * @memberOf API-Rollups
 *
 * @param {object} params
 * @param {string} params.id - The ID of the rollup job.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function explainFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.id == null) return handleMissingParam("id", this, callback);

  let { body, id, ...querystring } = params;
  id = parsePathParam(id);

  const path = "/_plugins/_rollup/jobs/" + id + "/_explain";
  const method = "GET";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace explainFunc {
  export interface Rollups_Explain_Request extends Global.Params {
    id: Common.Id;
  }

  export interface Rollups_Explain_Response extends Transport.ApiResponse {
    body: Rollups_Explain_ResponseBody;
  }

  export type Rollups_Explain_ResponseBody = Rollups_Common.ExplainEntities;
}

export = explainFunc;
