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
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, parsePathParam, handleMissingParam } = utils;

/**
 * Creates or updates a component template.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/im-plugin/index-templates/#use-component-templates-to-create-an-index-template - cluster.put_component_template}
 *
 * @memberOf API-Cluster
 *
 * @param {object} params
 * @param {string} [params.cluster_manager_timeout] - The amount of time to wait for a response from the cluster manager node. For more information about supported time units, see [Common parameters](https://docs.opensearch.org/latest/api-reference/common-parameters/#time-units).
 * @param {boolean} [params.create=false] - When `true`, this request cannot replace or update existing component templates.
 * @param {string} [params.master_timeout] DEPRECATED - A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.
 * @param {string} [params.timeout] - A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.
 * @param {string} params.name - The name of the component template to create. OpenSearch includes the following built-in component templates: `logs-mappings`, `logs-settings`, `metrics-mappings`, `metrics-settings`, `synthetics-mapping`, and `synthetics-settings`. OpenSearch uses these templates to configure backing indexes for its data streams. If you want to overwrite one of these templates, set the replacement template `version` to a higher value than the current version. If you want to disable all built-in component and index templates, set `stack.templates.enabled` to `false` using the [Cluster Update Settings API](https://docs.opensearch.org/latest/api-reference/cluster-api/cluster-settings/).
 * @param {object} params.body - The template definition.
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function putComponentTemplateFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.name == null) return handleMissingParam("name", this, callback);
  if (params.body == null) return handleMissingParam("body", this, callback);

  let { body, name, ...querystring } = params;
  name = parsePathParam(name);

  const path = "/_component_template/" + name;
  const method = "POST";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace putComponentTemplateFunc {
  export interface Cluster_PutComponentTemplate_Request extends Global.Params {
    body: Cluster_PutComponentTemplate_RequestBody;
    cluster_manager_timeout?: Common.Duration;
    create?: boolean;
    master_timeout?: Common.Duration;
    name: Common.Name;
    timeout?: Common.Duration;
  }

  export type Cluster_PutComponentTemplate_RequestBody = {
    _meta?: Common.Metadata;
    allow_auto_create?: boolean;
    template: Indices_Common.IndexState;
    version?: Common.VersionNumber;
  };

  export interface Cluster_PutComponentTemplate_Response extends Transport.ApiResponse {
    body: Cluster_PutComponentTemplate_ResponseBody;
  }

  export type Cluster_PutComponentTemplate_ResponseBody = Common.AcknowledgedResponseBase;
}

export = putComponentTemplateFunc;
