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
 * Deletes an index template.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/ - indices.delete_template}
 *
 * @memberOf API-Indices
 *
 * @param {object} params
 * @param {string} [params.cluster_manager_timeout] - Operation timeout for connection to cluster-manager node.
 * @param {string} [params.master_timeout] DEPRECATED - Period to wait for a connection to the cluster-manager node. If no response is received before the timeout expires, the request fails and returns an error.
 * @param {string} [params.timeout] - Period to wait for a response. If no response is received before the timeout expires, the request fails and returns an error.
 * @param {string} params.name - The name of the legacy index template to delete. Wildcard (`*`) expressions are supported.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function deleteTemplateFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.name == null) return handleMissingParam("name", this, callback);

  let { body, name, ...querystring } = params;
  name = parsePathParam(name);

  const path = "/_template/" + name;
  const method = "DELETE";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace deleteTemplateFunc {
  export interface Indices_DeleteTemplate_Request extends Global.Params {
    cluster_manager_timeout?: Common.Duration;
    master_timeout?: Common.Duration;
    name: Common.Name;
    timeout?: Common.Duration;
  }

  export interface Indices_DeleteTemplate_Response extends Transport.ApiResponse {
    body: Indices_DeleteTemplate_ResponseBody;
  }

  export type Indices_DeleteTemplate_ResponseBody = Common.AcknowledgedResponseBase;
}

export = deleteTemplateFunc;
