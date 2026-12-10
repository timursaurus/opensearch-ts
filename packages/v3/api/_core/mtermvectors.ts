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
import type * as Core_Mtermvectors from "../_types/_core.mtermvectors.js";
import type * as Global from "../_types/_global.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, parsePathParam } = utils;

/**
 * Returns multiple term vectors in one request.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/ - mtermvectors}
 *
 * @memberOf API-Core
 *
 * @param {object} [params]
 * @param {boolean} [params.field_statistics=true] - If `true`, the response includes the document count, sum of document frequencies, and sum of total term frequencies.
 * @param {string} [params.fields] - A comma-separated list or a wildcard expression specifying the fields to include in the statistics. Used as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.
 * @param {array} [params.ids] - A comma-separated list of documents IDs. You must provide either the `docs` field in the request body or specify `ids` as a query parameter or in the request body.
 * @param {boolean} [params.offsets=true] - If `true`, the response includes term offsets.
 * @param {boolean} [params.payloads=true] - If `true`, the response includes term payloads.
 * @param {boolean} [params.positions=true] - If `true`, the response includes term positions.
 * @param {string} [params.preference] - Specifies the node or shard on which the operation should be performed. See [preference query parameter]({{site.url}}{{site.baseurl}}/api-reference/search-apis/search/#the-preference-query-parameter) for a list of available options. By default the requests are routed randomly to available shard copies (primary or replica), with no guarantee of consistency across repeated queries.
 * @param {boolean} [params.realtime=true] - If `true`, the request is real time as opposed to near real time.
 * @param {string} [params.routing] - A custom value used to route operations to a specific shard.
 * @param {boolean} [params.term_statistics=false] - If `true`, the response includes term frequency and document frequency.
 * @param {number} [params.version] - If `true`, returns the document version as part of a hit.
 * @param {string} [params.version_type] - The specific version type.
 * @param {string} [params.index] - The name of the index that contains the document.
 * @param {object} [params.body] - Define ids, documents, parameters or a list of parameters per document here. You must at least provide a list of document ids. See documentation.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function mtermvectorsFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, index, ...querystring } = params;
  index = parsePathParam(index);

  const path = ["", index, "_mtermvectors"].filter((c) => c != null).join("/");
  const method = body ? "POST" : "GET";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace mtermvectorsFunc {
  export interface Mtermvectors_Request extends Global.Params {
    body?: Mtermvectors_RequestBody;
    field_statistics?: boolean;
    fields?: Common.Fields;
    ids?: Common.Id[];
    index?: Common.IndexName;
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

  export type Mtermvectors_RequestBody = {
    docs?: Core_Mtermvectors.Operation[];
    ids?: Common.Id[];
  };

  export interface Mtermvectors_Response extends Transport.ApiResponse {
    body: Mtermvectors_ResponseBody;
  }

  export type Mtermvectors_ResponseBody = {
    docs: Core_Mtermvectors.TermVectorsResult[];
  };
}

export = mtermvectorsFunc;
