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
import type * as Replication_Common from "../_types/replication._common.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, handleMissingParam } = utils;

/**
 * Deletes the specified replication rule.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/tuning-your-cluster/replication-plugin/api/#delete-replication-rule - replication.delete_replication_rule}
 *
 * @memberOf API-Replication
 *
 * @param {object} params
 * @param {object} params.body
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function deleteReplicationRuleFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.body == null) return handleMissingParam("body", this, callback);

  let { body, ...querystring } = params;

  const path = "/_plugins/_replication/_autofollow";
  const method = "DELETE";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace deleteReplicationRuleFunc {
  export interface Replication_DeleteReplicationRule_Request extends Global.Params {
    body: Replication_Common.DeleteReplicationRule;
  }

  export interface Replication_DeleteReplicationRule_Response extends Transport.ApiResponse {
    body: Replication_DeleteReplicationRule_ResponseBody;
  }

  export type Replication_DeleteReplicationRule_ResponseBody = Common.AcknowledgedResponseBase;
}

export = deleteReplicationRuleFunc;
