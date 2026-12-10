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
import type * as Core_Pit from "../_types/_core.pit.js";
import type * as Global from "../_types/_global.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments } = utils;

/**
 * Deletes one or more point in time searches based on the IDs passed.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/api-reference/search-apis/point-in-time-api/#delete-pits - delete_pit}
 *
 * @memberOf API-Core
 *
 * @param {object} [params]
 * @param {object} [params.body] - The point-in-time ids to be deleted
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function deletePitFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, ...querystring } = params;

  const path = "/_search/point_in_time";
  const method = "DELETE";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace deletePitFunc {
  export interface DeletePit_Request extends Global.Params {
    body?: DeletePit_RequestBody;
  }

  export type DeletePit_RequestBody = {
    pit_id: string[];
  };

  export interface DeletePit_Response extends Transport.ApiResponse {
    body: DeletePit_ResponseBody;
  }

  export type DeletePit_ResponseBody = {
    pits?: Core_Pit.DeletedPit[];
  };
}

export = deletePitFunc;
