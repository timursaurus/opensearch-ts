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
import type * as Core_Search from "../_types/_core.search.js";
import type * as Core_Update from "../_types/_core.update.js";
import type * as Global from "../_types/_global.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../../lib/Transport.js";

const { normalizeArguments, parsePathParam, handleMissingParam } = utils;

/**
 * Updates a document with a script or partial document.
 * <br/> See Also: {@link https://docs.opensearch.org/latest/api-reference/document-apis/update-document/ - update}
 *
 * @memberOf API-Core
 *
 * @param {object} params
 * @param {string} [params._source] - Set to `false` to disable source retrieval. You can also specify a comma-separated list of the fields you want to retrieve.
 * @param {string} [params._source_excludes] - Specify the source fields you want to exclude.
 * @param {string} [params._source_includes] - Specify the source fields you want to retrieve.
 * @param {number} [params.if_primary_term] - Only perform the operation if the document has this primary term.
 * @param {number} [params.if_seq_no] - Only perform the operation if the document has this sequence number.
 * @param {string} [params.lang=painless] - The script language.
 * @param {string} [params.refresh] - If 'true', OpenSearch refreshes the affected shards to make this operation visible to search, if `wait_for` then wait for a refresh to make this operation visible to search, if `false` do nothing with refreshes.
 * @param {boolean} [params.require_alias=false] - If `true`, the destination must be an index alias.
 * @param {number} [params.retry_on_conflict=0] - Specify how many times should the operation be retried when a conflict occurs.
 * @param {string} [params.routing] - A custom value used to route operations to a specific shard.
 * @param {string} [params.timeout] - Period to wait for dynamic mapping updates and active shards. This guarantees OpenSearch waits for at least the timeout before failing. The actual wait time could be longer, particularly when multiple waits occur.
 * @param {string} [params.wait_for_active_shards] - The number of shard copies that must be active before proceeding with the operations. Set to 'all' or any positive integer up to the total number of shards in the index (number_of_replicas+1). Defaults to 1 meaning the primary shard.
 * @param {string} params.id - Document ID
 * @param {string} params.index - The name of the index
 * @param {object} params.body - The request definition requires either `script` or partial `doc`
 *
 * @param {TransportRequestOptions} [options] - Options for {@link Transport#request}
 * @param {function} [callback] - Callback that handles errors and response
 *
 * @returns {{abort: function(), then: function(), catch: function()}|Promise<never>|*}
 */
function updateFunc(this: utils.ApiHost, params: any, options: any, callback: any) {
  [params, options, callback] = normalizeArguments(params, options, callback);
  if (params.id == null) return handleMissingParam("id", this, callback);
  if (params.index == null) return handleMissingParam("index", this, callback);
  if (params.body == null) return handleMissingParam("body", this, callback);

  let { body, id, index, ...querystring } = params;
  id = parsePathParam(id);
  index = parsePathParam(index);

  const path = "/" + index + "/_update/" + id;
  const method = "POST";

  return this.transport.request({ method, path, querystring, body }, options, callback);
}

namespace updateFunc {
  export interface Update_Request extends Global.Params {
    _source?: Core_Search.SourceConfigParam;
    _source_excludes?: Common.Fields;
    _source_includes?: Common.Fields;
    body: Update_RequestBody;
    id: Common.Id;
    if_primary_term?: number;
    if_seq_no?: Common.SequenceNumber;
    index: Common.IndexName;
    lang?: string;
    refresh?: Common.Refresh;
    require_alias?: boolean;
    retry_on_conflict?: number;
    routing?: Common.RoutingInQueryString;
    timeout?: Common.Duration;
    wait_for_active_shards?: Common.WaitForActiveShards;
  }

  export type Update_RequestBody = {
    _source?: Core_Search.SourceConfig;
    detect_noop?: boolean;
    doc?: Record<string, any>;
    doc_as_upsert?: boolean;
    script?: Common.Script;
    scripted_upsert?: boolean;
    upsert?: Record<string, any>;
  };

  export interface Update_Response extends Transport.ApiResponse {
    body: Update_ResponseBody;
  }

  export type Update_ResponseBody = Core_Update.UpdateWriteResponseBase;
}

export = updateFunc;
