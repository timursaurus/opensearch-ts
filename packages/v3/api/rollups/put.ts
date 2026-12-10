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
 * Creates or updates an index rollup job configuration.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/im-plugin/index-rollups/rollup-api/#create-or-update-an-index-rollup-job - rollups.put}
 *
 * @memberOf API-Rollups
 *
 * @param {object} params
 * @param {number} [params.if_primary_term] - Only performs the operation if the document has the specified primary term.
 * @param {number} [params.if_seq_no] - Only performs the operation if the document has the specified sequence number.
 * @param {string} params.id - The ID of the rollup job.
 * @param {object} [params.body] - Updates the rollup job configuration.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function putFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.id == null) return handleMissingParam("id", this, callback);

  let { body, id, ...querystring } = params;
  id = parsePathParam(id);

  const path = "/_plugins/_rollup/jobs/" + id;
  const method = "PUT";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace putFunc {
  export interface Rollups_Put_Request extends Global.Params {
    body?: Rollups_Common.RollupEntity;
    id: Common.Id;
    if_primary_term?: number;
    if_seq_no?: Common.SequenceNumber;
  }

  export interface Rollups_Put_Response extends Transport.ApiResponse {
    body: Rollups_Put_ResponseBody;
  }

  export type Rollups_Put_ResponseBody = Rollups_Common.RollupEntity;
}

export = putFunc;
