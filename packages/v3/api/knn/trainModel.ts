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
import type * as Knn_Common from "../_types/knn._common.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, parsePathParam } = utils;

/**
 * Create and train a model that can be used for initializing k-NN native library indexes during indexing.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/vector-search/api/knn/#train-a-model - knn.train_model}
 *
 * @memberOf API-Knn
 *
 * @param {object} [params]
 * @param {string} [params.preference] - Preferred node to execute training.
 * @param {string} [params.model_id] - The id of the model.
 * @param {object} [params.body]
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function trainModelFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, model_id, ...querystring } = params;
  model_id = parsePathParam(model_id);

  const path = ["/_plugins/_knn/models", model_id, "_train"].filter((c) => c != null).join("/");
  const method = "POST";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace trainModelFunc {
  export interface Knn_TrainModel_Request extends Global.Params {
    body?: Knn_Common.TrainedModel;
    model_id?: string;
    preference?: string;
  }

  export interface Knn_TrainModel_Response extends Transport.ApiResponse {
    body: Knn_TrainModel_ResponseBody;
  }

  export type Knn_TrainModel_ResponseBody = {
    model_id: string;
  };
}

export = trainModelFunc;
