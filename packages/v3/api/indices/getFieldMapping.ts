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
import type * as Indices_GetFieldMapping from "../_types/indices.get_field_mapping.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, parsePathParam, handleMissingParam } = utils;

/**
 * Returns mapping for one or more fields.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/field-types/index/ - indices.get_field_mapping}
 *
 * @memberOf API-Indices
 *
 * @param {object} params
 * @param {boolean} [params.allow_no_indices] - If `false`, the request returns an error if any wildcard expression, index alias, or `_all` value targets only missing or closed indexes. This behavior applies even if the request targets other open indexes.
 * @param {string} [params.expand_wildcards] - Type of index that wildcard patterns can match. If the request can target data streams, this argument determines whether wildcard expressions match hidden data streams. Supports comma-separated values, such as `open,hidden`. Valid values are: `all`, `open`, `closed`, `hidden`, `none`.
 * @param {boolean} [params.ignore_unavailable] - If `false`, the request returns an error if it targets a missing or closed index.
 * @param {boolean} [params.include_defaults] - If `true`, return all default settings in the response.
 * @param {boolean} [params.local=false] - If `true`, the request retrieves information from the local node only.
 * @param {string} params.fields - A comma-separated list or wildcard expression of fields used to limit returned information.
 * @param {string} [params.index] - A comma-separated list of data streams, indexes, and aliases used to limit the request. Supports wildcards (`*`). To target all data streams and indexes, omit this parameter or use `*` or `_all`.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function getFieldMappingFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.fields == null) return handleMissingParam("fields", this, callback);

  let { body, fields, index, ...querystring } = params;
  fields = parsePathParam(fields);
  index = parsePathParam(index);

  const path = ["", index, "_mapping/field", fields].filter((c) => c != null).join("/");
  const method = "GET";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace getFieldMappingFunc {
  export interface Indices_GetFieldMapping_Request extends Global.Params {
    allow_no_indices?: boolean;
    expand_wildcards?: Common.ExpandWildcards;
    fields: Common.Fields;
    ignore_unavailable?: boolean;
    include_defaults?: boolean;
    index?: Common.Indices;
    local?: boolean;
  }

  export interface Indices_GetFieldMapping_Response extends Transport.ApiResponse {
    body: Indices_GetFieldMapping_ResponseBody;
  }

  export type Indices_GetFieldMapping_ResponseBody = Record<
    string,
    Indices_GetFieldMapping.TypeFieldMappings
  >;
}

export = getFieldMappingFunc;
