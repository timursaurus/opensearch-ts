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
import type * as Ml_Common from "../_types/ml._common.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, parsePathParam, handleMissingParam } = utils;

/**
 * Updates a standalone connector.
 * <br/> See Also: {@link undefined - ml.update_connector}
 *
 * @memberOf API-Ml
 *
 * @param {object} params
 * @param {string} params.connector_id
 * @param {object} [params.body]
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function updateConnectorFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.connector_id == null) return handleMissingParam("connector_id", this, callback);

  let { body, connector_id, ...querystring } = params;
  connector_id = parsePathParam(connector_id);

  const path = "/_plugins/_ml/connectors/" + connector_id;
  const method = "PUT";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace updateConnectorFunc {
  export interface Ml_UpdateConnector_Request extends Global.Params {
    body?: Ml_UpdateConnector_RequestBody;
    connector_id: string;
  }

  export type Ml_UpdateConnector_RequestBody = {
    access_mode?: Ml_Common.ModelGroupAccessMode;
    actions?: Ml_Common.Action[];
    backend_roles?: string[];
    credential?: Ml_Common.Credential;
    description?: string;
    name?: Common.Name;
    parameters?: Ml_Common.Parameters;
    "parameters.skip_validating_missing_parameters"?: boolean;
    protocol?: Ml_Common.ConnectorProtocol;
    version?: Common.VersionNumber;
  };

  export interface Ml_UpdateConnector_Response extends Transport.ApiResponse {
    body: Ml_UpdateConnector_ResponseBody;
  }

  export type Ml_UpdateConnector_ResponseBody = Common.WriteResponseBase;
}

export = updateConnectorFunc;
