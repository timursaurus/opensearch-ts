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
import type * as Ml_Common from "../_types/ml._common.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments } = utils;

/**
 * Creates a standalone connector.
 * <br/> See Also: {@link undefined - ml.create_connector}
 *
 * @memberOf API-Ml
 *
 * @param {object} [params]
 * @param {object} [params.body]
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function createConnectorFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);

  let { body, ...querystring } = params;

  const path = "/_plugins/_ml/connectors/_create";
  const method = "POST";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace createConnectorFunc {
  export interface Ml_CreateConnector_Request extends Global.Params {
    body?: Ml_CreateConnector_RequestBody;
  }

  export type Ml_CreateConnector_RequestBody = {
    actions: Ml_Common.Action[];
    client_config?: Ml_Common.ClientConfig;
    credential: Ml_Common.Credential;
    description: string;
    name: string;
    parameters: Ml_Common.Parameters;
    protocol: Ml_Common.ConnectorProtocol;
    version: number;
  };

  export interface Ml_CreateConnector_Response extends Transport.ApiResponse {
    body: Ml_CreateConnector_ResponseBody;
  }

  export type Ml_CreateConnector_ResponseBody = {
    connector_id?: string;
  };
}

export = createConnectorFunc;
