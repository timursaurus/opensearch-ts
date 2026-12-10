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
import type * as Common_Analysis from "../_types/_common.analysis.js";
import type * as Global from "../_types/_global.js";
import type * as Indices_Analyze from "../_types/indices.analyze.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, parsePathParam } = utils;

/**
 * Performs the analysis process on a text and return the tokens breakdown of the text.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/api-reference/analyze-apis/perform-text-analysis/ - indices.analyze}
 *
 * @memberOf API-Indices
 *
 * @param {object} [params]
 * @param {string} [params.index] - Index used to derive the analyzer. If specified, the `analyzer` or field parameter overrides this value. If no index is specified or the index does not have a default analyzer, the analyze API uses the standard analyzer.
 * @param {object} [params.body] - Define analyzer/tokenizer parameters and the text on which the analysis should be performed
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function analyzeFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, index, ...querystring } = params;
  index = parsePathParam(index);

  const path = ["", index, "_analyze"].filter((c) => c != null).join("/");
  const method = body ? "POST" : "GET";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace analyzeFunc {
  export interface Indices_Analyze_Request extends Global.Params {
    body?: Indices_Analyze_RequestBody;
    index?: Common.IndexName;
  }

  export type Indices_Analyze_RequestBody = {
    analyzer?: string;
    attributes?: string[];
    char_filter?: Common_Analysis.CharFilter[];
    explain?: boolean;
    field?: Common.Field;
    filter?: Common_Analysis.TokenFilter[];
    normalizer?: string;
    text?: Indices_Analyze.TextToAnalyze;
    tokenizer?: Common_Analysis.Tokenizer;
  };

  export interface Indices_Analyze_Response extends Transport.ApiResponse {
    body: Indices_Analyze_ResponseBody;
  }

  export type Indices_Analyze_ResponseBody = {
    detail?: Indices_Analyze.AnalyzeDetail;
    tokens?: Indices_Analyze.AnalyzeToken[];
  };
}

export = analyzeFunc;
