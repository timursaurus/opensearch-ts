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

/* oxlint-disable import/default, typescript/no-unsafe-declaration-merging, typescript/no-this-alias -- export =, class/interface merge, lazy getter self */

import utils from "./utils.js";
import type * as API from "./index.js";
import type * as Global from "./_types/_global.js";
import type Transport from "../lib/Transport.js";
import asynchronousSearchCtor from "./asynchronousSearch/_api.js";
import catCtor from "./cat/_api.js";
import clusterCtor from "./cluster/_api.js";
import danglingIndicesCtor from "./danglingIndices/_api.js";
import flowFrameworkCtor from "./flowFramework/_api.js";
import geospatialCtor from "./geospatial/_api.js";
import httpCtor from "./http/_api.js";
import indicesCtor from "./indices/_api.js";
import ingestCtor from "./ingest/_api.js";
import ingestionCtor from "./ingestion/_api.js";
import insightsCtor from "./insights/_api.js";
import ismCtor from "./ism/_api.js";
import knnCtor from "./knn/_api.js";
import listCtor from "./list/_api.js";
import ltrCtor from "./ltr/_api.js";
import mlCtor from "./ml/_api.js";
import neuralCtor from "./neural/_api.js";
import nodesCtor from "./nodes/_api.js";
import notificationsCtor from "./notifications/_api.js";
import observabilityCtor from "./observability/_api.js";
import pplCtor from "./ppl/_api.js";
import queryCtor from "./query/_api.js";
import remoteStoreCtor from "./remoteStore/_api.js";
import replicationCtor from "./replication/_api.js";
import rollupsCtor from "./rollups/_api.js";
import searchPipelineCtor from "./searchPipeline/_api.js";
import searchRelevanceCtor from "./searchRelevance/_api.js";
import securityAnalyticsCtor from "./securityAnalytics/_api.js";
import securityCtor from "./security/_api.js";
import smCtor from "./sm/_api.js";
import snapshotCtor from "./snapshot/_api.js";
import sqlCtor from "./sql/_api.js";
import tasksCtor from "./tasks/_api.js";
import transformsCtor from "./transforms/_api.js";
import ubiCtor from "./ubi/_api.js";
import wlmCtor from "./wlm/_api.js";
import bulkFn from "./_core/bulk.js";
import bulkStreamFn from "./_core/bulkStream.js";
import clearScrollFn from "./_core/clearScroll.js";
import countFn from "./_core/count.js";
import createFn from "./_core/create.js";
import createPitFn from "./_core/createPit.js";
import deleteFn from "./_core/delete.js";
import deleteAllPitsFn from "./_core/deleteAllPits.js";
import deleteByQueryFn from "./_core/deleteByQuery.js";
import deleteByQueryRethrottleFn from "./_core/deleteByQueryRethrottle.js";
import deletePitFn from "./_core/deletePit.js";
import deleteScriptFn from "./_core/deleteScript.js";
import existsFn from "./_core/exists.js";
import existsSourceFn from "./_core/existsSource.js";
import explainFn from "./_core/explain.js";
import fieldCapsFn from "./_core/fieldCaps.js";
import getFn from "./_core/get.js";
import getAllPitsFn from "./_core/getAllPits.js";
import getScriptFn from "./_core/getScript.js";
import getScriptContextFn from "./_core/getScriptContext.js";
import getScriptLanguagesFn from "./_core/getScriptLanguages.js";
import getSourceFn from "./_core/getSource.js";
import indexFn from "./_core/index.js";
import infoFn from "./_core/info.js";
import mgetFn from "./_core/mget.js";
import msearchFn from "./_core/msearch.js";
import msearchTemplateFn from "./_core/msearchTemplate.js";
import mtermvectorsFn from "./_core/mtermvectors.js";
import pingFn from "./_core/ping.js";
import putScriptFn from "./_core/putScript.js";
import rankEvalFn from "./_core/rankEval.js";
import reindexFn from "./_core/reindex.js";
import reindexRethrottleFn from "./_core/reindexRethrottle.js";
import renderSearchTemplateFn from "./_core/renderSearchTemplate.js";
import scriptsPainlessExecuteFn from "./_core/scriptsPainlessExecute.js";
import scrollFn from "./_core/scroll.js";
import searchFn from "./_core/search.js";
import searchShardsFn from "./_core/searchShards.js";
import searchTemplateFn from "./_core/searchTemplate.js";
import termvectorsFn from "./_core/termvectors.js";
import updateFn from "./_core/update.js";
import updateByQueryFn from "./_core/updateByQuery.js";
import updateByQueryRethrottleFn from "./_core/updateByQueryRethrottle.js";
/* oxlint-enable import/default */

const { kConfigErr } = utils;
const kApiModules = Symbol("api modules");

// Namespace constructors and root function modules are required once at
// module load time (not per Client instance) to avoid paying `require()`
// resolution cost (and any installed require-hook overhead, e.g. APM/OTel
// auto-instrumentation) on every `new Client()` / `client.child()` call.

class OpenSearchAPI {
  constructor(opts: { ConfigurationError: new (message: string) => Error }) {
    (this as any)[kConfigErr] = opts.ConfigurationError;
    (this as any)[kApiModules] = {};

    // Setup Root API Functions
    /** @namespace API-Core */
    (this as any).bulk = bulkFn.bind(this as any);
    (this as any).bulkStream = bulkStreamFn.bind(this as any);
    (this as any).clearScroll = clearScrollFn.bind(this as any);
    (this as any).count = countFn.bind(this as any);
    (this as any).create = createFn.bind(this as any);
    (this as any).createPit = createPitFn.bind(this as any);
    (this as any).delete = deleteFn.bind(this as any);
    (this as any).deleteAllPits = deleteAllPitsFn.bind(this as any);
    (this as any).deleteByQuery = deleteByQueryFn.bind(this as any);
    (this as any).deleteByQueryRethrottle = deleteByQueryRethrottleFn.bind(this as any);
    (this as any).deletePit = deletePitFn.bind(this as any);
    (this as any).deleteScript = deleteScriptFn.bind(this as any);
    (this as any).exists = existsFn.bind(this as any);
    (this as any).existsSource = existsSourceFn.bind(this as any);
    (this as any).explain = explainFn.bind(this as any);
    (this as any).fieldCaps = fieldCapsFn.bind(this as any);
    (this as any).get = getFn.bind(this as any);
    (this as any).getAllPits = getAllPitsFn.bind(this as any);
    (this as any).getScript = getScriptFn.bind(this as any);
    (this as any).getScriptContext = getScriptContextFn.bind(this as any);
    (this as any).getScriptLanguages = getScriptLanguagesFn.bind(this as any);
    (this as any).getSource = getSourceFn.bind(this as any);
    (this as any).index = indexFn.bind(this as any);
    (this as any).info = infoFn.bind(this as any);
    (this as any).mget = mgetFn.bind(this as any);
    (this as any).msearch = msearchFn.bind(this as any);
    (this as any).msearchTemplate = msearchTemplateFn.bind(this as any);
    (this as any).mtermvectors = mtermvectorsFn.bind(this as any);
    (this as any).ping = pingFn.bind(this as any);
    (this as any).putScript = putScriptFn.bind(this as any);
    (this as any).rankEval = rankEvalFn.bind(this as any);
    (this as any).reindex = reindexFn.bind(this as any);
    (this as any).reindexRethrottle = reindexRethrottleFn.bind(this as any);
    (this as any).renderSearchTemplate = renderSearchTemplateFn.bind(this as any);
    (this as any).scriptsPainlessExecute = scriptsPainlessExecuteFn.bind(this as any);
    (this as any).scroll = scrollFn.bind(this as any);
    (this as any).search = searchFn.bind(this as any);
    (this as any).searchShards = searchShardsFn.bind(this as any);
    (this as any).searchTemplate = searchTemplateFn.bind(this as any);
    (this as any).termvectors = termvectorsFn.bind(this as any);
    (this as any).update = updateFn.bind(this as any);
    (this as any).updateByQuery = updateByQueryFn.bind(this as any);
    (this as any).updateByQueryRethrottle = updateByQueryRethrottleFn.bind(this as any);

    // Deprecated: Use bulkStream instead.
    (this as any).bulk_stream = bulkStreamFn.bind(this as any);
    // Deprecated: Use clearScroll instead.
    (this as any).clear_scroll = clearScrollFn.bind(this as any);
    // Deprecated: Use createPit instead.
    (this as any).create_pit = createPitFn.bind(this as any);
    // Deprecated: Use deleteAllPits instead.
    (this as any).delete_all_pits = deleteAllPitsFn.bind(this as any);
    // Deprecated: Use deleteByQuery instead.
    (this as any).delete_by_query = deleteByQueryFn.bind(this as any);
    // Deprecated: Use deleteByQueryRethrottle instead.
    (this as any).delete_by_query_rethrottle = deleteByQueryRethrottleFn.bind(this as any);
    // Deprecated: Use deletePit instead.
    (this as any).delete_pit = deletePitFn.bind(this as any);
    // Deprecated: Use deleteScript instead.
    (this as any).delete_script = deleteScriptFn.bind(this as any);
    // Deprecated: Use existsSource instead.
    (this as any).exists_source = existsSourceFn.bind(this as any);
    // Deprecated: Use fieldCaps instead.
    (this as any).field_caps = fieldCapsFn.bind(this as any);
    // Deprecated: Use getAllPits instead.
    (this as any).get_all_pits = getAllPitsFn.bind(this as any);
    // Deprecated: Use getScript instead.
    (this as any).get_script = getScriptFn.bind(this as any);
    // Deprecated: Use getScriptContext instead.
    (this as any).get_script_context = getScriptContextFn.bind(this as any);
    // Deprecated: Use getScriptLanguages instead.
    (this as any).get_script_languages = getScriptLanguagesFn.bind(this as any);
    // Deprecated: Use getSource instead.
    (this as any).get_source = getSourceFn.bind(this as any);
    // Deprecated: Use msearchTemplate instead.
    (this as any).msearch_template = msearchTemplateFn.bind(this as any);
    // Deprecated: Use putScript instead.
    (this as any).put_script = putScriptFn.bind(this as any);
    // Deprecated: Use rankEval instead.
    (this as any).rank_eval = rankEvalFn.bind(this as any);
    // Deprecated: Use reindexRethrottle instead.
    (this as any).reindex_rethrottle = reindexRethrottleFn.bind(this as any);
    // Deprecated: Use renderSearchTemplate instead.
    (this as any).render_search_template = renderSearchTemplateFn.bind(this as any);
    // Deprecated: Use scriptsPainlessExecute instead.
    (this as any).scripts_painless_execute = scriptsPainlessExecuteFn.bind(this as any);
    // Deprecated: Use searchShards instead.
    (this as any).search_shards = searchShardsFn.bind(this as any);
    // Deprecated: Use searchTemplate instead.
    (this as any).search_template = searchTemplateFn.bind(this as any);
    // Deprecated: Use updateByQuery instead.
    (this as any).update_by_query = updateByQueryFn.bind(this as any);
    // Deprecated: Use updateByQueryRethrottle instead.
    (this as any).update_by_query_rethrottle = updateByQueryRethrottleFn.bind(this as any);

    // Setup API Modules
    // Each namespace is instantiated lazily on first access
    const kApiModulesMap = (this as any)[kApiModules];
    const self = this;
    Object.defineProperties(this, {
      asynchronousSearch: {
        get() {
          return (
            kApiModulesMap.asynchronousSearch ??
            (kApiModulesMap.asynchronousSearch = new (asynchronousSearchCtor as any)(self))
          );
        },
      },
      cat: {
        get() {
          return kApiModulesMap.cat ?? (kApiModulesMap.cat = new (catCtor as any)(self));
        },
      },
      cluster: {
        get() {
          return (
            kApiModulesMap.cluster ?? (kApiModulesMap.cluster = new (clusterCtor as any)(self))
          );
        },
      },
      danglingIndices: {
        get() {
          return (
            kApiModulesMap.danglingIndices ??
            (kApiModulesMap.danglingIndices = new (danglingIndicesCtor as any)(self))
          );
        },
      },
      flowFramework: {
        get() {
          return (
            kApiModulesMap.flowFramework ??
            (kApiModulesMap.flowFramework = new (flowFrameworkCtor as any)(self))
          );
        },
      },
      geospatial: {
        get() {
          return (
            kApiModulesMap.geospatial ??
            (kApiModulesMap.geospatial = new (geospatialCtor as any)(self))
          );
        },
      },
      http: {
        get() {
          return kApiModulesMap.http ?? (kApiModulesMap.http = new (httpCtor as any)(self));
        },
      },
      indices: {
        get() {
          return (
            kApiModulesMap.indices ?? (kApiModulesMap.indices = new (indicesCtor as any)(self))
          );
        },
      },
      ingest: {
        get() {
          return kApiModulesMap.ingest ?? (kApiModulesMap.ingest = new (ingestCtor as any)(self));
        },
      },
      ingestion: {
        get() {
          return (
            kApiModulesMap.ingestion ??
            (kApiModulesMap.ingestion = new (ingestionCtor as any)(self))
          );
        },
      },
      insights: {
        get() {
          return (
            kApiModulesMap.insights ?? (kApiModulesMap.insights = new (insightsCtor as any)(self))
          );
        },
      },
      ism: {
        get() {
          return kApiModulesMap.ism ?? (kApiModulesMap.ism = new (ismCtor as any)(self));
        },
      },
      knn: {
        get() {
          return kApiModulesMap.knn ?? (kApiModulesMap.knn = new (knnCtor as any)(self));
        },
      },
      list: {
        get() {
          return kApiModulesMap.list ?? (kApiModulesMap.list = new (listCtor as any)(self));
        },
      },
      ltr: {
        get() {
          return kApiModulesMap.ltr ?? (kApiModulesMap.ltr = new (ltrCtor as any)(self));
        },
      },
      ml: {
        get() {
          return kApiModulesMap.ml ?? (kApiModulesMap.ml = new (mlCtor as any)(self));
        },
      },
      neural: {
        get() {
          return kApiModulesMap.neural ?? (kApiModulesMap.neural = new (neuralCtor as any)(self));
        },
      },
      nodes: {
        get() {
          return kApiModulesMap.nodes ?? (kApiModulesMap.nodes = new (nodesCtor as any)(self));
        },
      },
      notifications: {
        get() {
          return (
            kApiModulesMap.notifications ??
            (kApiModulesMap.notifications = new (notificationsCtor as any)(self))
          );
        },
      },
      observability: {
        get() {
          return (
            kApiModulesMap.observability ??
            (kApiModulesMap.observability = new (observabilityCtor as any)(self))
          );
        },
      },
      ppl: {
        get() {
          return kApiModulesMap.ppl ?? (kApiModulesMap.ppl = new (pplCtor as any)(self));
        },
      },
      query: {
        get() {
          return kApiModulesMap.query ?? (kApiModulesMap.query = new (queryCtor as any)(self));
        },
      },
      remoteStore: {
        get() {
          return (
            kApiModulesMap.remoteStore ??
            (kApiModulesMap.remoteStore = new (remoteStoreCtor as any)(self))
          );
        },
      },
      replication: {
        get() {
          return (
            kApiModulesMap.replication ??
            (kApiModulesMap.replication = new (replicationCtor as any)(self))
          );
        },
      },
      rollups: {
        get() {
          return (
            kApiModulesMap.rollups ?? (kApiModulesMap.rollups = new (rollupsCtor as any)(self))
          );
        },
      },
      searchPipeline: {
        get() {
          return (
            kApiModulesMap.searchPipeline ??
            (kApiModulesMap.searchPipeline = new (searchPipelineCtor as any)(self))
          );
        },
      },
      searchRelevance: {
        get() {
          return (
            kApiModulesMap.searchRelevance ??
            (kApiModulesMap.searchRelevance = new (searchRelevanceCtor as any)(self))
          );
        },
      },
      securityAnalytics: {
        get() {
          return (
            kApiModulesMap.securityAnalytics ??
            (kApiModulesMap.securityAnalytics = new (securityAnalyticsCtor as any)(self))
          );
        },
      },
      security: {
        get() {
          return (
            kApiModulesMap.security ?? (kApiModulesMap.security = new (securityCtor as any)(self))
          );
        },
      },
      sm: {
        get() {
          return kApiModulesMap.sm ?? (kApiModulesMap.sm = new (smCtor as any)(self));
        },
      },
      snapshot: {
        get() {
          return (
            kApiModulesMap.snapshot ?? (kApiModulesMap.snapshot = new (snapshotCtor as any)(self))
          );
        },
      },
      sql: {
        get() {
          return kApiModulesMap.sql ?? (kApiModulesMap.sql = new (sqlCtor as any)(self));
        },
      },
      tasks: {
        get() {
          return kApiModulesMap.tasks ?? (kApiModulesMap.tasks = new (tasksCtor as any)(self));
        },
      },
      transforms: {
        get() {
          return (
            kApiModulesMap.transforms ??
            (kApiModulesMap.transforms = new (transformsCtor as any)(self))
          );
        },
      },
      ubi: {
        get() {
          return kApiModulesMap.ubi ?? (kApiModulesMap.ubi = new (ubiCtor as any)(self));
        },
      },
      wlm: {
        get() {
          return kApiModulesMap.wlm ?? (kApiModulesMap.wlm = new (wlmCtor as any)(self));
        },
      },

      // Deprecated: Use asynchronousSearch instead.
      asynchronous_search: {
        get() {
          return (
            kApiModulesMap.asynchronousSearch ??
            (kApiModulesMap.asynchronousSearch = new (asynchronousSearchCtor as any)(self))
          );
        },
      },
      // Deprecated: Use danglingIndices instead.
      dangling_indices: {
        get() {
          return (
            kApiModulesMap.danglingIndices ??
            (kApiModulesMap.danglingIndices = new (danglingIndicesCtor as any)(self))
          );
        },
      },
      // Deprecated: Use flowFramework instead.
      flow_framework: {
        get() {
          return (
            kApiModulesMap.flowFramework ??
            (kApiModulesMap.flowFramework = new (flowFrameworkCtor as any)(self))
          );
        },
      },
      // Deprecated: Use remoteStore instead.
      remote_store: {
        get() {
          return (
            kApiModulesMap.remoteStore ??
            (kApiModulesMap.remoteStore = new (remoteStoreCtor as any)(self))
          );
        },
      },
      // Deprecated: Use searchPipeline instead.
      search_pipeline: {
        get() {
          return (
            kApiModulesMap.searchPipeline ??
            (kApiModulesMap.searchPipeline = new (searchPipelineCtor as any)(self))
          );
        },
      },
      // Deprecated: Use searchRelevance instead.
      search_relevance: {
        get() {
          return (
            kApiModulesMap.searchRelevance ??
            (kApiModulesMap.searchRelevance = new (searchRelevanceCtor as any)(self))
          );
        },
      },
      // Deprecated: Use securityAnalytics instead.
      security_analytics: {
        get() {
          return (
            kApiModulesMap.securityAnalytics ??
            (kApiModulesMap.securityAnalytics = new (securityAnalyticsCtor as any)(self))
          );
        },
      },
    });
  }
}

namespace OpenSearchAPI {
  export type callbackFn<TResponse> = (err: Transport.ApiError, result: TResponse) => void;

  export interface HttpRequest {
    path: string;
    querystring?: Global.Params;
    headers?: Record<string, any>;
    body?: Record<string, any> | Record<string, any>[] | string;
  }
}

