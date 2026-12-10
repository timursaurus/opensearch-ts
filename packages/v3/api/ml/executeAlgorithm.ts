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
 * Execute an algorithm.
 * <br/> See Also: {@link undefined - ml.execute_algorithm}
 *
 * @memberOf API-Ml
 *
 * @param {object} params
 * @param {string} params.algorithm_name - The function name.
 * @param {object} [params.body]
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function executeAlgorithmFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.algorithm_name == null) return handleMissingParam("algorithm_name", this, callback);

  let { body, algorithm_name, ...querystring } = params;
  algorithm_name = parsePathParam(algorithm_name);

  const path = "/_plugins/_ml/_execute/" + algorithm_name;
  const method = "POST";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace executeAlgorithmFunc {
  export interface Ml_ExecuteAlgorithm_Request extends Global.Params {
    algorithm_name: Ml_Common.FunctionName;
    body?: Ml_ExecuteAlgorithm_RequestBody;
  }

  export type Ml_ExecuteAlgorithm_RequestBody = {
    aggregations?: Ml_Common.Aggregation[];
    attribute_field_names?: string[];
    end_time?: number;
    index_name?: string;
    input_data?: number[];
    metrics?: number[][];
    min_time_interval?: number;
    num_outputs?: number;
    operation?: Ml_Common.LocalSampleCalculatorOperation;
    start_time?: number;
    time_field_name?: string;
  };

  export interface Ml_ExecuteAlgorithm_Response extends Transport.ApiResponse {
    body: Ml_ExecuteAlgorithm_ResponseBody;
  }

  export type Ml_ExecuteAlgorithm_ResponseBody = Ml_Common.ExecuteAlgorithmResponse;
}

export = executeAlgorithmFunc;
