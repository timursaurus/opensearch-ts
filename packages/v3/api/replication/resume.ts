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
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, parsePathParam, handleMissingParam } = utils;

/**
 * Resumes replication of the leader index.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/tuning-your-cluster/replication-plugin/api/#resume-replication - replication.resume}
 *
 * @memberOf API-Replication
 *
 * @param {object} params
 * @param {string} params.index - The name of the data stream, index, or index alias to perform bulk actions on.
 * @param {object} params.body
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function resumeFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.index == null) return handleMissingParam("index", this, callback);
  if (params.body == null) return handleMissingParam("body", this, callback);

  let { body, index, ...querystring } = params;
  index = parsePathParam(index);

  const path = "/_plugins/_replication/" + index + "/_resume";
  const method = "POST";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace resumeFunc {
  export interface Replication_Resume_Request extends Global.Params {
    body: Replication_Resume_RequestBody;
    index: Common.IndexName;
  }

  export type Replication_Resume_RequestBody = Record<string, any>;

  export interface Replication_Resume_Response extends Transport.ApiResponse {
    body: Replication_Resume_ResponseBody;
  }

  export type Replication_Resume_ResponseBody = Common.AcknowledgedResponseBase;
}

export = resumeFunc;
