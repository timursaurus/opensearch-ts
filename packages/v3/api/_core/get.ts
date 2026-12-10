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
import type * as Core_Get from "../_types/_core.get.js";
import type * as Core_Search from "../_types/_core.search.js";
import type * as Global from "../_types/_global.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, parsePathParam, handleMissingParam } = utils;

/**
 * Returns a document.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/api-reference/document-apis/get-documents/ - get}
 *
 * @memberOf API-Core
 *
 * @param {object} params
 * @param {string} [params._source] - Set to `true` or `false` to return the `_source` field or not, or a list of fields to return.
 * @param {string} [params._source_excludes] - A comma-separated list of source fields to exclude in the response.
 * @param {string} [params._source_includes] - A comma-separated list of source fields to include in the response.
 * @param {string} [params.preference=random] - Specifies the node or shard the operation should be performed on. Random by default.
 * @param {boolean} [params.realtime] - If `true`, the request is real time as opposed to near real time.
 * @param {string} [params.refresh] - If `true`, OpenSearch refreshes the affected shards to make this operation visible to search. If `false`, do nothing with refreshes.
 * @param {string} [params.routing] - Target the specified primary shard.
 * @param {string} [params.stored_fields] - List of stored fields to return as part of a hit. If no fields are specified, no stored fields are included in the response. If this field is specified, the `_source` parameter defaults to false.
 * @param {number} [params.version] - Explicit version number for concurrency control. The specified version must match the current version of the document for the request to succeed.
 * @param {string} [params.version_type] - The specific version type: `internal`, `external`, `external_gte`.
 * @param {string} params.id - The unique identifier of the document.
 * @param {string} params.index - The name of the index containing the document.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function getFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.id == null) return handleMissingParam("id", this, callback);
  if (params.index == null) return handleMissingParam("index", this, callback);

  let { body, id, index, ...querystring } = params;
  id = parsePathParam(id);
  index = parsePathParam(index);

  const path = "/" + index + "/_doc/" + id;
  const method = "GET";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace getFunc {
  export interface Get_Request extends Global.Params {
    _source?: Core_Search.SourceConfigParam;
    _source_excludes?: Common.Fields;
    _source_includes?: Common.Fields;
    id: Common.Id;
    index: Common.IndexName;
    preference?: string;
    realtime?: boolean;
    refresh?: Common.Refresh;
    routing?: Common.RoutingInQueryString;
    stored_fields?: Common.Fields;
    version?: Common.VersionNumber;
    version_type?: Common.VersionType;
  }

  export interface Get_Response extends Transport.ApiResponse {
    body: Get_ResponseBody;
  }

  export interface Get_ResponseBody extends Core_Get.GetResultBase<any> {
    _source?: any;
  }
}

export = getFunc;
