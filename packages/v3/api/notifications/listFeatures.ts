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

const { normalizeArguments } = utils;

/**
 * List supported channel configurations.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/observing-your-data/notifications/api/#list-supported-channel-configurations - notifications.list_features}
 *
 * @memberOf API-Notifications
 *
 * @param {object} [params] - (Unused)
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function listFeaturesFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, ...querystring } = params;

  const path = "/_plugins/_notifications/features";
  const method = "GET";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace listFeaturesFunc {
  export type Notifications_ListFeatures_Request = Global.Params & Record<string, any>;

  export interface Notifications_ListFeatures_Response extends Transport.ApiResponse {
    body: Notifications_ListFeatures_ResponseBody;
  }

  export type Notifications_ListFeatures_ResponseBody = {
    allowed_config_type_list?: Notifications_Common.NotificationConfigType[];
    plugin_features?: Notifications_Common.NotificationsPluginFeaturesMap;
  };
}

export = listFeaturesFunc;
