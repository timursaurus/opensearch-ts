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
import type * as Ingestion_Common from "../_types/ingestion._common.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, parsePathParam, handleMissingParam } = utils;

/**
 * Use this API to pause ingestion for a given index.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/api-reference/document-apis/pull-based-ingestion-management/ - ingestion.pause}
 *
 * @memberOf API-Ingestion
 *
 * @param {object} params
 * @param {string} [params.cluster_manager_timeout] - Time to wait for cluster manager connection.
 * @param {string} [params.timeout] - Timeout for the request.
 * @param {string} params.index - Index for which ingestion should be paused.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function pauseFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.index == null) return handleMissingParam("index", this, callback);

  let { body, index, ...querystring } = params;
  index = parsePathParam(index);

  const path = "/" + index + "/ingestion/_pause";
  const method = "POST";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace pauseFunc {
  export interface Ingestion_Pause_Request extends Global.Params {
    cluster_manager_timeout?: Common.Duration;
    index: string;
    timeout?: Common.Duration;
  }

  export interface Ingestion_Pause_Response extends Transport.ApiResponse {
    body: Ingestion_Pause_ResponseBody;
  }

  export type Ingestion_Pause_ResponseBody = Ingestion_Common.PauseIngestionResponse;
}

export = pauseFunc;
