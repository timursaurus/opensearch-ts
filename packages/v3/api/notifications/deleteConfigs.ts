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
import type * as Global from "../_types/_global.js";
import type * as Notifications_Common from "../_types/notifications._common.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, handleMissingParam } = utils;

/**
 * Delete multiple channel configurations.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/observing-your-data/notifications/api/#delete-channel-configuration - notifications.delete_configs}
 *
 * @memberOf API-Notifications
 *
 * @param {object} params
 * @param {string} params.config_id - The ID of the channel configuration to delete.
 * @param {string} [params.config_id_list] - A comma-separated list of channel IDs to delete.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function deleteConfigsFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.config_id == null) return handleMissingParam("config_id", this, callback);

  let { body, ...querystring } = params;

  const path = "/_plugins/_notifications/configs";
  const method = "DELETE";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace deleteConfigsFunc {
  export interface Notifications_DeleteConfigs_Request extends Global.Params {
    config_id: string;
    config_id_list?: string;
  }

  export interface Notifications_DeleteConfigs_Response extends Transport.ApiResponse {
    body: Notifications_DeleteConfigs_ResponseBody;
  }

  export type Notifications_DeleteConfigs_ResponseBody = Notifications_Common.DeleteConfigsResponse;
}

export = deleteConfigsFunc;
