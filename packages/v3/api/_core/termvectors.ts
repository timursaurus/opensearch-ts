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
import type * as Core_Termvectors from "../_types/_core.termvectors.js";
import type * as Global from "../_types/_global.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, parsePathParam, handleMissingParam } = utils;

/**
 * Returns information and statistics about terms in the fields of a particular document.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/ - termvectors}
 *
 * @memberOf API-Core
 *
 * @param {object} params
 * @param {boolean} [params.field_statistics=true] - If `true`, the response includes the document count, sum of document frequencies, and sum of total term frequencies.
 * @param {string} [params.fields] - A comma-separated list or a wildcard expression specifying the fields to include in the statistics. Used as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.
 * @param {boolean} [params.offsets=true] - If `true`, the response includes term offsets.
 * @param {boolean} [params.payloads=true] - If `true`, the response includes term payloads.
 * @param {boolean} [params.positions=true] - If `true`, the response includes term positions.
 * @param {string} [params.preference] - Specifies the node or shard on which the operation should be performed. See [preference query parameter]({{site.url}}{{site.baseurl}}/api-reference/search-apis/search/#the-preference-query-parameter) for a list of available options. By default the requests are routed randomly to available shard copies (primary or replica), with no guarantee of consistency across repeated queries.
 * @param {boolean} [params.realtime=true] - If `true`, the request is real time as opposed to near real time.
 * @param {string} [params.routing] - A custom value used to route operations to a specific shard.
 * @param {boolean} [params.term_statistics=false] - If `true`, the response includes term frequency and document frequency.
 * @param {number} [params.version] - If `true`, returns the document version as part of a hit.
 * @param {string} [params.version_type] - The specific version type.
 * @param {string} params.index - The name of the index containing the document.
 * @param {string} [params.id] - The unique identifier of the document.
 * @param {object} [params.body] - Define parameters and or supply a document to get term vectors for. See documentation.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function termvectorsFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.index == null) return handleMissingParam("index", this, callback);

  let { body, index, id, ...querystring } = params;
  index = parsePathParam(index);
  id = parsePathParam(id);

  const path = ["", index, "_termvectors", id].filter((c) => c != null).join("/");
  const method = body ? "POST" : "GET";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace termvectorsFunc {
  export interface Termvectors_Request extends Global.Params {
    body?: Termvectors_RequestBody;
    field_statistics?: boolean;
    fields?: Common.Fields;
    id?: Common.Id;
    index: Common.IndexName;
    offsets?: boolean;
    payloads?: boolean;
    positions?: boolean;
    preference?: string;
    realtime?: boolean;
    routing?: Common.RoutingInQueryString;
    term_statistics?: boolean;
    version?: Common.VersionNumber;
    version_type?: Common.VersionType;
  }

  export type Termvectors_RequestBody = {
    doc?: Record<string, any>;
    filter?: Core_Termvectors.Filter;
    per_field_analyzer?: Record<string, string>;
  };

  export interface Termvectors_Response extends Transport.ApiResponse {
    body: Termvectors_ResponseBody;
  }

  export type Termvectors_ResponseBody = {
    _id?: Common.Id;
    _index: Common.IndexName;
    _type?: Common.Type;
    _version: Common.VersionNumber;
    found: boolean;
    term_vectors?: Record<string, Core_Termvectors.TermVector>;
    took: number;
  };
}

export = termvectorsFunc;
