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
 * Creates an experiment.
 * <br/> See Also: {@link undefined - search_relevance.put_experiments}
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
function putExperimentsFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, ...querystring } = params;

  const path = "/_plugins/_search_relevance/experiments";
  const method = "PUT";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace putExperimentsFunc {
  export interface SearchRelevance_PutExperiments_Request extends Global.Params {
    body?: SearchRelevance_PutExperiments_RequestBody;
  }

  export type SearchRelevance_PutExperiments_RequestBody =
    | SearchRelevance_Common.PutHybridOptimizerExperimentRequest
    | SearchRelevance_Common.PutPointwiseExperimentRequest
    | SearchRelevance_Common.PutPairwiseExperimentRequest;

  export interface SearchRelevance_PutExperiments_Response extends Transport.ApiResponse {
    body: SearchRelevance_PutExperiments_ResponseBody;
  }

  export type SearchRelevance_PutExperiments_ResponseBody =
    SearchRelevance_Common.PutExperimentResponse;
}

export = putExperimentsFunc;
