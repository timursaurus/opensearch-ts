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
import type * as Common_QueryDsl from "../_types/_common.query_dsl.js";
import type * as Core_FieldCaps from "../_types/_core.field_caps.js";
import type * as Global from "../_types/_global.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, parsePathParam } = utils;

/**
 * Returns the information about the capabilities of fields among multiple indexes.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/mappings/supported-field-types/alias/#using-aliases-in-field-capabilities-api-operations - field_caps}
 *
 * @memberOf API-Core
 *
 * @param {object} [params]
 * @param {boolean} [params.allow_no_indices] - If `false`, the request returns an error if any wildcard expression, index alias, or `_all` value targets only missing or closed indexes. This behavior applies even if the request targets other open indexes. For example, a request targeting `foo*,bar*` returns an error if an index starts with foo but no index starts with bar.
 * @param {string} [params.expand_wildcards] - The type of index that wildcard patterns can match. If the request can target data streams, this argument determines whether wildcard expressions match hidden data streams. Supports comma-separated values, such as `open,hidden`.
 * @param {string} [params.fields] - A comma-separated list of fields to retrieve capabilities for. Wildcard (`*`) expressions are supported.
 * @param {boolean} [params.ignore_unavailable] - If `true`, missing or closed indexes are not included in the response.
 * @param {boolean} [params.include_unmapped=false] - If `true`, unmapped fields are included in the response.
 * @param {string} [params.index] - A comma-separated list of data streams, indexes, and aliases used to limit the request. Supports wildcards (*). To target all data streams and indexes, omit this parameter or use * or `_all`.
 * @param {object} [params.body] - An index filter specified with the Query DSL
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function fieldCapsFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, index, ...querystring } = params;
  index = parsePathParam(index);

  const path = ["", index, "_field_caps"].filter((c) => c != null).join("/");
  const method = body ? "POST" : "GET";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace fieldCapsFunc {
  export interface FieldCaps_Request extends Global.Params {
    allow_no_indices?: boolean;
    body?: FieldCaps_RequestBody;
    expand_wildcards?: Common.ExpandWildcards;
    fields?: Common.Fields;
    ignore_unavailable?: boolean;
    include_unmapped?: boolean;
    index?: Common.Indices;
  }

  export type FieldCaps_RequestBody = {
    fields?: Common.Fields;
    index_filter?: Common_QueryDsl.QueryContainer;
  };

  export interface FieldCaps_Response extends Transport.ApiResponse {
    body: FieldCaps_ResponseBody;
  }

  export type FieldCaps_ResponseBody = {
    fields: Record<string, Record<string, Core_FieldCaps.FieldCapability>>;
    indices: Common.Indices;
  };
}

export = fieldCapsFunc;
