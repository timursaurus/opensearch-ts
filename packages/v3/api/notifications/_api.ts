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

/** @namespace API-Notifications */

// All operation modules are required once at module load time (not per
// instance) to avoid paying `require()` resolution cost on every Client
// construction.
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import createConfigFn from "./createConfig.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import deleteConfigFn from "./deleteConfig.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import deleteConfigsFn from "./deleteConfigs.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import getConfigFn from "./getConfig.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import getConfigsFn from "./getConfigs.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import listChannelsFn from "./listChannels.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import listFeaturesFn from "./listFeatures.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import sendTestFn from "./sendTest.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import updateConfigFn from "./updateConfig.js";

function NotificationsApi(this: any, bindObj: any) {
  this.createConfig = createConfigFn.bind(bindObj);
  this.deleteConfig = deleteConfigFn.bind(bindObj);
  this.deleteConfigs = deleteConfigsFn.bind(bindObj);
  this.getConfig = getConfigFn.bind(bindObj);
  this.getConfigs = getConfigsFn.bind(bindObj);
  this.listChannels = listChannelsFn.bind(bindObj);
  this.listFeatures = listFeaturesFn.bind(bindObj);
  this.sendTest = sendTestFn.bind(bindObj);
  this.updateConfig = updateConfigFn.bind(bindObj);

  // Deprecated: Use createConfig instead.
  this.create_config = createConfigFn.bind(bindObj);
  // Deprecated: Use deleteConfig instead.
  this.delete_config = deleteConfigFn.bind(bindObj);
  // Deprecated: Use deleteConfigs instead.
  this.delete_configs = deleteConfigsFn.bind(bindObj);
  // Deprecated: Use getConfig instead.
  this.get_config = getConfigFn.bind(bindObj);
  // Deprecated: Use getConfigs instead.
  this.get_configs = getConfigsFn.bind(bindObj);
  // Deprecated: Use listChannels instead.
  this.list_channels = listChannelsFn.bind(bindObj);
  // Deprecated: Use listFeatures instead.
  this.list_features = listFeaturesFn.bind(bindObj);
  // Deprecated: Use sendTest instead.
  this.send_test = sendTestFn.bind(bindObj);
  // Deprecated: Use updateConfig instead.
  this.update_config = updateConfigFn.bind(bindObj);
}

export = NotificationsApi;
