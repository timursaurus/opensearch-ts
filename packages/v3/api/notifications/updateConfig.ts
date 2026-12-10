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

const { normalizeArguments, parsePathParam, handleMissingParam } = utils;

/**
 * Update channel configuration.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/observing-your-data/notifications/api/#update-channel-configuration - notifications.update_config}
 *
 * @memberOf API-Notifications
 *
 * @param {object} params
 * @param {string} params.config_id
 * @param {object} params.body
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function updateConfigFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.config_id == null) return handleMissingParam("config_id", this, callback);
  if (params.body == null) return handleMissingParam("body", this, callback);

  let { body, config_id, ...querystring } = params;
  config_id = parsePathParam(config_id);

  const path = "/_plugins/_notifications/configs/" + config_id;
  const method = "PUT";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace updateConfigFunc {
  export interface Notifications_UpdateConfig_Request extends Global.Params {
    body: Notifications_Common.NotificationsConfig;
    config_id: string;
  }

  export interface Notifications_UpdateConfig_Response extends Transport.ApiResponse {
    body: Notifications_UpdateConfig_ResponseBody;
  }

  export type Notifications_UpdateConfig_ResponseBody = {
    config_id?: string;
  };
}

export = updateConfigFunc;
