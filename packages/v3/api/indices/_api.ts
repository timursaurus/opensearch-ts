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

/** @namespace API-Indices */

// All operation modules are required once at module load time (not per
// instance) to avoid paying `require()` resolution cost on every Client
// construction.
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import addBlockFn from "./addBlock.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import analyzeFn from "./analyze.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import clearCacheFn from "./clearCache.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import cloneFn from "./clone.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import closeFn from "./close.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import createFn from "./create.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import createDataStreamFn from "./createDataStream.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import dataStreamsStatsFn from "./dataStreamsStats.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import deleteFn from "./delete.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import deleteAliasFn from "./deleteAlias.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import deleteDataStreamFn from "./deleteDataStream.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import deleteIndexTemplateFn from "./deleteIndexTemplate.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import deleteTemplateFn from "./deleteTemplate.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import existsFn from "./exists.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import existsAliasFn from "./existsAlias.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import existsIndexTemplateFn from "./existsIndexTemplate.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import existsTemplateFn from "./existsTemplate.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import flushFn from "./flush.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import forcemergeFn from "./forcemerge.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import getFn from "./get.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import getAliasFn from "./getAlias.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import getDataStreamFn from "./getDataStream.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import getFieldMappingFn from "./getFieldMapping.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import getIndexTemplateFn from "./getIndexTemplate.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import getMappingFn from "./getMapping.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import getSettingsFn from "./getSettings.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import getTemplateFn from "./getTemplate.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import getUpgradeFn from "./getUpgrade.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import modifyDataStreamFn from "./modifyDataStream.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import openFn from "./open.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import putAliasFn from "./putAlias.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import putIndexTemplateFn from "./putIndexTemplate.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import putMappingFn from "./putMapping.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import putSettingsFn from "./putSettings.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import putTemplateFn from "./putTemplate.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import recoveryFn from "./recovery.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import refreshFn from "./refresh.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import resolveIndexFn from "./resolveIndex.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import rolloverFn from "./rollover.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import segmentsFn from "./segments.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import shardStoresFn from "./shardStores.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import shrinkFn from "./shrink.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import simulateIndexTemplateFn from "./simulateIndexTemplate.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import simulateTemplateFn from "./simulateTemplate.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import splitFn from "./split.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import statsFn from "./stats.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import updateAliasesFn from "./updateAliases.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import upgradeFn from "./upgrade.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import validateQueryFn from "./validateQuery.js";

