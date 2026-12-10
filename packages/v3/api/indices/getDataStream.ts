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
import type * as Indices_Common from "../_types/indices._common.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, parsePathParam } = utils;

/**
 * Returns data streams.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/im-plugin/data-streams/ - indices.get_data_stream}
 *
 * @memberOf API-Indices
 *
 * @param {object} [params]
 * @param {string} [params.name] - A comma-separated list of data stream names used to limit the request. Wildcard (`*`) expressions are supported. If omitted, all data streams are returned.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function getDataStreamFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, name, ...querystring } = params;
  name = parsePathParam(name);

  const path = ["/_data_stream", name].filter((c) => c != null).join("/");
  const method = "GET";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace getDataStreamFunc {
  export interface Indices_GetDataStream_Request extends Global.Params {
    name?: Common.DataStreamNames;
  }

  export interface Indices_GetDataStream_Response extends Transport.ApiResponse {
    body: Indices_GetDataStream_ResponseBody;
  }

  export type Indices_GetDataStream_ResponseBody = {
    data_streams: Indices_Common.DataStream[];
  };
}

export = getDataStreamFunc;
