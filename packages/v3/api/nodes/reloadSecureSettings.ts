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
import type * as Nodes_Common from "../_types/nodes._common.js";
import type * as Nodes_ReloadSecureSettings from "../_types/nodes.reload_secure_settings.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, parsePathParam } = utils;

/**
 * Reloads secure settings.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/api-reference/nodes-apis/nodes-reload-secure/ - nodes.reload_secure_settings}
 *
 * @memberOf API-Nodes
 *
 * @param {object} [params]
 * @param {string} [params.timeout] - The amount of time to wait for a response. If no response is received before the timeout expires, the request fails and returns an error.
 * @param {string} [params.node_id] - The names of particular nodes in the cluster to target.
 * @param {object} [params.body] - An object containing the password for the OpenSearch keystore.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function reloadSecureSettingsFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, node_id, ...querystring } = params;
  node_id = parsePathParam(node_id);

  const path = ["/_nodes", node_id, "reload_secure_settings"].filter((c) => c != null).join("/");
  const method = "POST";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace reloadSecureSettingsFunc {
  export interface Nodes_ReloadSecureSettings_Request extends Global.Params {
    body?: Nodes_ReloadSecureSettings_RequestBody;
    node_id?: Common.NodeIds;
    timeout?: Common.Duration;
  }

  export type Nodes_ReloadSecureSettings_RequestBody = {
    secure_settings_password?: Common.Password;
  };

  export interface Nodes_ReloadSecureSettings_Response extends Transport.ApiResponse {
    body: Nodes_ReloadSecureSettings_ResponseBody;
  }

  export interface Nodes_ReloadSecureSettings_ResponseBody extends Nodes_Common.NodesResponseBase {
    cluster_name: Common.Name;
    nodes: Record<string, Nodes_ReloadSecureSettings.NodeReloadResult>;
  }
}

export = reloadSecureSettingsFunc;