function IndicesApi(this: any, bindObj: any) {
  this.addBlock = addBlockFn.bind(bindObj);
  this.analyze = analyzeFn.bind(bindObj);
  this.clearCache = clearCacheFn.bind(bindObj);
  this.clone = cloneFn.bind(bindObj);
  this.close = closeFn.bind(bindObj);
  this.create = createFn.bind(bindObj);
  this.createDataStream = createDataStreamFn.bind(bindObj);
  this.dataStreamsStats = dataStreamsStatsFn.bind(bindObj);
  this.delete = deleteFn.bind(bindObj);
  this.deleteAlias = deleteAliasFn.bind(bindObj);
  this.deleteDataStream = deleteDataStreamFn.bind(bindObj);
  this.deleteIndexTemplate = deleteIndexTemplateFn.bind(bindObj);
  this.deleteTemplate = deleteTemplateFn.bind(bindObj);
  this.exists = existsFn.bind(bindObj);
  this.existsAlias = existsAliasFn.bind(bindObj);
  this.existsIndexTemplate = existsIndexTemplateFn.bind(bindObj);
  this.existsTemplate = existsTemplateFn.bind(bindObj);
  this.flush = flushFn.bind(bindObj);
  this.forcemerge = forcemergeFn.bind(bindObj);
  this.get = getFn.bind(bindObj);
  this.getAlias = getAliasFn.bind(bindObj);
  this.getDataStream = getDataStreamFn.bind(bindObj);
  this.getFieldMapping = getFieldMappingFn.bind(bindObj);
  this.getIndexTemplate = getIndexTemplateFn.bind(bindObj);
  this.getMapping = getMappingFn.bind(bindObj);
  this.getSettings = getSettingsFn.bind(bindObj);
  this.getTemplate = getTemplateFn.bind(bindObj);
  this.getUpgrade = getUpgradeFn.bind(bindObj);
  this.modifyDataStream = modifyDataStreamFn.bind(bindObj);
  this.open = openFn.bind(bindObj);
  this.putAlias = putAliasFn.bind(bindObj);
  this.putIndexTemplate = putIndexTemplateFn.bind(bindObj);
  this.putMapping = putMappingFn.bind(bindObj);
  this.putSettings = putSettingsFn.bind(bindObj);
  this.putTemplate = putTemplateFn.bind(bindObj);
  this.recovery = recoveryFn.bind(bindObj);
  this.refresh = refreshFn.bind(bindObj);
  this.resolveIndex = resolveIndexFn.bind(bindObj);
  this.rollover = rolloverFn.bind(bindObj);
  this.segments = segmentsFn.bind(bindObj);
  this.shardStores = shardStoresFn.bind(bindObj);
  this.shrink = shrinkFn.bind(bindObj);
  this.simulateIndexTemplate = simulateIndexTemplateFn.bind(bindObj);
  this.simulateTemplate = simulateTemplateFn.bind(bindObj);
  this.split = splitFn.bind(bindObj);
  this.stats = statsFn.bind(bindObj);
  this.updateAliases = updateAliasesFn.bind(bindObj);
  this.upgrade = upgradeFn.bind(bindObj);
  this.validateQuery = validateQueryFn.bind(bindObj);

  // Deprecated: Use addBlock instead.
  this.add_block = addBlockFn.bind(bindObj);
  // Deprecated: Use clearCache instead.
  this.clear_cache = clearCacheFn.bind(bindObj);
  // Deprecated: Use createDataStream instead.
  this.create_data_stream = createDataStreamFn.bind(bindObj);
  // Deprecated: Use dataStreamsStats instead.
  this.data_streams_stats = dataStreamsStatsFn.bind(bindObj);
  // Deprecated: Use deleteAlias instead.
  this.delete_alias = deleteAliasFn.bind(bindObj);
  // Deprecated: Use deleteDataStream instead.
  this.delete_data_stream = deleteDataStreamFn.bind(bindObj);
  // Deprecated: Use deleteIndexTemplate instead.
  this.delete_index_template = deleteIndexTemplateFn.bind(bindObj);
  // Deprecated: Use deleteTemplate instead.
  this.delete_template = deleteTemplateFn.bind(bindObj);
  // Deprecated: Use existsAlias instead.
  this.exists_alias = existsAliasFn.bind(bindObj);
  // Deprecated: Use existsIndexTemplate instead.
  this.exists_index_template = existsIndexTemplateFn.bind(bindObj);
  // Deprecated: Use existsTemplate instead.
  this.exists_template = existsTemplateFn.bind(bindObj);
  // Deprecated: Use getAlias instead.
  this.get_alias = getAliasFn.bind(bindObj);
  // Deprecated: Use getDataStream instead.
  this.get_data_stream = getDataStreamFn.bind(bindObj);
  // Deprecated: Use getFieldMapping instead.
  this.get_field_mapping = getFieldMappingFn.bind(bindObj);
  // Deprecated: Use getIndexTemplate instead.
  this.get_index_template = getIndexTemplateFn.bind(bindObj);
  // Deprecated: Use getMapping instead.
  this.get_mapping = getMappingFn.bind(bindObj);
  // Deprecated: Use getSettings instead.
  this.get_settings = getSettingsFn.bind(bindObj);
  // Deprecated: Use getTemplate instead.
  this.get_template = getTemplateFn.bind(bindObj);
  // Deprecated: Use getUpgrade instead.
  this.get_upgrade = getUpgradeFn.bind(bindObj);
  // Deprecated: Use modifyDataStream instead.
  this.modify_data_stream = modifyDataStreamFn.bind(bindObj);
  // Deprecated: Use putAlias instead.
  this.put_alias = putAliasFn.bind(bindObj);
  // Deprecated: Use putIndexTemplate instead.
  this.put_index_template = putIndexTemplateFn.bind(bindObj);
  // Deprecated: Use putMapping instead.
  this.put_mapping = putMappingFn.bind(bindObj);
  // Deprecated: Use putSettings instead.
  this.put_settings = putSettingsFn.bind(bindObj);
  // Deprecated: Use putTemplate instead.
  this.put_template = putTemplateFn.bind(bindObj);
  // Deprecated: Use resolveIndex instead.
  this.resolve_index = resolveIndexFn.bind(bindObj);
  // Deprecated: Use shardStores instead.
  this.shard_stores = shardStoresFn.bind(bindObj);
  // Deprecated: Use simulateIndexTemplate instead.
  this.simulate_index_template = simulateIndexTemplateFn.bind(bindObj);
  // Deprecated: Use simulateTemplate instead.
  this.simulate_template = simulateTemplateFn.bind(bindObj);
  // Deprecated: Use updateAliases instead.
  this.update_aliases = updateAliasesFn.bind(bindObj);
  // Deprecated: Use validateQuery instead.
  this.validate_query = validateQueryFn.bind(bindObj);
}

export = IndicesApi;