interface OpenSearchAPI {
  asynchronousSearch: {
    search(
      params?: API.AsynchronousSearch_Search_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.AsynchronousSearch_Search_Response>;
    search(
      callback: OpenSearchAPI.callbackFn<API.AsynchronousSearch_Search_Response>,
    ): Transport.TransportRequestCallback;
    search(
      params: API.AsynchronousSearch_Search_Request,
      callback: OpenSearchAPI.callbackFn<API.AsynchronousSearch_Search_Response>,
    ): Transport.TransportRequestCallback;
    search(
      params: API.AsynchronousSearch_Search_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.AsynchronousSearch_Search_Response>,
    ): Transport.TransportRequestCallback;
    delete(
      params: API.AsynchronousSearch_Delete_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.AsynchronousSearch_Delete_Response>;
    delete(
      params: API.AsynchronousSearch_Delete_Request,
      callback: OpenSearchAPI.callbackFn<API.AsynchronousSearch_Delete_Response>,
    ): Transport.TransportRequestCallback;
    delete(
      params: API.AsynchronousSearch_Delete_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.AsynchronousSearch_Delete_Response>,
    ): Transport.TransportRequestCallback;
    get(
      params: API.AsynchronousSearch_Get_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.AsynchronousSearch_Get_Response>;
    get(
      params: API.AsynchronousSearch_Get_Request,
      callback: OpenSearchAPI.callbackFn<API.AsynchronousSearch_Get_Response>,
    ): Transport.TransportRequestCallback;
    get(
      params: API.AsynchronousSearch_Get_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.AsynchronousSearch_Get_Response>,
    ): Transport.TransportRequestCallback;
    stats(
      params?: API.AsynchronousSearch_Stats_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.AsynchronousSearch_Stats_Response>;
    stats(
      callback: OpenSearchAPI.callbackFn<API.AsynchronousSearch_Stats_Response>,
    ): Transport.TransportRequestCallback;
    stats(
      params: API.AsynchronousSearch_Stats_Request,
      callback: OpenSearchAPI.callbackFn<API.AsynchronousSearch_Stats_Response>,
    ): Transport.TransportRequestCallback;
    stats(
      params: API.AsynchronousSearch_Stats_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.AsynchronousSearch_Stats_Response>,
    ): Transport.TransportRequestCallback;
  };

  cat: {
    help(
      params?: API.Cat_Help_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Cat_Help_Response>;
    help(
      callback: OpenSearchAPI.callbackFn<API.Cat_Help_Response>,
    ): Transport.TransportRequestCallback;
    help(
      params: API.Cat_Help_Request,
      callback: OpenSearchAPI.callbackFn<API.Cat_Help_Response>,
    ): Transport.TransportRequestCallback;
    help(
      params: API.Cat_Help_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Cat_Help_Response>,
    ): Transport.TransportRequestCallback;
    aliases(
      params?: API.Cat_Aliases_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Cat_Aliases_Response>;
    aliases(
      callback: OpenSearchAPI.callbackFn<API.Cat_Aliases_Response>,
    ): Transport.TransportRequestCallback;
    aliases(
      params: API.Cat_Aliases_Request,
      callback: OpenSearchAPI.callbackFn<API.Cat_Aliases_Response>,
    ): Transport.TransportRequestCallback;
    aliases(
      params: API.Cat_Aliases_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Cat_Aliases_Response>,
    ): Transport.TransportRequestCallback;
    allocation(
      params?: API.Cat_Allocation_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Cat_Allocation_Response>;
    allocation(
      callback: OpenSearchAPI.callbackFn<API.Cat_Allocation_Response>,
    ): Transport.TransportRequestCallback;
    allocation(
      params: API.Cat_Allocation_Request,
      callback: OpenSearchAPI.callbackFn<API.Cat_Allocation_Response>,
    ): Transport.TransportRequestCallback;
    allocation(
      params: API.Cat_Allocation_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Cat_Allocation_Response>,
    ): Transport.TransportRequestCallback;
    clusterManager(
      params?: API.Cat_ClusterManager_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Cat_ClusterManager_Response>;
    clusterManager(
      callback: OpenSearchAPI.callbackFn<API.Cat_ClusterManager_Response>,
    ): Transport.TransportRequestCallback;
    clusterManager(
      params: API.Cat_ClusterManager_Request,
      callback: OpenSearchAPI.callbackFn<API.Cat_ClusterManager_Response>,
    ): Transport.TransportRequestCallback;
    clusterManager(
      params: API.Cat_ClusterManager_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Cat_ClusterManager_Response>,
    ): Transport.TransportRequestCallback;
    count(
      params?: API.Cat_Count_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Cat_Count_Response>;
    count(
      callback: OpenSearchAPI.callbackFn<API.Cat_Count_Response>,
    ): Transport.TransportRequestCallback;
    count(
      params: API.Cat_Count_Request,
      callback: OpenSearchAPI.callbackFn<API.Cat_Count_Response>,
    ): Transport.TransportRequestCallback;
    count(
      params: API.Cat_Count_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Cat_Count_Response>,
    ): Transport.TransportRequestCallback;
    fielddata(
      params?: API.Cat_Fielddata_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Cat_Fielddata_Response>;
    fielddata(
      callback: OpenSearchAPI.callbackFn<API.Cat_Fielddata_Response>,
    ): Transport.TransportRequestCallback;
    fielddata(
      params: API.Cat_Fielddata_Request,
      callback: OpenSearchAPI.callbackFn<API.Cat_Fielddata_Response>,
    ): Transport.TransportRequestCallback;
    fielddata(
      params: API.Cat_Fielddata_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Cat_Fielddata_Response>,
    ): Transport.TransportRequestCallback;
    health(
      params?: API.Cat_Health_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Cat_Health_Response>;
    health(
      callback: OpenSearchAPI.callbackFn<API.Cat_Health_Response>,
    ): Transport.TransportRequestCallback;
    health(
      params: API.Cat_Health_Request,
      callback: OpenSearchAPI.callbackFn<API.Cat_Health_Response>,
    ): Transport.TransportRequestCallback;
    health(
      params: API.Cat_Health_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Cat_Health_Response>,
    ): Transport.TransportRequestCallback;
    indices(
      params?: API.Cat_Indices_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Cat_Indices_Response>;
    indices(
      callback: OpenSearchAPI.callbackFn<API.Cat_Indices_Response>,
    ): Transport.TransportRequestCallback;
    indices(
      params: API.Cat_Indices_Request,
      callback: OpenSearchAPI.callbackFn<API.Cat_Indices_Response>,
    ): Transport.TransportRequestCallback;
    indices(
      params: API.Cat_Indices_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Cat_Indices_Response>,
    ): Transport.TransportRequestCallback;
    master(
      params?: API.Cat_Master_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Cat_Master_Response>;
    master(
      callback: OpenSearchAPI.callbackFn<API.Cat_Master_Response>,
    ): Transport.TransportRequestCallback;
    master(
      params: API.Cat_Master_Request,
      callback: OpenSearchAPI.callbackFn<API.Cat_Master_Response>,
    ): Transport.TransportRequestCallback;
    master(
      params: API.Cat_Master_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Cat_Master_Response>,
    ): Transport.TransportRequestCallback;
    nodeattrs(
      params?: API.Cat_Nodeattrs_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Cat_Nodeattrs_Response>;
    nodeattrs(
      callback: OpenSearchAPI.callbackFn<API.Cat_Nodeattrs_Response>,
    ): Transport.TransportRequestCallback;
    nodeattrs(
      params: API.Cat_Nodeattrs_Request,
      callback: OpenSearchAPI.callbackFn<API.Cat_Nodeattrs_Response>,
    ): Transport.TransportRequestCallback;
    nodeattrs(
      params: API.Cat_Nodeattrs_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Cat_Nodeattrs_Response>,
    ): Transport.TransportRequestCallback;
    nodes(
      params?: API.Cat_Nodes_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Cat_Nodes_Response>;
    nodes(
      callback: OpenSearchAPI.callbackFn<API.Cat_Nodes_Response>,
    ): Transport.TransportRequestCallback;
    nodes(
      params: API.Cat_Nodes_Request,
      callback: OpenSearchAPI.callbackFn<API.Cat_Nodes_Response>,
    ): Transport.TransportRequestCallback;
    nodes(
      params: API.Cat_Nodes_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Cat_Nodes_Response>,
    ): Transport.TransportRequestCallback;
    pendingTasks(
      params?: API.Cat_PendingTasks_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Cat_PendingTasks_Response>;
    pendingTasks(
      callback: OpenSearchAPI.callbackFn<API.Cat_PendingTasks_Response>,
    ): Transport.TransportRequestCallback;
    pendingTasks(
      params: API.Cat_PendingTasks_Request,
      callback: OpenSearchAPI.callbackFn<API.Cat_PendingTasks_Response>,
    ): Transport.TransportRequestCallback;
    pendingTasks(
      params: API.Cat_PendingTasks_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Cat_PendingTasks_Response>,
    ): Transport.TransportRequestCallback;
    pitSegments(
      params?: API.Cat_PitSegments_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Cat_PitSegments_Response>;
    pitSegments(
      callback: OpenSearchAPI.callbackFn<API.Cat_PitSegments_Response>,
    ): Transport.TransportRequestCallback;
    pitSegments(
      params: API.Cat_PitSegments_Request,
      callback: OpenSearchAPI.callbackFn<API.Cat_PitSegments_Response>,
    ): Transport.TransportRequestCallback;
    pitSegments(
      params: API.Cat_PitSegments_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Cat_PitSegments_Response>,
    ): Transport.TransportRequestCallback;
    allPitSegments(
      params?: API.Cat_AllPitSegments_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Cat_AllPitSegments_Response>;
    allPitSegments(
      callback: OpenSearchAPI.callbackFn<API.Cat_AllPitSegments_Response>,
    ): Transport.TransportRequestCallback;
    allPitSegments(
      params: API.Cat_AllPitSegments_Request,
      callback: OpenSearchAPI.callbackFn<API.Cat_AllPitSegments_Response>,
    ): Transport.TransportRequestCallback;
    allPitSegments(
      params: API.Cat_AllPitSegments_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Cat_AllPitSegments_Response>,
    ): Transport.TransportRequestCallback;
    plugins(
      params?: API.Cat_Plugins_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Cat_Plugins_Response>;
    plugins(
      callback: OpenSearchAPI.callbackFn<API.Cat_Plugins_Response>,
    ): Transport.TransportRequestCallback;
    plugins(
      params: API.Cat_Plugins_Request,
      callback: OpenSearchAPI.callbackFn<API.Cat_Plugins_Response>,
    ): Transport.TransportRequestCallback;
    plugins(
      params: API.Cat_Plugins_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Cat_Plugins_Response>,
    ): Transport.TransportRequestCallback;
    recovery(
      params?: API.Cat_Recovery_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Cat_Recovery_Response>;
    recovery(
      callback: OpenSearchAPI.callbackFn<API.Cat_Recovery_Response>,
    ): Transport.TransportRequestCallback;
    recovery(
      params: API.Cat_Recovery_Request,
      callback: OpenSearchAPI.callbackFn<API.Cat_Recovery_Response>,
    ): Transport.TransportRequestCallback;
    recovery(
      params: API.Cat_Recovery_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Cat_Recovery_Response>,
    ): Transport.TransportRequestCallback;
    repositories(
      params?: API.Cat_Repositories_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Cat_Repositories_Response>;
    repositories(
      callback: OpenSearchAPI.callbackFn<API.Cat_Repositories_Response>,
    ): Transport.TransportRequestCallback;
    repositories(
      params: API.Cat_Repositories_Request,
      callback: OpenSearchAPI.callbackFn<API.Cat_Repositories_Response>,
    ): Transport.TransportRequestCallback;
    repositories(
      params: API.Cat_Repositories_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Cat_Repositories_Response>,
    ): Transport.TransportRequestCallback;
    segmentReplication(
      params?: API.Cat_SegmentReplication_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Cat_SegmentReplication_Response>;
    segmentReplication(
      callback: OpenSearchAPI.callbackFn<API.Cat_SegmentReplication_Response>,
    ): Transport.TransportRequestCallback;
    segmentReplication(
      params: API.Cat_SegmentReplication_Request,
      callback: OpenSearchAPI.callbackFn<API.Cat_SegmentReplication_Response>,
    ): Transport.TransportRequestCallback;
    segmentReplication(
      params: API.Cat_SegmentReplication_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Cat_SegmentReplication_Response>,
    ): Transport.TransportRequestCallback;
    segments(
      params?: API.Cat_Segments_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Cat_Segments_Response>;
    segments(
      callback: OpenSearchAPI.callbackFn<API.Cat_Segments_Response>,
    ): Transport.TransportRequestCallback;
    segments(
      params: API.Cat_Segments_Request,
      callback: OpenSearchAPI.callbackFn<API.Cat_Segments_Response>,
    ): Transport.TransportRequestCallback;
    segments(
      params: API.Cat_Segments_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Cat_Segments_Response>,
    ): Transport.TransportRequestCallback;
    shards(
      params?: API.Cat_Shards_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Cat_Shards_Response>;
    shards(
      callback: OpenSearchAPI.callbackFn<API.Cat_Shards_Response>,
    ): Transport.TransportRequestCallback;
    shards(
      params: API.Cat_Shards_Request,
      callback: OpenSearchAPI.callbackFn<API.Cat_Shards_Response>,
    ): Transport.TransportRequestCallback;
    shards(
      params: API.Cat_Shards_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Cat_Shards_Response>,
    ): Transport.TransportRequestCallback;
    snapshots(
      params?: API.Cat_Snapshots_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Cat_Snapshots_Response>;
    snapshots(
      callback: OpenSearchAPI.callbackFn<API.Cat_Snapshots_Response>,
    ): Transport.TransportRequestCallback;
    snapshots(
      params: API.Cat_Snapshots_Request,
      callback: OpenSearchAPI.callbackFn<API.Cat_Snapshots_Response>,
    ): Transport.TransportRequestCallback;
    snapshots(
      params: API.Cat_Snapshots_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Cat_Snapshots_Response>,
    ): Transport.TransportRequestCallback;
    tasks(
      params?: API.Cat_Tasks_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Cat_Tasks_Response>;
    tasks(
      callback: OpenSearchAPI.callbackFn<API.Cat_Tasks_Response>,
    ): Transport.TransportRequestCallback;
    tasks(
      params: API.Cat_Tasks_Request,
      callback: OpenSearchAPI.callbackFn<API.Cat_Tasks_Response>,
    ): Transport.TransportRequestCallback;
    tasks(
      params: API.Cat_Tasks_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Cat_Tasks_Response>,
    ): Transport.TransportRequestCallback;
    templates(
      params?: API.Cat_Templates_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Cat_Templates_Response>;
    templates(
      callback: OpenSearchAPI.callbackFn<API.Cat_Templates_Response>,
    ): Transport.TransportRequestCallback;
    templates(
      params: API.Cat_Templates_Request,
      callback: OpenSearchAPI.callbackFn<API.Cat_Templates_Response>,
    ): Transport.TransportRequestCallback;
    templates(
      params: API.Cat_Templates_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Cat_Templates_Response>,
    ): Transport.TransportRequestCallback;
    threadPool(
      params?: API.Cat_ThreadPool_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Cat_ThreadPool_Response>;
    threadPool(
      callback: OpenSearchAPI.callbackFn<API.Cat_ThreadPool_Response>,
    ): Transport.TransportRequestCallback;
    threadPool(
      params: API.Cat_ThreadPool_Request,
      callback: OpenSearchAPI.callbackFn<API.Cat_ThreadPool_Response>,
    ): Transport.TransportRequestCallback;
    threadPool(
      params: API.Cat_ThreadPool_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Cat_ThreadPool_Response>,
    ): Transport.TransportRequestCallback;
  };

  cluster: {
    allocationExplain(
      params?: API.Cluster_AllocationExplain_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Cluster_AllocationExplain_Response>;
    allocationExplain(
      callback: OpenSearchAPI.callbackFn<API.Cluster_AllocationExplain_Response>,
    ): Transport.TransportRequestCallback;
    allocationExplain(
      params: API.Cluster_AllocationExplain_Request,
      callback: OpenSearchAPI.callbackFn<API.Cluster_AllocationExplain_Response>,
    ): Transport.TransportRequestCallback;
    allocationExplain(
      params: API.Cluster_AllocationExplain_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Cluster_AllocationExplain_Response>,
    ): Transport.TransportRequestCallback;
    deleteDecommissionAwareness(
      params?: API.Cluster_DeleteDecommissionAwareness_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Cluster_DeleteDecommissionAwareness_Response>;
    deleteDecommissionAwareness(
      callback: OpenSearchAPI.callbackFn<API.Cluster_DeleteDecommissionAwareness_Response>,
    ): Transport.TransportRequestCallback;
    deleteDecommissionAwareness(
      params: API.Cluster_DeleteDecommissionAwareness_Request,
      callback: OpenSearchAPI.callbackFn<API.Cluster_DeleteDecommissionAwareness_Response>,
    ): Transport.TransportRequestCallback;
    deleteDecommissionAwareness(
      params: API.Cluster_DeleteDecommissionAwareness_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Cluster_DeleteDecommissionAwareness_Response>,
    ): Transport.TransportRequestCallback;
    getDecommissionAwareness(
      params: API.Cluster_GetDecommissionAwareness_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Cluster_GetDecommissionAwareness_Response>;
    getDecommissionAwareness(
      params: API.Cluster_GetDecommissionAwareness_Request,
      callback: OpenSearchAPI.callbackFn<API.Cluster_GetDecommissionAwareness_Response>,
    ): Transport.TransportRequestCallback;
    getDecommissionAwareness(
      params: API.Cluster_GetDecommissionAwareness_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Cluster_GetDecommissionAwareness_Response>,
    ): Transport.TransportRequestCallback;
    putDecommissionAwareness(
      params: API.Cluster_PutDecommissionAwareness_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Cluster_PutDecommissionAwareness_Response>;
    putDecommissionAwareness(
      params: API.Cluster_PutDecommissionAwareness_Request,
      callback: OpenSearchAPI.callbackFn<API.Cluster_PutDecommissionAwareness_Response>,
    ): Transport.TransportRequestCallback;
    putDecommissionAwareness(
      params: API.Cluster_PutDecommissionAwareness_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Cluster_PutDecommissionAwareness_Response>,
    ): Transport.TransportRequestCallback;
    health(
      params?: API.Cluster_Health_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Cluster_Health_Response>;
    health(
      callback: OpenSearchAPI.callbackFn<API.Cluster_Health_Response>,
    ): Transport.TransportRequestCallback;
    health(
      params: API.Cluster_Health_Request,
      callback: OpenSearchAPI.callbackFn<API.Cluster_Health_Response>,
    ): Transport.TransportRequestCallback;
    health(
      params: API.Cluster_Health_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Cluster_Health_Response>,
    ): Transport.TransportRequestCallback;
    pendingTasks(
      params?: API.Cluster_PendingTasks_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Cluster_PendingTasks_Response>;
    pendingTasks(
      callback: OpenSearchAPI.callbackFn<API.Cluster_PendingTasks_Response>,
    ): Transport.TransportRequestCallback;
    pendingTasks(
      params: API.Cluster_PendingTasks_Request,
      callback: OpenSearchAPI.callbackFn<API.Cluster_PendingTasks_Response>,
    ): Transport.TransportRequestCallback;
    pendingTasks(
      params: API.Cluster_PendingTasks_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Cluster_PendingTasks_Response>,
    ): Transport.TransportRequestCallback;
    reroute(
      params?: API.Cluster_Reroute_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Cluster_Reroute_Response>;
    reroute(
      callback: OpenSearchAPI.callbackFn<API.Cluster_Reroute_Response>,
    ): Transport.TransportRequestCallback;
    reroute(
      params: API.Cluster_Reroute_Request,
      callback: OpenSearchAPI.callbackFn<API.Cluster_Reroute_Response>,
    ): Transport.TransportRequestCallback;
    reroute(
      params: API.Cluster_Reroute_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Cluster_Reroute_Response>,
    ): Transport.TransportRequestCallback;
    getWeightedRouting(
      params: API.Cluster_GetWeightedRouting_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Cluster_GetWeightedRouting_Response>;
    getWeightedRouting(
      params: API.Cluster_GetWeightedRouting_Request,
      callback: OpenSearchAPI.callbackFn<API.Cluster_GetWeightedRouting_Response>,
    ): Transport.TransportRequestCallback;
    getWeightedRouting(
      params: API.Cluster_GetWeightedRouting_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Cluster_GetWeightedRouting_Response>,
    ): Transport.TransportRequestCallback;
    putWeightedRouting(
      params: API.Cluster_PutWeightedRouting_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Cluster_PutWeightedRouting_Response>;
    putWeightedRouting(
      params: API.Cluster_PutWeightedRouting_Request,
      callback: OpenSearchAPI.callbackFn<API.Cluster_PutWeightedRouting_Response>,
    ): Transport.TransportRequestCallback;
    putWeightedRouting(
      params: API.Cluster_PutWeightedRouting_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Cluster_PutWeightedRouting_Response>,
    ): Transport.TransportRequestCallback;
    deleteWeightedRouting(
      params?: API.Cluster_DeleteWeightedRouting_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Cluster_DeleteWeightedRouting_Response>;
    deleteWeightedRouting(
      callback: OpenSearchAPI.callbackFn<API.Cluster_DeleteWeightedRouting_Response>,
    ): Transport.TransportRequestCallback;
    deleteWeightedRouting(
      params: API.Cluster_DeleteWeightedRouting_Request,
      callback: OpenSearchAPI.callbackFn<API.Cluster_DeleteWeightedRouting_Response>,
    ): Transport.TransportRequestCallback;
    deleteWeightedRouting(
      params: API.Cluster_DeleteWeightedRouting_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Cluster_DeleteWeightedRouting_Response>,
    ): Transport.TransportRequestCallback;
    getSettings(
      params?: API.Cluster_GetSettings_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Cluster_GetSettings_Response>;
    getSettings(
      callback: OpenSearchAPI.callbackFn<API.Cluster_GetSettings_Response>,
    ): Transport.TransportRequestCallback;
    getSettings(
      params: API.Cluster_GetSettings_Request,
      callback: OpenSearchAPI.callbackFn<API.Cluster_GetSettings_Response>,
    ): Transport.TransportRequestCallback;
    getSettings(
      params: API.Cluster_GetSettings_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Cluster_GetSettings_Response>,
    ): Transport.TransportRequestCallback;
    putSettings(
      params: API.Cluster_PutSettings_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Cluster_PutSettings_Response>;
    putSettings(
      params: API.Cluster_PutSettings_Request,
      callback: OpenSearchAPI.callbackFn<API.Cluster_PutSettings_Response>,
    ): Transport.TransportRequestCallback;
    putSettings(
      params: API.Cluster_PutSettings_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Cluster_PutSettings_Response>,
    ): Transport.TransportRequestCallback;
    state(
      params?: API.Cluster_State_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Cluster_State_Response>;
    state(
      callback: OpenSearchAPI.callbackFn<API.Cluster_State_Response>,
    ): Transport.TransportRequestCallback;
    state(
      params: API.Cluster_State_Request,
      callback: OpenSearchAPI.callbackFn<API.Cluster_State_Response>,
    ): Transport.TransportRequestCallback;
    state(
      params: API.Cluster_State_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Cluster_State_Response>,
    ): Transport.TransportRequestCallback;
    stats(
      params?: API.Cluster_Stats_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Cluster_Stats_Response>;
    stats(
      callback: OpenSearchAPI.callbackFn<API.Cluster_Stats_Response>,
    ): Transport.TransportRequestCallback;
    stats(
      params: API.Cluster_Stats_Request,
      callback: OpenSearchAPI.callbackFn<API.Cluster_Stats_Response>,
    ): Transport.TransportRequestCallback;
    stats(
      params: API.Cluster_Stats_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Cluster_Stats_Response>,
    ): Transport.TransportRequestCallback;
    deleteVotingConfigExclusions(
      params?: API.Cluster_DeleteVotingConfigExclusions_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Cluster_DeleteVotingConfigExclusions_Response>;
    deleteVotingConfigExclusions(
      callback: OpenSearchAPI.callbackFn<API.Cluster_DeleteVotingConfigExclusions_Response>,
    ): Transport.TransportRequestCallback;
    deleteVotingConfigExclusions(
      params: API.Cluster_DeleteVotingConfigExclusions_Request,
      callback: OpenSearchAPI.callbackFn<API.Cluster_DeleteVotingConfigExclusions_Response>,
    ): Transport.TransportRequestCallback;
    deleteVotingConfigExclusions(
      params: API.Cluster_DeleteVotingConfigExclusions_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Cluster_DeleteVotingConfigExclusions_Response>,
    ): Transport.TransportRequestCallback;
    postVotingConfigExclusions(
      params?: API.Cluster_PostVotingConfigExclusions_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Cluster_PostVotingConfigExclusions_Response>;
    postVotingConfigExclusions(
      callback: OpenSearchAPI.callbackFn<API.Cluster_PostVotingConfigExclusions_Response>,
    ): Transport.TransportRequestCallback;
    postVotingConfigExclusions(
      params: API.Cluster_PostVotingConfigExclusions_Request,
      callback: OpenSearchAPI.callbackFn<API.Cluster_PostVotingConfigExclusions_Response>,
    ): Transport.TransportRequestCallback;
    postVotingConfigExclusions(
      params: API.Cluster_PostVotingConfigExclusions_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Cluster_PostVotingConfigExclusions_Response>,
    ): Transport.TransportRequestCallback;
    getComponentTemplate(
      params?: API.Cluster_GetComponentTemplate_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Cluster_GetComponentTemplate_Response>;
    getComponentTemplate(
      callback: OpenSearchAPI.callbackFn<API.Cluster_GetComponentTemplate_Response>,
    ): Transport.TransportRequestCallback;
    getComponentTemplate(
      params: API.Cluster_GetComponentTemplate_Request,
      callback: OpenSearchAPI.callbackFn<API.Cluster_GetComponentTemplate_Response>,
    ): Transport.TransportRequestCallback;
    getComponentTemplate(
      params: API.Cluster_GetComponentTemplate_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Cluster_GetComponentTemplate_Response>,
    ): Transport.TransportRequestCallback;
    deleteComponentTemplate(
      params: API.Cluster_DeleteComponentTemplate_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Cluster_DeleteComponentTemplate_Response>;
    deleteComponentTemplate(
      params: API.Cluster_DeleteComponentTemplate_Request,
      callback: OpenSearchAPI.callbackFn<API.Cluster_DeleteComponentTemplate_Response>,
    ): Transport.TransportRequestCallback;
    deleteComponentTemplate(
      params: API.Cluster_DeleteComponentTemplate_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Cluster_DeleteComponentTemplate_Response>,
    ): Transport.TransportRequestCallback;
    existsComponentTemplate(
      params: API.Cluster_ExistsComponentTemplate_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Cluster_ExistsComponentTemplate_Response>;
    existsComponentTemplate(
      params: API.Cluster_ExistsComponentTemplate_Request,
      callback: OpenSearchAPI.callbackFn<API.Cluster_ExistsComponentTemplate_Response>,
    ): Transport.TransportRequestCallback;
    existsComponentTemplate(
      params: API.Cluster_ExistsComponentTemplate_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Cluster_ExistsComponentTemplate_Response>,
    ): Transport.TransportRequestCallback;
    putComponentTemplate(
      params: API.Cluster_PutComponentTemplate_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Cluster_PutComponentTemplate_Response>;
    putComponentTemplate(
      params: API.Cluster_PutComponentTemplate_Request,
      callback: OpenSearchAPI.callbackFn<API.Cluster_PutComponentTemplate_Response>,
    ): Transport.TransportRequestCallback;
    putComponentTemplate(
      params: API.Cluster_PutComponentTemplate_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Cluster_PutComponentTemplate_Response>,
    ): Transport.TransportRequestCallback;
    remoteInfo(
      params?: API.Cluster_RemoteInfo_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Cluster_RemoteInfo_Response>;
    remoteInfo(
      callback: OpenSearchAPI.callbackFn<API.Cluster_RemoteInfo_Response>,
    ): Transport.TransportRequestCallback;
    remoteInfo(
      params: API.Cluster_RemoteInfo_Request,
      callback: OpenSearchAPI.callbackFn<API.Cluster_RemoteInfo_Response>,
    ): Transport.TransportRequestCallback;
    remoteInfo(
      params: API.Cluster_RemoteInfo_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Cluster_RemoteInfo_Response>,
    ): Transport.TransportRequestCallback;
  };

  danglingIndices: {
    listDanglingIndices(
      params?: API.DanglingIndices_ListDanglingIndices_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.DanglingIndices_ListDanglingIndices_Response>;
    listDanglingIndices(
      callback: OpenSearchAPI.callbackFn<API.DanglingIndices_ListDanglingIndices_Response>,
    ): Transport.TransportRequestCallback;
    listDanglingIndices(
      params: API.DanglingIndices_ListDanglingIndices_Request,
      callback: OpenSearchAPI.callbackFn<API.DanglingIndices_ListDanglingIndices_Response>,
    ): Transport.TransportRequestCallback;
    listDanglingIndices(
      params: API.DanglingIndices_ListDanglingIndices_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.DanglingIndices_ListDanglingIndices_Response>,
    ): Transport.TransportRequestCallback;
    deleteDanglingIndex(
      params: API.DanglingIndices_DeleteDanglingIndex_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.DanglingIndices_DeleteDanglingIndex_Response>;
    deleteDanglingIndex(
      params: API.DanglingIndices_DeleteDanglingIndex_Request,
      callback: OpenSearchAPI.callbackFn<API.DanglingIndices_DeleteDanglingIndex_Response>,
    ): Transport.TransportRequestCallback;
    deleteDanglingIndex(
      params: API.DanglingIndices_DeleteDanglingIndex_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.DanglingIndices_DeleteDanglingIndex_Response>,
    ): Transport.TransportRequestCallback;
    importDanglingIndex(
      params: API.DanglingIndices_ImportDanglingIndex_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.DanglingIndices_ImportDanglingIndex_Response>;
    importDanglingIndex(
      params: API.DanglingIndices_ImportDanglingIndex_Request,
      callback: OpenSearchAPI.callbackFn<API.DanglingIndices_ImportDanglingIndex_Response>,
    ): Transport.TransportRequestCallback;
    importDanglingIndex(
      params: API.DanglingIndices_ImportDanglingIndex_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.DanglingIndices_ImportDanglingIndex_Response>,
    ): Transport.TransportRequestCallback;
  };

  flowFramework: {
    create(
      params?: API.FlowFramework_Create_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.FlowFramework_Create_Response>;
    create(
      callback: OpenSearchAPI.callbackFn<API.FlowFramework_Create_Response>,
    ): Transport.TransportRequestCallback;
    create(
      params: API.FlowFramework_Create_Request,
      callback: OpenSearchAPI.callbackFn<API.FlowFramework_Create_Response>,
    ): Transport.TransportRequestCallback;
    create(
      params: API.FlowFramework_Create_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.FlowFramework_Create_Response>,
    ): Transport.TransportRequestCallback;
    search(
      params: API.FlowFramework_Search_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.FlowFramework_Search_Response>;
    search(
      params: API.FlowFramework_Search_Request,
      callback: OpenSearchAPI.callbackFn<API.FlowFramework_Search_Response>,
    ): Transport.TransportRequestCallback;
    search(
      params: API.FlowFramework_Search_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.FlowFramework_Search_Response>,
    ): Transport.TransportRequestCallback;
    getSteps(
      params?: API.FlowFramework_GetSteps_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.FlowFramework_GetSteps_Response>;
    getSteps(
      callback: OpenSearchAPI.callbackFn<API.FlowFramework_GetSteps_Response>,
    ): Transport.TransportRequestCallback;
    getSteps(
      params: API.FlowFramework_GetSteps_Request,
      callback: OpenSearchAPI.callbackFn<API.FlowFramework_GetSteps_Response>,
    ): Transport.TransportRequestCallback;
    getSteps(
      params: API.FlowFramework_GetSteps_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.FlowFramework_GetSteps_Response>,
    ): Transport.TransportRequestCallback;
    delete(
      params: API.FlowFramework_Delete_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.FlowFramework_Delete_Response>;
    delete(
      params: API.FlowFramework_Delete_Request,
      callback: OpenSearchAPI.callbackFn<API.FlowFramework_Delete_Response>,
    ): Transport.TransportRequestCallback;
    delete(
      params: API.FlowFramework_Delete_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.FlowFramework_Delete_Response>,
    ): Transport.TransportRequestCallback;
    get(
      params: API.FlowFramework_Get_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.FlowFramework_Get_Response>;
    get(
      params: API.FlowFramework_Get_Request,
      callback: OpenSearchAPI.callbackFn<API.FlowFramework_Get_Response>,
    ): Transport.TransportRequestCallback;
    get(
      params: API.FlowFramework_Get_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.FlowFramework_Get_Response>,
    ): Transport.TransportRequestCallback;
    update(
      params: API.FlowFramework_Update_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.FlowFramework_Update_Response>;
    update(
      params: API.FlowFramework_Update_Request,
      callback: OpenSearchAPI.callbackFn<API.FlowFramework_Update_Response>,
    ): Transport.TransportRequestCallback;
    update(
      params: API.FlowFramework_Update_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.FlowFramework_Update_Response>,
    ): Transport.TransportRequestCallback;
    deprovision(
      params: API.FlowFramework_Deprovision_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.FlowFramework_Deprovision_Response>;
    deprovision(
      params: API.FlowFramework_Deprovision_Request,
      callback: OpenSearchAPI.callbackFn<API.FlowFramework_Deprovision_Response>,
    ): Transport.TransportRequestCallback;
    deprovision(
      params: API.FlowFramework_Deprovision_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.FlowFramework_Deprovision_Response>,
    ): Transport.TransportRequestCallback;
    provision(
      params: API.FlowFramework_Provision_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.FlowFramework_Provision_Response>;
    provision(
      params: API.FlowFramework_Provision_Request,
      callback: OpenSearchAPI.callbackFn<API.FlowFramework_Provision_Response>,
    ): Transport.TransportRequestCallback;
    provision(
      params: API.FlowFramework_Provision_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.FlowFramework_Provision_Response>,
    ): Transport.TransportRequestCallback;
    getStatus(
      params: API.FlowFramework_GetStatus_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.FlowFramework_GetStatus_Response>;
    getStatus(
      params: API.FlowFramework_GetStatus_Request,
      callback: OpenSearchAPI.callbackFn<API.FlowFramework_GetStatus_Response>,
    ): Transport.TransportRequestCallback;
    getStatus(
      params: API.FlowFramework_GetStatus_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.FlowFramework_GetStatus_Response>,
    ): Transport.TransportRequestCallback;
    searchState(
      params: API.FlowFramework_SearchState_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.FlowFramework_SearchState_Response>;
    searchState(
      params: API.FlowFramework_SearchState_Request,
      callback: OpenSearchAPI.callbackFn<API.FlowFramework_SearchState_Response>,
    ): Transport.TransportRequestCallback;
    searchState(
      params: API.FlowFramework_SearchState_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.FlowFramework_SearchState_Response>,
    ): Transport.TransportRequestCallback;
  };

  geospatial: {
    getUploadStats(
      params?: API.Geospatial_GetUploadStats_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Geospatial_GetUploadStats_Response>;
    getUploadStats(
      callback: OpenSearchAPI.callbackFn<API.Geospatial_GetUploadStats_Response>,
    ): Transport.TransportRequestCallback;
    getUploadStats(
      params: API.Geospatial_GetUploadStats_Request,
      callback: OpenSearchAPI.callbackFn<API.Geospatial_GetUploadStats_Response>,
    ): Transport.TransportRequestCallback;
    getUploadStats(
      params: API.Geospatial_GetUploadStats_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Geospatial_GetUploadStats_Response>,
    ): Transport.TransportRequestCallback;
    geojsonUploadPost(
      params: API.Geospatial_GeojsonUploadPost_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Geospatial_GeojsonUploadPost_Response>;
    geojsonUploadPost(
      params: API.Geospatial_GeojsonUploadPost_Request,
      callback: OpenSearchAPI.callbackFn<API.Geospatial_GeojsonUploadPost_Response>,
    ): Transport.TransportRequestCallback;
    geojsonUploadPost(
      params: API.Geospatial_GeojsonUploadPost_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Geospatial_GeojsonUploadPost_Response>,
    ): Transport.TransportRequestCallback;
    geojsonUploadPut(
      params: API.Geospatial_GeojsonUploadPut_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Geospatial_GeojsonUploadPut_Response>;
    geojsonUploadPut(
      params: API.Geospatial_GeojsonUploadPut_Request,
      callback: OpenSearchAPI.callbackFn<API.Geospatial_GeojsonUploadPut_Response>,
    ): Transport.TransportRequestCallback;
    geojsonUploadPut(
      params: API.Geospatial_GeojsonUploadPut_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Geospatial_GeojsonUploadPut_Response>,
    ): Transport.TransportRequestCallback;
    getIp2GeoDatasource(
      params?: API.Geospatial_GetIp2GeoDatasource_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Geospatial_GetIp2GeoDatasource_Response>;
    getIp2GeoDatasource(
      callback: OpenSearchAPI.callbackFn<API.Geospatial_GetIp2GeoDatasource_Response>,
    ): Transport.TransportRequestCallback;
    getIp2GeoDatasource(
      params: API.Geospatial_GetIp2GeoDatasource_Request,
      callback: OpenSearchAPI.callbackFn<API.Geospatial_GetIp2GeoDatasource_Response>,
    ): Transport.TransportRequestCallback;
    getIp2GeoDatasource(
      params: API.Geospatial_GetIp2GeoDatasource_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Geospatial_GetIp2GeoDatasource_Response>,
    ): Transport.TransportRequestCallback;
    deleteIp2GeoDatasource(
      params: API.Geospatial_DeleteIp2GeoDatasource_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Geospatial_DeleteIp2GeoDatasource_Response>;
    deleteIp2GeoDatasource(
      params: API.Geospatial_DeleteIp2GeoDatasource_Request,
      callback: OpenSearchAPI.callbackFn<API.Geospatial_DeleteIp2GeoDatasource_Response>,
    ): Transport.TransportRequestCallback;
    deleteIp2GeoDatasource(
      params: API.Geospatial_DeleteIp2GeoDatasource_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Geospatial_DeleteIp2GeoDatasource_Response>,
    ): Transport.TransportRequestCallback;
    putIp2GeoDatasource(
      params: API.Geospatial_PutIp2GeoDatasource_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Geospatial_PutIp2GeoDatasource_Response>;
    putIp2GeoDatasource(
      params: API.Geospatial_PutIp2GeoDatasource_Request,
      callback: OpenSearchAPI.callbackFn<API.Geospatial_PutIp2GeoDatasource_Response>,
    ): Transport.TransportRequestCallback;
    putIp2GeoDatasource(
      params: API.Geospatial_PutIp2GeoDatasource_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Geospatial_PutIp2GeoDatasource_Response>,
    ): Transport.TransportRequestCallback;
    putIp2GeoDatasourceSettings(
      params: API.Geospatial_PutIp2GeoDatasourceSettings_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Geospatial_PutIp2GeoDatasourceSettings_Response>;
    putIp2GeoDatasourceSettings(
      params: API.Geospatial_PutIp2GeoDatasourceSettings_Request,
      callback: OpenSearchAPI.callbackFn<API.Geospatial_PutIp2GeoDatasourceSettings_Response>,
    ): Transport.TransportRequestCallback;
    putIp2GeoDatasourceSettings(
      params: API.Geospatial_PutIp2GeoDatasourceSettings_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Geospatial_PutIp2GeoDatasourceSettings_Response>,
    ): Transport.TransportRequestCallback;
  };

  indices: {
    getAlias(
      params?: API.Indices_GetAlias_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Indices_GetAlias_Response>;
    getAlias(
      callback: OpenSearchAPI.callbackFn<API.Indices_GetAlias_Response>,
    ): Transport.TransportRequestCallback;
    getAlias(
      params: API.Indices_GetAlias_Request,
      callback: OpenSearchAPI.callbackFn<API.Indices_GetAlias_Response>,
    ): Transport.TransportRequestCallback;
    getAlias(
      params: API.Indices_GetAlias_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Indices_GetAlias_Response>,
    ): Transport.TransportRequestCallback;
    putAlias(
      params?: API.Indices_PutAlias_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Indices_PutAlias_Response>;
    putAlias(
      callback: OpenSearchAPI.callbackFn<API.Indices_PutAlias_Response>,
    ): Transport.TransportRequestCallback;
    putAlias(
      params: API.Indices_PutAlias_Request,
      callback: OpenSearchAPI.callbackFn<API.Indices_PutAlias_Response>,
    ): Transport.TransportRequestCallback;
    putAlias(
      params: API.Indices_PutAlias_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Indices_PutAlias_Response>,
    ): Transport.TransportRequestCallback;
    existsAlias(
      params: API.Indices_ExistsAlias_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Indices_ExistsAlias_Response>;
    existsAlias(
      params: API.Indices_ExistsAlias_Request,
      callback: OpenSearchAPI.callbackFn<API.Indices_ExistsAlias_Response>,
    ): Transport.TransportRequestCallback;
    existsAlias(
      params: API.Indices_ExistsAlias_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Indices_ExistsAlias_Response>,
    ): Transport.TransportRequestCallback;
    updateAliases(
      params: API.Indices_UpdateAliases_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Indices_UpdateAliases_Response>;
    updateAliases(
      params: API.Indices_UpdateAliases_Request,
      callback: OpenSearchAPI.callbackFn<API.Indices_UpdateAliases_Response>,
    ): Transport.TransportRequestCallback;
    updateAliases(
      params: API.Indices_UpdateAliases_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Indices_UpdateAliases_Response>,
    ): Transport.TransportRequestCallback;
    analyze(
      params?: API.Indices_Analyze_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Indices_Analyze_Response>;
    analyze(
      callback: OpenSearchAPI.callbackFn<API.Indices_Analyze_Response>,
    ): Transport.TransportRequestCallback;
    analyze(
      params: API.Indices_Analyze_Request,
      callback: OpenSearchAPI.callbackFn<API.Indices_Analyze_Response>,
    ): Transport.TransportRequestCallback;
    analyze(
      params: API.Indices_Analyze_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Indices_Analyze_Response>,
    ): Transport.TransportRequestCallback;
    clearCache(
      params?: API.Indices_ClearCache_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Indices_ClearCache_Response>;
    clearCache(
      callback: OpenSearchAPI.callbackFn<API.Indices_ClearCache_Response>,
    ): Transport.TransportRequestCallback;
    clearCache(
      params: API.Indices_ClearCache_Request,
      callback: OpenSearchAPI.callbackFn<API.Indices_ClearCache_Response>,
    ): Transport.TransportRequestCallback;
    clearCache(
      params: API.Indices_ClearCache_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Indices_ClearCache_Response>,
    ): Transport.TransportRequestCallback;
    getDataStream(
      params?: API.Indices_GetDataStream_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Indices_GetDataStream_Response>;
    getDataStream(
      callback: OpenSearchAPI.callbackFn<API.Indices_GetDataStream_Response>,
    ): Transport.TransportRequestCallback;
    getDataStream(
      params: API.Indices_GetDataStream_Request,
      callback: OpenSearchAPI.callbackFn<API.Indices_GetDataStream_Response>,
    ): Transport.TransportRequestCallback;
    getDataStream(
      params: API.Indices_GetDataStream_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Indices_GetDataStream_Response>,
    ): Transport.TransportRequestCallback;
    modifyDataStream(
      params: API.Indices_ModifyDataStream_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Indices_ModifyDataStream_Response>;
    modifyDataStream(
      params: API.Indices_ModifyDataStream_Request,
      callback: OpenSearchAPI.callbackFn<API.Indices_ModifyDataStream_Response>,
    ): Transport.TransportRequestCallback;
    modifyDataStream(
      params: API.Indices_ModifyDataStream_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Indices_ModifyDataStream_Response>,
    ): Transport.TransportRequestCallback;
    dataStreamsStats(
      params?: API.Indices_DataStreamsStats_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Indices_DataStreamsStats_Response>;
    dataStreamsStats(
      callback: OpenSearchAPI.callbackFn<API.Indices_DataStreamsStats_Response>,
    ): Transport.TransportRequestCallback;
    dataStreamsStats(
      params: API.Indices_DataStreamsStats_Request,
      callback: OpenSearchAPI.callbackFn<API.Indices_DataStreamsStats_Response>,
    ): Transport.TransportRequestCallback;
    dataStreamsStats(
      params: API.Indices_DataStreamsStats_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Indices_DataStreamsStats_Response>,
    ): Transport.TransportRequestCallback;
    deleteDataStream(
      params: API.Indices_DeleteDataStream_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Indices_DeleteDataStream_Response>;
    deleteDataStream(
      params: API.Indices_DeleteDataStream_Request,
      callback: OpenSearchAPI.callbackFn<API.Indices_DeleteDataStream_Response>,
    ): Transport.TransportRequestCallback;
    deleteDataStream(
      params: API.Indices_DeleteDataStream_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Indices_DeleteDataStream_Response>,
    ): Transport.TransportRequestCallback;
    createDataStream(
      params: API.Indices_CreateDataStream_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Indices_CreateDataStream_Response>;
    createDataStream(
      params: API.Indices_CreateDataStream_Request,
      callback: OpenSearchAPI.callbackFn<API.Indices_CreateDataStream_Response>,
    ): Transport.TransportRequestCallback;
    createDataStream(
      params: API.Indices_CreateDataStream_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Indices_CreateDataStream_Response>,
    ): Transport.TransportRequestCallback;
    flush(
      params?: API.Indices_Flush_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Indices_Flush_Response>;
    flush(
      callback: OpenSearchAPI.callbackFn<API.Indices_Flush_Response>,
    ): Transport.TransportRequestCallback;
    flush(
      params: API.Indices_Flush_Request,
      callback: OpenSearchAPI.callbackFn<API.Indices_Flush_Response>,
    ): Transport.TransportRequestCallback;
    flush(
      params: API.Indices_Flush_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Indices_Flush_Response>,
    ): Transport.TransportRequestCallback;
    forcemerge(
      params?: API.Indices_Forcemerge_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Indices_Forcemerge_Response>;
    forcemerge(
      callback: OpenSearchAPI.callbackFn<API.Indices_Forcemerge_Response>,
    ): Transport.TransportRequestCallback;
    forcemerge(
      params: API.Indices_Forcemerge_Request,
      callback: OpenSearchAPI.callbackFn<API.Indices_Forcemerge_Response>,
    ): Transport.TransportRequestCallback;
    forcemerge(
      params: API.Indices_Forcemerge_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Indices_Forcemerge_Response>,
    ): Transport.TransportRequestCallback;
    getIndexTemplate(
      params?: API.Indices_GetIndexTemplate_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Indices_GetIndexTemplate_Response>;
    getIndexTemplate(
      callback: OpenSearchAPI.callbackFn<API.Indices_GetIndexTemplate_Response>,
    ): Transport.TransportRequestCallback;
    getIndexTemplate(
      params: API.Indices_GetIndexTemplate_Request,
      callback: OpenSearchAPI.callbackFn<API.Indices_GetIndexTemplate_Response>,
    ): Transport.TransportRequestCallback;
    getIndexTemplate(
      params: API.Indices_GetIndexTemplate_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Indices_GetIndexTemplate_Response>,
    ): Transport.TransportRequestCallback;
    simulateTemplate(
      params?: API.Indices_SimulateTemplate_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Indices_SimulateTemplate_Response>;
    simulateTemplate(
      callback: OpenSearchAPI.callbackFn<API.Indices_SimulateTemplate_Response>,
    ): Transport.TransportRequestCallback;
    simulateTemplate(
      params: API.Indices_SimulateTemplate_Request,
      callback: OpenSearchAPI.callbackFn<API.Indices_SimulateTemplate_Response>,
    ): Transport.TransportRequestCallback;
    simulateTemplate(
      params: API.Indices_SimulateTemplate_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Indices_SimulateTemplate_Response>,
    ): Transport.TransportRequestCallback;
    simulateIndexTemplate(
      params: API.Indices_SimulateIndexTemplate_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Indices_SimulateIndexTemplate_Response>;
    simulateIndexTemplate(
      params: API.Indices_SimulateIndexTemplate_Request,
      callback: OpenSearchAPI.callbackFn<API.Indices_SimulateIndexTemplate_Response>,
    ): Transport.TransportRequestCallback;
    simulateIndexTemplate(
      params: API.Indices_SimulateIndexTemplate_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Indices_SimulateIndexTemplate_Response>,
    ): Transport.TransportRequestCallback;
    deleteIndexTemplate(
      params: API.Indices_DeleteIndexTemplate_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Indices_DeleteIndexTemplate_Response>;
    deleteIndexTemplate(
      params: API.Indices_DeleteIndexTemplate_Request,
      callback: OpenSearchAPI.callbackFn<API.Indices_DeleteIndexTemplate_Response>,
    ): Transport.TransportRequestCallback;
    deleteIndexTemplate(
      params: API.Indices_DeleteIndexTemplate_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Indices_DeleteIndexTemplate_Response>,
    ): Transport.TransportRequestCallback;
    existsIndexTemplate(
      params: API.Indices_ExistsIndexTemplate_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Indices_ExistsIndexTemplate_Response>;
    existsIndexTemplate(
      params: API.Indices_ExistsIndexTemplate_Request,
      callback: OpenSearchAPI.callbackFn<API.Indices_ExistsIndexTemplate_Response>,
    ): Transport.TransportRequestCallback;
    existsIndexTemplate(
      params: API.Indices_ExistsIndexTemplate_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Indices_ExistsIndexTemplate_Response>,
    ): Transport.TransportRequestCallback;
    putIndexTemplate(
      params: API.Indices_PutIndexTemplate_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Indices_PutIndexTemplate_Response>;
    putIndexTemplate(
      params: API.Indices_PutIndexTemplate_Request,
      callback: OpenSearchAPI.callbackFn<API.Indices_PutIndexTemplate_Response>,
    ): Transport.TransportRequestCallback;
    putIndexTemplate(
      params: API.Indices_PutIndexTemplate_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Indices_PutIndexTemplate_Response>,
    ): Transport.TransportRequestCallback;
    getMapping(
      params?: API.Indices_GetMapping_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Indices_GetMapping_Response>;
    getMapping(
      callback: OpenSearchAPI.callbackFn<API.Indices_GetMapping_Response>,
    ): Transport.TransportRequestCallback;
    getMapping(
      params: API.Indices_GetMapping_Request,
      callback: OpenSearchAPI.callbackFn<API.Indices_GetMapping_Response>,
    ): Transport.TransportRequestCallback;
    getMapping(
      params: API.Indices_GetMapping_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Indices_GetMapping_Response>,
    ): Transport.TransportRequestCallback;
    getFieldMapping(
      params: API.Indices_GetFieldMapping_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Indices_GetFieldMapping_Response>;
    getFieldMapping(
      params: API.Indices_GetFieldMapping_Request,
      callback: OpenSearchAPI.callbackFn<API.Indices_GetFieldMapping_Response>,
    ): Transport.TransportRequestCallback;
    getFieldMapping(
      params: API.Indices_GetFieldMapping_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Indices_GetFieldMapping_Response>,
    ): Transport.TransportRequestCallback;
    recovery(
      params?: API.Indices_Recovery_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Indices_Recovery_Response>;
    recovery(
      callback: OpenSearchAPI.callbackFn<API.Indices_Recovery_Response>,
    ): Transport.TransportRequestCallback;
    recovery(
      params: API.Indices_Recovery_Request,
      callback: OpenSearchAPI.callbackFn<API.Indices_Recovery_Response>,
    ): Transport.TransportRequestCallback;
    recovery(
      params: API.Indices_Recovery_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Indices_Recovery_Response>,
    ): Transport.TransportRequestCallback;
    refresh(
      params?: API.Indices_Refresh_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Indices_Refresh_Response>;
    refresh(
      callback: OpenSearchAPI.callbackFn<API.Indices_Refresh_Response>,
    ): Transport.TransportRequestCallback;
    refresh(
      params: API.Indices_Refresh_Request,
      callback: OpenSearchAPI.callbackFn<API.Indices_Refresh_Response>,
    ): Transport.TransportRequestCallback;
    refresh(
      params: API.Indices_Refresh_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Indices_Refresh_Response>,
    ): Transport.TransportRequestCallback;
    resolveIndex(
      params: API.Indices_ResolveIndex_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Indices_ResolveIndex_Response>;
    resolveIndex(
      params: API.Indices_ResolveIndex_Request,
      callback: OpenSearchAPI.callbackFn<API.Indices_ResolveIndex_Response>,
    ): Transport.TransportRequestCallback;
    resolveIndex(
      params: API.Indices_ResolveIndex_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Indices_ResolveIndex_Response>,
    ): Transport.TransportRequestCallback;
    segments(
      params?: API.Indices_Segments_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Indices_Segments_Response>;
    segments(
      callback: OpenSearchAPI.callbackFn<API.Indices_Segments_Response>,
    ): Transport.TransportRequestCallback;
    segments(
      params: API.Indices_Segments_Request,
      callback: OpenSearchAPI.callbackFn<API.Indices_Segments_Response>,
    ): Transport.TransportRequestCallback;
    segments(
      params: API.Indices_Segments_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Indices_Segments_Response>,
    ): Transport.TransportRequestCallback;
    getSettings(
      params?: API.Indices_GetSettings_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Indices_GetSettings_Response>;
    getSettings(
      callback: OpenSearchAPI.callbackFn<API.Indices_GetSettings_Response>,
    ): Transport.TransportRequestCallback;
    getSettings(
      params: API.Indices_GetSettings_Request,
      callback: OpenSearchAPI.callbackFn<API.Indices_GetSettings_Response>,
    ): Transport.TransportRequestCallback;
    getSettings(
      params: API.Indices_GetSettings_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Indices_GetSettings_Response>,
    ): Transport.TransportRequestCallback;
    putSettings(
      params: API.Indices_PutSettings_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Indices_PutSettings_Response>;
    putSettings(
      params: API.Indices_PutSettings_Request,
      callback: OpenSearchAPI.callbackFn<API.Indices_PutSettings_Response>,
    ): Transport.TransportRequestCallback;
    putSettings(
      params: API.Indices_PutSettings_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Indices_PutSettings_Response>,
    ): Transport.TransportRequestCallback;
    shardStores(
      params?: API.Indices_ShardStores_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Indices_ShardStores_Response>;
    shardStores(
      callback: OpenSearchAPI.callbackFn<API.Indices_ShardStores_Response>,
    ): Transport.TransportRequestCallback;
    shardStores(
      params: API.Indices_ShardStores_Request,
      callback: OpenSearchAPI.callbackFn<API.Indices_ShardStores_Response>,
    ): Transport.TransportRequestCallback;
    shardStores(
      params: API.Indices_ShardStores_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Indices_ShardStores_Response>,
    ): Transport.TransportRequestCallback;
    stats(
      params?: API.Indices_Stats_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Indices_Stats_Response>;
    stats(
      callback: OpenSearchAPI.callbackFn<API.Indices_Stats_Response>,
    ): Transport.TransportRequestCallback;
    stats(
      params: API.Indices_Stats_Request,
      callback: OpenSearchAPI.callbackFn<API.Indices_Stats_Response>,
    ): Transport.TransportRequestCallback;
    stats(
      params: API.Indices_Stats_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Indices_Stats_Response>,
    ): Transport.TransportRequestCallback;
    getTemplate(
      params?: API.Indices_GetTemplate_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Indices_GetTemplate_Response>;
    getTemplate(
      callback: OpenSearchAPI.callbackFn<API.Indices_GetTemplate_Response>,
    ): Transport.TransportRequestCallback;
    getTemplate(
      params: API.Indices_GetTemplate_Request,
      callback: OpenSearchAPI.callbackFn<API.Indices_GetTemplate_Response>,
    ): Transport.TransportRequestCallback;
    getTemplate(
      params: API.Indices_GetTemplate_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Indices_GetTemplate_Response>,
    ): Transport.TransportRequestCallback;
    deleteTemplate(
      params: API.Indices_DeleteTemplate_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Indices_DeleteTemplate_Response>;
    deleteTemplate(
      params: API.Indices_DeleteTemplate_Request,
      callback: OpenSearchAPI.callbackFn<API.Indices_DeleteTemplate_Response>,
    ): Transport.TransportRequestCallback;
    deleteTemplate(
      params: API.Indices_DeleteTemplate_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Indices_DeleteTemplate_Response>,
    ): Transport.TransportRequestCallback;
    existsTemplate(
      params: API.Indices_ExistsTemplate_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Indices_ExistsTemplate_Response>;
    existsTemplate(
      params: API.Indices_ExistsTemplate_Request,
      callback: OpenSearchAPI.callbackFn<API.Indices_ExistsTemplate_Response>,
    ): Transport.TransportRequestCallback;
    existsTemplate(
      params: API.Indices_ExistsTemplate_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Indices_ExistsTemplate_Response>,
    ): Transport.TransportRequestCallback;
    putTemplate(
      params: API.Indices_PutTemplate_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Indices_PutTemplate_Response>;
    putTemplate(
      params: API.Indices_PutTemplate_Request,
      callback: OpenSearchAPI.callbackFn<API.Indices_PutTemplate_Response>,
    ): Transport.TransportRequestCallback;
    putTemplate(
      params: API.Indices_PutTemplate_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Indices_PutTemplate_Response>,
    ): Transport.TransportRequestCallback;
    getUpgrade(
      params?: API.Indices_GetUpgrade_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Indices_GetUpgrade_Response>;
    getUpgrade(
      callback: OpenSearchAPI.callbackFn<API.Indices_GetUpgrade_Response>,
    ): Transport.TransportRequestCallback;
    getUpgrade(
      params: API.Indices_GetUpgrade_Request,
      callback: OpenSearchAPI.callbackFn<API.Indices_GetUpgrade_Response>,
    ): Transport.TransportRequestCallback;
    getUpgrade(
      params: API.Indices_GetUpgrade_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Indices_GetUpgrade_Response>,
    ): Transport.TransportRequestCallback;
    upgrade(
      params?: API.Indices_Upgrade_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Indices_Upgrade_Response>;
    upgrade(
      callback: OpenSearchAPI.callbackFn<API.Indices_Upgrade_Response>,
    ): Transport.TransportRequestCallback;
    upgrade(
      params: API.Indices_Upgrade_Request,
      callback: OpenSearchAPI.callbackFn<API.Indices_Upgrade_Response>,
    ): Transport.TransportRequestCallback;
    upgrade(
      params: API.Indices_Upgrade_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Indices_Upgrade_Response>,
    ): Transport.TransportRequestCallback;
    validateQuery(
      params?: API.Indices_ValidateQuery_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Indices_ValidateQuery_Response>;
    validateQuery(
      callback: OpenSearchAPI.callbackFn<API.Indices_ValidateQuery_Response>,
    ): Transport.TransportRequestCallback;
    validateQuery(
      params: API.Indices_ValidateQuery_Request,
      callback: OpenSearchAPI.callbackFn<API.Indices_ValidateQuery_Response>,
    ): Transport.TransportRequestCallback;
    validateQuery(
      params: API.Indices_ValidateQuery_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Indices_ValidateQuery_Response>,
    ): Transport.TransportRequestCallback;
    rollover(
      params: API.Indices_Rollover_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Indices_Rollover_Response>;
    rollover(
      params: API.Indices_Rollover_Request,
      callback: OpenSearchAPI.callbackFn<API.Indices_Rollover_Response>,
    ): Transport.TransportRequestCallback;
    rollover(
      params: API.Indices_Rollover_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Indices_Rollover_Response>,
    ): Transport.TransportRequestCallback;
    delete(
      params: API.Indices_Delete_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Indices_Delete_Response>;
    delete(
      params: API.Indices_Delete_Request,
      callback: OpenSearchAPI.callbackFn<API.Indices_Delete_Response>,
    ): Transport.TransportRequestCallback;
    delete(
      params: API.Indices_Delete_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Indices_Delete_Response>,
    ): Transport.TransportRequestCallback;
    get(
      params: API.Indices_Get_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Indices_Get_Response>;
    get(
      params: API.Indices_Get_Request,
      callback: OpenSearchAPI.callbackFn<API.Indices_Get_Response>,
    ): Transport.TransportRequestCallback;
    get(
      params: API.Indices_Get_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Indices_Get_Response>,
    ): Transport.TransportRequestCallback;
    exists(
      params: API.Indices_Exists_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Indices_Exists_Response>;
    exists(
      params: API.Indices_Exists_Request,
      callback: OpenSearchAPI.callbackFn<API.Indices_Exists_Response>,
    ): Transport.TransportRequestCallback;
    exists(
      params: API.Indices_Exists_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Indices_Exists_Response>,
    ): Transport.TransportRequestCallback;
    create(
      params: API.Indices_Create_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Indices_Create_Response>;
    create(
      params: API.Indices_Create_Request,
      callback: OpenSearchAPI.callbackFn<API.Indices_Create_Response>,
    ): Transport.TransportRequestCallback;
    create(
      params: API.Indices_Create_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Indices_Create_Response>,
    ): Transport.TransportRequestCallback;
    deleteAlias(
      params: API.Indices_DeleteAlias_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Indices_DeleteAlias_Response>;
    deleteAlias(
      params: API.Indices_DeleteAlias_Request,
      callback: OpenSearchAPI.callbackFn<API.Indices_DeleteAlias_Response>,
    ): Transport.TransportRequestCallback;
    deleteAlias(
      params: API.Indices_DeleteAlias_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Indices_DeleteAlias_Response>,
    ): Transport.TransportRequestCallback;
    addBlock(
      params: API.Indices_AddBlock_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Indices_AddBlock_Response>;
    addBlock(
      params: API.Indices_AddBlock_Request,
      callback: OpenSearchAPI.callbackFn<API.Indices_AddBlock_Response>,
    ): Transport.TransportRequestCallback;
    addBlock(
      params: API.Indices_AddBlock_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Indices_AddBlock_Response>,
    ): Transport.TransportRequestCallback;
    clone(
      params: API.Indices_Clone_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Indices_Clone_Response>;
    clone(
      params: API.Indices_Clone_Request,
      callback: OpenSearchAPI.callbackFn<API.Indices_Clone_Response>,
    ): Transport.TransportRequestCallback;
    clone(
      params: API.Indices_Clone_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Indices_Clone_Response>,
    ): Transport.TransportRequestCallback;
    close(
      params: API.Indices_Close_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Indices_Close_Response>;
    close(
      params: API.Indices_Close_Request,
      callback: OpenSearchAPI.callbackFn<API.Indices_Close_Response>,
    ): Transport.TransportRequestCallback;
    close(
      params: API.Indices_Close_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Indices_Close_Response>,
    ): Transport.TransportRequestCallback;
    putMapping(
      params: API.Indices_PutMapping_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Indices_PutMapping_Response>;
    putMapping(
      params: API.Indices_PutMapping_Request,
      callback: OpenSearchAPI.callbackFn<API.Indices_PutMapping_Response>,
    ): Transport.TransportRequestCallback;
    putMapping(
      params: API.Indices_PutMapping_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Indices_PutMapping_Response>,
    ): Transport.TransportRequestCallback;
    open(
      params: API.Indices_Open_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Indices_Open_Response>;
    open(
      params: API.Indices_Open_Request,
      callback: OpenSearchAPI.callbackFn<API.Indices_Open_Response>,
    ): Transport.TransportRequestCallback;
    open(
      params: API.Indices_Open_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Indices_Open_Response>,
    ): Transport.TransportRequestCallback;
    shrink(
      params: API.Indices_Shrink_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Indices_Shrink_Response>;
    shrink(
      params: API.Indices_Shrink_Request,
      callback: OpenSearchAPI.callbackFn<API.Indices_Shrink_Response>,
    ): Transport.TransportRequestCallback;
    shrink(
      params: API.Indices_Shrink_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Indices_Shrink_Response>,
    ): Transport.TransportRequestCallback;
    split(
      params: API.Indices_Split_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Indices_Split_Response>;
    split(
      params: API.Indices_Split_Request,
      callback: OpenSearchAPI.callbackFn<API.Indices_Split_Response>,
    ): Transport.TransportRequestCallback;
    split(
      params: API.Indices_Split_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Indices_Split_Response>,
    ): Transport.TransportRequestCallback;
  };

  ingest: {
    getPipeline(
      params?: API.Ingest_GetPipeline_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ingest_GetPipeline_Response>;
    getPipeline(
      callback: OpenSearchAPI.callbackFn<API.Ingest_GetPipeline_Response>,
    ): Transport.TransportRequestCallback;
    getPipeline(
      params: API.Ingest_GetPipeline_Request,
      callback: OpenSearchAPI.callbackFn<API.Ingest_GetPipeline_Response>,
    ): Transport.TransportRequestCallback;
    getPipeline(
      params: API.Ingest_GetPipeline_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ingest_GetPipeline_Response>,
    ): Transport.TransportRequestCallback;
    simulate(
      params: API.Ingest_Simulate_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ingest_Simulate_Response>;
    simulate(
      params: API.Ingest_Simulate_Request,
      callback: OpenSearchAPI.callbackFn<API.Ingest_Simulate_Response>,
    ): Transport.TransportRequestCallback;
    simulate(
      params: API.Ingest_Simulate_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ingest_Simulate_Response>,
    ): Transport.TransportRequestCallback;
    deletePipeline(
      params: API.Ingest_DeletePipeline_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ingest_DeletePipeline_Response>;
    deletePipeline(
      params: API.Ingest_DeletePipeline_Request,
      callback: OpenSearchAPI.callbackFn<API.Ingest_DeletePipeline_Response>,
    ): Transport.TransportRequestCallback;
    deletePipeline(
      params: API.Ingest_DeletePipeline_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ingest_DeletePipeline_Response>,
    ): Transport.TransportRequestCallback;
    putPipeline(
      params: API.Ingest_PutPipeline_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ingest_PutPipeline_Response>;
    putPipeline(
      params: API.Ingest_PutPipeline_Request,
      callback: OpenSearchAPI.callbackFn<API.Ingest_PutPipeline_Response>,
    ): Transport.TransportRequestCallback;
    putPipeline(
      params: API.Ingest_PutPipeline_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ingest_PutPipeline_Response>,
    ): Transport.TransportRequestCallback;
    processorGrok(
      params?: API.Ingest_ProcessorGrok_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ingest_ProcessorGrok_Response>;
    processorGrok(
      callback: OpenSearchAPI.callbackFn<API.Ingest_ProcessorGrok_Response>,
    ): Transport.TransportRequestCallback;
    processorGrok(
      params: API.Ingest_ProcessorGrok_Request,
      callback: OpenSearchAPI.callbackFn<API.Ingest_ProcessorGrok_Response>,
    ): Transport.TransportRequestCallback;
    processorGrok(
      params: API.Ingest_ProcessorGrok_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ingest_ProcessorGrok_Response>,
    ): Transport.TransportRequestCallback;
  };

  ingestion: {
    pause(
      params: API.Ingestion_Pause_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ingestion_Pause_Response>;
    pause(
      params: API.Ingestion_Pause_Request,
      callback: OpenSearchAPI.callbackFn<API.Ingestion_Pause_Response>,
    ): Transport.TransportRequestCallback;
    pause(
      params: API.Ingestion_Pause_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ingestion_Pause_Response>,
    ): Transport.TransportRequestCallback;
    resume(
      params: API.Ingestion_Resume_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ingestion_Resume_Response>;
    resume(
      params: API.Ingestion_Resume_Request,
      callback: OpenSearchAPI.callbackFn<API.Ingestion_Resume_Response>,
    ): Transport.TransportRequestCallback;
    resume(
      params: API.Ingestion_Resume_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ingestion_Resume_Response>,
    ): Transport.TransportRequestCallback;
    getState(
      params: API.Ingestion_GetState_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ingestion_GetState_Response>;
    getState(
      params: API.Ingestion_GetState_Request,
      callback: OpenSearchAPI.callbackFn<API.Ingestion_GetState_Response>,
    ): Transport.TransportRequestCallback;
    getState(
      params: API.Ingestion_GetState_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ingestion_GetState_Response>,
    ): Transport.TransportRequestCallback;
  };

  insights: {
    topQueries(
      params: API.Insights_TopQueries_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Insights_TopQueries_Response>;
    topQueries(
      params: API.Insights_TopQueries_Request,
      callback: OpenSearchAPI.callbackFn<API.Insights_TopQueries_Response>,
    ): Transport.TransportRequestCallback;
    topQueries(
      params: API.Insights_TopQueries_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Insights_TopQueries_Response>,
    ): Transport.TransportRequestCallback;
  };

  ism: {
    addPolicy(
      params?: API.Ism_AddPolicy_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ism_AddPolicy_Response>;
    addPolicy(
      callback: OpenSearchAPI.callbackFn<API.Ism_AddPolicy_Response>,
    ): Transport.TransportRequestCallback;
    addPolicy(
      params: API.Ism_AddPolicy_Request,
      callback: OpenSearchAPI.callbackFn<API.Ism_AddPolicy_Response>,
    ): Transport.TransportRequestCallback;
    addPolicy(
      params: API.Ism_AddPolicy_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ism_AddPolicy_Response>,
    ): Transport.TransportRequestCallback;
    changePolicy(
      params?: API.Ism_ChangePolicy_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ism_ChangePolicy_Response>;
    changePolicy(
      callback: OpenSearchAPI.callbackFn<API.Ism_ChangePolicy_Response>,
    ): Transport.TransportRequestCallback;
    changePolicy(
      params: API.Ism_ChangePolicy_Request,
      callback: OpenSearchAPI.callbackFn<API.Ism_ChangePolicy_Response>,
    ): Transport.TransportRequestCallback;
    changePolicy(
      params: API.Ism_ChangePolicy_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ism_ChangePolicy_Response>,
    ): Transport.TransportRequestCallback;
    explainPolicy(
      params?: API.Ism_ExplainPolicy_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ism_ExplainPolicy_Response>;
    explainPolicy(
      callback: OpenSearchAPI.callbackFn<API.Ism_ExplainPolicy_Response>,
    ): Transport.TransportRequestCallback;
    explainPolicy(
      params: API.Ism_ExplainPolicy_Request,
      callback: OpenSearchAPI.callbackFn<API.Ism_ExplainPolicy_Response>,
    ): Transport.TransportRequestCallback;
    explainPolicy(
      params: API.Ism_ExplainPolicy_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ism_ExplainPolicy_Response>,
    ): Transport.TransportRequestCallback;
    getPolicies(
      params?: API.Ism_GetPolicies_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ism_GetPolicies_Response>;
    getPolicies(
      callback: OpenSearchAPI.callbackFn<API.Ism_GetPolicies_Response>,
    ): Transport.TransportRequestCallback;
    getPolicies(
      params: API.Ism_GetPolicies_Request,
      callback: OpenSearchAPI.callbackFn<API.Ism_GetPolicies_Response>,
    ): Transport.TransportRequestCallback;
    getPolicies(
      params: API.Ism_GetPolicies_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ism_GetPolicies_Response>,
    ): Transport.TransportRequestCallback;
    putPolicies(
      params: API.Ism_PutPolicies_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ism_PutPolicies_Response>;
    putPolicies(
      params: API.Ism_PutPolicies_Request,
      callback: OpenSearchAPI.callbackFn<API.Ism_PutPolicies_Response>,
    ): Transport.TransportRequestCallback;
    putPolicies(
      params: API.Ism_PutPolicies_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ism_PutPolicies_Response>,
    ): Transport.TransportRequestCallback;
    deletePolicy(
      params: API.Ism_DeletePolicy_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ism_DeletePolicy_Response>;
    deletePolicy(
      params: API.Ism_DeletePolicy_Request,
      callback: OpenSearchAPI.callbackFn<API.Ism_DeletePolicy_Response>,
    ): Transport.TransportRequestCallback;
    deletePolicy(
      params: API.Ism_DeletePolicy_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ism_DeletePolicy_Response>,
    ): Transport.TransportRequestCallback;
    getPolicy(
      params: API.Ism_GetPolicy_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ism_GetPolicy_Response>;
    getPolicy(
      params: API.Ism_GetPolicy_Request,
      callback: OpenSearchAPI.callbackFn<API.Ism_GetPolicy_Response>,
    ): Transport.TransportRequestCallback;
    getPolicy(
      params: API.Ism_GetPolicy_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ism_GetPolicy_Response>,
    ): Transport.TransportRequestCallback;
    existsPolicy(
      params: API.Ism_ExistsPolicy_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ism_ExistsPolicy_Response>;
    existsPolicy(
      params: API.Ism_ExistsPolicy_Request,
      callback: OpenSearchAPI.callbackFn<API.Ism_ExistsPolicy_Response>,
    ): Transport.TransportRequestCallback;
    existsPolicy(
      params: API.Ism_ExistsPolicy_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ism_ExistsPolicy_Response>,
    ): Transport.TransportRequestCallback;
    putPolicy(
      params: API.Ism_PutPolicy_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ism_PutPolicy_Response>;
    putPolicy(
      params: API.Ism_PutPolicy_Request,
      callback: OpenSearchAPI.callbackFn<API.Ism_PutPolicy_Response>,
    ): Transport.TransportRequestCallback;
    putPolicy(
      params: API.Ism_PutPolicy_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ism_PutPolicy_Response>,
    ): Transport.TransportRequestCallback;
    removePolicy(
      params?: API.Ism_RemovePolicy_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ism_RemovePolicy_Response>;
    removePolicy(
      callback: OpenSearchAPI.callbackFn<API.Ism_RemovePolicy_Response>,
    ): Transport.TransportRequestCallback;
    removePolicy(
      params: API.Ism_RemovePolicy_Request,
      callback: OpenSearchAPI.callbackFn<API.Ism_RemovePolicy_Response>,
    ): Transport.TransportRequestCallback;
    removePolicy(
      params: API.Ism_RemovePolicy_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ism_RemovePolicy_Response>,
    ): Transport.TransportRequestCallback;
    retryIndex(
      params?: API.Ism_RetryIndex_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ism_RetryIndex_Response>;
    retryIndex(
      callback: OpenSearchAPI.callbackFn<API.Ism_RetryIndex_Response>,
    ): Transport.TransportRequestCallback;
    retryIndex(
      params: API.Ism_RetryIndex_Request,
      callback: OpenSearchAPI.callbackFn<API.Ism_RetryIndex_Response>,
    ): Transport.TransportRequestCallback;
    retryIndex(
      params: API.Ism_RetryIndex_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ism_RetryIndex_Response>,
    ): Transport.TransportRequestCallback;
    refreshSearchAnalyzers(
      params: API.Ism_RefreshSearchAnalyzers_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ism_RefreshSearchAnalyzers_Response>;
    refreshSearchAnalyzers(
      params: API.Ism_RefreshSearchAnalyzers_Request,
      callback: OpenSearchAPI.callbackFn<API.Ism_RefreshSearchAnalyzers_Response>,
    ): Transport.TransportRequestCallback;
    refreshSearchAnalyzers(
      params: API.Ism_RefreshSearchAnalyzers_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ism_RefreshSearchAnalyzers_Response>,
    ): Transport.TransportRequestCallback;
  };

  knn: {
    stats(
      params?: API.Knn_Stats_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Knn_Stats_Response>;
    stats(
      callback: OpenSearchAPI.callbackFn<API.Knn_Stats_Response>,
    ): Transport.TransportRequestCallback;
    stats(
      params: API.Knn_Stats_Request,
      callback: OpenSearchAPI.callbackFn<API.Knn_Stats_Response>,
    ): Transport.TransportRequestCallback;
    stats(
      params: API.Knn_Stats_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Knn_Stats_Response>,
    ): Transport.TransportRequestCallback;
    searchModels(
      params?: API.Knn_SearchModels_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Knn_SearchModels_Response>;
    searchModels(
      callback: OpenSearchAPI.callbackFn<API.Knn_SearchModels_Response>,
    ): Transport.TransportRequestCallback;
    searchModels(
      params: API.Knn_SearchModels_Request,
      callback: OpenSearchAPI.callbackFn<API.Knn_SearchModels_Response>,
    ): Transport.TransportRequestCallback;
    searchModels(
      params: API.Knn_SearchModels_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Knn_SearchModels_Response>,
    ): Transport.TransportRequestCallback;
    trainModel(
      params?: API.Knn_TrainModel_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Knn_TrainModel_Response>;
    trainModel(
      callback: OpenSearchAPI.callbackFn<API.Knn_TrainModel_Response>,
    ): Transport.TransportRequestCallback;
    trainModel(
      params: API.Knn_TrainModel_Request,
      callback: OpenSearchAPI.callbackFn<API.Knn_TrainModel_Response>,
    ): Transport.TransportRequestCallback;
    trainModel(
      params: API.Knn_TrainModel_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Knn_TrainModel_Response>,
    ): Transport.TransportRequestCallback;
    deleteModel(
      params: API.Knn_DeleteModel_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Knn_DeleteModel_Response>;
    deleteModel(
      params: API.Knn_DeleteModel_Request,
      callback: OpenSearchAPI.callbackFn<API.Knn_DeleteModel_Response>,
    ): Transport.TransportRequestCallback;
    deleteModel(
      params: API.Knn_DeleteModel_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Knn_DeleteModel_Response>,
    ): Transport.TransportRequestCallback;
    getModel(
      params: API.Knn_GetModel_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Knn_GetModel_Response>;
    getModel(
      params: API.Knn_GetModel_Request,
      callback: OpenSearchAPI.callbackFn<API.Knn_GetModel_Response>,
    ): Transport.TransportRequestCallback;
    getModel(
      params: API.Knn_GetModel_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Knn_GetModel_Response>,
    ): Transport.TransportRequestCallback;
    warmup(
      params: API.Knn_Warmup_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Knn_Warmup_Response>;
    warmup(
      params: API.Knn_Warmup_Request,
      callback: OpenSearchAPI.callbackFn<API.Knn_Warmup_Response>,
    ): Transport.TransportRequestCallback;
    warmup(
      params: API.Knn_Warmup_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Knn_Warmup_Response>,
    ): Transport.TransportRequestCallback;
  };

  list: {
    help(
      params?: API.List_Help_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.List_Help_Response>;
    help(
      callback: OpenSearchAPI.callbackFn<API.List_Help_Response>,
    ): Transport.TransportRequestCallback;
    help(
      params: API.List_Help_Request,
      callback: OpenSearchAPI.callbackFn<API.List_Help_Response>,
    ): Transport.TransportRequestCallback;
    help(
      params: API.List_Help_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.List_Help_Response>,
    ): Transport.TransportRequestCallback;
    indices(
      params?: API.List_Indices_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.List_Indices_Response>;
    indices(
      callback: OpenSearchAPI.callbackFn<API.List_Indices_Response>,
    ): Transport.TransportRequestCallback;
    indices(
      params: API.List_Indices_Request,
      callback: OpenSearchAPI.callbackFn<API.List_Indices_Response>,
    ): Transport.TransportRequestCallback;
    indices(
      params: API.List_Indices_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.List_Indices_Response>,
    ): Transport.TransportRequestCallback;
    shards(
      params?: API.List_Shards_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.List_Shards_Response>;
    shards(
      callback: OpenSearchAPI.callbackFn<API.List_Shards_Response>,
    ): Transport.TransportRequestCallback;
    shards(
      params: API.List_Shards_Request,
      callback: OpenSearchAPI.callbackFn<API.List_Shards_Response>,
    ): Transport.TransportRequestCallback;
    shards(
      params: API.List_Shards_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.List_Shards_Response>,
    ): Transport.TransportRequestCallback;
  };

  ltr: {
    deleteDefaultStore(
      params?: API.Ltr_DeleteDefaultStore_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ltr_DeleteDefaultStore_Response>;
    deleteDefaultStore(
      callback: OpenSearchAPI.callbackFn<API.Ltr_DeleteDefaultStore_Response>,
    ): Transport.TransportRequestCallback;
    deleteDefaultStore(
      params: API.Ltr_DeleteDefaultStore_Request,
      callback: OpenSearchAPI.callbackFn<API.Ltr_DeleteDefaultStore_Response>,
    ): Transport.TransportRequestCallback;
    deleteDefaultStore(
      params: API.Ltr_DeleteDefaultStore_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ltr_DeleteDefaultStore_Response>,
    ): Transport.TransportRequestCallback;
    listStores(
      params?: API.Ltr_ListStores_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ltr_ListStores_Response>;
    listStores(
      callback: OpenSearchAPI.callbackFn<API.Ltr_ListStores_Response>,
    ): Transport.TransportRequestCallback;
    listStores(
      params: API.Ltr_ListStores_Request,
      callback: OpenSearchAPI.callbackFn<API.Ltr_ListStores_Response>,
    ): Transport.TransportRequestCallback;
    listStores(
      params: API.Ltr_ListStores_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ltr_ListStores_Response>,
    ): Transport.TransportRequestCallback;
    createDefaultStore(
      params?: API.Ltr_CreateDefaultStore_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ltr_CreateDefaultStore_Response>;
    createDefaultStore(
      callback: OpenSearchAPI.callbackFn<API.Ltr_CreateDefaultStore_Response>,
    ): Transport.TransportRequestCallback;
    createDefaultStore(
      params: API.Ltr_CreateDefaultStore_Request,
      callback: OpenSearchAPI.callbackFn<API.Ltr_CreateDefaultStore_Response>,
    ): Transport.TransportRequestCallback;
    createDefaultStore(
      params: API.Ltr_CreateDefaultStore_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ltr_CreateDefaultStore_Response>,
    ): Transport.TransportRequestCallback;
    cacheStats(
      params?: API.Ltr_CacheStats_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ltr_CacheStats_Response>;
    cacheStats(
      callback: OpenSearchAPI.callbackFn<API.Ltr_CacheStats_Response>,
    ): Transport.TransportRequestCallback;
    cacheStats(
      params: API.Ltr_CacheStats_Request,
      callback: OpenSearchAPI.callbackFn<API.Ltr_CacheStats_Response>,
    ): Transport.TransportRequestCallback;
    cacheStats(
      params: API.Ltr_CacheStats_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ltr_CacheStats_Response>,
    ): Transport.TransportRequestCallback;
    clearCache(
      params?: API.Ltr_ClearCache_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ltr_ClearCache_Response>;
    clearCache(
      callback: OpenSearchAPI.callbackFn<API.Ltr_ClearCache_Response>,
    ): Transport.TransportRequestCallback;
    clearCache(
      params: API.Ltr_ClearCache_Request,
      callback: OpenSearchAPI.callbackFn<API.Ltr_ClearCache_Response>,
    ): Transport.TransportRequestCallback;
    clearCache(
      params: API.Ltr_ClearCache_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ltr_ClearCache_Response>,
    ): Transport.TransportRequestCallback;
    searchFeatures(
      params?: API.Ltr_SearchFeatures_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ltr_SearchFeatures_Response>;
    searchFeatures(
      callback: OpenSearchAPI.callbackFn<API.Ltr_SearchFeatures_Response>,
    ): Transport.TransportRequestCallback;
    searchFeatures(
      params: API.Ltr_SearchFeatures_Request,
      callback: OpenSearchAPI.callbackFn<API.Ltr_SearchFeatures_Response>,
    ): Transport.TransportRequestCallback;
    searchFeatures(
      params: API.Ltr_SearchFeatures_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ltr_SearchFeatures_Response>,
    ): Transport.TransportRequestCallback;
    deleteFeature(
      params: API.Ltr_DeleteFeature_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ltr_DeleteFeature_Response>;
    deleteFeature(
      params: API.Ltr_DeleteFeature_Request,
      callback: OpenSearchAPI.callbackFn<API.Ltr_DeleteFeature_Response>,
    ): Transport.TransportRequestCallback;
    deleteFeature(
      params: API.Ltr_DeleteFeature_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ltr_DeleteFeature_Response>,
    ): Transport.TransportRequestCallback;
    getFeature(
      params: API.Ltr_GetFeature_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ltr_GetFeature_Response>;
    getFeature(
      params: API.Ltr_GetFeature_Request,
      callback: OpenSearchAPI.callbackFn<API.Ltr_GetFeature_Response>,
    ): Transport.TransportRequestCallback;
    getFeature(
      params: API.Ltr_GetFeature_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ltr_GetFeature_Response>,
    ): Transport.TransportRequestCallback;
    updateFeature(
      params: API.Ltr_UpdateFeature_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ltr_UpdateFeature_Response>;
    updateFeature(
      params: API.Ltr_UpdateFeature_Request,
      callback: OpenSearchAPI.callbackFn<API.Ltr_UpdateFeature_Response>,
    ): Transport.TransportRequestCallback;
    updateFeature(
      params: API.Ltr_UpdateFeature_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ltr_UpdateFeature_Response>,
    ): Transport.TransportRequestCallback;
    createFeature(
      params: API.Ltr_CreateFeature_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ltr_CreateFeature_Response>;
    createFeature(
      params: API.Ltr_CreateFeature_Request,
      callback: OpenSearchAPI.callbackFn<API.Ltr_CreateFeature_Response>,
    ): Transport.TransportRequestCallback;
    createFeature(
      params: API.Ltr_CreateFeature_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ltr_CreateFeature_Response>,
    ): Transport.TransportRequestCallback;
    searchFeaturesets(
      params?: API.Ltr_SearchFeaturesets_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ltr_SearchFeaturesets_Response>;
    searchFeaturesets(
      callback: OpenSearchAPI.callbackFn<API.Ltr_SearchFeaturesets_Response>,
    ): Transport.TransportRequestCallback;
    searchFeaturesets(
      params: API.Ltr_SearchFeaturesets_Request,
      callback: OpenSearchAPI.callbackFn<API.Ltr_SearchFeaturesets_Response>,
    ): Transport.TransportRequestCallback;
    searchFeaturesets(
      params: API.Ltr_SearchFeaturesets_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ltr_SearchFeaturesets_Response>,
    ): Transport.TransportRequestCallback;
    deleteFeatureset(
      params: API.Ltr_DeleteFeatureset_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ltr_DeleteFeatureset_Response>;
    deleteFeatureset(
      params: API.Ltr_DeleteFeatureset_Request,
      callback: OpenSearchAPI.callbackFn<API.Ltr_DeleteFeatureset_Response>,
    ): Transport.TransportRequestCallback;
    deleteFeatureset(
      params: API.Ltr_DeleteFeatureset_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ltr_DeleteFeatureset_Response>,
    ): Transport.TransportRequestCallback;
    getFeatureset(
      params: API.Ltr_GetFeatureset_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ltr_GetFeatureset_Response>;
    getFeatureset(
      params: API.Ltr_GetFeatureset_Request,
      callback: OpenSearchAPI.callbackFn<API.Ltr_GetFeatureset_Response>,
    ): Transport.TransportRequestCallback;
    getFeatureset(
      params: API.Ltr_GetFeatureset_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ltr_GetFeatureset_Response>,
    ): Transport.TransportRequestCallback;
    updateFeatureset(
      params: API.Ltr_UpdateFeatureset_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ltr_UpdateFeatureset_Response>;
    updateFeatureset(
      params: API.Ltr_UpdateFeatureset_Request,
      callback: OpenSearchAPI.callbackFn<API.Ltr_UpdateFeatureset_Response>,
    ): Transport.TransportRequestCallback;
    updateFeatureset(
      params: API.Ltr_UpdateFeatureset_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ltr_UpdateFeatureset_Response>,
    ): Transport.TransportRequestCallback;
    createFeatureset(
      params: API.Ltr_CreateFeatureset_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ltr_CreateFeatureset_Response>;
    createFeatureset(
      params: API.Ltr_CreateFeatureset_Request,
      callback: OpenSearchAPI.callbackFn<API.Ltr_CreateFeatureset_Response>,
    ): Transport.TransportRequestCallback;
    createFeatureset(
      params: API.Ltr_CreateFeatureset_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ltr_CreateFeatureset_Response>,
    ): Transport.TransportRequestCallback;
    addFeaturesToSet(
      params: API.Ltr_AddFeaturesToSet_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ltr_AddFeaturesToSet_Response>;
    addFeaturesToSet(
      params: API.Ltr_AddFeaturesToSet_Request,
      callback: OpenSearchAPI.callbackFn<API.Ltr_AddFeaturesToSet_Response>,
    ): Transport.TransportRequestCallback;
    addFeaturesToSet(
      params: API.Ltr_AddFeaturesToSet_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ltr_AddFeaturesToSet_Response>,
    ): Transport.TransportRequestCallback;
    addFeaturesToSetByQuery(
      params: API.Ltr_AddFeaturesToSetByQuery_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ltr_AddFeaturesToSetByQuery_Response>;
    addFeaturesToSetByQuery(
      params: API.Ltr_AddFeaturesToSetByQuery_Request,
      callback: OpenSearchAPI.callbackFn<API.Ltr_AddFeaturesToSetByQuery_Response>,
    ): Transport.TransportRequestCallback;
    addFeaturesToSetByQuery(
      params: API.Ltr_AddFeaturesToSetByQuery_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ltr_AddFeaturesToSetByQuery_Response>,
    ): Transport.TransportRequestCallback;
    createModelFromSet(
      params: API.Ltr_CreateModelFromSet_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ltr_CreateModelFromSet_Response>;
    createModelFromSet(
      params: API.Ltr_CreateModelFromSet_Request,
      callback: OpenSearchAPI.callbackFn<API.Ltr_CreateModelFromSet_Response>,
    ): Transport.TransportRequestCallback;
    createModelFromSet(
      params: API.Ltr_CreateModelFromSet_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ltr_CreateModelFromSet_Response>,
    ): Transport.TransportRequestCallback;
    searchModels(
      params?: API.Ltr_SearchModels_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ltr_SearchModels_Response>;
    searchModels(
      callback: OpenSearchAPI.callbackFn<API.Ltr_SearchModels_Response>,
    ): Transport.TransportRequestCallback;
    searchModels(
      params: API.Ltr_SearchModels_Request,
      callback: OpenSearchAPI.callbackFn<API.Ltr_SearchModels_Response>,
    ): Transport.TransportRequestCallback;
    searchModels(
      params: API.Ltr_SearchModels_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ltr_SearchModels_Response>,
    ): Transport.TransportRequestCallback;
    deleteModel(
      params: API.Ltr_DeleteModel_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ltr_DeleteModel_Response>;
    deleteModel(
      params: API.Ltr_DeleteModel_Request,
      callback: OpenSearchAPI.callbackFn<API.Ltr_DeleteModel_Response>,
    ): Transport.TransportRequestCallback;
    deleteModel(
      params: API.Ltr_DeleteModel_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ltr_DeleteModel_Response>,
    ): Transport.TransportRequestCallback;
    getModel(
      params: API.Ltr_GetModel_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ltr_GetModel_Response>;
    getModel(
      params: API.Ltr_GetModel_Request,
      callback: OpenSearchAPI.callbackFn<API.Ltr_GetModel_Response>,
    ): Transport.TransportRequestCallback;
    getModel(
      params: API.Ltr_GetModel_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ltr_GetModel_Response>,
    ): Transport.TransportRequestCallback;
    createModel(
      params: API.Ltr_CreateModel_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ltr_CreateModel_Response>;
    createModel(
      params: API.Ltr_CreateModel_Request,
      callback: OpenSearchAPI.callbackFn<API.Ltr_CreateModel_Response>,
    ): Transport.TransportRequestCallback;
    createModel(
      params: API.Ltr_CreateModel_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ltr_CreateModel_Response>,
    ): Transport.TransportRequestCallback;
    deleteStore(
      params: API.Ltr_DeleteStore_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ltr_DeleteStore_Response>;
    deleteStore(
      params: API.Ltr_DeleteStore_Request,
      callback: OpenSearchAPI.callbackFn<API.Ltr_DeleteStore_Response>,
    ): Transport.TransportRequestCallback;
    deleteStore(
      params: API.Ltr_DeleteStore_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ltr_DeleteStore_Response>,
    ): Transport.TransportRequestCallback;
    getStore(
      params: API.Ltr_GetStore_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ltr_GetStore_Response>;
    getStore(
      params: API.Ltr_GetStore_Request,
      callback: OpenSearchAPI.callbackFn<API.Ltr_GetStore_Response>,
    ): Transport.TransportRequestCallback;
    getStore(
      params: API.Ltr_GetStore_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ltr_GetStore_Response>,
    ): Transport.TransportRequestCallback;
    createStore(
      params: API.Ltr_CreateStore_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ltr_CreateStore_Response>;
    createStore(
      params: API.Ltr_CreateStore_Request,
      callback: OpenSearchAPI.callbackFn<API.Ltr_CreateStore_Response>,
    ): Transport.TransportRequestCallback;
    createStore(
      params: API.Ltr_CreateStore_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ltr_CreateStore_Response>,
    ): Transport.TransportRequestCallback;
    stats(
      params?: API.Ltr_Stats_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ltr_Stats_Response>;
    stats(
      callback: OpenSearchAPI.callbackFn<API.Ltr_Stats_Response>,
    ): Transport.TransportRequestCallback;
    stats(
      params: API.Ltr_Stats_Request,
      callback: OpenSearchAPI.callbackFn<API.Ltr_Stats_Response>,
    ): Transport.TransportRequestCallback;
    stats(
      params: API.Ltr_Stats_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ltr_Stats_Response>,
    ): Transport.TransportRequestCallback;
  };

  ml: {
    executeAlgorithm(
      params: API.Ml_ExecuteAlgorithm_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_ExecuteAlgorithm_Response>;
    executeAlgorithm(
      params: API.Ml_ExecuteAlgorithm_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_ExecuteAlgorithm_Response>,
    ): Transport.TransportRequestCallback;
    executeAlgorithm(
      params: API.Ml_ExecuteAlgorithm_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_ExecuteAlgorithm_Response>,
    ): Transport.TransportRequestCallback;
    predict(
      params: API.Ml_Predict_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_Predict_Response>;
    predict(
      params: API.Ml_Predict_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_Predict_Response>,
    ): Transport.TransportRequestCallback;
    predict(
      params: API.Ml_Predict_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_Predict_Response>,
    ): Transport.TransportRequestCallback;
    trainPredict(
      params: API.Ml_TrainPredict_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_TrainPredict_Response>;
    trainPredict(
      params: API.Ml_TrainPredict_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_TrainPredict_Response>,
    ): Transport.TransportRequestCallback;
    trainPredict(
      params: API.Ml_TrainPredict_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_TrainPredict_Response>,
    ): Transport.TransportRequestCallback;
    train(
      params: API.Ml_Train_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_Train_Response>;
    train(
      params: API.Ml_Train_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_Train_Response>,
    ): Transport.TransportRequestCallback;
    train(
      params: API.Ml_Train_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_Train_Response>,
    ): Transport.TransportRequestCallback;
    getStats(
      params?: API.Ml_GetStats_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_GetStats_Response>;
    getStats(
      callback: OpenSearchAPI.callbackFn<API.Ml_GetStats_Response>,
    ): Transport.TransportRequestCallback;
    getStats(
      params: API.Ml_GetStats_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_GetStats_Response>,
    ): Transport.TransportRequestCallback;
    getStats(
      params: API.Ml_GetStats_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_GetStats_Response>,
    ): Transport.TransportRequestCallback;
    registerAgents(
      params?: API.Ml_RegisterAgents_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_RegisterAgents_Response>;
    registerAgents(
      callback: OpenSearchAPI.callbackFn<API.Ml_RegisterAgents_Response>,
    ): Transport.TransportRequestCallback;
    registerAgents(
      params: API.Ml_RegisterAgents_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_RegisterAgents_Response>,
    ): Transport.TransportRequestCallback;
    registerAgents(
      params: API.Ml_RegisterAgents_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_RegisterAgents_Response>,
    ): Transport.TransportRequestCallback;
    searchAgents(
      params?: API.Ml_SearchAgents_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_SearchAgents_Response>;
    searchAgents(
      callback: OpenSearchAPI.callbackFn<API.Ml_SearchAgents_Response>,
    ): Transport.TransportRequestCallback;
    searchAgents(
      params: API.Ml_SearchAgents_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_SearchAgents_Response>,
    ): Transport.TransportRequestCallback;
    searchAgents(
      params: API.Ml_SearchAgents_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_SearchAgents_Response>,
    ): Transport.TransportRequestCallback;
    deleteAgent(
      params: API.Ml_DeleteAgent_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_DeleteAgent_Response>;
    deleteAgent(
      params: API.Ml_DeleteAgent_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_DeleteAgent_Response>,
    ): Transport.TransportRequestCallback;
    deleteAgent(
      params: API.Ml_DeleteAgent_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_DeleteAgent_Response>,
    ): Transport.TransportRequestCallback;
    getAgent(
      params: API.Ml_GetAgent_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_GetAgent_Response>;
    getAgent(
      params: API.Ml_GetAgent_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_GetAgent_Response>,
    ): Transport.TransportRequestCallback;
    getAgent(
      params: API.Ml_GetAgent_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_GetAgent_Response>,
    ): Transport.TransportRequestCallback;
    executeAgent(
      params: API.Ml_ExecuteAgent_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_ExecuteAgent_Response>;
    executeAgent(
      params: API.Ml_ExecuteAgent_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_ExecuteAgent_Response>,
    ): Transport.TransportRequestCallback;
    executeAgent(
      params: API.Ml_ExecuteAgent_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_ExecuteAgent_Response>,
    ): Transport.TransportRequestCallback;
    executeAgentStream(
      params: API.Ml_ExecuteAgentStream_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_ExecuteAgentStream_Response>;
    executeAgentStream(
      params: API.Ml_ExecuteAgentStream_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_ExecuteAgentStream_Response>,
    ): Transport.TransportRequestCallback;
    executeAgentStream(
      params: API.Ml_ExecuteAgentStream_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_ExecuteAgentStream_Response>,
    ): Transport.TransportRequestCallback;
    createConnector(
      params?: API.Ml_CreateConnector_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_CreateConnector_Response>;
    createConnector(
      callback: OpenSearchAPI.callbackFn<API.Ml_CreateConnector_Response>,
    ): Transport.TransportRequestCallback;
    createConnector(
      params: API.Ml_CreateConnector_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_CreateConnector_Response>,
    ): Transport.TransportRequestCallback;
    createConnector(
      params: API.Ml_CreateConnector_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_CreateConnector_Response>,
    ): Transport.TransportRequestCallback;
    searchConnectors(
      params?: API.Ml_SearchConnectors_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_SearchConnectors_Response>;
    searchConnectors(
      callback: OpenSearchAPI.callbackFn<API.Ml_SearchConnectors_Response>,
    ): Transport.TransportRequestCallback;
    searchConnectors(
      params: API.Ml_SearchConnectors_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_SearchConnectors_Response>,
    ): Transport.TransportRequestCallback;
    searchConnectors(
      params: API.Ml_SearchConnectors_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_SearchConnectors_Response>,
    ): Transport.TransportRequestCallback;
    deleteConnector(
      params: API.Ml_DeleteConnector_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_DeleteConnector_Response>;
    deleteConnector(
      params: API.Ml_DeleteConnector_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_DeleteConnector_Response>,
    ): Transport.TransportRequestCallback;
    deleteConnector(
      params: API.Ml_DeleteConnector_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_DeleteConnector_Response>,
    ): Transport.TransportRequestCallback;
    getConnector(
      params: API.Ml_GetConnector_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_GetConnector_Response>;
    getConnector(
      params: API.Ml_GetConnector_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_GetConnector_Response>,
    ): Transport.TransportRequestCallback;
    getConnector(
      params: API.Ml_GetConnector_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_GetConnector_Response>,
    ): Transport.TransportRequestCallback;
    updateConnector(
      params: API.Ml_UpdateConnector_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_UpdateConnector_Response>;
    updateConnector(
      params: API.Ml_UpdateConnector_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_UpdateConnector_Response>,
    ): Transport.TransportRequestCallback;
    updateConnector(
      params: API.Ml_UpdateConnector_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_UpdateConnector_Response>,
    ): Transport.TransportRequestCallback;
    deleteController(
      params: API.Ml_DeleteController_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_DeleteController_Response>;
    deleteController(
      params: API.Ml_DeleteController_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_DeleteController_Response>,
    ): Transport.TransportRequestCallback;
    deleteController(
      params: API.Ml_DeleteController_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_DeleteController_Response>,
    ): Transport.TransportRequestCallback;
    getController(
      params: API.Ml_GetController_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_GetController_Response>;
    getController(
      params: API.Ml_GetController_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_GetController_Response>,
    ): Transport.TransportRequestCallback;
    getController(
      params: API.Ml_GetController_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_GetController_Response>,
    ): Transport.TransportRequestCallback;
    createController(
      params: API.Ml_CreateController_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_CreateController_Response>;
    createController(
      params: API.Ml_CreateController_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_CreateController_Response>,
    ): Transport.TransportRequestCallback;
    createController(
      params: API.Ml_CreateController_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_CreateController_Response>,
    ): Transport.TransportRequestCallback;
    updateController(
      params: API.Ml_UpdateController_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_UpdateController_Response>;
    updateController(
      params: API.Ml_UpdateController_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_UpdateController_Response>,
    ): Transport.TransportRequestCallback;
    updateController(
      params: API.Ml_UpdateController_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_UpdateController_Response>,
    ): Transport.TransportRequestCallback;
    getAllMemories(
      params?: API.Ml_GetAllMemories_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_GetAllMemories_Response>;
    getAllMemories(
      callback: OpenSearchAPI.callbackFn<API.Ml_GetAllMemories_Response>,
    ): Transport.TransportRequestCallback;
    getAllMemories(
      params: API.Ml_GetAllMemories_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_GetAllMemories_Response>,
    ): Transport.TransportRequestCallback;
    getAllMemories(
      params: API.Ml_GetAllMemories_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_GetAllMemories_Response>,
    ): Transport.TransportRequestCallback;
    createMemory(
      params?: API.Ml_CreateMemory_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_CreateMemory_Response>;
    createMemory(
      callback: OpenSearchAPI.callbackFn<API.Ml_CreateMemory_Response>,
    ): Transport.TransportRequestCallback;
    createMemory(
      params: API.Ml_CreateMemory_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_CreateMemory_Response>,
    ): Transport.TransportRequestCallback;
    createMemory(
      params: API.Ml_CreateMemory_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_CreateMemory_Response>,
    ): Transport.TransportRequestCallback;
    createMemoryContainer(
      params?: API.Ml_CreateMemoryContainer_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_CreateMemoryContainer_Response>;
    createMemoryContainer(
      callback: OpenSearchAPI.callbackFn<API.Ml_CreateMemoryContainer_Response>,
    ): Transport.TransportRequestCallback;
    createMemoryContainer(
      params: API.Ml_CreateMemoryContainer_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_CreateMemoryContainer_Response>,
    ): Transport.TransportRequestCallback;
    createMemoryContainer(
      params: API.Ml_CreateMemoryContainer_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_CreateMemoryContainer_Response>,
    ): Transport.TransportRequestCallback;
    searchMemoryContainer(
      params?: API.Ml_SearchMemoryContainer_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_SearchMemoryContainer_Response>;
    searchMemoryContainer(
      callback: OpenSearchAPI.callbackFn<API.Ml_SearchMemoryContainer_Response>,
    ): Transport.TransportRequestCallback;
    searchMemoryContainer(
      params: API.Ml_SearchMemoryContainer_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_SearchMemoryContainer_Response>,
    ): Transport.TransportRequestCallback;
    searchMemoryContainer(
      params: API.Ml_SearchMemoryContainer_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_SearchMemoryContainer_Response>,
    ): Transport.TransportRequestCallback;
    deleteMemoryContainer(
      params: API.Ml_DeleteMemoryContainer_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_DeleteMemoryContainer_Response>;
    deleteMemoryContainer(
      params: API.Ml_DeleteMemoryContainer_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_DeleteMemoryContainer_Response>,
    ): Transport.TransportRequestCallback;
    deleteMemoryContainer(
      params: API.Ml_DeleteMemoryContainer_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_DeleteMemoryContainer_Response>,
    ): Transport.TransportRequestCallback;
    getMemoryContainer(
      params: API.Ml_GetMemoryContainer_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_GetMemoryContainer_Response>;
    getMemoryContainer(
      params: API.Ml_GetMemoryContainer_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_GetMemoryContainer_Response>,
    ): Transport.TransportRequestCallback;
    getMemoryContainer(
      params: API.Ml_GetMemoryContainer_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_GetMemoryContainer_Response>,
    ): Transport.TransportRequestCallback;
    updateMemoryContainer(
      params: API.Ml_UpdateMemoryContainer_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_UpdateMemoryContainer_Response>;
    updateMemoryContainer(
      params: API.Ml_UpdateMemoryContainer_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_UpdateMemoryContainer_Response>,
    ): Transport.TransportRequestCallback;
    updateMemoryContainer(
      params: API.Ml_UpdateMemoryContainer_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_UpdateMemoryContainer_Response>,
    ): Transport.TransportRequestCallback;
    addAgenticMemory(
      params: API.Ml_AddAgenticMemory_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_AddAgenticMemory_Response>;
    addAgenticMemory(
      params: API.Ml_AddAgenticMemory_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_AddAgenticMemory_Response>,
    ): Transport.TransportRequestCallback;
    addAgenticMemory(
      params: API.Ml_AddAgenticMemory_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_AddAgenticMemory_Response>,
    ): Transport.TransportRequestCallback;
    deleteAgenticMemoryQuery(
      params: API.Ml_DeleteAgenticMemoryQuery_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_DeleteAgenticMemoryQuery_Response>;
    deleteAgenticMemoryQuery(
      params: API.Ml_DeleteAgenticMemoryQuery_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_DeleteAgenticMemoryQuery_Response>,
    ): Transport.TransportRequestCallback;
    deleteAgenticMemoryQuery(
      params: API.Ml_DeleteAgenticMemoryQuery_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_DeleteAgenticMemoryQuery_Response>,
    ): Transport.TransportRequestCallback;
    searchAgenticMemory(
      params: API.Ml_SearchAgenticMemory_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_SearchAgenticMemory_Response>;
    searchAgenticMemory(
      params: API.Ml_SearchAgenticMemory_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_SearchAgenticMemory_Response>,
    ): Transport.TransportRequestCallback;
    searchAgenticMemory(
      params: API.Ml_SearchAgenticMemory_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_SearchAgenticMemory_Response>,
    ): Transport.TransportRequestCallback;
    deleteAgenticMemory(
      params: API.Ml_DeleteAgenticMemory_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_DeleteAgenticMemory_Response>;
    deleteAgenticMemory(
      params: API.Ml_DeleteAgenticMemory_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_DeleteAgenticMemory_Response>,
    ): Transport.TransportRequestCallback;
    deleteAgenticMemory(
      params: API.Ml_DeleteAgenticMemory_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_DeleteAgenticMemory_Response>,
    ): Transport.TransportRequestCallback;
    getAgenticMemory(
      params: API.Ml_GetAgenticMemory_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_GetAgenticMemory_Response>;
    getAgenticMemory(
      params: API.Ml_GetAgenticMemory_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_GetAgenticMemory_Response>,
    ): Transport.TransportRequestCallback;
    getAgenticMemory(
      params: API.Ml_GetAgenticMemory_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_GetAgenticMemory_Response>,
    ): Transport.TransportRequestCallback;
    updateAgenticMemory(
      params: API.Ml_UpdateAgenticMemory_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_UpdateAgenticMemory_Response>;
    updateAgenticMemory(
      params: API.Ml_UpdateAgenticMemory_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_UpdateAgenticMemory_Response>,
    ): Transport.TransportRequestCallback;
    updateAgenticMemory(
      params: API.Ml_UpdateAgenticMemory_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_UpdateAgenticMemory_Response>,
    ): Transport.TransportRequestCallback;
    createMemoryContainerSession(
      params: API.Ml_CreateMemoryContainerSession_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_CreateMemoryContainerSession_Response>;
    createMemoryContainerSession(
      params: API.Ml_CreateMemoryContainerSession_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_CreateMemoryContainerSession_Response>,
    ): Transport.TransportRequestCallback;
    createMemoryContainerSession(
      params: API.Ml_CreateMemoryContainerSession_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_CreateMemoryContainerSession_Response>,
    ): Transport.TransportRequestCallback;
    searchMemory(
      params?: API.Ml_SearchMemory_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_SearchMemory_Response>;
    searchMemory(
      callback: OpenSearchAPI.callbackFn<API.Ml_SearchMemory_Response>,
    ): Transport.TransportRequestCallback;
    searchMemory(
      params: API.Ml_SearchMemory_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_SearchMemory_Response>,
    ): Transport.TransportRequestCallback;
    searchMemory(
      params: API.Ml_SearchMemory_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_SearchMemory_Response>,
    ): Transport.TransportRequestCallback;
    deleteMemory(
      params: API.Ml_DeleteMemory_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_DeleteMemory_Response>;
    deleteMemory(
      params: API.Ml_DeleteMemory_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_DeleteMemory_Response>,
    ): Transport.TransportRequestCallback;
    deleteMemory(
      params: API.Ml_DeleteMemory_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_DeleteMemory_Response>,
    ): Transport.TransportRequestCallback;
    getMemory(
      params: API.Ml_GetMemory_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_GetMemory_Response>;
    getMemory(
      params: API.Ml_GetMemory_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_GetMemory_Response>,
    ): Transport.TransportRequestCallback;
    getMemory(
      params: API.Ml_GetMemory_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_GetMemory_Response>,
    ): Transport.TransportRequestCallback;
    updateMemory(
      params: API.Ml_UpdateMemory_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_UpdateMemory_Response>;
    updateMemory(
      params: API.Ml_UpdateMemory_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_UpdateMemory_Response>,
    ): Transport.TransportRequestCallback;
    updateMemory(
      params: API.Ml_UpdateMemory_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_UpdateMemory_Response>,
    ): Transport.TransportRequestCallback;
    searchMessage(
      params: API.Ml_SearchMessage_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_SearchMessage_Response>;
    searchMessage(
      params: API.Ml_SearchMessage_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_SearchMessage_Response>,
    ): Transport.TransportRequestCallback;
    searchMessage(
      params: API.Ml_SearchMessage_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_SearchMessage_Response>,
    ): Transport.TransportRequestCallback;
    getAllMessages(
      params: API.Ml_GetAllMessages_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_GetAllMessages_Response>;
    getAllMessages(
      params: API.Ml_GetAllMessages_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_GetAllMessages_Response>,
    ): Transport.TransportRequestCallback;
    getAllMessages(
      params: API.Ml_GetAllMessages_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_GetAllMessages_Response>,
    ): Transport.TransportRequestCallback;
    createMessage(
      params: API.Ml_CreateMessage_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_CreateMessage_Response>;
    createMessage(
      params: API.Ml_CreateMessage_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_CreateMessage_Response>,
    ): Transport.TransportRequestCallback;
    createMessage(
      params: API.Ml_CreateMessage_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_CreateMessage_Response>,
    ): Transport.TransportRequestCallback;
    getMessage(
      params: API.Ml_GetMessage_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_GetMessage_Response>;
    getMessage(
      params: API.Ml_GetMessage_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_GetMessage_Response>,
    ): Transport.TransportRequestCallback;
    getMessage(
      params: API.Ml_GetMessage_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_GetMessage_Response>,
    ): Transport.TransportRequestCallback;
    updateMessage(
      params: API.Ml_UpdateMessage_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_UpdateMessage_Response>;
    updateMessage(
      params: API.Ml_UpdateMessage_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_UpdateMessage_Response>,
    ): Transport.TransportRequestCallback;
    updateMessage(
      params: API.Ml_UpdateMessage_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_UpdateMessage_Response>,
    ): Transport.TransportRequestCallback;
    getMessageTraces(
      params: API.Ml_GetMessageTraces_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_GetMessageTraces_Response>;
    getMessageTraces(
      params: API.Ml_GetMessageTraces_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_GetMessageTraces_Response>,
    ): Transport.TransportRequestCallback;
    getMessageTraces(
      params: API.Ml_GetMessageTraces_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_GetMessageTraces_Response>,
    ): Transport.TransportRequestCallback;
    registerModelGroup(
      params?: API.Ml_RegisterModelGroup_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_RegisterModelGroup_Response>;
    registerModelGroup(
      callback: OpenSearchAPI.callbackFn<API.Ml_RegisterModelGroup_Response>,
    ): Transport.TransportRequestCallback;
    registerModelGroup(
      params: API.Ml_RegisterModelGroup_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_RegisterModelGroup_Response>,
    ): Transport.TransportRequestCallback;
    registerModelGroup(
      params: API.Ml_RegisterModelGroup_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_RegisterModelGroup_Response>,
    ): Transport.TransportRequestCallback;
    searchModelGroup(
      params?: API.Ml_SearchModelGroup_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_SearchModelGroup_Response>;
    searchModelGroup(
      callback: OpenSearchAPI.callbackFn<API.Ml_SearchModelGroup_Response>,
    ): Transport.TransportRequestCallback;
    searchModelGroup(
      params: API.Ml_SearchModelGroup_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_SearchModelGroup_Response>,
    ): Transport.TransportRequestCallback;
    searchModelGroup(
      params: API.Ml_SearchModelGroup_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_SearchModelGroup_Response>,
    ): Transport.TransportRequestCallback;
    deleteModelGroup(
      params: API.Ml_DeleteModelGroup_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_DeleteModelGroup_Response>;
    deleteModelGroup(
      params: API.Ml_DeleteModelGroup_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_DeleteModelGroup_Response>,
    ): Transport.TransportRequestCallback;
    deleteModelGroup(
      params: API.Ml_DeleteModelGroup_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_DeleteModelGroup_Response>,
    ): Transport.TransportRequestCallback;
    getModelGroup(
      params: API.Ml_GetModelGroup_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_GetModelGroup_Response>;
    getModelGroup(
      params: API.Ml_GetModelGroup_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_GetModelGroup_Response>,
    ): Transport.TransportRequestCallback;
    getModelGroup(
      params: API.Ml_GetModelGroup_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_GetModelGroup_Response>,
    ): Transport.TransportRequestCallback;
    updateModelGroup(
      params: API.Ml_UpdateModelGroup_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_UpdateModelGroup_Response>;
    updateModelGroup(
      params: API.Ml_UpdateModelGroup_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_UpdateModelGroup_Response>,
    ): Transport.TransportRequestCallback;
    updateModelGroup(
      params: API.Ml_UpdateModelGroup_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_UpdateModelGroup_Response>,
    ): Transport.TransportRequestCallback;
    registerModel(
      params?: API.Ml_RegisterModel_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_RegisterModel_Response>;
    registerModel(
      callback: OpenSearchAPI.callbackFn<API.Ml_RegisterModel_Response>,
    ): Transport.TransportRequestCallback;
    registerModel(
      params: API.Ml_RegisterModel_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_RegisterModel_Response>,
    ): Transport.TransportRequestCallback;
    registerModel(
      params: API.Ml_RegisterModel_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_RegisterModel_Response>,
    ): Transport.TransportRequestCallback;
    registerModelMeta(
      params?: API.Ml_RegisterModelMeta_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_RegisterModelMeta_Response>;
    registerModelMeta(
      callback: OpenSearchAPI.callbackFn<API.Ml_RegisterModelMeta_Response>,
    ): Transport.TransportRequestCallback;
    registerModelMeta(
      params: API.Ml_RegisterModelMeta_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_RegisterModelMeta_Response>,
    ): Transport.TransportRequestCallback;
    registerModelMeta(
      params: API.Ml_RegisterModelMeta_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_RegisterModelMeta_Response>,
    ): Transport.TransportRequestCallback;
    searchModels(
      params?: API.Ml_SearchModels_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_SearchModels_Response>;
    searchModels(
      callback: OpenSearchAPI.callbackFn<API.Ml_SearchModels_Response>,
    ): Transport.TransportRequestCallback;
    searchModels(
      params: API.Ml_SearchModels_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_SearchModels_Response>,
    ): Transport.TransportRequestCallback;
    searchModels(
      params: API.Ml_SearchModels_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_SearchModels_Response>,
    ): Transport.TransportRequestCallback;
    undeployModel(
      params?: API.Ml_UndeployModel_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_UndeployModel_Response>;
    undeployModel(
      callback: OpenSearchAPI.callbackFn<API.Ml_UndeployModel_Response>,
    ): Transport.TransportRequestCallback;
    undeployModel(
      params: API.Ml_UndeployModel_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_UndeployModel_Response>,
    ): Transport.TransportRequestCallback;
    undeployModel(
      params: API.Ml_UndeployModel_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_UndeployModel_Response>,
    ): Transport.TransportRequestCallback;
    unloadModel(
      params?: API.Ml_UnloadModel_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_UnloadModel_Response>;
    unloadModel(
      callback: OpenSearchAPI.callbackFn<API.Ml_UnloadModel_Response>,
    ): Transport.TransportRequestCallback;
    unloadModel(
      params: API.Ml_UnloadModel_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_UnloadModel_Response>,
    ): Transport.TransportRequestCallback;
    unloadModel(
      params: API.Ml_UnloadModel_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_UnloadModel_Response>,
    ): Transport.TransportRequestCallback;
    uploadModel(
      params?: API.Ml_UploadModel_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_UploadModel_Response>;
    uploadModel(
      callback: OpenSearchAPI.callbackFn<API.Ml_UploadModel_Response>,
    ): Transport.TransportRequestCallback;
    uploadModel(
      params: API.Ml_UploadModel_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_UploadModel_Response>,
    ): Transport.TransportRequestCallback;
    uploadModel(
      params: API.Ml_UploadModel_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_UploadModel_Response>,
    ): Transport.TransportRequestCallback;
    deleteModel(
      params: API.Ml_DeleteModel_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_DeleteModel_Response>;
    deleteModel(
      params: API.Ml_DeleteModel_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_DeleteModel_Response>,
    ): Transport.TransportRequestCallback;
    deleteModel(
      params: API.Ml_DeleteModel_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_DeleteModel_Response>,
    ): Transport.TransportRequestCallback;
    getModel(
      params: API.Ml_GetModel_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_GetModel_Response>;
    getModel(
      params: API.Ml_GetModel_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_GetModel_Response>,
    ): Transport.TransportRequestCallback;
    getModel(
      params: API.Ml_GetModel_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_GetModel_Response>,
    ): Transport.TransportRequestCallback;
    updateModel(
      params: API.Ml_UpdateModel_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_UpdateModel_Response>;
    updateModel(
      params: API.Ml_UpdateModel_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_UpdateModel_Response>,
    ): Transport.TransportRequestCallback;
    updateModel(
      params: API.Ml_UpdateModel_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_UpdateModel_Response>,
    ): Transport.TransportRequestCallback;
    deployModel(
      params: API.Ml_DeployModel_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_DeployModel_Response>;
    deployModel(
      params: API.Ml_DeployModel_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_DeployModel_Response>,
    ): Transport.TransportRequestCallback;
    deployModel(
      params: API.Ml_DeployModel_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_DeployModel_Response>,
    ): Transport.TransportRequestCallback;
    loadModel(
      params: API.Ml_LoadModel_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_LoadModel_Response>;
    loadModel(
      params: API.Ml_LoadModel_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_LoadModel_Response>,
    ): Transport.TransportRequestCallback;
    loadModel(
      params: API.Ml_LoadModel_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_LoadModel_Response>,
    ): Transport.TransportRequestCallback;
    predictModel(
      params: API.Ml_PredictModel_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_PredictModel_Response>;
    predictModel(
      params: API.Ml_PredictModel_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_PredictModel_Response>,
    ): Transport.TransportRequestCallback;
    predictModel(
      params: API.Ml_PredictModel_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_PredictModel_Response>,
    ): Transport.TransportRequestCallback;
    predictModelStream(
      params: API.Ml_PredictModelStream_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_PredictModelStream_Response>;
    predictModelStream(
      params: API.Ml_PredictModelStream_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_PredictModelStream_Response>,
    ): Transport.TransportRequestCallback;
    predictModelStream(
      params: API.Ml_PredictModelStream_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_PredictModelStream_Response>,
    ): Transport.TransportRequestCallback;
    chunkModel(
      params: API.Ml_ChunkModel_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_ChunkModel_Response>;
    chunkModel(
      params: API.Ml_ChunkModel_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_ChunkModel_Response>,
    ): Transport.TransportRequestCallback;
    chunkModel(
      params: API.Ml_ChunkModel_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_ChunkModel_Response>,
    ): Transport.TransportRequestCallback;
    uploadChunk(
      params: API.Ml_UploadChunk_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_UploadChunk_Response>;
    uploadChunk(
      params: API.Ml_UploadChunk_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_UploadChunk_Response>,
    ): Transport.TransportRequestCallback;
    uploadChunk(
      params: API.Ml_UploadChunk_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_UploadChunk_Response>,
    ): Transport.TransportRequestCallback;
    createModelMeta(
      params?: API.Ml_CreateModelMeta_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_CreateModelMeta_Response>;
    createModelMeta(
      callback: OpenSearchAPI.callbackFn<API.Ml_CreateModelMeta_Response>,
    ): Transport.TransportRequestCallback;
    createModelMeta(
      params: API.Ml_CreateModelMeta_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_CreateModelMeta_Response>,
    ): Transport.TransportRequestCallback;
    createModelMeta(
      params: API.Ml_CreateModelMeta_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_CreateModelMeta_Response>,
    ): Transport.TransportRequestCallback;
    getProfile(
      params?: API.Ml_GetProfile_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_GetProfile_Response>;
    getProfile(
      callback: OpenSearchAPI.callbackFn<API.Ml_GetProfile_Response>,
    ): Transport.TransportRequestCallback;
    getProfile(
      params: API.Ml_GetProfile_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_GetProfile_Response>,
    ): Transport.TransportRequestCallback;
    getProfile(
      params: API.Ml_GetProfile_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_GetProfile_Response>,
    ): Transport.TransportRequestCallback;
    getProfileModels(
      params?: API.Ml_GetProfileModels_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_GetProfileModels_Response>;
    getProfileModels(
      callback: OpenSearchAPI.callbackFn<API.Ml_GetProfileModels_Response>,
    ): Transport.TransportRequestCallback;
    getProfileModels(
      params: API.Ml_GetProfileModels_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_GetProfileModels_Response>,
    ): Transport.TransportRequestCallback;
    getProfileModels(
      params: API.Ml_GetProfileModels_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_GetProfileModels_Response>,
    ): Transport.TransportRequestCallback;
    getProfileTasks(
      params?: API.Ml_GetProfileTasks_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_GetProfileTasks_Response>;
    getProfileTasks(
      callback: OpenSearchAPI.callbackFn<API.Ml_GetProfileTasks_Response>,
    ): Transport.TransportRequestCallback;
    getProfileTasks(
      params: API.Ml_GetProfileTasks_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_GetProfileTasks_Response>,
    ): Transport.TransportRequestCallback;
    getProfileTasks(
      params: API.Ml_GetProfileTasks_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_GetProfileTasks_Response>,
    ): Transport.TransportRequestCallback;
    searchTasks(
      params?: API.Ml_SearchTasks_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_SearchTasks_Response>;
    searchTasks(
      callback: OpenSearchAPI.callbackFn<API.Ml_SearchTasks_Response>,
    ): Transport.TransportRequestCallback;
    searchTasks(
      params: API.Ml_SearchTasks_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_SearchTasks_Response>,
    ): Transport.TransportRequestCallback;
    searchTasks(
      params: API.Ml_SearchTasks_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_SearchTasks_Response>,
    ): Transport.TransportRequestCallback;
    deleteTask(
      params: API.Ml_DeleteTask_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_DeleteTask_Response>;
    deleteTask(
      params: API.Ml_DeleteTask_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_DeleteTask_Response>,
    ): Transport.TransportRequestCallback;
    deleteTask(
      params: API.Ml_DeleteTask_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_DeleteTask_Response>,
    ): Transport.TransportRequestCallback;
    getTask(
      params: API.Ml_GetTask_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_GetTask_Response>;
    getTask(
      params: API.Ml_GetTask_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_GetTask_Response>,
    ): Transport.TransportRequestCallback;
    getTask(
      params: API.Ml_GetTask_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_GetTask_Response>,
    ): Transport.TransportRequestCallback;
    getAllTools(
      params?: API.Ml_GetAllTools_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_GetAllTools_Response>;
    getAllTools(
      callback: OpenSearchAPI.callbackFn<API.Ml_GetAllTools_Response>,
    ): Transport.TransportRequestCallback;
    getAllTools(
      params: API.Ml_GetAllTools_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_GetAllTools_Response>,
    ): Transport.TransportRequestCallback;
    getAllTools(
      params: API.Ml_GetAllTools_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_GetAllTools_Response>,
    ): Transport.TransportRequestCallback;
    executeTool(
      params: API.Ml_ExecuteTool_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_ExecuteTool_Response>;
    executeTool(
      params: API.Ml_ExecuteTool_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_ExecuteTool_Response>,
    ): Transport.TransportRequestCallback;
    executeTool(
      params: API.Ml_ExecuteTool_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_ExecuteTool_Response>,
    ): Transport.TransportRequestCallback;
    getTool(
      params: API.Ml_GetTool_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ml_GetTool_Response>;
    getTool(
      params: API.Ml_GetTool_Request,
      callback: OpenSearchAPI.callbackFn<API.Ml_GetTool_Response>,
    ): Transport.TransportRequestCallback;
    getTool(
      params: API.Ml_GetTool_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ml_GetTool_Response>,
    ): Transport.TransportRequestCallback;
  };

  neural: {
    stats(
      params?: API.Neural_Stats_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Neural_Stats_Response>;
    stats(
      callback: OpenSearchAPI.callbackFn<API.Neural_Stats_Response>,
    ): Transport.TransportRequestCallback;
    stats(
      params: API.Neural_Stats_Request,
      callback: OpenSearchAPI.callbackFn<API.Neural_Stats_Response>,
    ): Transport.TransportRequestCallback;
    stats(
      params: API.Neural_Stats_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Neural_Stats_Response>,
    ): Transport.TransportRequestCallback;
  };

  nodes: {
    info(
      params?: API.Nodes_Info_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Nodes_Info_Response>;
    info(
      callback: OpenSearchAPI.callbackFn<API.Nodes_Info_Response>,
    ): Transport.TransportRequestCallback;
    info(
      params: API.Nodes_Info_Request,
      callback: OpenSearchAPI.callbackFn<API.Nodes_Info_Response>,
    ): Transport.TransportRequestCallback;
    info(
      params: API.Nodes_Info_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Nodes_Info_Response>,
    ): Transport.TransportRequestCallback;
    hotThreads(
      params?: API.Nodes_HotThreads_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Nodes_HotThreads_Response>;
    hotThreads(
      callback: OpenSearchAPI.callbackFn<API.Nodes_HotThreads_Response>,
    ): Transport.TransportRequestCallback;
    hotThreads(
      params: API.Nodes_HotThreads_Request,
      callback: OpenSearchAPI.callbackFn<API.Nodes_HotThreads_Response>,
    ): Transport.TransportRequestCallback;
    hotThreads(
      params: API.Nodes_HotThreads_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Nodes_HotThreads_Response>,
    ): Transport.TransportRequestCallback;
    reloadSecureSettings(
      params?: API.Nodes_ReloadSecureSettings_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Nodes_ReloadSecureSettings_Response>;
    reloadSecureSettings(
      callback: OpenSearchAPI.callbackFn<API.Nodes_ReloadSecureSettings_Response>,
    ): Transport.TransportRequestCallback;
    reloadSecureSettings(
      params: API.Nodes_ReloadSecureSettings_Request,
      callback: OpenSearchAPI.callbackFn<API.Nodes_ReloadSecureSettings_Response>,
    ): Transport.TransportRequestCallback;
    reloadSecureSettings(
      params: API.Nodes_ReloadSecureSettings_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Nodes_ReloadSecureSettings_Response>,
    ): Transport.TransportRequestCallback;
    stats(
      params?: API.Nodes_Stats_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Nodes_Stats_Response>;
    stats(
      callback: OpenSearchAPI.callbackFn<API.Nodes_Stats_Response>,
    ): Transport.TransportRequestCallback;
    stats(
      params: API.Nodes_Stats_Request,
      callback: OpenSearchAPI.callbackFn<API.Nodes_Stats_Response>,
    ): Transport.TransportRequestCallback;
    stats(
      params: API.Nodes_Stats_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Nodes_Stats_Response>,
    ): Transport.TransportRequestCallback;
    usage(
      params?: API.Nodes_Usage_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Nodes_Usage_Response>;
    usage(
      callback: OpenSearchAPI.callbackFn<API.Nodes_Usage_Response>,
    ): Transport.TransportRequestCallback;
    usage(
      params: API.Nodes_Usage_Request,
      callback: OpenSearchAPI.callbackFn<API.Nodes_Usage_Response>,
    ): Transport.TransportRequestCallback;
    usage(
      params: API.Nodes_Usage_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Nodes_Usage_Response>,
    ): Transport.TransportRequestCallback;
  };

  notifications: {
    listChannels(
      params?: API.Notifications_ListChannels_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Notifications_ListChannels_Response>;
    listChannels(
      callback: OpenSearchAPI.callbackFn<API.Notifications_ListChannels_Response>,
    ): Transport.TransportRequestCallback;
    listChannels(
      params: API.Notifications_ListChannels_Request,
      callback: OpenSearchAPI.callbackFn<API.Notifications_ListChannels_Response>,
    ): Transport.TransportRequestCallback;
    listChannels(
      params: API.Notifications_ListChannels_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Notifications_ListChannels_Response>,
    ): Transport.TransportRequestCallback;
    deleteConfigs(
      params: API.Notifications_DeleteConfigs_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Notifications_DeleteConfigs_Response>;
    deleteConfigs(
      params: API.Notifications_DeleteConfigs_Request,
      callback: OpenSearchAPI.callbackFn<API.Notifications_DeleteConfigs_Response>,
    ): Transport.TransportRequestCallback;
    deleteConfigs(
      params: API.Notifications_DeleteConfigs_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Notifications_DeleteConfigs_Response>,
    ): Transport.TransportRequestCallback;
    getConfigs(
      params?: API.Notifications_GetConfigs_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Notifications_GetConfigs_Response>;
    getConfigs(
      callback: OpenSearchAPI.callbackFn<API.Notifications_GetConfigs_Response>,
    ): Transport.TransportRequestCallback;
    getConfigs(
      params: API.Notifications_GetConfigs_Request,
      callback: OpenSearchAPI.callbackFn<API.Notifications_GetConfigs_Response>,
    ): Transport.TransportRequestCallback;
    getConfigs(
      params: API.Notifications_GetConfigs_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Notifications_GetConfigs_Response>,
    ): Transport.TransportRequestCallback;
    createConfig(
      params: API.Notifications_CreateConfig_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Notifications_CreateConfig_Response>;
    createConfig(
      params: API.Notifications_CreateConfig_Request,
      callback: OpenSearchAPI.callbackFn<API.Notifications_CreateConfig_Response>,
    ): Transport.TransportRequestCallback;
    createConfig(
      params: API.Notifications_CreateConfig_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Notifications_CreateConfig_Response>,
    ): Transport.TransportRequestCallback;
    deleteConfig(
      params: API.Notifications_DeleteConfig_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Notifications_DeleteConfig_Response>;
    deleteConfig(
      params: API.Notifications_DeleteConfig_Request,
      callback: OpenSearchAPI.callbackFn<API.Notifications_DeleteConfig_Response>,
    ): Transport.TransportRequestCallback;
    deleteConfig(
      params: API.Notifications_DeleteConfig_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Notifications_DeleteConfig_Response>,
    ): Transport.TransportRequestCallback;
    getConfig(
      params: API.Notifications_GetConfig_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Notifications_GetConfig_Response>;
    getConfig(
      params: API.Notifications_GetConfig_Request,
      callback: OpenSearchAPI.callbackFn<API.Notifications_GetConfig_Response>,
    ): Transport.TransportRequestCallback;
    getConfig(
      params: API.Notifications_GetConfig_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Notifications_GetConfig_Response>,
    ): Transport.TransportRequestCallback;
    updateConfig(
      params: API.Notifications_UpdateConfig_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Notifications_UpdateConfig_Response>;
    updateConfig(
      params: API.Notifications_UpdateConfig_Request,
      callback: OpenSearchAPI.callbackFn<API.Notifications_UpdateConfig_Response>,
    ): Transport.TransportRequestCallback;
    updateConfig(
      params: API.Notifications_UpdateConfig_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Notifications_UpdateConfig_Response>,
    ): Transport.TransportRequestCallback;
    sendTest(
      params: API.Notifications_SendTest_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Notifications_SendTest_Response>;
    sendTest(
      params: API.Notifications_SendTest_Request,
      callback: OpenSearchAPI.callbackFn<API.Notifications_SendTest_Response>,
    ): Transport.TransportRequestCallback;
    sendTest(
      params: API.Notifications_SendTest_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Notifications_SendTest_Response>,
    ): Transport.TransportRequestCallback;
    listFeatures(
      params?: API.Notifications_ListFeatures_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Notifications_ListFeatures_Response>;
    listFeatures(
      callback: OpenSearchAPI.callbackFn<API.Notifications_ListFeatures_Response>,
    ): Transport.TransportRequestCallback;
    listFeatures(
      params: API.Notifications_ListFeatures_Request,
      callback: OpenSearchAPI.callbackFn<API.Notifications_ListFeatures_Response>,
    ): Transport.TransportRequestCallback;
    listFeatures(
      params: API.Notifications_ListFeatures_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Notifications_ListFeatures_Response>,
    ): Transport.TransportRequestCallback;
  };

  observability: {
    getLocalstats(
      params?: API.Observability_GetLocalstats_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Observability_GetLocalstats_Response>;
    getLocalstats(
      callback: OpenSearchAPI.callbackFn<API.Observability_GetLocalstats_Response>,
    ): Transport.TransportRequestCallback;
    getLocalstats(
      params: API.Observability_GetLocalstats_Request,
      callback: OpenSearchAPI.callbackFn<API.Observability_GetLocalstats_Response>,
    ): Transport.TransportRequestCallback;
    getLocalstats(
      params: API.Observability_GetLocalstats_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Observability_GetLocalstats_Response>,
    ): Transport.TransportRequestCallback;
    deleteObjects(
      params?: API.Observability_DeleteObjects_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Observability_DeleteObjects_Response>;
    deleteObjects(
      callback: OpenSearchAPI.callbackFn<API.Observability_DeleteObjects_Response>,
    ): Transport.TransportRequestCallback;
    deleteObjects(
      params: API.Observability_DeleteObjects_Request,
      callback: OpenSearchAPI.callbackFn<API.Observability_DeleteObjects_Response>,
    ): Transport.TransportRequestCallback;
    deleteObjects(
      params: API.Observability_DeleteObjects_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Observability_DeleteObjects_Response>,
    ): Transport.TransportRequestCallback;
    listObjects(
      params?: API.Observability_ListObjects_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Observability_ListObjects_Response>;
    listObjects(
      callback: OpenSearchAPI.callbackFn<API.Observability_ListObjects_Response>,
    ): Transport.TransportRequestCallback;
    listObjects(
      params: API.Observability_ListObjects_Request,
      callback: OpenSearchAPI.callbackFn<API.Observability_ListObjects_Response>,
    ): Transport.TransportRequestCallback;
    listObjects(
      params: API.Observability_ListObjects_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Observability_ListObjects_Response>,
    ): Transport.TransportRequestCallback;
    createObject(
      params?: API.Observability_CreateObject_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Observability_CreateObject_Response>;
    createObject(
      callback: OpenSearchAPI.callbackFn<API.Observability_CreateObject_Response>,
    ): Transport.TransportRequestCallback;
    createObject(
      params: API.Observability_CreateObject_Request,
      callback: OpenSearchAPI.callbackFn<API.Observability_CreateObject_Response>,
    ): Transport.TransportRequestCallback;
    createObject(
      params: API.Observability_CreateObject_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Observability_CreateObject_Response>,
    ): Transport.TransportRequestCallback;
    deleteObject(
      params: API.Observability_DeleteObject_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Observability_DeleteObject_Response>;
    deleteObject(
      params: API.Observability_DeleteObject_Request,
      callback: OpenSearchAPI.callbackFn<API.Observability_DeleteObject_Response>,
    ): Transport.TransportRequestCallback;
    deleteObject(
      params: API.Observability_DeleteObject_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Observability_DeleteObject_Response>,
    ): Transport.TransportRequestCallback;
    getObject(
      params: API.Observability_GetObject_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Observability_GetObject_Response>;
    getObject(
      params: API.Observability_GetObject_Request,
      callback: OpenSearchAPI.callbackFn<API.Observability_GetObject_Response>,
    ): Transport.TransportRequestCallback;
    getObject(
      params: API.Observability_GetObject_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Observability_GetObject_Response>,
    ): Transport.TransportRequestCallback;
    updateObject(
      params: API.Observability_UpdateObject_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Observability_UpdateObject_Response>;
    updateObject(
      params: API.Observability_UpdateObject_Request,
      callback: OpenSearchAPI.callbackFn<API.Observability_UpdateObject_Response>,
    ): Transport.TransportRequestCallback;
    updateObject(
      params: API.Observability_UpdateObject_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Observability_UpdateObject_Response>,
    ): Transport.TransportRequestCallback;
  };

  ppl: {
    query(
      params: API.Ppl_Query_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ppl_Query_Response>;
    query(
      params: API.Ppl_Query_Request,
      callback: OpenSearchAPI.callbackFn<API.Ppl_Query_Response>,
    ): Transport.TransportRequestCallback;
    query(
      params: API.Ppl_Query_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ppl_Query_Response>,
    ): Transport.TransportRequestCallback;
    explain(
      params: API.Ppl_Explain_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ppl_Explain_Response>;
    explain(
      params: API.Ppl_Explain_Request,
      callback: OpenSearchAPI.callbackFn<API.Ppl_Explain_Response>,
    ): Transport.TransportRequestCallback;
    explain(
      params: API.Ppl_Explain_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ppl_Explain_Response>,
    ): Transport.TransportRequestCallback;
    getStats(
      params?: API.Ppl_GetStats_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ppl_GetStats_Response>;
    getStats(
      callback: OpenSearchAPI.callbackFn<API.Ppl_GetStats_Response>,
    ): Transport.TransportRequestCallback;
    getStats(
      params: API.Ppl_GetStats_Request,
      callback: OpenSearchAPI.callbackFn<API.Ppl_GetStats_Response>,
    ): Transport.TransportRequestCallback;
    getStats(
      params: API.Ppl_GetStats_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ppl_GetStats_Response>,
    ): Transport.TransportRequestCallback;
    postStats(
      params: API.Ppl_PostStats_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ppl_PostStats_Response>;
    postStats(
      params: API.Ppl_PostStats_Request,
      callback: OpenSearchAPI.callbackFn<API.Ppl_PostStats_Response>,
    ): Transport.TransportRequestCallback;
    postStats(
      params: API.Ppl_PostStats_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ppl_PostStats_Response>,
    ): Transport.TransportRequestCallback;
  };

  query: {
    datasourcesList(
      params?: API.Query_DatasourcesList_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Query_DatasourcesList_Response>;
    datasourcesList(
      callback: OpenSearchAPI.callbackFn<API.Query_DatasourcesList_Response>,
    ): Transport.TransportRequestCallback;
    datasourcesList(
      params: API.Query_DatasourcesList_Request,
      callback: OpenSearchAPI.callbackFn<API.Query_DatasourcesList_Response>,
    ): Transport.TransportRequestCallback;
    datasourcesList(
      params: API.Query_DatasourcesList_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Query_DatasourcesList_Response>,
    ): Transport.TransportRequestCallback;
    datasourcesCreate(
      params?: API.Query_DatasourcesCreate_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Query_DatasourcesCreate_Response>;
    datasourcesCreate(
      callback: OpenSearchAPI.callbackFn<API.Query_DatasourcesCreate_Response>,
    ): Transport.TransportRequestCallback;
    datasourcesCreate(
      params: API.Query_DatasourcesCreate_Request,
      callback: OpenSearchAPI.callbackFn<API.Query_DatasourcesCreate_Response>,
    ): Transport.TransportRequestCallback;
    datasourcesCreate(
      params: API.Query_DatasourcesCreate_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Query_DatasourcesCreate_Response>,
    ): Transport.TransportRequestCallback;
    datasourcesUpdate(
      params?: API.Query_DatasourcesUpdate_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Query_DatasourcesUpdate_Response>;
    datasourcesUpdate(
      callback: OpenSearchAPI.callbackFn<API.Query_DatasourcesUpdate_Response>,
    ): Transport.TransportRequestCallback;
    datasourcesUpdate(
      params: API.Query_DatasourcesUpdate_Request,
      callback: OpenSearchAPI.callbackFn<API.Query_DatasourcesUpdate_Response>,
    ): Transport.TransportRequestCallback;
    datasourcesUpdate(
      params: API.Query_DatasourcesUpdate_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Query_DatasourcesUpdate_Response>,
    ): Transport.TransportRequestCallback;
    datasourceDelete(
      params: API.Query_DatasourceDelete_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Query_DatasourceDelete_Response>;
    datasourceDelete(
      params: API.Query_DatasourceDelete_Request,
      callback: OpenSearchAPI.callbackFn<API.Query_DatasourceDelete_Response>,
    ): Transport.TransportRequestCallback;
    datasourceDelete(
      params: API.Query_DatasourceDelete_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Query_DatasourceDelete_Response>,
    ): Transport.TransportRequestCallback;
    datasourceRetrieve(
      params: API.Query_DatasourceRetrieve_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Query_DatasourceRetrieve_Response>;
    datasourceRetrieve(
      params: API.Query_DatasourceRetrieve_Request,
      callback: OpenSearchAPI.callbackFn<API.Query_DatasourceRetrieve_Response>,
    ): Transport.TransportRequestCallback;
    datasourceRetrieve(
      params: API.Query_DatasourceRetrieve_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Query_DatasourceRetrieve_Response>,
    ): Transport.TransportRequestCallback;
  };

  remoteStore: {
    restore(
      params: API.RemoteStore_Restore_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.RemoteStore_Restore_Response>;
    restore(
      params: API.RemoteStore_Restore_Request,
      callback: OpenSearchAPI.callbackFn<API.RemoteStore_Restore_Response>,
    ): Transport.TransportRequestCallback;
    restore(
      params: API.RemoteStore_Restore_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.RemoteStore_Restore_Response>,
    ): Transport.TransportRequestCallback;
  };

  replication: {
    deleteReplicationRule(
      params: API.Replication_DeleteReplicationRule_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Replication_DeleteReplicationRule_Response>;
    deleteReplicationRule(
      params: API.Replication_DeleteReplicationRule_Request,
      callback: OpenSearchAPI.callbackFn<API.Replication_DeleteReplicationRule_Response>,
    ): Transport.TransportRequestCallback;
    deleteReplicationRule(
      params: API.Replication_DeleteReplicationRule_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Replication_DeleteReplicationRule_Response>,
    ): Transport.TransportRequestCallback;
    createReplicationRule(
      params: API.Replication_CreateReplicationRule_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Replication_CreateReplicationRule_Response>;
    createReplicationRule(
      params: API.Replication_CreateReplicationRule_Request,
      callback: OpenSearchAPI.callbackFn<API.Replication_CreateReplicationRule_Response>,
    ): Transport.TransportRequestCallback;
    createReplicationRule(
      params: API.Replication_CreateReplicationRule_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Replication_CreateReplicationRule_Response>,
    ): Transport.TransportRequestCallback;
    pause(
      params: API.Replication_Pause_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Replication_Pause_Response>;
    pause(
      params: API.Replication_Pause_Request,
      callback: OpenSearchAPI.callbackFn<API.Replication_Pause_Response>,
    ): Transport.TransportRequestCallback;
    pause(
      params: API.Replication_Pause_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Replication_Pause_Response>,
    ): Transport.TransportRequestCallback;
    resume(
      params: API.Replication_Resume_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Replication_Resume_Response>;
    resume(
      params: API.Replication_Resume_Request,
      callback: OpenSearchAPI.callbackFn<API.Replication_Resume_Response>,
    ): Transport.TransportRequestCallback;
    resume(
      params: API.Replication_Resume_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Replication_Resume_Response>,
    ): Transport.TransportRequestCallback;
    start(
      params: API.Replication_Start_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Replication_Start_Response>;
    start(
      params: API.Replication_Start_Request,
      callback: OpenSearchAPI.callbackFn<API.Replication_Start_Response>,
    ): Transport.TransportRequestCallback;
    start(
      params: API.Replication_Start_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Replication_Start_Response>,
    ): Transport.TransportRequestCallback;
    status(
      params: API.Replication_Status_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Replication_Status_Response>;
    status(
      params: API.Replication_Status_Request,
      callback: OpenSearchAPI.callbackFn<API.Replication_Status_Response>,
    ): Transport.TransportRequestCallback;
    status(
      params: API.Replication_Status_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Replication_Status_Response>,
    ): Transport.TransportRequestCallback;
    stop(
      params: API.Replication_Stop_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Replication_Stop_Response>;
    stop(
      params: API.Replication_Stop_Request,
      callback: OpenSearchAPI.callbackFn<API.Replication_Stop_Response>,
    ): Transport.TransportRequestCallback;
    stop(
      params: API.Replication_Stop_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Replication_Stop_Response>,
    ): Transport.TransportRequestCallback;
    updateSettings(
      params: API.Replication_UpdateSettings_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Replication_UpdateSettings_Response>;
    updateSettings(
      params: API.Replication_UpdateSettings_Request,
      callback: OpenSearchAPI.callbackFn<API.Replication_UpdateSettings_Response>,
    ): Transport.TransportRequestCallback;
    updateSettings(
      params: API.Replication_UpdateSettings_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Replication_UpdateSettings_Response>,
    ): Transport.TransportRequestCallback;
    autofollowStats(
      params?: API.Replication_AutofollowStats_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Replication_AutofollowStats_Response>;
    autofollowStats(
      callback: OpenSearchAPI.callbackFn<API.Replication_AutofollowStats_Response>,
    ): Transport.TransportRequestCallback;
    autofollowStats(
      params: API.Replication_AutofollowStats_Request,
      callback: OpenSearchAPI.callbackFn<API.Replication_AutofollowStats_Response>,
    ): Transport.TransportRequestCallback;
    autofollowStats(
      params: API.Replication_AutofollowStats_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Replication_AutofollowStats_Response>,
    ): Transport.TransportRequestCallback;
    followerStats(
      params?: API.Replication_FollowerStats_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Replication_FollowerStats_Response>;
    followerStats(
      callback: OpenSearchAPI.callbackFn<API.Replication_FollowerStats_Response>,
    ): Transport.TransportRequestCallback;
    followerStats(
      params: API.Replication_FollowerStats_Request,
      callback: OpenSearchAPI.callbackFn<API.Replication_FollowerStats_Response>,
    ): Transport.TransportRequestCallback;
    followerStats(
      params: API.Replication_FollowerStats_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Replication_FollowerStats_Response>,
    ): Transport.TransportRequestCallback;
    leaderStats(
      params?: API.Replication_LeaderStats_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Replication_LeaderStats_Response>;
    leaderStats(
      callback: OpenSearchAPI.callbackFn<API.Replication_LeaderStats_Response>,
    ): Transport.TransportRequestCallback;
    leaderStats(
      params: API.Replication_LeaderStats_Request,
      callback: OpenSearchAPI.callbackFn<API.Replication_LeaderStats_Response>,
    ): Transport.TransportRequestCallback;
    leaderStats(
      params: API.Replication_LeaderStats_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Replication_LeaderStats_Response>,
    ): Transport.TransportRequestCallback;
  };

  rollups: {
    delete(
      params: API.Rollups_Delete_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Rollups_Delete_Response>;
    delete(
      params: API.Rollups_Delete_Request,
      callback: OpenSearchAPI.callbackFn<API.Rollups_Delete_Response>,
    ): Transport.TransportRequestCallback;
    delete(
      params: API.Rollups_Delete_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Rollups_Delete_Response>,
    ): Transport.TransportRequestCallback;
    get(
      params: API.Rollups_Get_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Rollups_Get_Response>;
    get(
      params: API.Rollups_Get_Request,
      callback: OpenSearchAPI.callbackFn<API.Rollups_Get_Response>,
    ): Transport.TransportRequestCallback;
    get(
      params: API.Rollups_Get_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Rollups_Get_Response>,
    ): Transport.TransportRequestCallback;
    put(
      params: API.Rollups_Put_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Rollups_Put_Response>;
    put(
      params: API.Rollups_Put_Request,
      callback: OpenSearchAPI.callbackFn<API.Rollups_Put_Response>,
    ): Transport.TransportRequestCallback;
    put(
      params: API.Rollups_Put_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Rollups_Put_Response>,
    ): Transport.TransportRequestCallback;
    explain(
      params: API.Rollups_Explain_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Rollups_Explain_Response>;
    explain(
      params: API.Rollups_Explain_Request,
      callback: OpenSearchAPI.callbackFn<API.Rollups_Explain_Response>,
    ): Transport.TransportRequestCallback;
    explain(
      params: API.Rollups_Explain_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Rollups_Explain_Response>,
    ): Transport.TransportRequestCallback;
    start(
      params: API.Rollups_Start_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Rollups_Start_Response>;
    start(
      params: API.Rollups_Start_Request,
      callback: OpenSearchAPI.callbackFn<API.Rollups_Start_Response>,
    ): Transport.TransportRequestCallback;
    start(
      params: API.Rollups_Start_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Rollups_Start_Response>,
    ): Transport.TransportRequestCallback;
    stop(
      params: API.Rollups_Stop_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Rollups_Stop_Response>;
    stop(
      params: API.Rollups_Stop_Request,
      callback: OpenSearchAPI.callbackFn<API.Rollups_Stop_Response>,
    ): Transport.TransportRequestCallback;
    stop(
      params: API.Rollups_Stop_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Rollups_Stop_Response>,
    ): Transport.TransportRequestCallback;
  };

  searchPipeline: {
    get(
      params?: API.SearchPipeline_Get_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.SearchPipeline_Get_Response>;
    get(
      callback: OpenSearchAPI.callbackFn<API.SearchPipeline_Get_Response>,
    ): Transport.TransportRequestCallback;
    get(
      params: API.SearchPipeline_Get_Request,
      callback: OpenSearchAPI.callbackFn<API.SearchPipeline_Get_Response>,
    ): Transport.TransportRequestCallback;
    get(
      params: API.SearchPipeline_Get_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.SearchPipeline_Get_Response>,
    ): Transport.TransportRequestCallback;
    delete(
      params: API.SearchPipeline_Delete_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.SearchPipeline_Delete_Response>;
    delete(
      params: API.SearchPipeline_Delete_Request,
      callback: OpenSearchAPI.callbackFn<API.SearchPipeline_Delete_Response>,
    ): Transport.TransportRequestCallback;
    delete(
      params: API.SearchPipeline_Delete_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.SearchPipeline_Delete_Response>,
    ): Transport.TransportRequestCallback;
    put(
      params: API.SearchPipeline_Put_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.SearchPipeline_Put_Response>;
    put(
      params: API.SearchPipeline_Put_Request,
      callback: OpenSearchAPI.callbackFn<API.SearchPipeline_Put_Response>,
    ): Transport.TransportRequestCallback;
    put(
      params: API.SearchPipeline_Put_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.SearchPipeline_Put_Response>,
    ): Transport.TransportRequestCallback;
  };

  searchRelevance: {
    getNodeStats(
      params: API.SearchRelevance_GetNodeStats_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.SearchRelevance_GetNodeStats_Response>;
    getNodeStats(
      params: API.SearchRelevance_GetNodeStats_Request,
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_GetNodeStats_Response>,
    ): Transport.TransportRequestCallback;
    getNodeStats(
      params: API.SearchRelevance_GetNodeStats_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_GetNodeStats_Response>,
    ): Transport.TransportRequestCallback;
    getExperiments(
      params?: API.SearchRelevance_GetExperiments_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.SearchRelevance_GetExperiments_Response>;
    getExperiments(
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_GetExperiments_Response>,
    ): Transport.TransportRequestCallback;
    getExperiments(
      params: API.SearchRelevance_GetExperiments_Request,
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_GetExperiments_Response>,
    ): Transport.TransportRequestCallback;
    getExperiments(
      params: API.SearchRelevance_GetExperiments_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_GetExperiments_Response>,
    ): Transport.TransportRequestCallback;
    putExperiments(
      params?: API.SearchRelevance_PutExperiments_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.SearchRelevance_PutExperiments_Response>;
    putExperiments(
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_PutExperiments_Response>,
    ): Transport.TransportRequestCallback;
    putExperiments(
      params: API.SearchRelevance_PutExperiments_Request,
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_PutExperiments_Response>,
    ): Transport.TransportRequestCallback;
    putExperiments(
      params: API.SearchRelevance_PutExperiments_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_PutExperiments_Response>,
    ): Transport.TransportRequestCallback;
    experimentsSearch(
      params?: API.SearchRelevance_ExperimentsSearch_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.SearchRelevance_ExperimentsSearch_Response>;
    experimentsSearch(
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_ExperimentsSearch_Response>,
    ): Transport.TransportRequestCallback;
    experimentsSearch(
      params: API.SearchRelevance_ExperimentsSearch_Request,
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_ExperimentsSearch_Response>,
    ): Transport.TransportRequestCallback;
    experimentsSearch(
      params: API.SearchRelevance_ExperimentsSearch_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_ExperimentsSearch_Response>,
    ): Transport.TransportRequestCallback;
    deleteExperiments(
      params: API.SearchRelevance_DeleteExperiments_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.SearchRelevance_DeleteExperiments_Response>;
    deleteExperiments(
      params: API.SearchRelevance_DeleteExperiments_Request,
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_DeleteExperiments_Response>,
    ): Transport.TransportRequestCallback;
    deleteExperiments(
      params: API.SearchRelevance_DeleteExperiments_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_DeleteExperiments_Response>,
    ): Transport.TransportRequestCallback;
    getScheduledExperiments(
      params?: API.SearchRelevance_GetScheduledExperiments_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.SearchRelevance_GetScheduledExperiments_Response>;
    getScheduledExperiments(
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_GetScheduledExperiments_Response>,
    ): Transport.TransportRequestCallback;
    getScheduledExperiments(
      params: API.SearchRelevance_GetScheduledExperiments_Request,
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_GetScheduledExperiments_Response>,
    ): Transport.TransportRequestCallback;
    getScheduledExperiments(
      params: API.SearchRelevance_GetScheduledExperiments_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_GetScheduledExperiments_Response>,
    ): Transport.TransportRequestCallback;
    postScheduledExperiments(
      params?: API.SearchRelevance_PostScheduledExperiments_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.SearchRelevance_PostScheduledExperiments_Response>;
    postScheduledExperiments(
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_PostScheduledExperiments_Response>,
    ): Transport.TransportRequestCallback;
    postScheduledExperiments(
      params: API.SearchRelevance_PostScheduledExperiments_Request,
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_PostScheduledExperiments_Response>,
    ): Transport.TransportRequestCallback;
    postScheduledExperiments(
      params: API.SearchRelevance_PostScheduledExperiments_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_PostScheduledExperiments_Response>,
    ): Transport.TransportRequestCallback;
    deleteScheduledExperiments(
      params: API.SearchRelevance_DeleteScheduledExperiments_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.SearchRelevance_DeleteScheduledExperiments_Response>;
    deleteScheduledExperiments(
      params: API.SearchRelevance_DeleteScheduledExperiments_Request,
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_DeleteScheduledExperiments_Response>,
    ): Transport.TransportRequestCallback;
    deleteScheduledExperiments(
      params: API.SearchRelevance_DeleteScheduledExperiments_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_DeleteScheduledExperiments_Response>,
    ): Transport.TransportRequestCallback;
    getJudgments(
      params?: API.SearchRelevance_GetJudgments_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.SearchRelevance_GetJudgments_Response>;
    getJudgments(
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_GetJudgments_Response>,
    ): Transport.TransportRequestCallback;
    getJudgments(
      params: API.SearchRelevance_GetJudgments_Request,
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_GetJudgments_Response>,
    ): Transport.TransportRequestCallback;
    getJudgments(
      params: API.SearchRelevance_GetJudgments_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_GetJudgments_Response>,
    ): Transport.TransportRequestCallback;
    putJudgments(
      params?: API.SearchRelevance_PutJudgments_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.SearchRelevance_PutJudgments_Response>;
    putJudgments(
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_PutJudgments_Response>,
    ): Transport.TransportRequestCallback;
    putJudgments(
      params: API.SearchRelevance_PutJudgments_Request,
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_PutJudgments_Response>,
    ): Transport.TransportRequestCallback;
    putJudgments(
      params: API.SearchRelevance_PutJudgments_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_PutJudgments_Response>,
    ): Transport.TransportRequestCallback;
    judgmentsSearch(
      params?: API.SearchRelevance_JudgmentsSearch_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.SearchRelevance_JudgmentsSearch_Response>;
    judgmentsSearch(
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_JudgmentsSearch_Response>,
    ): Transport.TransportRequestCallback;
    judgmentsSearch(
      params: API.SearchRelevance_JudgmentsSearch_Request,
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_JudgmentsSearch_Response>,
    ): Transport.TransportRequestCallback;
    judgmentsSearch(
      params: API.SearchRelevance_JudgmentsSearch_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_JudgmentsSearch_Response>,
    ): Transport.TransportRequestCallback;
    deleteJudgments(
      params: API.SearchRelevance_DeleteJudgments_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.SearchRelevance_DeleteJudgments_Response>;
    deleteJudgments(
      params: API.SearchRelevance_DeleteJudgments_Request,
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_DeleteJudgments_Response>,
    ): Transport.TransportRequestCallback;
    deleteJudgments(
      params: API.SearchRelevance_DeleteJudgments_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_DeleteJudgments_Response>,
    ): Transport.TransportRequestCallback;
    getQuerySets(
      params?: API.SearchRelevance_GetQuerySets_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.SearchRelevance_GetQuerySets_Response>;
    getQuerySets(
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_GetQuerySets_Response>,
    ): Transport.TransportRequestCallback;
    getQuerySets(
      params: API.SearchRelevance_GetQuerySets_Request,
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_GetQuerySets_Response>,
    ): Transport.TransportRequestCallback;
    getQuerySets(
      params: API.SearchRelevance_GetQuerySets_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_GetQuerySets_Response>,
    ): Transport.TransportRequestCallback;
    postQuerySets(
      params?: API.SearchRelevance_PostQuerySets_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.SearchRelevance_PostQuerySets_Response>;
    postQuerySets(
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_PostQuerySets_Response>,
    ): Transport.TransportRequestCallback;
    postQuerySets(
      params: API.SearchRelevance_PostQuerySets_Request,
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_PostQuerySets_Response>,
    ): Transport.TransportRequestCallback;
    postQuerySets(
      params: API.SearchRelevance_PostQuerySets_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_PostQuerySets_Response>,
    ): Transport.TransportRequestCallback;
    putQuerySets(
      params?: API.SearchRelevance_PutQuerySets_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.SearchRelevance_PutQuerySets_Response>;
    putQuerySets(
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_PutQuerySets_Response>,
    ): Transport.TransportRequestCallback;
    putQuerySets(
      params: API.SearchRelevance_PutQuerySets_Request,
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_PutQuerySets_Response>,
    ): Transport.TransportRequestCallback;
    putQuerySets(
      params: API.SearchRelevance_PutQuerySets_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_PutQuerySets_Response>,
    ): Transport.TransportRequestCallback;
    querySetsSearch(
      params?: API.SearchRelevance_QuerySetsSearch_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.SearchRelevance_QuerySetsSearch_Response>;
    querySetsSearch(
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_QuerySetsSearch_Response>,
    ): Transport.TransportRequestCallback;
    querySetsSearch(
      params: API.SearchRelevance_QuerySetsSearch_Request,
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_QuerySetsSearch_Response>,
    ): Transport.TransportRequestCallback;
    querySetsSearch(
      params: API.SearchRelevance_QuerySetsSearch_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_QuerySetsSearch_Response>,
    ): Transport.TransportRequestCallback;
    deleteQuerySets(
      params: API.SearchRelevance_DeleteQuerySets_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.SearchRelevance_DeleteQuerySets_Response>;
    deleteQuerySets(
      params: API.SearchRelevance_DeleteQuerySets_Request,
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_DeleteQuerySets_Response>,
    ): Transport.TransportRequestCallback;
    deleteQuerySets(
      params: API.SearchRelevance_DeleteQuerySets_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_DeleteQuerySets_Response>,
    ): Transport.TransportRequestCallback;
    getSearchConfigurations(
      params?: API.SearchRelevance_GetSearchConfigurations_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.SearchRelevance_GetSearchConfigurations_Response>;
    getSearchConfigurations(
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_GetSearchConfigurations_Response>,
    ): Transport.TransportRequestCallback;
    getSearchConfigurations(
      params: API.SearchRelevance_GetSearchConfigurations_Request,
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_GetSearchConfigurations_Response>,
    ): Transport.TransportRequestCallback;
    getSearchConfigurations(
      params: API.SearchRelevance_GetSearchConfigurations_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_GetSearchConfigurations_Response>,
    ): Transport.TransportRequestCallback;
    putSearchConfigurations(
      params?: API.SearchRelevance_PutSearchConfigurations_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.SearchRelevance_PutSearchConfigurations_Response>;
    putSearchConfigurations(
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_PutSearchConfigurations_Response>,
    ): Transport.TransportRequestCallback;
    putSearchConfigurations(
      params: API.SearchRelevance_PutSearchConfigurations_Request,
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_PutSearchConfigurations_Response>,
    ): Transport.TransportRequestCallback;
    putSearchConfigurations(
      params: API.SearchRelevance_PutSearchConfigurations_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_PutSearchConfigurations_Response>,
    ): Transport.TransportRequestCallback;
    searchConfigurationsSearch(
      params?: API.SearchRelevance_SearchConfigurationsSearch_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.SearchRelevance_SearchConfigurationsSearch_Response>;
    searchConfigurationsSearch(
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_SearchConfigurationsSearch_Response>,
    ): Transport.TransportRequestCallback;
    searchConfigurationsSearch(
      params: API.SearchRelevance_SearchConfigurationsSearch_Request,
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_SearchConfigurationsSearch_Response>,
    ): Transport.TransportRequestCallback;
    searchConfigurationsSearch(
      params: API.SearchRelevance_SearchConfigurationsSearch_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_SearchConfigurationsSearch_Response>,
    ): Transport.TransportRequestCallback;
    deleteSearchConfigurations(
      params: API.SearchRelevance_DeleteSearchConfigurations_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.SearchRelevance_DeleteSearchConfigurations_Response>;
    deleteSearchConfigurations(
      params: API.SearchRelevance_DeleteSearchConfigurations_Request,
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_DeleteSearchConfigurations_Response>,
    ): Transport.TransportRequestCallback;
    deleteSearchConfigurations(
      params: API.SearchRelevance_DeleteSearchConfigurations_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_DeleteSearchConfigurations_Response>,
    ): Transport.TransportRequestCallback;
    getStats(
      params?: API.SearchRelevance_GetStats_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.SearchRelevance_GetStats_Response>;
    getStats(
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_GetStats_Response>,
    ): Transport.TransportRequestCallback;
    getStats(
      params: API.SearchRelevance_GetStats_Request,
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_GetStats_Response>,
    ): Transport.TransportRequestCallback;
    getStats(
      params: API.SearchRelevance_GetStats_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.SearchRelevance_GetStats_Response>,
    ): Transport.TransportRequestCallback;
  };

  security: {
    getSslinfo(
      params?: API.Security_GetSslinfo_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_GetSslinfo_Response>;
    getSslinfo(
      callback: OpenSearchAPI.callbackFn<API.Security_GetSslinfo_Response>,
    ): Transport.TransportRequestCallback;
    getSslinfo(
      params: API.Security_GetSslinfo_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_GetSslinfo_Response>,
    ): Transport.TransportRequestCallback;
    getSslinfo(
      params: API.Security_GetSslinfo_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_GetSslinfo_Response>,
    ): Transport.TransportRequestCallback;
    configUpgradeCheck(
      params?: API.Security_ConfigUpgradeCheck_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_ConfigUpgradeCheck_Response>;
    configUpgradeCheck(
      callback: OpenSearchAPI.callbackFn<API.Security_ConfigUpgradeCheck_Response>,
    ): Transport.TransportRequestCallback;
    configUpgradeCheck(
      params: API.Security_ConfigUpgradeCheck_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_ConfigUpgradeCheck_Response>,
    ): Transport.TransportRequestCallback;
    configUpgradeCheck(
      params: API.Security_ConfigUpgradeCheck_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_ConfigUpgradeCheck_Response>,
    ): Transport.TransportRequestCallback;
    configUpgradePerform(
      params?: API.Security_ConfigUpgradePerform_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_ConfigUpgradePerform_Response>;
    configUpgradePerform(
      callback: OpenSearchAPI.callbackFn<API.Security_ConfigUpgradePerform_Response>,
    ): Transport.TransportRequestCallback;
    configUpgradePerform(
      params: API.Security_ConfigUpgradePerform_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_ConfigUpgradePerform_Response>,
    ): Transport.TransportRequestCallback;
    configUpgradePerform(
      params: API.Security_ConfigUpgradePerform_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_ConfigUpgradePerform_Response>,
    ): Transport.TransportRequestCallback;
    getAccountDetails(
      params?: API.Security_GetAccountDetails_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_GetAccountDetails_Response>;
    getAccountDetails(
      callback: OpenSearchAPI.callbackFn<API.Security_GetAccountDetails_Response>,
    ): Transport.TransportRequestCallback;
    getAccountDetails(
      params: API.Security_GetAccountDetails_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_GetAccountDetails_Response>,
    ): Transport.TransportRequestCallback;
    getAccountDetails(
      params: API.Security_GetAccountDetails_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_GetAccountDetails_Response>,
    ): Transport.TransportRequestCallback;
    changePassword(
      params: API.Security_ChangePassword_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_ChangePassword_Response>;
    changePassword(
      params: API.Security_ChangePassword_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_ChangePassword_Response>,
    ): Transport.TransportRequestCallback;
    changePassword(
      params: API.Security_ChangePassword_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_ChangePassword_Response>,
    ): Transport.TransportRequestCallback;
    getActionGroups(
      params?: API.Security_GetActionGroups_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_GetActionGroups_Response>;
    getActionGroups(
      callback: OpenSearchAPI.callbackFn<API.Security_GetActionGroups_Response>,
    ): Transport.TransportRequestCallback;
    getActionGroups(
      params: API.Security_GetActionGroups_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_GetActionGroups_Response>,
    ): Transport.TransportRequestCallback;
    getActionGroups(
      params: API.Security_GetActionGroups_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_GetActionGroups_Response>,
    ): Transport.TransportRequestCallback;
    patchActionGroups(
      params: API.Security_PatchActionGroups_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_PatchActionGroups_Response>;
    patchActionGroups(
      params: API.Security_PatchActionGroups_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_PatchActionGroups_Response>,
    ): Transport.TransportRequestCallback;
    patchActionGroups(
      params: API.Security_PatchActionGroups_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_PatchActionGroups_Response>,
    ): Transport.TransportRequestCallback;
    deleteActionGroup(
      params: API.Security_DeleteActionGroup_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_DeleteActionGroup_Response>;
    deleteActionGroup(
      params: API.Security_DeleteActionGroup_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_DeleteActionGroup_Response>,
    ): Transport.TransportRequestCallback;
    deleteActionGroup(
      params: API.Security_DeleteActionGroup_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_DeleteActionGroup_Response>,
    ): Transport.TransportRequestCallback;
    getActionGroup(
      params: API.Security_GetActionGroup_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_GetActionGroup_Response>;
    getActionGroup(
      params: API.Security_GetActionGroup_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_GetActionGroup_Response>,
    ): Transport.TransportRequestCallback;
    getActionGroup(
      params: API.Security_GetActionGroup_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_GetActionGroup_Response>,
    ): Transport.TransportRequestCallback;
    patchActionGroup(
      params: API.Security_PatchActionGroup_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_PatchActionGroup_Response>;
    patchActionGroup(
      params: API.Security_PatchActionGroup_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_PatchActionGroup_Response>,
    ): Transport.TransportRequestCallback;
    patchActionGroup(
      params: API.Security_PatchActionGroup_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_PatchActionGroup_Response>,
    ): Transport.TransportRequestCallback;
    createActionGroup(
      params: API.Security_CreateActionGroup_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_CreateActionGroup_Response>;
    createActionGroup(
      params: API.Security_CreateActionGroup_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_CreateActionGroup_Response>,
    ): Transport.TransportRequestCallback;
    createActionGroup(
      params: API.Security_CreateActionGroup_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_CreateActionGroup_Response>,
    ): Transport.TransportRequestCallback;
    getAllowlist(
      params?: API.Security_GetAllowlist_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_GetAllowlist_Response>;
    getAllowlist(
      callback: OpenSearchAPI.callbackFn<API.Security_GetAllowlist_Response>,
    ): Transport.TransportRequestCallback;
    getAllowlist(
      params: API.Security_GetAllowlist_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_GetAllowlist_Response>,
    ): Transport.TransportRequestCallback;
    getAllowlist(
      params: API.Security_GetAllowlist_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_GetAllowlist_Response>,
    ): Transport.TransportRequestCallback;
    patchAllowlist(
      params: API.Security_PatchAllowlist_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_PatchAllowlist_Response>;
    patchAllowlist(
      params: API.Security_PatchAllowlist_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_PatchAllowlist_Response>,
    ): Transport.TransportRequestCallback;
    patchAllowlist(
      params: API.Security_PatchAllowlist_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_PatchAllowlist_Response>,
    ): Transport.TransportRequestCallback;
    createAllowlist(
      params: API.Security_CreateAllowlist_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_CreateAllowlist_Response>;
    createAllowlist(
      params: API.Security_CreateAllowlist_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_CreateAllowlist_Response>,
    ): Transport.TransportRequestCallback;
    createAllowlist(
      params: API.Security_CreateAllowlist_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_CreateAllowlist_Response>,
    ): Transport.TransportRequestCallback;
    getAuditConfiguration(
      params?: API.Security_GetAuditConfiguration_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_GetAuditConfiguration_Response>;
    getAuditConfiguration(
      callback: OpenSearchAPI.callbackFn<API.Security_GetAuditConfiguration_Response>,
    ): Transport.TransportRequestCallback;
    getAuditConfiguration(
      params: API.Security_GetAuditConfiguration_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_GetAuditConfiguration_Response>,
    ): Transport.TransportRequestCallback;
    getAuditConfiguration(
      params: API.Security_GetAuditConfiguration_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_GetAuditConfiguration_Response>,
    ): Transport.TransportRequestCallback;
    patchAuditConfiguration(
      params: API.Security_PatchAuditConfiguration_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_PatchAuditConfiguration_Response>;
    patchAuditConfiguration(
      params: API.Security_PatchAuditConfiguration_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_PatchAuditConfiguration_Response>,
    ): Transport.TransportRequestCallback;
    patchAuditConfiguration(
      params: API.Security_PatchAuditConfiguration_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_PatchAuditConfiguration_Response>,
    ): Transport.TransportRequestCallback;
    updateAuditConfiguration(
      params: API.Security_UpdateAuditConfiguration_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_UpdateAuditConfiguration_Response>;
    updateAuditConfiguration(
      params: API.Security_UpdateAuditConfiguration_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_UpdateAuditConfiguration_Response>,
    ): Transport.TransportRequestCallback;
    updateAuditConfiguration(
      params: API.Security_UpdateAuditConfiguration_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_UpdateAuditConfiguration_Response>,
    ): Transport.TransportRequestCallback;
    authtoken(
      params?: API.Security_Authtoken_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_Authtoken_Response>;
    authtoken(
      callback: OpenSearchAPI.callbackFn<API.Security_Authtoken_Response>,
    ): Transport.TransportRequestCallback;
    authtoken(
      params: API.Security_Authtoken_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_Authtoken_Response>,
    ): Transport.TransportRequestCallback;
    authtoken(
      params: API.Security_Authtoken_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_Authtoken_Response>,
    ): Transport.TransportRequestCallback;
    flushCache(
      params?: API.Security_FlushCache_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_FlushCache_Response>;
    flushCache(
      callback: OpenSearchAPI.callbackFn<API.Security_FlushCache_Response>,
    ): Transport.TransportRequestCallback;
    flushCache(
      params: API.Security_FlushCache_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_FlushCache_Response>,
    ): Transport.TransportRequestCallback;
    flushCache(
      params: API.Security_FlushCache_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_FlushCache_Response>,
    ): Transport.TransportRequestCallback;
    getAllCertificates(
      params?: API.Security_GetAllCertificates_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_GetAllCertificates_Response>;
    getAllCertificates(
      callback: OpenSearchAPI.callbackFn<API.Security_GetAllCertificates_Response>,
    ): Transport.TransportRequestCallback;
    getAllCertificates(
      params: API.Security_GetAllCertificates_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_GetAllCertificates_Response>,
    ): Transport.TransportRequestCallback;
    getAllCertificates(
      params: API.Security_GetAllCertificates_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_GetAllCertificates_Response>,
    ): Transport.TransportRequestCallback;
    getNodeCertificates(
      params: API.Security_GetNodeCertificates_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_GetNodeCertificates_Response>;
    getNodeCertificates(
      params: API.Security_GetNodeCertificates_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_GetNodeCertificates_Response>,
    ): Transport.TransportRequestCallback;
    getNodeCertificates(
      params: API.Security_GetNodeCertificates_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_GetNodeCertificates_Response>,
    ): Transport.TransportRequestCallback;
    generateOboToken(
      params: API.Security_GenerateOboToken_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_GenerateOboToken_Response>;
    generateOboToken(
      params: API.Security_GenerateOboToken_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_GenerateOboToken_Response>,
    ): Transport.TransportRequestCallback;
    generateOboToken(
      params: API.Security_GenerateOboToken_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_GenerateOboToken_Response>,
    ): Transport.TransportRequestCallback;
    getUsers(
      params?: API.Security_GetUsers_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_GetUsers_Response>;
    getUsers(
      callback: OpenSearchAPI.callbackFn<API.Security_GetUsers_Response>,
    ): Transport.TransportRequestCallback;
    getUsers(
      params: API.Security_GetUsers_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_GetUsers_Response>,
    ): Transport.TransportRequestCallback;
    getUsers(
      params: API.Security_GetUsers_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_GetUsers_Response>,
    ): Transport.TransportRequestCallback;
    patchUsers(
      params: API.Security_PatchUsers_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_PatchUsers_Response>;
    patchUsers(
      params: API.Security_PatchUsers_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_PatchUsers_Response>,
    ): Transport.TransportRequestCallback;
    patchUsers(
      params: API.Security_PatchUsers_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_PatchUsers_Response>,
    ): Transport.TransportRequestCallback;
    deleteUser(
      params: API.Security_DeleteUser_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_DeleteUser_Response>;
    deleteUser(
      params: API.Security_DeleteUser_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_DeleteUser_Response>,
    ): Transport.TransportRequestCallback;
    deleteUser(
      params: API.Security_DeleteUser_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_DeleteUser_Response>,
    ): Transport.TransportRequestCallback;
    getUser(
      params: API.Security_GetUser_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_GetUser_Response>;
    getUser(
      params: API.Security_GetUser_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_GetUser_Response>,
    ): Transport.TransportRequestCallback;
    getUser(
      params: API.Security_GetUser_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_GetUser_Response>,
    ): Transport.TransportRequestCallback;
    patchUser(
      params: API.Security_PatchUser_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_PatchUser_Response>;
    patchUser(
      params: API.Security_PatchUser_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_PatchUser_Response>,
    ): Transport.TransportRequestCallback;
    patchUser(
      params: API.Security_PatchUser_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_PatchUser_Response>,
    ): Transport.TransportRequestCallback;
    createUser(
      params: API.Security_CreateUser_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_CreateUser_Response>;
    createUser(
      params: API.Security_CreateUser_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_CreateUser_Response>,
    ): Transport.TransportRequestCallback;
    createUser(
      params: API.Security_CreateUser_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_CreateUser_Response>,
    ): Transport.TransportRequestCallback;
    generateUserToken(
      params: API.Security_GenerateUserToken_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_GenerateUserToken_Response>;
    generateUserToken(
      params: API.Security_GenerateUserToken_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_GenerateUserToken_Response>,
    ): Transport.TransportRequestCallback;
    generateUserToken(
      params: API.Security_GenerateUserToken_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_GenerateUserToken_Response>,
    ): Transport.TransportRequestCallback;
    migrate(
      params?: API.Security_Migrate_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_Migrate_Response>;
    migrate(
      callback: OpenSearchAPI.callbackFn<API.Security_Migrate_Response>,
    ): Transport.TransportRequestCallback;
    migrate(
      params: API.Security_Migrate_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_Migrate_Response>,
    ): Transport.TransportRequestCallback;
    migrate(
      params: API.Security_Migrate_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_Migrate_Response>,
    ): Transport.TransportRequestCallback;
    getDistinguishedNames(
      params?: API.Security_GetDistinguishedNames_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_GetDistinguishedNames_Response>;
    getDistinguishedNames(
      callback: OpenSearchAPI.callbackFn<API.Security_GetDistinguishedNames_Response>,
    ): Transport.TransportRequestCallback;
    getDistinguishedNames(
      params: API.Security_GetDistinguishedNames_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_GetDistinguishedNames_Response>,
    ): Transport.TransportRequestCallback;
    getDistinguishedNames(
      params: API.Security_GetDistinguishedNames_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_GetDistinguishedNames_Response>,
    ): Transport.TransportRequestCallback;
    patchDistinguishedNames(
      params: API.Security_PatchDistinguishedNames_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_PatchDistinguishedNames_Response>;
    patchDistinguishedNames(
      params: API.Security_PatchDistinguishedNames_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_PatchDistinguishedNames_Response>,
    ): Transport.TransportRequestCallback;
    patchDistinguishedNames(
      params: API.Security_PatchDistinguishedNames_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_PatchDistinguishedNames_Response>,
    ): Transport.TransportRequestCallback;
    deleteDistinguishedName(
      params: API.Security_DeleteDistinguishedName_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_DeleteDistinguishedName_Response>;
    deleteDistinguishedName(
      params: API.Security_DeleteDistinguishedName_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_DeleteDistinguishedName_Response>,
    ): Transport.TransportRequestCallback;
    deleteDistinguishedName(
      params: API.Security_DeleteDistinguishedName_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_DeleteDistinguishedName_Response>,
    ): Transport.TransportRequestCallback;
    getDistinguishedName(
      params: API.Security_GetDistinguishedName_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_GetDistinguishedName_Response>;
    getDistinguishedName(
      params: API.Security_GetDistinguishedName_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_GetDistinguishedName_Response>,
    ): Transport.TransportRequestCallback;
    getDistinguishedName(
      params: API.Security_GetDistinguishedName_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_GetDistinguishedName_Response>,
    ): Transport.TransportRequestCallback;
    patchDistinguishedName(
      params: API.Security_PatchDistinguishedName_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_PatchDistinguishedName_Response>;
    patchDistinguishedName(
      params: API.Security_PatchDistinguishedName_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_PatchDistinguishedName_Response>,
    ): Transport.TransportRequestCallback;
    patchDistinguishedName(
      params: API.Security_PatchDistinguishedName_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_PatchDistinguishedName_Response>,
    ): Transport.TransportRequestCallback;
    updateDistinguishedName(
      params: API.Security_UpdateDistinguishedName_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_UpdateDistinguishedName_Response>;
    updateDistinguishedName(
      params: API.Security_UpdateDistinguishedName_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_UpdateDistinguishedName_Response>,
    ): Transport.TransportRequestCallback;
    updateDistinguishedName(
      params: API.Security_UpdateDistinguishedName_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_UpdateDistinguishedName_Response>,
    ): Transport.TransportRequestCallback;
    getPermissionsInfo(
      params?: API.Security_GetPermissionsInfo_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_GetPermissionsInfo_Response>;
    getPermissionsInfo(
      callback: OpenSearchAPI.callbackFn<API.Security_GetPermissionsInfo_Response>,
    ): Transport.TransportRequestCallback;
    getPermissionsInfo(
      params: API.Security_GetPermissionsInfo_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_GetPermissionsInfo_Response>,
    ): Transport.TransportRequestCallback;
    getPermissionsInfo(
      params: API.Security_GetPermissionsInfo_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_GetPermissionsInfo_Response>,
    ): Transport.TransportRequestCallback;
    getRoles(
      params?: API.Security_GetRoles_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_GetRoles_Response>;
    getRoles(
      callback: OpenSearchAPI.callbackFn<API.Security_GetRoles_Response>,
    ): Transport.TransportRequestCallback;
    getRoles(
      params: API.Security_GetRoles_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_GetRoles_Response>,
    ): Transport.TransportRequestCallback;
    getRoles(
      params: API.Security_GetRoles_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_GetRoles_Response>,
    ): Transport.TransportRequestCallback;
    patchRoles(
      params: API.Security_PatchRoles_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_PatchRoles_Response>;
    patchRoles(
      params: API.Security_PatchRoles_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_PatchRoles_Response>,
    ): Transport.TransportRequestCallback;
    patchRoles(
      params: API.Security_PatchRoles_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_PatchRoles_Response>,
    ): Transport.TransportRequestCallback;
    deleteRole(
      params: API.Security_DeleteRole_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_DeleteRole_Response>;
    deleteRole(
      params: API.Security_DeleteRole_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_DeleteRole_Response>,
    ): Transport.TransportRequestCallback;
    deleteRole(
      params: API.Security_DeleteRole_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_DeleteRole_Response>,
    ): Transport.TransportRequestCallback;
    getRole(
      params: API.Security_GetRole_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_GetRole_Response>;
    getRole(
      params: API.Security_GetRole_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_GetRole_Response>,
    ): Transport.TransportRequestCallback;
    getRole(
      params: API.Security_GetRole_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_GetRole_Response>,
    ): Transport.TransportRequestCallback;
    patchRole(
      params: API.Security_PatchRole_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_PatchRole_Response>;
    patchRole(
      params: API.Security_PatchRole_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_PatchRole_Response>,
    ): Transport.TransportRequestCallback;
    patchRole(
      params: API.Security_PatchRole_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_PatchRole_Response>,
    ): Transport.TransportRequestCallback;
    createRole(
      params: API.Security_CreateRole_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_CreateRole_Response>;
    createRole(
      params: API.Security_CreateRole_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_CreateRole_Response>,
    ): Transport.TransportRequestCallback;
    createRole(
      params: API.Security_CreateRole_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_CreateRole_Response>,
    ): Transport.TransportRequestCallback;
    getRoleMappings(
      params?: API.Security_GetRoleMappings_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_GetRoleMappings_Response>;
    getRoleMappings(
      callback: OpenSearchAPI.callbackFn<API.Security_GetRoleMappings_Response>,
    ): Transport.TransportRequestCallback;
    getRoleMappings(
      params: API.Security_GetRoleMappings_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_GetRoleMappings_Response>,
    ): Transport.TransportRequestCallback;
    getRoleMappings(
      params: API.Security_GetRoleMappings_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_GetRoleMappings_Response>,
    ): Transport.TransportRequestCallback;
    patchRoleMappings(
      params: API.Security_PatchRoleMappings_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_PatchRoleMappings_Response>;
    patchRoleMappings(
      params: API.Security_PatchRoleMappings_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_PatchRoleMappings_Response>,
    ): Transport.TransportRequestCallback;
    patchRoleMappings(
      params: API.Security_PatchRoleMappings_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_PatchRoleMappings_Response>,
    ): Transport.TransportRequestCallback;
    deleteRoleMapping(
      params: API.Security_DeleteRoleMapping_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_DeleteRoleMapping_Response>;
    deleteRoleMapping(
      params: API.Security_DeleteRoleMapping_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_DeleteRoleMapping_Response>,
    ): Transport.TransportRequestCallback;
    deleteRoleMapping(
      params: API.Security_DeleteRoleMapping_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_DeleteRoleMapping_Response>,
    ): Transport.TransportRequestCallback;
    getRoleMapping(
      params: API.Security_GetRoleMapping_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_GetRoleMapping_Response>;
    getRoleMapping(
      params: API.Security_GetRoleMapping_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_GetRoleMapping_Response>,
    ): Transport.TransportRequestCallback;
    getRoleMapping(
      params: API.Security_GetRoleMapping_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_GetRoleMapping_Response>,
    ): Transport.TransportRequestCallback;
    patchRoleMapping(
      params: API.Security_PatchRoleMapping_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_PatchRoleMapping_Response>;
    patchRoleMapping(
      params: API.Security_PatchRoleMapping_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_PatchRoleMapping_Response>,
    ): Transport.TransportRequestCallback;
    patchRoleMapping(
      params: API.Security_PatchRoleMapping_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_PatchRoleMapping_Response>,
    ): Transport.TransportRequestCallback;
    createRoleMapping(
      params: API.Security_CreateRoleMapping_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_CreateRoleMapping_Response>;
    createRoleMapping(
      params: API.Security_CreateRoleMapping_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_CreateRoleMapping_Response>,
    ): Transport.TransportRequestCallback;
    createRoleMapping(
      params: API.Security_CreateRoleMapping_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_CreateRoleMapping_Response>,
    ): Transport.TransportRequestCallback;
    getConfiguration(
      params?: API.Security_GetConfiguration_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_GetConfiguration_Response>;
    getConfiguration(
      callback: OpenSearchAPI.callbackFn<API.Security_GetConfiguration_Response>,
    ): Transport.TransportRequestCallback;
    getConfiguration(
      params: API.Security_GetConfiguration_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_GetConfiguration_Response>,
    ): Transport.TransportRequestCallback;
    getConfiguration(
      params: API.Security_GetConfiguration_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_GetConfiguration_Response>,
    ): Transport.TransportRequestCallback;
    patchConfiguration(
      params: API.Security_PatchConfiguration_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_PatchConfiguration_Response>;
    patchConfiguration(
      params: API.Security_PatchConfiguration_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_PatchConfiguration_Response>,
    ): Transport.TransportRequestCallback;
    patchConfiguration(
      params: API.Security_PatchConfiguration_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_PatchConfiguration_Response>,
    ): Transport.TransportRequestCallback;
    updateConfiguration(
      params: API.Security_UpdateConfiguration_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_UpdateConfiguration_Response>;
    updateConfiguration(
      params: API.Security_UpdateConfiguration_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_UpdateConfiguration_Response>,
    ): Transport.TransportRequestCallback;
    updateConfiguration(
      params: API.Security_UpdateConfiguration_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_UpdateConfiguration_Response>,
    ): Transport.TransportRequestCallback;
    getCertificates(
      params?: API.Security_GetCertificates_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_GetCertificates_Response>;
    getCertificates(
      callback: OpenSearchAPI.callbackFn<API.Security_GetCertificates_Response>,
    ): Transport.TransportRequestCallback;
    getCertificates(
      params: API.Security_GetCertificates_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_GetCertificates_Response>,
    ): Transport.TransportRequestCallback;
    getCertificates(
      params: API.Security_GetCertificates_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_GetCertificates_Response>,
    ): Transport.TransportRequestCallback;
    reloadHttpCertificates(
      params?: API.Security_ReloadHttpCertificates_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_ReloadHttpCertificates_Response>;
    reloadHttpCertificates(
      callback: OpenSearchAPI.callbackFn<API.Security_ReloadHttpCertificates_Response>,
    ): Transport.TransportRequestCallback;
    reloadHttpCertificates(
      params: API.Security_ReloadHttpCertificates_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_ReloadHttpCertificates_Response>,
    ): Transport.TransportRequestCallback;
    reloadHttpCertificates(
      params: API.Security_ReloadHttpCertificates_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_ReloadHttpCertificates_Response>,
    ): Transport.TransportRequestCallback;
    reloadTransportCertificates(
      params?: API.Security_ReloadTransportCertificates_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_ReloadTransportCertificates_Response>;
    reloadTransportCertificates(
      callback: OpenSearchAPI.callbackFn<API.Security_ReloadTransportCertificates_Response>,
    ): Transport.TransportRequestCallback;
    reloadTransportCertificates(
      params: API.Security_ReloadTransportCertificates_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_ReloadTransportCertificates_Response>,
    ): Transport.TransportRequestCallback;
    reloadTransportCertificates(
      params: API.Security_ReloadTransportCertificates_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_ReloadTransportCertificates_Response>,
    ): Transport.TransportRequestCallback;
    getTenancyConfig(
      params?: API.Security_GetTenancyConfig_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_GetTenancyConfig_Response>;
    getTenancyConfig(
      callback: OpenSearchAPI.callbackFn<API.Security_GetTenancyConfig_Response>,
    ): Transport.TransportRequestCallback;
    getTenancyConfig(
      params: API.Security_GetTenancyConfig_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_GetTenancyConfig_Response>,
    ): Transport.TransportRequestCallback;
    getTenancyConfig(
      params: API.Security_GetTenancyConfig_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_GetTenancyConfig_Response>,
    ): Transport.TransportRequestCallback;
    createUpdateTenancyConfig(
      params: API.Security_CreateUpdateTenancyConfig_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_CreateUpdateTenancyConfig_Response>;
    createUpdateTenancyConfig(
      params: API.Security_CreateUpdateTenancyConfig_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_CreateUpdateTenancyConfig_Response>,
    ): Transport.TransportRequestCallback;
    createUpdateTenancyConfig(
      params: API.Security_CreateUpdateTenancyConfig_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_CreateUpdateTenancyConfig_Response>,
    ): Transport.TransportRequestCallback;
    getTenants(
      params?: API.Security_GetTenants_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_GetTenants_Response>;
    getTenants(
      callback: OpenSearchAPI.callbackFn<API.Security_GetTenants_Response>,
    ): Transport.TransportRequestCallback;
    getTenants(
      params: API.Security_GetTenants_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_GetTenants_Response>,
    ): Transport.TransportRequestCallback;
    getTenants(
      params: API.Security_GetTenants_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_GetTenants_Response>,
    ): Transport.TransportRequestCallback;
    patchTenants(
      params: API.Security_PatchTenants_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_PatchTenants_Response>;
    patchTenants(
      params: API.Security_PatchTenants_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_PatchTenants_Response>,
    ): Transport.TransportRequestCallback;
    patchTenants(
      params: API.Security_PatchTenants_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_PatchTenants_Response>,
    ): Transport.TransportRequestCallback;
    deleteTenant(
      params: API.Security_DeleteTenant_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_DeleteTenant_Response>;
    deleteTenant(
      params: API.Security_DeleteTenant_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_DeleteTenant_Response>,
    ): Transport.TransportRequestCallback;
    deleteTenant(
      params: API.Security_DeleteTenant_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_DeleteTenant_Response>,
    ): Transport.TransportRequestCallback;
    getTenant(
      params: API.Security_GetTenant_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_GetTenant_Response>;
    getTenant(
      params: API.Security_GetTenant_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_GetTenant_Response>,
    ): Transport.TransportRequestCallback;
    getTenant(
      params: API.Security_GetTenant_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_GetTenant_Response>,
    ): Transport.TransportRequestCallback;
    patchTenant(
      params: API.Security_PatchTenant_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_PatchTenant_Response>;
    patchTenant(
      params: API.Security_PatchTenant_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_PatchTenant_Response>,
    ): Transport.TransportRequestCallback;
    patchTenant(
      params: API.Security_PatchTenant_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_PatchTenant_Response>,
    ): Transport.TransportRequestCallback;
    createTenant(
      params: API.Security_CreateTenant_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_CreateTenant_Response>;
    createTenant(
      params: API.Security_CreateTenant_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_CreateTenant_Response>,
    ): Transport.TransportRequestCallback;
    createTenant(
      params: API.Security_CreateTenant_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_CreateTenant_Response>,
    ): Transport.TransportRequestCallback;
    getUsersLegacy(
      params?: API.Security_GetUsersLegacy_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_GetUsersLegacy_Response>;
    getUsersLegacy(
      callback: OpenSearchAPI.callbackFn<API.Security_GetUsersLegacy_Response>,
    ): Transport.TransportRequestCallback;
    getUsersLegacy(
      params: API.Security_GetUsersLegacy_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_GetUsersLegacy_Response>,
    ): Transport.TransportRequestCallback;
    getUsersLegacy(
      params: API.Security_GetUsersLegacy_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_GetUsersLegacy_Response>,
    ): Transport.TransportRequestCallback;
    deleteUserLegacy(
      params: API.Security_DeleteUserLegacy_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_DeleteUserLegacy_Response>;
    deleteUserLegacy(
      params: API.Security_DeleteUserLegacy_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_DeleteUserLegacy_Response>,
    ): Transport.TransportRequestCallback;
    deleteUserLegacy(
      params: API.Security_DeleteUserLegacy_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_DeleteUserLegacy_Response>,
    ): Transport.TransportRequestCallback;
    getUserLegacy(
      params: API.Security_GetUserLegacy_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_GetUserLegacy_Response>;
    getUserLegacy(
      params: API.Security_GetUserLegacy_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_GetUserLegacy_Response>,
    ): Transport.TransportRequestCallback;
    getUserLegacy(
      params: API.Security_GetUserLegacy_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_GetUserLegacy_Response>,
    ): Transport.TransportRequestCallback;
    createUserLegacy(
      params: API.Security_CreateUserLegacy_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_CreateUserLegacy_Response>;
    createUserLegacy(
      params: API.Security_CreateUserLegacy_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_CreateUserLegacy_Response>,
    ): Transport.TransportRequestCallback;
    createUserLegacy(
      params: API.Security_CreateUserLegacy_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_CreateUserLegacy_Response>,
    ): Transport.TransportRequestCallback;
    generateUserTokenLegacy(
      params: API.Security_GenerateUserTokenLegacy_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_GenerateUserTokenLegacy_Response>;
    generateUserTokenLegacy(
      params: API.Security_GenerateUserTokenLegacy_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_GenerateUserTokenLegacy_Response>,
    ): Transport.TransportRequestCallback;
    generateUserTokenLegacy(
      params: API.Security_GenerateUserTokenLegacy_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_GenerateUserTokenLegacy_Response>,
    ): Transport.TransportRequestCallback;
    validate(
      params?: API.Security_Validate_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_Validate_Response>;
    validate(
      callback: OpenSearchAPI.callbackFn<API.Security_Validate_Response>,
    ): Transport.TransportRequestCallback;
    validate(
      params: API.Security_Validate_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_Validate_Response>,
    ): Transport.TransportRequestCallback;
    validate(
      params: API.Security_Validate_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_Validate_Response>,
    ): Transport.TransportRequestCallback;
    authinfo(
      params?: API.Security_Authinfo_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_Authinfo_Response>;
    authinfo(
      callback: OpenSearchAPI.callbackFn<API.Security_Authinfo_Response>,
    ): Transport.TransportRequestCallback;
    authinfo(
      params: API.Security_Authinfo_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_Authinfo_Response>,
    ): Transport.TransportRequestCallback;
    authinfo(
      params: API.Security_Authinfo_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_Authinfo_Response>,
    ): Transport.TransportRequestCallback;
    getDashboardsInfo(
      params?: API.Security_GetDashboardsInfo_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_GetDashboardsInfo_Response>;
    getDashboardsInfo(
      callback: OpenSearchAPI.callbackFn<API.Security_GetDashboardsInfo_Response>,
    ): Transport.TransportRequestCallback;
    getDashboardsInfo(
      params: API.Security_GetDashboardsInfo_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_GetDashboardsInfo_Response>,
    ): Transport.TransportRequestCallback;
    getDashboardsInfo(
      params: API.Security_GetDashboardsInfo_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_GetDashboardsInfo_Response>,
    ): Transport.TransportRequestCallback;
    postDashboardsInfo(
      params?: API.Security_PostDashboardsInfo_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_PostDashboardsInfo_Response>;
    postDashboardsInfo(
      callback: OpenSearchAPI.callbackFn<API.Security_PostDashboardsInfo_Response>,
    ): Transport.TransportRequestCallback;
    postDashboardsInfo(
      params: API.Security_PostDashboardsInfo_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_PostDashboardsInfo_Response>,
    ): Transport.TransportRequestCallback;
    postDashboardsInfo(
      params: API.Security_PostDashboardsInfo_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_PostDashboardsInfo_Response>,
    ): Transport.TransportRequestCallback;
    health(
      params?: API.Security_Health_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_Health_Response>;
    health(
      callback: OpenSearchAPI.callbackFn<API.Security_Health_Response>,
    ): Transport.TransportRequestCallback;
    health(
      params: API.Security_Health_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_Health_Response>,
    ): Transport.TransportRequestCallback;
    health(
      params: API.Security_Health_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_Health_Response>,
    ): Transport.TransportRequestCallback;
    tenantInfo(
      params?: API.Security_TenantInfo_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_TenantInfo_Response>;
    tenantInfo(
      callback: OpenSearchAPI.callbackFn<API.Security_TenantInfo_Response>,
    ): Transport.TransportRequestCallback;
    tenantInfo(
      params: API.Security_TenantInfo_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_TenantInfo_Response>,
    ): Transport.TransportRequestCallback;
    tenantInfo(
      params: API.Security_TenantInfo_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_TenantInfo_Response>,
    ): Transport.TransportRequestCallback;
    whoAmI(
      params?: API.Security_WhoAmI_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_WhoAmI_Response>;
    whoAmI(
      callback: OpenSearchAPI.callbackFn<API.Security_WhoAmI_Response>,
    ): Transport.TransportRequestCallback;
    whoAmI(
      params: API.Security_WhoAmI_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_WhoAmI_Response>,
    ): Transport.TransportRequestCallback;
    whoAmI(
      params: API.Security_WhoAmI_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_WhoAmI_Response>,
    ): Transport.TransportRequestCallback;
    whoAmIProtected(
      params?: API.Security_WhoAmIProtected_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Security_WhoAmIProtected_Response>;
    whoAmIProtected(
      callback: OpenSearchAPI.callbackFn<API.Security_WhoAmIProtected_Response>,
    ): Transport.TransportRequestCallback;
    whoAmIProtected(
      params: API.Security_WhoAmIProtected_Request,
      callback: OpenSearchAPI.callbackFn<API.Security_WhoAmIProtected_Response>,
    ): Transport.TransportRequestCallback;
    whoAmIProtected(
      params: API.Security_WhoAmIProtected_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Security_WhoAmIProtected_Response>,
    ): Transport.TransportRequestCallback;
  };

  securityAnalytics: {
    getAlerts(
      params?: API.SecurityAnalytics_GetAlerts_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.SecurityAnalytics_GetAlerts_Response>;
    getAlerts(
      callback: OpenSearchAPI.callbackFn<API.SecurityAnalytics_GetAlerts_Response>,
    ): Transport.TransportRequestCallback;
    getAlerts(
      params: API.SecurityAnalytics_GetAlerts_Request,
      callback: OpenSearchAPI.callbackFn<API.SecurityAnalytics_GetAlerts_Response>,
    ): Transport.TransportRequestCallback;
    getAlerts(
      params: API.SecurityAnalytics_GetAlerts_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.SecurityAnalytics_GetAlerts_Response>,
    ): Transport.TransportRequestCallback;
    getFindings(
      params?: API.SecurityAnalytics_GetFindings_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.SecurityAnalytics_GetFindings_Response>;
    getFindings(
      callback: OpenSearchAPI.callbackFn<API.SecurityAnalytics_GetFindings_Response>,
    ): Transport.TransportRequestCallback;
    getFindings(
      params: API.SecurityAnalytics_GetFindings_Request,
      callback: OpenSearchAPI.callbackFn<API.SecurityAnalytics_GetFindings_Response>,
    ): Transport.TransportRequestCallback;
    getFindings(
      params: API.SecurityAnalytics_GetFindings_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.SecurityAnalytics_GetFindings_Response>,
    ): Transport.TransportRequestCallback;
    searchFindingCorrelations(
      params: API.SecurityAnalytics_SearchFindingCorrelations_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.SecurityAnalytics_SearchFindingCorrelations_Response>;
    searchFindingCorrelations(
      params: API.SecurityAnalytics_SearchFindingCorrelations_Request,
      callback: OpenSearchAPI.callbackFn<API.SecurityAnalytics_SearchFindingCorrelations_Response>,
    ): Transport.TransportRequestCallback;
    searchFindingCorrelations(
      params: API.SecurityAnalytics_SearchFindingCorrelations_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.SecurityAnalytics_SearchFindingCorrelations_Response>,
    ): Transport.TransportRequestCallback;
  };

  sm: {
    getPolicies(
      params?: API.Sm_GetPolicies_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Sm_GetPolicies_Response>;
    getPolicies(
      callback: OpenSearchAPI.callbackFn<API.Sm_GetPolicies_Response>,
    ): Transport.TransportRequestCallback;
    getPolicies(
      params: API.Sm_GetPolicies_Request,
      callback: OpenSearchAPI.callbackFn<API.Sm_GetPolicies_Response>,
    ): Transport.TransportRequestCallback;
    getPolicies(
      params: API.Sm_GetPolicies_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Sm_GetPolicies_Response>,
    ): Transport.TransportRequestCallback;
    deletePolicy(
      params: API.Sm_DeletePolicy_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Sm_DeletePolicy_Response>;
    deletePolicy(
      params: API.Sm_DeletePolicy_Request,
      callback: OpenSearchAPI.callbackFn<API.Sm_DeletePolicy_Response>,
    ): Transport.TransportRequestCallback;
    deletePolicy(
      params: API.Sm_DeletePolicy_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Sm_DeletePolicy_Response>,
    ): Transport.TransportRequestCallback;
    getPolicy(
      params: API.Sm_GetPolicy_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Sm_GetPolicy_Response>;
    getPolicy(
      params: API.Sm_GetPolicy_Request,
      callback: OpenSearchAPI.callbackFn<API.Sm_GetPolicy_Response>,
    ): Transport.TransportRequestCallback;
    getPolicy(
      params: API.Sm_GetPolicy_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Sm_GetPolicy_Response>,
    ): Transport.TransportRequestCallback;
    createPolicy(
      params: API.Sm_CreatePolicy_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Sm_CreatePolicy_Response>;
    createPolicy(
      params: API.Sm_CreatePolicy_Request,
      callback: OpenSearchAPI.callbackFn<API.Sm_CreatePolicy_Response>,
    ): Transport.TransportRequestCallback;
    createPolicy(
      params: API.Sm_CreatePolicy_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Sm_CreatePolicy_Response>,
    ): Transport.TransportRequestCallback;
    updatePolicy(
      params: API.Sm_UpdatePolicy_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Sm_UpdatePolicy_Response>;
    updatePolicy(
      params: API.Sm_UpdatePolicy_Request,
      callback: OpenSearchAPI.callbackFn<API.Sm_UpdatePolicy_Response>,
    ): Transport.TransportRequestCallback;
    updatePolicy(
      params: API.Sm_UpdatePolicy_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Sm_UpdatePolicy_Response>,
    ): Transport.TransportRequestCallback;
    explainPolicy(
      params: API.Sm_ExplainPolicy_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Sm_ExplainPolicy_Response>;
    explainPolicy(
      params: API.Sm_ExplainPolicy_Request,
      callback: OpenSearchAPI.callbackFn<API.Sm_ExplainPolicy_Response>,
    ): Transport.TransportRequestCallback;
    explainPolicy(
      params: API.Sm_ExplainPolicy_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Sm_ExplainPolicy_Response>,
    ): Transport.TransportRequestCallback;
    startPolicy(
      params: API.Sm_StartPolicy_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Sm_StartPolicy_Response>;
    startPolicy(
      params: API.Sm_StartPolicy_Request,
      callback: OpenSearchAPI.callbackFn<API.Sm_StartPolicy_Response>,
    ): Transport.TransportRequestCallback;
    startPolicy(
      params: API.Sm_StartPolicy_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Sm_StartPolicy_Response>,
    ): Transport.TransportRequestCallback;
    stopPolicy(
      params: API.Sm_StopPolicy_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Sm_StopPolicy_Response>;
    stopPolicy(
      params: API.Sm_StopPolicy_Request,
      callback: OpenSearchAPI.callbackFn<API.Sm_StopPolicy_Response>,
    ): Transport.TransportRequestCallback;
    stopPolicy(
      params: API.Sm_StopPolicy_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Sm_StopPolicy_Response>,
    ): Transport.TransportRequestCallback;
  };

  snapshot: {
    getRepository(
      params?: API.Snapshot_GetRepository_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Snapshot_GetRepository_Response>;
    getRepository(
      callback: OpenSearchAPI.callbackFn<API.Snapshot_GetRepository_Response>,
    ): Transport.TransportRequestCallback;
    getRepository(
      params: API.Snapshot_GetRepository_Request,
      callback: OpenSearchAPI.callbackFn<API.Snapshot_GetRepository_Response>,
    ): Transport.TransportRequestCallback;
    getRepository(
      params: API.Snapshot_GetRepository_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Snapshot_GetRepository_Response>,
    ): Transport.TransportRequestCallback;
    status(
      params?: API.Snapshot_Status_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Snapshot_Status_Response>;
    status(
      callback: OpenSearchAPI.callbackFn<API.Snapshot_Status_Response>,
    ): Transport.TransportRequestCallback;
    status(
      params: API.Snapshot_Status_Request,
      callback: OpenSearchAPI.callbackFn<API.Snapshot_Status_Response>,
    ): Transport.TransportRequestCallback;
    status(
      params: API.Snapshot_Status_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Snapshot_Status_Response>,
    ): Transport.TransportRequestCallback;
    deleteRepository(
      params: API.Snapshot_DeleteRepository_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Snapshot_DeleteRepository_Response>;
    deleteRepository(
      params: API.Snapshot_DeleteRepository_Request,
      callback: OpenSearchAPI.callbackFn<API.Snapshot_DeleteRepository_Response>,
    ): Transport.TransportRequestCallback;
    deleteRepository(
      params: API.Snapshot_DeleteRepository_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Snapshot_DeleteRepository_Response>,
    ): Transport.TransportRequestCallback;
    createRepository(
      params: API.Snapshot_CreateRepository_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Snapshot_CreateRepository_Response>;
    createRepository(
      params: API.Snapshot_CreateRepository_Request,
      callback: OpenSearchAPI.callbackFn<API.Snapshot_CreateRepository_Response>,
    ): Transport.TransportRequestCallback;
    createRepository(
      params: API.Snapshot_CreateRepository_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Snapshot_CreateRepository_Response>,
    ): Transport.TransportRequestCallback;
    cleanupRepository(
      params: API.Snapshot_CleanupRepository_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Snapshot_CleanupRepository_Response>;
    cleanupRepository(
      params: API.Snapshot_CleanupRepository_Request,
      callback: OpenSearchAPI.callbackFn<API.Snapshot_CleanupRepository_Response>,
    ): Transport.TransportRequestCallback;
    cleanupRepository(
      params: API.Snapshot_CleanupRepository_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Snapshot_CleanupRepository_Response>,
    ): Transport.TransportRequestCallback;
    verifyRepository(
      params: API.Snapshot_VerifyRepository_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Snapshot_VerifyRepository_Response>;
    verifyRepository(
      params: API.Snapshot_VerifyRepository_Request,
      callback: OpenSearchAPI.callbackFn<API.Snapshot_VerifyRepository_Response>,
    ): Transport.TransportRequestCallback;
    verifyRepository(
      params: API.Snapshot_VerifyRepository_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Snapshot_VerifyRepository_Response>,
    ): Transport.TransportRequestCallback;
    delete(
      params: API.Snapshot_Delete_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Snapshot_Delete_Response>;
    delete(
      params: API.Snapshot_Delete_Request,
      callback: OpenSearchAPI.callbackFn<API.Snapshot_Delete_Response>,
    ): Transport.TransportRequestCallback;
    delete(
      params: API.Snapshot_Delete_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Snapshot_Delete_Response>,
    ): Transport.TransportRequestCallback;
    get(
      params: API.Snapshot_Get_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Snapshot_Get_Response>;
    get(
      params: API.Snapshot_Get_Request,
      callback: OpenSearchAPI.callbackFn<API.Snapshot_Get_Response>,
    ): Transport.TransportRequestCallback;
    get(
      params: API.Snapshot_Get_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Snapshot_Get_Response>,
    ): Transport.TransportRequestCallback;
    create(
      params: API.Snapshot_Create_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Snapshot_Create_Response>;
    create(
      params: API.Snapshot_Create_Request,
      callback: OpenSearchAPI.callbackFn<API.Snapshot_Create_Response>,
    ): Transport.TransportRequestCallback;
    create(
      params: API.Snapshot_Create_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Snapshot_Create_Response>,
    ): Transport.TransportRequestCallback;
    clone(
      params: API.Snapshot_Clone_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Snapshot_Clone_Response>;
    clone(
      params: API.Snapshot_Clone_Request,
      callback: OpenSearchAPI.callbackFn<API.Snapshot_Clone_Response>,
    ): Transport.TransportRequestCallback;
    clone(
      params: API.Snapshot_Clone_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Snapshot_Clone_Response>,
    ): Transport.TransportRequestCallback;
    restore(
      params: API.Snapshot_Restore_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Snapshot_Restore_Response>;
    restore(
      params: API.Snapshot_Restore_Request,
      callback: OpenSearchAPI.callbackFn<API.Snapshot_Restore_Response>,
    ): Transport.TransportRequestCallback;
    restore(
      params: API.Snapshot_Restore_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Snapshot_Restore_Response>,
    ): Transport.TransportRequestCallback;
  };

  sql: {
    settings(
      params?: API.Sql_Settings_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Sql_Settings_Response>;
    settings(
      callback: OpenSearchAPI.callbackFn<API.Sql_Settings_Response>,
    ): Transport.TransportRequestCallback;
    settings(
      params: API.Sql_Settings_Request,
      callback: OpenSearchAPI.callbackFn<API.Sql_Settings_Response>,
    ): Transport.TransportRequestCallback;
    settings(
      params: API.Sql_Settings_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Sql_Settings_Response>,
    ): Transport.TransportRequestCallback;
    query(
      params?: API.Sql_Query_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Sql_Query_Response>;
    query(
      callback: OpenSearchAPI.callbackFn<API.Sql_Query_Response>,
    ): Transport.TransportRequestCallback;
    query(
      params: API.Sql_Query_Request,
      callback: OpenSearchAPI.callbackFn<API.Sql_Query_Response>,
    ): Transport.TransportRequestCallback;
    query(
      params: API.Sql_Query_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Sql_Query_Response>,
    ): Transport.TransportRequestCallback;
    explain(
      params?: API.Sql_Explain_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Sql_Explain_Response>;
    explain(
      callback: OpenSearchAPI.callbackFn<API.Sql_Explain_Response>,
    ): Transport.TransportRequestCallback;
    explain(
      params: API.Sql_Explain_Request,
      callback: OpenSearchAPI.callbackFn<API.Sql_Explain_Response>,
    ): Transport.TransportRequestCallback;
    explain(
      params: API.Sql_Explain_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Sql_Explain_Response>,
    ): Transport.TransportRequestCallback;
    close(
      params?: API.Sql_Close_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Sql_Close_Response>;
    close(
      callback: OpenSearchAPI.callbackFn<API.Sql_Close_Response>,
    ): Transport.TransportRequestCallback;
    close(
      params: API.Sql_Close_Request,
      callback: OpenSearchAPI.callbackFn<API.Sql_Close_Response>,
    ): Transport.TransportRequestCallback;
    close(
      params: API.Sql_Close_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Sql_Close_Response>,
    ): Transport.TransportRequestCallback;
    getStats(
      params?: API.Sql_GetStats_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Sql_GetStats_Response>;
    getStats(
      callback: OpenSearchAPI.callbackFn<API.Sql_GetStats_Response>,
    ): Transport.TransportRequestCallback;
    getStats(
      params: API.Sql_GetStats_Request,
      callback: OpenSearchAPI.callbackFn<API.Sql_GetStats_Response>,
    ): Transport.TransportRequestCallback;
    getStats(
      params: API.Sql_GetStats_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Sql_GetStats_Response>,
    ): Transport.TransportRequestCallback;
    postStats(
      params?: API.Sql_PostStats_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Sql_PostStats_Response>;
    postStats(
      callback: OpenSearchAPI.callbackFn<API.Sql_PostStats_Response>,
    ): Transport.TransportRequestCallback;
    postStats(
      params: API.Sql_PostStats_Request,
      callback: OpenSearchAPI.callbackFn<API.Sql_PostStats_Response>,
    ): Transport.TransportRequestCallback;
    postStats(
      params: API.Sql_PostStats_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Sql_PostStats_Response>,
    ): Transport.TransportRequestCallback;
  };

  tasks: {
    list(
      params?: API.Tasks_List_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Tasks_List_Response>;
    list(
      callback: OpenSearchAPI.callbackFn<API.Tasks_List_Response>,
    ): Transport.TransportRequestCallback;
    list(
      params: API.Tasks_List_Request,
      callback: OpenSearchAPI.callbackFn<API.Tasks_List_Response>,
    ): Transport.TransportRequestCallback;
    list(
      params: API.Tasks_List_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Tasks_List_Response>,
    ): Transport.TransportRequestCallback;
    cancel(
      params?: API.Tasks_Cancel_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Tasks_Cancel_Response>;
    cancel(
      callback: OpenSearchAPI.callbackFn<API.Tasks_Cancel_Response>,
    ): Transport.TransportRequestCallback;
    cancel(
      params: API.Tasks_Cancel_Request,
      callback: OpenSearchAPI.callbackFn<API.Tasks_Cancel_Response>,
    ): Transport.TransportRequestCallback;
    cancel(
      params: API.Tasks_Cancel_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Tasks_Cancel_Response>,
    ): Transport.TransportRequestCallback;
    delete(
      params: API.Tasks_Delete_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Tasks_Delete_Response>;
    delete(
      params: API.Tasks_Delete_Request,
      callback: OpenSearchAPI.callbackFn<API.Tasks_Delete_Response>,
    ): Transport.TransportRequestCallback;
    delete(
      params: API.Tasks_Delete_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Tasks_Delete_Response>,
    ): Transport.TransportRequestCallback;
    get(
      params: API.Tasks_Get_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Tasks_Get_Response>;
    get(
      params: API.Tasks_Get_Request,
      callback: OpenSearchAPI.callbackFn<API.Tasks_Get_Response>,
    ): Transport.TransportRequestCallback;
    get(
      params: API.Tasks_Get_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Tasks_Get_Response>,
    ): Transport.TransportRequestCallback;
  };

  transforms: {
    search(
      params?: API.Transforms_Search_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Transforms_Search_Response>;
    search(
      callback: OpenSearchAPI.callbackFn<API.Transforms_Search_Response>,
    ): Transport.TransportRequestCallback;
    search(
      params: API.Transforms_Search_Request,
      callback: OpenSearchAPI.callbackFn<API.Transforms_Search_Response>,
    ): Transport.TransportRequestCallback;
    search(
      params: API.Transforms_Search_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Transforms_Search_Response>,
    ): Transport.TransportRequestCallback;
    preview(
      params?: API.Transforms_Preview_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Transforms_Preview_Response>;
    preview(
      callback: OpenSearchAPI.callbackFn<API.Transforms_Preview_Response>,
    ): Transport.TransportRequestCallback;
    preview(
      params: API.Transforms_Preview_Request,
      callback: OpenSearchAPI.callbackFn<API.Transforms_Preview_Response>,
    ): Transport.TransportRequestCallback;
    preview(
      params: API.Transforms_Preview_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Transforms_Preview_Response>,
    ): Transport.TransportRequestCallback;
    delete(
      params: API.Transforms_Delete_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Transforms_Delete_Response>;
    delete(
      params: API.Transforms_Delete_Request,
      callback: OpenSearchAPI.callbackFn<API.Transforms_Delete_Response>,
    ): Transport.TransportRequestCallback;
    delete(
      params: API.Transforms_Delete_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Transforms_Delete_Response>,
    ): Transport.TransportRequestCallback;
    get(
      params: API.Transforms_Get_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Transforms_Get_Response>;
    get(
      params: API.Transforms_Get_Request,
      callback: OpenSearchAPI.callbackFn<API.Transforms_Get_Response>,
    ): Transport.TransportRequestCallback;
    get(
      params: API.Transforms_Get_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Transforms_Get_Response>,
    ): Transport.TransportRequestCallback;
    put(
      params: API.Transforms_Put_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Transforms_Put_Response>;
    put(
      params: API.Transforms_Put_Request,
      callback: OpenSearchAPI.callbackFn<API.Transforms_Put_Response>,
    ): Transport.TransportRequestCallback;
    put(
      params: API.Transforms_Put_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Transforms_Put_Response>,
    ): Transport.TransportRequestCallback;
    explain(
      params: API.Transforms_Explain_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Transforms_Explain_Response>;
    explain(
      params: API.Transforms_Explain_Request,
      callback: OpenSearchAPI.callbackFn<API.Transforms_Explain_Response>,
    ): Transport.TransportRequestCallback;
    explain(
      params: API.Transforms_Explain_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Transforms_Explain_Response>,
    ): Transport.TransportRequestCallback;
    start(
      params: API.Transforms_Start_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Transforms_Start_Response>;
    start(
      params: API.Transforms_Start_Request,
      callback: OpenSearchAPI.callbackFn<API.Transforms_Start_Response>,
    ): Transport.TransportRequestCallback;
    start(
      params: API.Transforms_Start_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Transforms_Start_Response>,
    ): Transport.TransportRequestCallback;
    stop(
      params: API.Transforms_Stop_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Transforms_Stop_Response>;
    stop(
      params: API.Transforms_Stop_Request,
      callback: OpenSearchAPI.callbackFn<API.Transforms_Stop_Response>,
    ): Transport.TransportRequestCallback;
    stop(
      params: API.Transforms_Stop_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Transforms_Stop_Response>,
    ): Transport.TransportRequestCallback;
  };

  ubi: {
    initialize(
      params?: API.Ubi_Initialize_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Ubi_Initialize_Response>;
    initialize(
      callback: OpenSearchAPI.callbackFn<API.Ubi_Initialize_Response>,
    ): Transport.TransportRequestCallback;
    initialize(
      params: API.Ubi_Initialize_Request,
      callback: OpenSearchAPI.callbackFn<API.Ubi_Initialize_Response>,
    ): Transport.TransportRequestCallback;
    initialize(
      params: API.Ubi_Initialize_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Ubi_Initialize_Response>,
    ): Transport.TransportRequestCallback;
  };

  wlm: {
    getQueryGroup(
      params?: API.Wlm_GetQueryGroup_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Wlm_GetQueryGroup_Response>;
    getQueryGroup(
      callback: OpenSearchAPI.callbackFn<API.Wlm_GetQueryGroup_Response>,
    ): Transport.TransportRequestCallback;
    getQueryGroup(
      params: API.Wlm_GetQueryGroup_Request,
      callback: OpenSearchAPI.callbackFn<API.Wlm_GetQueryGroup_Response>,
    ): Transport.TransportRequestCallback;
    getQueryGroup(
      params: API.Wlm_GetQueryGroup_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Wlm_GetQueryGroup_Response>,
    ): Transport.TransportRequestCallback;
    createQueryGroup(
      params: API.Wlm_CreateQueryGroup_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Wlm_CreateQueryGroup_Response>;
    createQueryGroup(
      params: API.Wlm_CreateQueryGroup_Request,
      callback: OpenSearchAPI.callbackFn<API.Wlm_CreateQueryGroup_Response>,
    ): Transport.TransportRequestCallback;
    createQueryGroup(
      params: API.Wlm_CreateQueryGroup_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Wlm_CreateQueryGroup_Response>,
    ): Transport.TransportRequestCallback;
    deleteQueryGroup(
      params: API.Wlm_DeleteQueryGroup_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Wlm_DeleteQueryGroup_Response>;
    deleteQueryGroup(
      params: API.Wlm_DeleteQueryGroup_Request,
      callback: OpenSearchAPI.callbackFn<API.Wlm_DeleteQueryGroup_Response>,
    ): Transport.TransportRequestCallback;
    deleteQueryGroup(
      params: API.Wlm_DeleteQueryGroup_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Wlm_DeleteQueryGroup_Response>,
    ): Transport.TransportRequestCallback;
    updateQueryGroup(
      params: API.Wlm_UpdateQueryGroup_Request,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<API.Wlm_UpdateQueryGroup_Response>;
    updateQueryGroup(
      params: API.Wlm_UpdateQueryGroup_Request,
      callback: OpenSearchAPI.callbackFn<API.Wlm_UpdateQueryGroup_Response>,
    ): Transport.TransportRequestCallback;
    updateQueryGroup(
      params: API.Wlm_UpdateQueryGroup_Request,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<API.Wlm_UpdateQueryGroup_Response>,
    ): Transport.TransportRequestCallback;
  };

  http: {
    connect(
      params: OpenSearchAPI.HttpRequest,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<Transport.ApiResponse>;
    connect(
      params: OpenSearchAPI.HttpRequest,
      callback: OpenSearchAPI.callbackFn<Transport.ApiResponse>,
    ): Transport.TransportRequestCallback;
    connect(
      params: OpenSearchAPI.HttpRequest,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<Transport.ApiResponse>,
    ): Transport.TransportRequestCallback;

    delete(
      params: OpenSearchAPI.HttpRequest,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<Transport.ApiResponse>;
    delete(
      params: OpenSearchAPI.HttpRequest,
      callback: OpenSearchAPI.callbackFn<Transport.ApiResponse>,
    ): Transport.TransportRequestCallback;
    delete(
      params: OpenSearchAPI.HttpRequest,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<Transport.ApiResponse>,
    ): Transport.TransportRequestCallback;

    get(
      params: OpenSearchAPI.HttpRequest,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<Transport.ApiResponse>;
    get(
      params: OpenSearchAPI.HttpRequest,
      callback: OpenSearchAPI.callbackFn<Transport.ApiResponse>,
    ): Transport.TransportRequestCallback;
    get(
      params: OpenSearchAPI.HttpRequest,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<Transport.ApiResponse>,
    ): Transport.TransportRequestCallback;

    head(
      params: OpenSearchAPI.HttpRequest,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<Transport.ApiResponse>;
    head(
      params: OpenSearchAPI.HttpRequest,
      callback: OpenSearchAPI.callbackFn<Transport.ApiResponse>,
    ): Transport.TransportRequestCallback;
    head(
      params: OpenSearchAPI.HttpRequest,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<Transport.ApiResponse>,
    ): Transport.TransportRequestCallback;

    options(
      params: OpenSearchAPI.HttpRequest,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<Transport.ApiResponse>;
    options(
      params: OpenSearchAPI.HttpRequest,
      callback: OpenSearchAPI.callbackFn<Transport.ApiResponse>,
    ): Transport.TransportRequestCallback;
    options(
      params: OpenSearchAPI.HttpRequest,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<Transport.ApiResponse>,
    ): Transport.TransportRequestCallback;

    patch(
      params: OpenSearchAPI.HttpRequest,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<Transport.ApiResponse>;
    patch(
      params: OpenSearchAPI.HttpRequest,
      callback: OpenSearchAPI.callbackFn<Transport.ApiResponse>,
    ): Transport.TransportRequestCallback;
    patch(
      params: OpenSearchAPI.HttpRequest,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<Transport.ApiResponse>,
    ): Transport.TransportRequestCallback;

    post(
      params: OpenSearchAPI.HttpRequest,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<Transport.ApiResponse>;
    post(
      params: OpenSearchAPI.HttpRequest,
      callback: OpenSearchAPI.callbackFn<Transport.ApiResponse>,
    ): Transport.TransportRequestCallback;
    post(
      params: OpenSearchAPI.HttpRequest,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<Transport.ApiResponse>,
    ): Transport.TransportRequestCallback;

    put(
      params: OpenSearchAPI.HttpRequest,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<Transport.ApiResponse>;
    put(
      params: OpenSearchAPI.HttpRequest,
      callback: OpenSearchAPI.callbackFn<Transport.ApiResponse>,
    ): Transport.TransportRequestCallback;
    put(
      params: OpenSearchAPI.HttpRequest,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<Transport.ApiResponse>,
    ): Transport.TransportRequestCallback;

    trace(
      params: OpenSearchAPI.HttpRequest,
      options?: Transport.TransportRequestOptions,
    ): Transport.TransportRequestPromise<Transport.ApiResponse>;
    trace(
      params: OpenSearchAPI.HttpRequest,
      callback: OpenSearchAPI.callbackFn<Transport.ApiResponse>,
    ): Transport.TransportRequestCallback;
    trace(
      params: OpenSearchAPI.HttpRequest,
      options: Transport.TransportRequestOptions,
      callback: OpenSearchAPI.callbackFn<Transport.ApiResponse>,
    ): Transport.TransportRequestCallback;
  };

  info(
    params?: API.Info_Request,
    options?: Transport.TransportRequestOptions,
  ): Transport.TransportRequestPromise<API.Info_Response>;
  info(callback: OpenSearchAPI.callbackFn<API.Info_Response>): Transport.TransportRequestCallback;
  info(
    params: API.Info_Request,
    callback: OpenSearchAPI.callbackFn<API.Info_Response>,
  ): Transport.TransportRequestCallback;
  info(
    params: API.Info_Request,
    options: Transport.TransportRequestOptions,
    callback: OpenSearchAPI.callbackFn<API.Info_Response>,
  ): Transport.TransportRequestCallback;
  ping(
    params?: API.Ping_Request,
    options?: Transport.TransportRequestOptions,
  ): Transport.TransportRequestPromise<API.Ping_Response>;
  ping(callback: OpenSearchAPI.callbackFn<API.Ping_Response>): Transport.TransportRequestCallback;
  ping(
    params: API.Ping_Request,
    callback: OpenSearchAPI.callbackFn<API.Ping_Response>,
  ): Transport.TransportRequestCallback;
  ping(
    params: API.Ping_Request,
    options: Transport.TransportRequestOptions,
    callback: OpenSearchAPI.callbackFn<API.Ping_Response>,
  ): Transport.TransportRequestCallback;
  bulk(
    params: API.Bulk_Request,
    options?: Transport.TransportRequestOptions,
  ): Transport.TransportRequestPromise<API.Bulk_Response>;
  bulk(
    params: API.Bulk_Request,
    callback: OpenSearchAPI.callbackFn<API.Bulk_Response>,
  ): Transport.TransportRequestCallback;
  bulk(
    params: API.Bulk_Request,
    options: Transport.TransportRequestOptions,
    callback: OpenSearchAPI.callbackFn<API.Bulk_Response>,
  ): Transport.TransportRequestCallback;
  bulkStream(
    params: API.BulkStream_Request,
    options?: Transport.TransportRequestOptions,
  ): Transport.TransportRequestPromise<API.BulkStream_Response>;
  bulkStream(
    params: API.BulkStream_Request,
    callback: OpenSearchAPI.callbackFn<API.BulkStream_Response>,
  ): Transport.TransportRequestCallback;
  bulkStream(
    params: API.BulkStream_Request,
    options: Transport.TransportRequestOptions,
    callback: OpenSearchAPI.callbackFn<API.BulkStream_Response>,
  ): Transport.TransportRequestCallback;
  count(
    params?: API.Count_Request,
    options?: Transport.TransportRequestOptions,
  ): Transport.TransportRequestPromise<API.Count_Response>;
  count(callback: OpenSearchAPI.callbackFn<API.Count_Response>): Transport.TransportRequestCallback;
  count(
    params: API.Count_Request,
    callback: OpenSearchAPI.callbackFn<API.Count_Response>,
  ): Transport.TransportRequestCallback;
  count(
    params: API.Count_Request,
    options: Transport.TransportRequestOptions,
    callback: OpenSearchAPI.callbackFn<API.Count_Response>,
  ): Transport.TransportRequestCallback;
  deleteByQueryRethrottle(
    params: API.DeleteByQueryRethrottle_Request,
    options?: Transport.TransportRequestOptions,
  ): Transport.TransportRequestPromise<API.DeleteByQueryRethrottle_Response>;
  deleteByQueryRethrottle(
    params: API.DeleteByQueryRethrottle_Request,
    callback: OpenSearchAPI.callbackFn<API.DeleteByQueryRethrottle_Response>,
  ): Transport.TransportRequestCallback;
  deleteByQueryRethrottle(
    params: API.DeleteByQueryRethrottle_Request,
    options: Transport.TransportRequestOptions,
    callback: OpenSearchAPI.callbackFn<API.DeleteByQueryRethrottle_Response>,
  ): Transport.TransportRequestCallback;
  fieldCaps(
    params?: API.FieldCaps_Request,
    options?: Transport.TransportRequestOptions,
  ): Transport.TransportRequestPromise<API.FieldCaps_Response>;
  fieldCaps(
    callback: OpenSearchAPI.callbackFn<API.FieldCaps_Response>,
  ): Transport.TransportRequestCallback;
  fieldCaps(
    params: API.FieldCaps_Request,
    callback: OpenSearchAPI.callbackFn<API.FieldCaps_Response>,
  ): Transport.TransportRequestCallback;
  fieldCaps(
    params: API.FieldCaps_Request,
    options: Transport.TransportRequestOptions,
    callback: OpenSearchAPI.callbackFn<API.FieldCaps_Response>,
  ): Transport.TransportRequestCallback;
  mget(
    params: API.Mget_Request,
    options?: Transport.TransportRequestOptions,
  ): Transport.TransportRequestPromise<API.Mget_Response>;
  mget(
    params: API.Mget_Request,
    callback: OpenSearchAPI.callbackFn<API.Mget_Response>,
  ): Transport.TransportRequestCallback;
  mget(
    params: API.Mget_Request,
    options: Transport.TransportRequestOptions,
    callback: OpenSearchAPI.callbackFn<API.Mget_Response>,
  ): Transport.TransportRequestCallback;
  msearch(
    params: API.Msearch_Request,
    options?: Transport.TransportRequestOptions,
  ): Transport.TransportRequestPromise<API.Msearch_Response>;
  msearch(
    params: API.Msearch_Request,
    callback: OpenSearchAPI.callbackFn<API.Msearch_Response>,
  ): Transport.TransportRequestCallback;
  msearch(
    params: API.Msearch_Request,
    options: Transport.TransportRequestOptions,
    callback: OpenSearchAPI.callbackFn<API.Msearch_Response>,
  ): Transport.TransportRequestCallback;
  msearchTemplate(
    params: API.MsearchTemplate_Request,
    options?: Transport.TransportRequestOptions,
  ): Transport.TransportRequestPromise<API.MsearchTemplate_Response>;
  msearchTemplate(
    params: API.MsearchTemplate_Request,
    callback: OpenSearchAPI.callbackFn<API.MsearchTemplate_Response>,
  ): Transport.TransportRequestCallback;
  msearchTemplate(
    params: API.MsearchTemplate_Request,
    options: Transport.TransportRequestOptions,
    callback: OpenSearchAPI.callbackFn<API.MsearchTemplate_Response>,
  ): Transport.TransportRequestCallback;
  mtermvectors(
    params?: API.Mtermvectors_Request,
    options?: Transport.TransportRequestOptions,
  ): Transport.TransportRequestPromise<API.Mtermvectors_Response>;
  mtermvectors(
    callback: OpenSearchAPI.callbackFn<API.Mtermvectors_Response>,
  ): Transport.TransportRequestCallback;
  mtermvectors(
    params: API.Mtermvectors_Request,
    callback: OpenSearchAPI.callbackFn<API.Mtermvectors_Response>,
  ): Transport.TransportRequestCallback;
  mtermvectors(
    params: API.Mtermvectors_Request,
    options: Transport.TransportRequestOptions,
    callback: OpenSearchAPI.callbackFn<API.Mtermvectors_Response>,
  ): Transport.TransportRequestCallback;
  rankEval(
    params: API.RankEval_Request,
    options?: Transport.TransportRequestOptions,
  ): Transport.TransportRequestPromise<API.RankEval_Response>;
  rankEval(
    params: API.RankEval_Request,
    callback: OpenSearchAPI.callbackFn<API.RankEval_Response>,
  ): Transport.TransportRequestCallback;
  rankEval(
    params: API.RankEval_Request,
    options: Transport.TransportRequestOptions,
    callback: OpenSearchAPI.callbackFn<API.RankEval_Response>,
  ): Transport.TransportRequestCallback;
  reindex(
    params: API.Reindex_Request,
    options?: Transport.TransportRequestOptions,
  ): Transport.TransportRequestPromise<API.Reindex_Response>;
  reindex(
    params: API.Reindex_Request,
    callback: OpenSearchAPI.callbackFn<API.Reindex_Response>,
  ): Transport.TransportRequestCallback;
  reindex(
    params: API.Reindex_Request,
    options: Transport.TransportRequestOptions,
    callback: OpenSearchAPI.callbackFn<API.Reindex_Response>,
  ): Transport.TransportRequestCallback;
  reindexRethrottle(
    params: API.ReindexRethrottle_Request,
    options?: Transport.TransportRequestOptions,
  ): Transport.TransportRequestPromise<API.ReindexRethrottle_Response>;
  reindexRethrottle(
    params: API.ReindexRethrottle_Request,
    callback: OpenSearchAPI.callbackFn<API.ReindexRethrottle_Response>,
  ): Transport.TransportRequestCallback;
  reindexRethrottle(
    params: API.ReindexRethrottle_Request,
    options: Transport.TransportRequestOptions,
    callback: OpenSearchAPI.callbackFn<API.ReindexRethrottle_Response>,
  ): Transport.TransportRequestCallback;
  renderSearchTemplate(
    params?: API.RenderSearchTemplate_Request,
    options?: Transport.TransportRequestOptions,
  ): Transport.TransportRequestPromise<API.RenderSearchTemplate_Response>;
  renderSearchTemplate(
    callback: OpenSearchAPI.callbackFn<API.RenderSearchTemplate_Response>,
  ): Transport.TransportRequestCallback;
  renderSearchTemplate(
    params: API.RenderSearchTemplate_Request,
    callback: OpenSearchAPI.callbackFn<API.RenderSearchTemplate_Response>,
  ): Transport.TransportRequestCallback;
  renderSearchTemplate(
    params: API.RenderSearchTemplate_Request,
    options: Transport.TransportRequestOptions,
    callback: OpenSearchAPI.callbackFn<API.RenderSearchTemplate_Response>,
  ): Transport.TransportRequestCallback;
  getScriptContext(
    params?: API.GetScriptContext_Request,
    options?: Transport.TransportRequestOptions,
  ): Transport.TransportRequestPromise<API.GetScriptContext_Response>;
  getScriptContext(
    callback: OpenSearchAPI.callbackFn<API.GetScriptContext_Response>,
  ): Transport.TransportRequestCallback;
  getScriptContext(
    params: API.GetScriptContext_Request,
    callback: OpenSearchAPI.callbackFn<API.GetScriptContext_Response>,
  ): Transport.TransportRequestCallback;
  getScriptContext(
    params: API.GetScriptContext_Request,
    options: Transport.TransportRequestOptions,
    callback: OpenSearchAPI.callbackFn<API.GetScriptContext_Response>,
  ): Transport.TransportRequestCallback;
  getScriptLanguages(
    params?: API.GetScriptLanguages_Request,
    options?: Transport.TransportRequestOptions,
  ): Transport.TransportRequestPromise<API.GetScriptLanguages_Response>;
  getScriptLanguages(
    callback: OpenSearchAPI.callbackFn<API.GetScriptLanguages_Response>,
  ): Transport.TransportRequestCallback;
  getScriptLanguages(
    params: API.GetScriptLanguages_Request,
    callback: OpenSearchAPI.callbackFn<API.GetScriptLanguages_Response>,
  ): Transport.TransportRequestCallback;
  getScriptLanguages(
    params: API.GetScriptLanguages_Request,
    options: Transport.TransportRequestOptions,
    callback: OpenSearchAPI.callbackFn<API.GetScriptLanguages_Response>,
  ): Transport.TransportRequestCallback;
  deleteScript(
    params: API.DeleteScript_Request,
    options?: Transport.TransportRequestOptions,
  ): Transport.TransportRequestPromise<API.DeleteScript_Response>;
  deleteScript(
    params: API.DeleteScript_Request,
    callback: OpenSearchAPI.callbackFn<API.DeleteScript_Response>,
  ): Transport.TransportRequestCallback;
  deleteScript(
    params: API.DeleteScript_Request,
    options: Transport.TransportRequestOptions,
    callback: OpenSearchAPI.callbackFn<API.DeleteScript_Response>,
  ): Transport.TransportRequestCallback;
  getScript(
    params: API.GetScript_Request,
    options?: Transport.TransportRequestOptions,
  ): Transport.TransportRequestPromise<API.GetScript_Response>;
  getScript(
    params: API.GetScript_Request,
    callback: OpenSearchAPI.callbackFn<API.GetScript_Response>,
  ): Transport.TransportRequestCallback;
  getScript(
    params: API.GetScript_Request,
    options: Transport.TransportRequestOptions,
    callback: OpenSearchAPI.callbackFn<API.GetScript_Response>,
  ): Transport.TransportRequestCallback;
  putScript(
    params: API.PutScript_Request,
    options?: Transport.TransportRequestOptions,
  ): Transport.TransportRequestPromise<API.PutScript_Response>;
  putScript(
    params: API.PutScript_Request,
    callback: OpenSearchAPI.callbackFn<API.PutScript_Response>,
  ): Transport.TransportRequestCallback;
  putScript(
    params: API.PutScript_Request,
    options: Transport.TransportRequestOptions,
    callback: OpenSearchAPI.callbackFn<API.PutScript_Response>,
  ): Transport.TransportRequestCallback;
  scriptsPainlessExecute(
    params?: API.ScriptsPainlessExecute_Request,
    options?: Transport.TransportRequestOptions,
  ): Transport.TransportRequestPromise<API.ScriptsPainlessExecute_Response>;
  scriptsPainlessExecute(
    callback: OpenSearchAPI.callbackFn<API.ScriptsPainlessExecute_Response>,
  ): Transport.TransportRequestCallback;
  scriptsPainlessExecute(
    params: API.ScriptsPainlessExecute_Request,
    callback: OpenSearchAPI.callbackFn<API.ScriptsPainlessExecute_Response>,
  ): Transport.TransportRequestCallback;
  scriptsPainlessExecute(
    params: API.ScriptsPainlessExecute_Request,
    options: Transport.TransportRequestOptions,
    callback: OpenSearchAPI.callbackFn<API.ScriptsPainlessExecute_Response>,
  ): Transport.TransportRequestCallback;
  search(
    params?: API.Search_Request,
    options?: Transport.TransportRequestOptions,
  ): Transport.TransportRequestPromise<API.Search_Response>;
  search(
    callback: OpenSearchAPI.callbackFn<API.Search_Response>,
  ): Transport.TransportRequestCallback;
  search(
    params: API.Search_Request,
    callback: OpenSearchAPI.callbackFn<API.Search_Response>,
  ): Transport.TransportRequestCallback;
  search(
    params: API.Search_Request,
    options: Transport.TransportRequestOptions,
    callback: OpenSearchAPI.callbackFn<API.Search_Response>,
  ): Transport.TransportRequestCallback;
  searchShards(
    params?: API.SearchShards_Request,
    options?: Transport.TransportRequestOptions,
  ): Transport.TransportRequestPromise<API.SearchShards_Response>;
  searchShards(
    callback: OpenSearchAPI.callbackFn<API.SearchShards_Response>,
  ): Transport.TransportRequestCallback;
  searchShards(
    params: API.SearchShards_Request,
    callback: OpenSearchAPI.callbackFn<API.SearchShards_Response>,
  ): Transport.TransportRequestCallback;
  searchShards(
    params: API.SearchShards_Request,
    options: Transport.TransportRequestOptions,
    callback: OpenSearchAPI.callbackFn<API.SearchShards_Response>,
  ): Transport.TransportRequestCallback;
  deletePit(
    params?: API.DeletePit_Request,
    options?: Transport.TransportRequestOptions,
  ): Transport.TransportRequestPromise<API.DeletePit_Response>;
  deletePit(
    callback: OpenSearchAPI.callbackFn<API.DeletePit_Response>,
  ): Transport.TransportRequestCallback;
  deletePit(
    params: API.DeletePit_Request,
    callback: OpenSearchAPI.callbackFn<API.DeletePit_Response>,
  ): Transport.TransportRequestCallback;
  deletePit(
    params: API.DeletePit_Request,
    options: Transport.TransportRequestOptions,
    callback: OpenSearchAPI.callbackFn<API.DeletePit_Response>,
  ): Transport.TransportRequestCallback;
  deleteAllPits(
    params?: API.DeleteAllPits_Request,
    options?: Transport.TransportRequestOptions,
  ): Transport.TransportRequestPromise<API.DeleteAllPits_Response>;
  deleteAllPits(
    callback: OpenSearchAPI.callbackFn<API.DeleteAllPits_Response>,
  ): Transport.TransportRequestCallback;
  deleteAllPits(
    params: API.DeleteAllPits_Request,
    callback: OpenSearchAPI.callbackFn<API.DeleteAllPits_Response>,
  ): Transport.TransportRequestCallback;
  deleteAllPits(
    params: API.DeleteAllPits_Request,
    options: Transport.TransportRequestOptions,
    callback: OpenSearchAPI.callbackFn<API.DeleteAllPits_Response>,
  ): Transport.TransportRequestCallback;
  getAllPits(
    params?: API.GetAllPits_Request,
    options?: Transport.TransportRequestOptions,
  ): Transport.TransportRequestPromise<API.GetAllPits_Response>;
  getAllPits(
    callback: OpenSearchAPI.callbackFn<API.GetAllPits_Response>,
  ): Transport.TransportRequestCallback;
  getAllPits(
    params: API.GetAllPits_Request,
    callback: OpenSearchAPI.callbackFn<API.GetAllPits_Response>,
  ): Transport.TransportRequestCallback;
  getAllPits(
    params: API.GetAllPits_Request,
    options: Transport.TransportRequestOptions,
    callback: OpenSearchAPI.callbackFn<API.GetAllPits_Response>,
  ): Transport.TransportRequestCallback;
  clearScroll(
    params?: API.ClearScroll_Request,
    options?: Transport.TransportRequestOptions,
  ): Transport.TransportRequestPromise<API.ClearScroll_Response>;
  clearScroll(
    callback: OpenSearchAPI.callbackFn<API.ClearScroll_Response>,
  ): Transport.TransportRequestCallback;
  clearScroll(
    params: API.ClearScroll_Request,
    callback: OpenSearchAPI.callbackFn<API.ClearScroll_Response>,
  ): Transport.TransportRequestCallback;
  clearScroll(
    params: API.ClearScroll_Request,
    options: Transport.TransportRequestOptions,
    callback: OpenSearchAPI.callbackFn<API.ClearScroll_Response>,
  ): Transport.TransportRequestCallback;
  scroll(
    params?: API.Scroll_Request,
    options?: Transport.TransportRequestOptions,
  ): Transport.TransportRequestPromise<API.Scroll_Response>;
  scroll(
    callback: OpenSearchAPI.callbackFn<API.Scroll_Response>,
  ): Transport.TransportRequestCallback;
  scroll(
    params: API.Scroll_Request,
    callback: OpenSearchAPI.callbackFn<API.Scroll_Response>,
  ): Transport.TransportRequestCallback;
  scroll(
    params: API.Scroll_Request,
    options: Transport.TransportRequestOptions,
    callback: OpenSearchAPI.callbackFn<API.Scroll_Response>,
  ): Transport.TransportRequestCallback;
  searchTemplate(
    params: API.SearchTemplate_Request,
    options?: Transport.TransportRequestOptions,
  ): Transport.TransportRequestPromise<API.SearchTemplate_Response>;
  searchTemplate(
    params: API.SearchTemplate_Request,
    callback: OpenSearchAPI.callbackFn<API.SearchTemplate_Response>,
  ): Transport.TransportRequestCallback;
  searchTemplate(
    params: API.SearchTemplate_Request,
    options: Transport.TransportRequestOptions,
    callback: OpenSearchAPI.callbackFn<API.SearchTemplate_Response>,
  ): Transport.TransportRequestCallback;
  updateByQueryRethrottle(
    params: API.UpdateByQueryRethrottle_Request,
    options?: Transport.TransportRequestOptions,
  ): Transport.TransportRequestPromise<API.UpdateByQueryRethrottle_Response>;
  updateByQueryRethrottle(
    params: API.UpdateByQueryRethrottle_Request,
    callback: OpenSearchAPI.callbackFn<API.UpdateByQueryRethrottle_Response>,
  ): Transport.TransportRequestCallback;
  updateByQueryRethrottle(
    params: API.UpdateByQueryRethrottle_Request,
    options: Transport.TransportRequestOptions,
    callback: OpenSearchAPI.callbackFn<API.UpdateByQueryRethrottle_Response>,
  ): Transport.TransportRequestCallback;
  create(
    params: API.Create_Request,
    options?: Transport.TransportRequestOptions,
  ): Transport.TransportRequestPromise<API.Create_Response>;
  create(
    params: API.Create_Request,
    callback: OpenSearchAPI.callbackFn<API.Create_Response>,
  ): Transport.TransportRequestCallback;
  create(
    params: API.Create_Request,
    options: Transport.TransportRequestOptions,
    callback: OpenSearchAPI.callbackFn<API.Create_Response>,
  ): Transport.TransportRequestCallback;
  deleteByQuery(
    params: API.DeleteByQuery_Request,
    options?: Transport.TransportRequestOptions,
  ): Transport.TransportRequestPromise<API.DeleteByQuery_Response>;
  deleteByQuery(
    params: API.DeleteByQuery_Request,
    callback: OpenSearchAPI.callbackFn<API.DeleteByQuery_Response>,
  ): Transport.TransportRequestCallback;
  deleteByQuery(
    params: API.DeleteByQuery_Request,
    options: Transport.TransportRequestOptions,
    callback: OpenSearchAPI.callbackFn<API.DeleteByQuery_Response>,
  ): Transport.TransportRequestCallback;
  index(
    params: API.Index_Request,
    options?: Transport.TransportRequestOptions,
  ): Transport.TransportRequestPromise<API.Index_Response>;
  index(
    params: API.Index_Request,
    callback: OpenSearchAPI.callbackFn<API.Index_Response>,
  ): Transport.TransportRequestCallback;
  index(
    params: API.Index_Request,
    options: Transport.TransportRequestOptions,
    callback: OpenSearchAPI.callbackFn<API.Index_Response>,
  ): Transport.TransportRequestCallback;
  delete(
    params: API.Delete_Request,
    options?: Transport.TransportRequestOptions,
  ): Transport.TransportRequestPromise<API.Delete_Response>;
  delete(
    params: API.Delete_Request,
    callback: OpenSearchAPI.callbackFn<API.Delete_Response>,
  ): Transport.TransportRequestCallback;
  delete(
    params: API.Delete_Request,
    options: Transport.TransportRequestOptions,
    callback: OpenSearchAPI.callbackFn<API.Delete_Response>,
  ): Transport.TransportRequestCallback;
  get(
    params: API.Get_Request,
    options?: Transport.TransportRequestOptions,
  ): Transport.TransportRequestPromise<API.Get_Response>;
  get(
    params: API.Get_Request,
    callback: OpenSearchAPI.callbackFn<API.Get_Response>,
  ): Transport.TransportRequestCallback;
  get(
    params: API.Get_Request,
    options: Transport.TransportRequestOptions,
    callback: OpenSearchAPI.callbackFn<API.Get_Response>,
  ): Transport.TransportRequestCallback;
  exists(
    params: API.Exists_Request,
    options?: Transport.TransportRequestOptions,
  ): Transport.TransportRequestPromise<API.Exists_Response>;
  exists(
    params: API.Exists_Request,
    callback: OpenSearchAPI.callbackFn<API.Exists_Response>,
  ): Transport.TransportRequestCallback;
  exists(
    params: API.Exists_Request,
    options: Transport.TransportRequestOptions,
    callback: OpenSearchAPI.callbackFn<API.Exists_Response>,
  ): Transport.TransportRequestCallback;
  explain(
    params: API.Explain_Request,
    options?: Transport.TransportRequestOptions,
  ): Transport.TransportRequestPromise<API.Explain_Response>;
  explain(
    params: API.Explain_Request,
    callback: OpenSearchAPI.callbackFn<API.Explain_Response>,
  ): Transport.TransportRequestCallback;
  explain(
    params: API.Explain_Request,
    options: Transport.TransportRequestOptions,
    callback: OpenSearchAPI.callbackFn<API.Explain_Response>,
  ): Transport.TransportRequestCallback;
  createPit(
    params: API.CreatePit_Request,
    options?: Transport.TransportRequestOptions,
  ): Transport.TransportRequestPromise<API.CreatePit_Response>;
  createPit(
    params: API.CreatePit_Request,
    callback: OpenSearchAPI.callbackFn<API.CreatePit_Response>,
  ): Transport.TransportRequestCallback;
  createPit(
    params: API.CreatePit_Request,
    options: Transport.TransportRequestOptions,
    callback: OpenSearchAPI.callbackFn<API.CreatePit_Response>,
  ): Transport.TransportRequestCallback;
  getSource(
    params: API.GetSource_Request,
    options?: Transport.TransportRequestOptions,
  ): Transport.TransportRequestPromise<API.GetSource_Response>;
  getSource(
    params: API.GetSource_Request,
    callback: OpenSearchAPI.callbackFn<API.GetSource_Response>,
  ): Transport.TransportRequestCallback;
  getSource(
    params: API.GetSource_Request,
    options: Transport.TransportRequestOptions,
    callback: OpenSearchAPI.callbackFn<API.GetSource_Response>,
  ): Transport.TransportRequestCallback;
  existsSource(
    params: API.ExistsSource_Request,
    options?: Transport.TransportRequestOptions,
  ): Transport.TransportRequestPromise<API.ExistsSource_Response>;
  existsSource(
    params: API.ExistsSource_Request,
    callback: OpenSearchAPI.callbackFn<API.ExistsSource_Response>,
  ): Transport.TransportRequestCallback;
  existsSource(
    params: API.ExistsSource_Request,
    options: Transport.TransportRequestOptions,
    callback: OpenSearchAPI.callbackFn<API.ExistsSource_Response>,
  ): Transport.TransportRequestCallback;
  termvectors(
    params: API.Termvectors_Request,
    options?: Transport.TransportRequestOptions,
  ): Transport.TransportRequestPromise<API.Termvectors_Response>;
  termvectors(
    params: API.Termvectors_Request,
    callback: OpenSearchAPI.callbackFn<API.Termvectors_Response>,
  ): Transport.TransportRequestCallback;
  termvectors(
    params: API.Termvectors_Request,
    options: Transport.TransportRequestOptions,
    callback: OpenSearchAPI.callbackFn<API.Termvectors_Response>,
  ): Transport.TransportRequestCallback;
  updateByQuery(
    params: API.UpdateByQuery_Request,
    options?: Transport.TransportRequestOptions,
  ): Transport.TransportRequestPromise<API.UpdateByQuery_Response>;
  updateByQuery(
    params: API.UpdateByQuery_Request,
    callback: OpenSearchAPI.callbackFn<API.UpdateByQuery_Response>,
  ): Transport.TransportRequestCallback;
  updateByQuery(
    params: API.UpdateByQuery_Request,
    options: Transport.TransportRequestOptions,
    callback: OpenSearchAPI.callbackFn<API.UpdateByQuery_Response>,
  ): Transport.TransportRequestCallback;
  update(
    params: API.Update_Request,
    options?: Transport.TransportRequestOptions,
  ): Transport.TransportRequestPromise<API.Update_Response>;
  update(
    params: API.Update_Request,
    callback: OpenSearchAPI.callbackFn<API.Update_Response>,
  ): Transport.TransportRequestCallback;
  update(
    params: API.Update_Request,
    options: Transport.TransportRequestOptions,
    callback: OpenSearchAPI.callbackFn<API.Update_Response>,
  ): Transport.TransportRequestCallback;
}

export = OpenSearchAPI;
