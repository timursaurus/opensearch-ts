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
import type * as Cat_Common from "../_types/cat._common.js";
import type * as Cat_Health from "../_types/cat.health.js";
import type * as Common from "../_types/_common.js";
import type * as Global from "../_types/_global.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments } = utils;

/**
 * Returns a concise representation of the cluster health.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/api-reference/cat/cat-health/ - cat.health}
 *
 * @memberOf API-Cat
 *
 * @param {object} [params]
 * @param {string} [params.format=text] - A short version of the `Accept` header, such as `json` or `yaml`.
 * @param {array} [params.h] - A comma-separated list of column names to display.
 * @param {boolean} [params.help=false] - Returns help information.
 * @param {array} [params.s] - A comma-separated list of column names or column aliases to sort by.
 * @param {string} [params.time] - The unit used to display time values.
 * @param {boolean} [params.ts=true] - When `true`, returns `HH:MM:SS` and Unix epoch timestamps.
 * @param {boolean} [params.v=false] - Enables verbose mode, which displays column headers.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function healthFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, ...querystring } = params;

  const path = "/_cat/health";
  const method = "GET";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace healthFunc {
  export interface Cat_Health_Request extends Global.Params {
    format?: Cat_Common.ResponseFormat;
    h?: string[];
    help?: boolean;
    s?: string[];
    time?: Common.TimeUnit;
    ts?: boolean;
    v?: boolean;
  }

  export interface Cat_Health_Response extends Transport.ApiResponse {
    body: Cat_Health_ResponseBody;
  }

  export type Cat_Health_ResponseBody = Cat_Health.HealthRecord[];
}

export = healthFunc;
