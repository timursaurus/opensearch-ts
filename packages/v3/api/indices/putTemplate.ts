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
import type * as Common_Mapping from "../_types/_common.mapping.js";
import type * as Global from "../_types/_global.js";
import type * as Indices_Common from "../_types/indices._common.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, parsePathParam, handleMissingParam } = utils;

/**
 * Creates or updates an index template.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/im-plugin/index-templates/ - indices.put_template}
 *
 * @memberOf API-Indices
 *
 * @param {object} params
 * @param {string} [params.cluster_manager_timeout] - Operation timeout for connection to cluster-manager node.
 * @param {boolean} [params.create=false] - If `true`, this request cannot replace or update existing index templates.
 * @param {string} [params.master_timeout] DEPRECATED - Period to wait for a connection to the cluster-manager node. If no response is received before the timeout expires, the request fails and returns an error.
 * @param {number} [params.order] - Order in which OpenSearch applies this template if index matches multiple templates.  Templates with lower 'order' values are merged first. Templates with higher 'order' values are merged later, overriding templates with lower values.
 * @param {string} params.name - The name of the template
 * @param {object} params.body - The template definition
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function putTemplateFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.name == null) return handleMissingParam("name", this, callback);
  if (params.body == null) return handleMissingParam("body", this, callback);

  let { body, name, ...querystring } = params;
  name = parsePathParam(name);

  const path = "/_template/" + name;
  const method = "POST";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace putTemplateFunc {
  export interface Indices_PutTemplate_Request extends Global.Params {
    body: Indices_PutTemplate_RequestBody;
    cluster_manager_timeout?: Common.Duration;
    create?: boolean;
    master_timeout?: Common.Duration;
    name: Common.Name;
    order?: number;
  }

  export type Indices_PutTemplate_RequestBody = {
    aliases?: Record<string, Indices_Common.Alias>;
    index_patterns?: Common.StringOrStringArray;
    mappings?: Common_Mapping.TypeMapping;
    order?: number;
    settings?: Record<string, any>;
    version?: Common.VersionNumber;
  };

  export interface Indices_PutTemplate_Response extends Transport.ApiResponse {
    body: Indices_PutTemplate_ResponseBody;
  }

  export type Indices_PutTemplate_ResponseBody = Common.AcknowledgedResponseBase;
}

export = putTemplateFunc;
