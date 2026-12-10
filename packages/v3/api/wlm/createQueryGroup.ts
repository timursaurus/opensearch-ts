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
import type * as Wlm_Common from "../_types/wlm._common.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, handleMissingParam } = utils;

/**
 * Creates a new query group and sets the resource limits for the new query group.
 * <br/> See Also: {@link undefined - wlm.create_query_group}
 *
 * @memberOf API-Wlm
 *
 * @param {object} params
 * @param {object} params.body
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function createQueryGroupFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.body == null) return handleMissingParam("body", this, callback);

  let { body, ...querystring } = params;

  const path = "/_wlm/query_group";
  const method = "PUT";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace createQueryGroupFunc {
  export interface Wlm_CreateQueryGroup_Request extends Global.Params {
    body: Wlm_Common.QueryGroupCreate;
  }

  export interface Wlm_CreateQueryGroup_Response extends Transport.ApiResponse {
    body: Wlm_CreateQueryGroup_ResponseBody;
  }

  export type Wlm_CreateQueryGroup_ResponseBody = Wlm_Common.QueryGroupResponse;
}

export = createQueryGroupFunc;
