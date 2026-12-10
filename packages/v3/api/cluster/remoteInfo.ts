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
import type * as Cluster_RemoteInfo from "../_types/cluster.remote_info.js";
import type * as Global from "../_types/_global.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments } = utils;

/**
 * Returns the information about configured remote clusters.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/api-reference/remote-info/ - cluster.remote_info}
 *
 * @memberOf API-Cluster
 *
 * @param {object} [params] - (Unused)
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function remoteInfoFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, ...querystring } = params;

  const path = "/_remote/info";
  const method = "GET";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace remoteInfoFunc {
  export type Cluster_RemoteInfo_Request = Global.Params & Record<string, any>;

  export interface Cluster_RemoteInfo_Response extends Transport.ApiResponse {
    body: Cluster_RemoteInfo_ResponseBody;
  }

  export type Cluster_RemoteInfo_ResponseBody = Record<
    string,
    Cluster_RemoteInfo.ClusterRemoteInfo
  >;
}

export = remoteInfoFunc;
