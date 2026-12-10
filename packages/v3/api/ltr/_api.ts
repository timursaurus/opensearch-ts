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

/** @namespace API-Ltr */

// All operation modules are required once at module load time (not per
// instance) to avoid paying `require()` resolution cost on every Client
// construction.
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import addFeaturesToSetFn from "./addFeaturesToSet.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import addFeaturesToSetByQueryFn from "./addFeaturesToSetByQuery.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import cacheStatsFn from "./cacheStats.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import clearCacheFn from "./clearCache.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import createDefaultStoreFn from "./createDefaultStore.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import createFeatureFn from "./createFeature.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import createFeaturesetFn from "./createFeatureset.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import createModelFn from "./createModel.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import createModelFromSetFn from "./createModelFromSet.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import createStoreFn from "./createStore.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import deleteDefaultStoreFn from "./deleteDefaultStore.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import deleteFeatureFn from "./deleteFeature.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import deleteFeaturesetFn from "./deleteFeatureset.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import deleteModelFn from "./deleteModel.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import deleteStoreFn from "./deleteStore.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import getFeatureFn from "./getFeature.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import getFeaturesetFn from "./getFeatureset.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import getModelFn from "./getModel.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import getStoreFn from "./getStore.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import listStoresFn from "./listStores.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import searchFeaturesFn from "./searchFeatures.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import searchFeaturesetsFn from "./searchFeaturesets.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import searchModelsFn from "./searchModels.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import statsFn from "./stats.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import updateFeatureFn from "./updateFeature.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import updateFeaturesetFn from "./updateFeatureset.js";

function LtrApi(this: any, bindObj: any) {
  this.addFeaturesToSet = addFeaturesToSetFn.bind(bindObj);
  this.addFeaturesToSetByQuery = addFeaturesToSetByQueryFn.bind(bindObj);
  this.cacheStats = cacheStatsFn.bind(bindObj);
  this.clearCache = clearCacheFn.bind(bindObj);
  this.createDefaultStore = createDefaultStoreFn.bind(bindObj);
  this.createFeature = createFeatureFn.bind(bindObj);
  this.createFeatureset = createFeaturesetFn.bind(bindObj);
  this.createModel = createModelFn.bind(bindObj);
  this.createModelFromSet = createModelFromSetFn.bind(bindObj);
  this.createStore = createStoreFn.bind(bindObj);
  this.deleteDefaultStore = deleteDefaultStoreFn.bind(bindObj);
  this.deleteFeature = deleteFeatureFn.bind(bindObj);
  this.deleteFeatureset = deleteFeaturesetFn.bind(bindObj);
  this.deleteModel = deleteModelFn.bind(bindObj);
  this.deleteStore = deleteStoreFn.bind(bindObj);
  this.getFeature = getFeatureFn.bind(bindObj);
  this.getFeatureset = getFeaturesetFn.bind(bindObj);
  this.getModel = getModelFn.bind(bindObj);
  this.getStore = getStoreFn.bind(bindObj);
  this.listStores = listStoresFn.bind(bindObj);
  this.searchFeatures = searchFeaturesFn.bind(bindObj);
  this.searchFeaturesets = searchFeaturesetsFn.bind(bindObj);
  this.searchModels = searchModelsFn.bind(bindObj);
  this.stats = statsFn.bind(bindObj);
  this.updateFeature = updateFeatureFn.bind(bindObj);
  this.updateFeatureset = updateFeaturesetFn.bind(bindObj);

  // Deprecated: Use addFeaturesToSet instead.
  this.add_features_to_set = addFeaturesToSetFn.bind(bindObj);
  // Deprecated: Use addFeaturesToSetByQuery instead.
  this.add_features_to_set_by_query = addFeaturesToSetByQueryFn.bind(bindObj);
  // Deprecated: Use cacheStats instead.
  this.cache_stats = cacheStatsFn.bind(bindObj);
  // Deprecated: Use clearCache instead.
  this.clear_cache = clearCacheFn.bind(bindObj);
  // Deprecated: Use createDefaultStore instead.
  this.create_default_store = createDefaultStoreFn.bind(bindObj);
  // Deprecated: Use createFeature instead.
  this.create_feature = createFeatureFn.bind(bindObj);
  // Deprecated: Use createFeatureset instead.
  this.create_featureset = createFeaturesetFn.bind(bindObj);
  // Deprecated: Use createModel instead.
  this.create_model = createModelFn.bind(bindObj);
  // Deprecated: Use createModelFromSet instead.
  this.create_model_from_set = createModelFromSetFn.bind(bindObj);
  // Deprecated: Use createStore instead.
  this.create_store = createStoreFn.bind(bindObj);
  // Deprecated: Use deleteDefaultStore instead.
  this.delete_default_store = deleteDefaultStoreFn.bind(bindObj);
  // Deprecated: Use deleteFeature instead.
  this.delete_feature = deleteFeatureFn.bind(bindObj);
  // Deprecated: Use deleteFeatureset instead.
  this.delete_featureset = deleteFeaturesetFn.bind(bindObj);
  // Deprecated: Use deleteModel instead.
  this.delete_model = deleteModelFn.bind(bindObj);
  // Deprecated: Use deleteStore instead.
  this.delete_store = deleteStoreFn.bind(bindObj);
  // Deprecated: Use getFeature instead.
  this.get_feature = getFeatureFn.bind(bindObj);
  // Deprecated: Use getFeatureset instead.
  this.get_featureset = getFeaturesetFn.bind(bindObj);
  // Deprecated: Use getModel instead.
  this.get_model = getModelFn.bind(bindObj);
  // Deprecated: Use getStore instead.
  this.get_store = getStoreFn.bind(bindObj);
  // Deprecated: Use listStores instead.
  this.list_stores = listStoresFn.bind(bindObj);
  // Deprecated: Use searchFeatures instead.
  this.search_features = searchFeaturesFn.bind(bindObj);
  // Deprecated: Use searchFeaturesets instead.
  this.search_featuresets = searchFeaturesetsFn.bind(bindObj);
  // Deprecated: Use searchModels instead.
  this.search_models = searchModelsFn.bind(bindObj);
  // Deprecated: Use updateFeature instead.
  this.update_feature = updateFeatureFn.bind(bindObj);
  // Deprecated: Use updateFeatureset instead.
  this.update_featureset = updateFeaturesetFn.bind(bindObj);
}

export = LtrApi;
