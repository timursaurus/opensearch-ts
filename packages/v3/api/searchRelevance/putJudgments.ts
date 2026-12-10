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
import type * as SearchRelevance_Common from "../_types/search_relevance._common.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments } = utils;

/**
 * Creates a judgment.
 * <br/> See Also: {@link undefined - search_relevance.put_judgments}
 *
 * @memberOf API-Search-Relevance
 *
 * @param {object} [params]
 * @param {string} [params.body]
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function putJudgmentsFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, ...querystring } = params;

  const path = "/_plugins/_search_relevance/judgments";
  const method = "PUT";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace putJudgmentsFunc {
  export interface SearchRelevance_PutJudgments_Request extends Global.Params {
    body?: SearchRelevance_PutJudgments_RequestBody;
  }

  export type SearchRelevance_PutJudgments_RequestBody =
    | SearchRelevance_Common.PutLLMJudgmentsRequest
    | SearchRelevance_Common.PutUBIJudgmentsRequest
    | SearchRelevance_Common.PutImportJudgmentsRequest;

  export interface SearchRelevance_PutJudgments_Response extends Transport.ApiResponse {
    body: SearchRelevance_PutJudgments_ResponseBody;
  }

  export type SearchRelevance_PutJudgments_ResponseBody =
    SearchRelevance_Common.PutJudgmentsResponse;
}

export = putJudgmentsFunc;
