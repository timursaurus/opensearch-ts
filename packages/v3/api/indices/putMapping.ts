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
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, parsePathParam, handleMissingParam } = utils;

/**
 * Updates the index mappings.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/api-reference/index-apis/put-mapping/ - indices.put_mapping}
 *
 * @memberOf API-Indices
 *
 * @param {object} params
 * @param {boolean} [params.allow_no_indices] - If `false`, the request returns an error if any wildcard expression, index alias, or `_all` value targets only missing or closed indexes. This behavior applies even if the request targets other open indexes.
 * @param {string} [params.cluster_manager_timeout] - Operation timeout for connection to cluster-manager node.
 * @param {string} [params.expand_wildcards] - Type of index that wildcard patterns can match. If the request can target data streams, this argument determines whether wildcard expressions match hidden data streams. Supports comma-separated values, such as `open,hidden`. Valid values are: `all`, `open`, `closed`, `hidden`, `none`.
 * @param {boolean} [params.ignore_unavailable] - If `false`, the request returns an error if it targets a missing or closed index.
 * @param {string} [params.master_timeout] DEPRECATED - Period to wait for a connection to the cluster-manager node. If no response is received before the timeout expires, the request fails and returns an error.
 * @param {string} [params.timeout] - Period to wait for a response. If no response is received before the timeout expires, the request fails and returns an error.
 * @param {boolean} [params.write_index_only=false] - If `true`, the mappings are applied only to the current write index for the target.
 * @param {string} params.index - A comma-separated list of index names the mapping should be added to (supports wildcards); use `_all` or omit to add the mapping on all indexes.
 * @param {object} params.body - The mapping definition
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function putMappingFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.index == null) return handleMissingParam("index", this, callback);
  if (params.body == null) return handleMissingParam("body", this, callback);

  let { body, index, ...querystring } = params;
  index = parsePathParam(index);

  const path = "/" + index + "/_mapping";
  const method = "POST";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace putMappingFunc {
  export interface Indices_PutMapping_Request extends Global.Params {
    allow_no_indices?: boolean;
    body: Indices_PutMapping_RequestBody;
    cluster_manager_timeout?: Common.Duration;
    expand_wildcards?: Common.ExpandWildcards;
    ignore_unavailable?: boolean;
    index: Common.Indices;
    master_timeout?: Common.Duration;
    timeout?: Common.Duration;
    write_index_only?: boolean;
  }

  export type Indices_PutMapping_RequestBody = {
    _field_names?: Common_Mapping.FieldNamesField;
    _meta?: Common.Metadata;
    _routing?: Common_Mapping.RoutingField;
    _source?: Common_Mapping.SourceField;
    date_detection?: boolean;
    dynamic?: Common_Mapping.DynamicMapping;
    dynamic_date_formats?: string[];
    dynamic_templates?:
      | Record<string, Common_Mapping.DynamicTemplate>
      | Record<string, Common_Mapping.DynamicTemplate>[];
    numeric_detection?: boolean;
    properties?: Record<string, Common_Mapping.Property>;
  };

  export interface Indices_PutMapping_Response extends Transport.ApiResponse {
    body: Indices_PutMapping_ResponseBody;
  }

  export type Indices_PutMapping_ResponseBody = Common.IndicesResponseBase;
}

export = putMappingFunc;
