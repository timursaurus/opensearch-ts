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
import type * as Indices_Common from "../_types/indices._common.js";
import type * as Indices_PutIndexTemplate from "../_types/indices.put_index_template.js";
import type * as Indices_SimulateTemplate from "../_types/indices.simulate_template.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, parsePathParam, handleMissingParam } = utils;

/**
 * Simulate matching the given index name against the index templates in the system.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/ - indices.simulate_index_template}
 *
 * @memberOf API-Indices
 *
 * @param {object} params
 * @param {string} [params.cluster_manager_timeout] - Operation timeout for connection to cluster-manager node.
 * @param {string} [params.master_timeout] DEPRECATED - Period to wait for a connection to the cluster-manager node. If no response is received before the timeout expires, the request fails and returns an error.
 * @param {string} params.name - Index or template name to simulate
 * @param {object} [params.body] - New index template definition, which will be included in the simulation, as if it already exists in the system
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function simulateIndexTemplateFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.name == null) return handleMissingParam("name", this, callback);

  let { body, name, ...querystring } = params;
  name = parsePathParam(name);

  const path = "/_index_template/_simulate_index/" + name;
  const method = "POST";
  body = body || "";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace simulateIndexTemplateFunc {
  export interface Indices_SimulateIndexTemplate_Request extends Global.Params {
    body?: Indices_SimulateIndexTemplate_RequestBody;
    cluster_manager_timeout?: Common.Duration;
    master_timeout?: Common.Duration;
    name: Common.Name;
  }

  export type Indices_SimulateIndexTemplate_RequestBody = {
    _meta?: Common.Metadata;
    allow_auto_create?: boolean;
    composed_of?: Common.Name[];
    data_stream?: Indices_Common.IndexTemplateDataStreamConfiguration;
    index_patterns?: Common.Indices;
    priority?: number;
    template?: Indices_PutIndexTemplate.IndexTemplateMapping;
    version?: Common.VersionNumber;
  };

  export interface Indices_SimulateIndexTemplate_Response extends Transport.ApiResponse {
    body: Indices_SimulateIndexTemplate_ResponseBody;
  }

  export type Indices_SimulateIndexTemplate_ResponseBody = {
    overlapping?: Indices_SimulateTemplate.Overlapping[];
    template?: Indices_SimulateTemplate.Template;
  };
}

export = simulateIndexTemplateFunc;
