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
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments } = utils;

/**
 * Deletes specific observability objects specified by ID or a list of IDs.
 * <br/> See Also: {@link undefined - observability.delete_objects}
 *
 * @memberOf API-Observability
 *
 * @param {object} [params]
 * @param {string} [params.objectId] - The ID of a single observability object to delete.
 * @param {string} [params.objectIdList] - A comma-separated list of observability object IDs to delete.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function deleteObjectsFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, ...querystring } = params;

  const path = "/_plugins/_observability/object";
  const method = "DELETE";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace deleteObjectsFunc {
  export interface Observability_DeleteObjects_Request extends Global.Params {
    objectId?: string;
    objectIdList?: string;
  }

  export interface Observability_DeleteObjects_Response extends Transport.ApiResponse {
    body: Observability_DeleteObjects_ResponseBody;
  }

  export type Observability_DeleteObjects_ResponseBody = {
    deleteResponseList?: Record<string, string>;
  };
}

export = deleteObjectsFunc;
