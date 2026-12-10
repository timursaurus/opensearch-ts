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
 * Creates or updates a data stream.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/im-plugin/data-streams/ - indices.create_data_stream}
 *
 * @memberOf API-Indices
 *
 * @param {object} params
 * @param {string} params.name - Name of the data stream, which must meet the following criteria: Lowercase only; Cannot include `\`, `/`, `*`, `?`, `"`, `<`, `>`, `|`, `,`, `#`, `:`, or a space character; Cannot start with `-`, `_`, `+`, or `.ds-`; Cannot be `.` or `..`; Cannot be longer than 255 bytes. Multi-byte characters count towards this limit faster.
 * @param {object} [params.body] - The data stream definition
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function createDataStreamFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.name == null) return handleMissingParam("name", this, callback);

  let { body, name, ...querystring } = params;
  name = parsePathParam(name);

  const path = "/_data_stream/" + name;
  const method = "PUT";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace createDataStreamFunc {
  export interface Indices_CreateDataStream_Request extends Global.Params {
    body?: Indices_CreateDataStream_RequestBody;
    name: Common.DataStreamName;
  }

  export type Indices_CreateDataStream_RequestBody = Record<string, any>;

  export interface Indices_CreateDataStream_Response extends Transport.ApiResponse {
    body: Indices_CreateDataStream_ResponseBody;
  }

  export type Indices_CreateDataStream_ResponseBody = Common.AcknowledgedResponseBase;
}

export = createDataStreamFunc;
