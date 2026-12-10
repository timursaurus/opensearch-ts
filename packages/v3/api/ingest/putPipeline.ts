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
import type * as Ingest_Common from "../_types/ingest._common.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, parsePathParam, handleMissingParam } = utils;

/**
 * Creates or updates an ingest pipeline.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/ingest-pipelines/create-ingest/ - ingest.put_pipeline}
 *
 * @memberOf API-Ingest
 *
 * @param {object} params
 * @param {string} [params.cluster_manager_timeout] - The amount of time allowed to establish a connection to the cluster manager node.
 * @param {string} [params.master_timeout] DEPRECATED - Period to wait for a connection to the cluster-manager node. If no response is received before the timeout expires, the request fails and returns an error.
 * @param {string} [params.timeout] - The amount of time to wait for a response.
 * @param {string} params.id - The ID of the ingest pipeline.
 * @param {object} params.body - The ingest definition.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function putPipelineFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.id == null) return handleMissingParam("id", this, callback);
  if (params.body == null) return handleMissingParam("body", this, callback);

  let { body, id, ...querystring } = params;
  id = parsePathParam(id);

  const path = "/_ingest/pipeline/" + id;
  const method = "PUT";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace putPipelineFunc {
  export interface Ingest_PutPipeline_Request extends Global.Params {
    body: Ingest_PutPipeline_RequestBody;
    cluster_manager_timeout?: Common.Duration;
    id: Common.Id;
    master_timeout?: Common.Duration;
    timeout?: Common.Duration;
  }

  export type Ingest_PutPipeline_RequestBody = {
    _meta?: Common.Metadata;
    description?: string;
    on_failure?: Ingest_Common.ProcessorContainer[];
    processors?: Ingest_Common.ProcessorContainer[];
    version?: Common.VersionNumber;
  };

  export interface Ingest_PutPipeline_Response extends Transport.ApiResponse {
    body: Ingest_PutPipeline_ResponseBody;
  }

  export type Ingest_PutPipeline_ResponseBody = Common.AcknowledgedResponseBase;
}

export = putPipelineFunc;
