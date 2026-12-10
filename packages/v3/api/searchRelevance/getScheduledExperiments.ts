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
import type * as Core_Search from "../_types/_core.search.js";
import type * as Global from "../_types/_global.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, parsePathParam } = utils;

/**
 * Gets the scheduled experiments.
 * <br/> See Also: {@link undefined - search_relevance.get_scheduled_experiments}
 *
 * @memberOf API-Search-Relevance
 *
 * @param {object} [params]
 * @param {string} [params.experiment_id] - The experiment id
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function getScheduledExperimentsFunc(
  this: utils.ApiHost,
  params: any,
  options: any,
  callback: any,
) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, experiment_id, ...querystring } = params;
  experiment_id = parsePathParam(experiment_id);

  const path = ["/_plugins/_search_relevance/experiments/schedule", experiment_id]
    .filter((c) => c != null)
    .join("/");
  const method = "GET";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace getScheduledExperimentsFunc {
  export interface SearchRelevance_GetScheduledExperiments_Request extends Global.Params {
    experiment_id?: string;
  }

  export interface SearchRelevance_GetScheduledExperiments_Response extends Transport.ApiResponse {
    body: SearchRelevance_GetScheduledExperiments_ResponseBody;
  }

  export type SearchRelevance_GetScheduledExperiments_ResponseBody = Core_Search.SearchResult;
}

export = getScheduledExperimentsFunc;
