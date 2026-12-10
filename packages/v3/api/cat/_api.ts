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

/** @namespace API-Cat */

// All operation modules are required once at module load time (not per
// instance) to avoid paying `require()` resolution cost on every Client
// construction.
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import aliasesFn from "./aliases.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import allocationFn from "./allocation.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import allPitSegmentsFn from "./allPitSegments.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import clusterManagerFn from "./clusterManager.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import countFn from "./count.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import fielddataFn from "./fielddata.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import healthFn from "./health.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import helpFn from "./help.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import indicesFn from "./indices.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import masterFn from "./master.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import nodeattrsFn from "./nodeattrs.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import nodesFn from "./nodes.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import pendingTasksFn from "./pendingTasks.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import pitSegmentsFn from "./pitSegments.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import pluginsFn from "./plugins.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import recoveryFn from "./recovery.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import repositoriesFn from "./repositories.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import segmentReplicationFn from "./segmentReplication.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import segmentsFn from "./segments.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import shardsFn from "./shards.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import snapshotsFn from "./snapshots.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import tasksFn from "./tasks.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import templatesFn from "./templates.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import threadPoolFn from "./threadPool.js";

function CatApi(this: any, bindObj: any) {
  this.aliases = aliasesFn.bind(bindObj);
  this.allocation = allocationFn.bind(bindObj);
  this.allPitSegments = allPitSegmentsFn.bind(bindObj);
  this.clusterManager = clusterManagerFn.bind(bindObj);
  this.count = countFn.bind(bindObj);
  this.fielddata = fielddataFn.bind(bindObj);
  this.health = healthFn.bind(bindObj);
  this.help = helpFn.bind(bindObj);
  this.indices = indicesFn.bind(bindObj);
  this.master = masterFn.bind(bindObj);
  this.nodeattrs = nodeattrsFn.bind(bindObj);
  this.nodes = nodesFn.bind(bindObj);
  this.pendingTasks = pendingTasksFn.bind(bindObj);
  this.pitSegments = pitSegmentsFn.bind(bindObj);
  this.plugins = pluginsFn.bind(bindObj);
  this.recovery = recoveryFn.bind(bindObj);
  this.repositories = repositoriesFn.bind(bindObj);
  this.segmentReplication = segmentReplicationFn.bind(bindObj);
  this.segments = segmentsFn.bind(bindObj);
  this.shards = shardsFn.bind(bindObj);
  this.snapshots = snapshotsFn.bind(bindObj);
  this.tasks = tasksFn.bind(bindObj);
  this.templates = templatesFn.bind(bindObj);
  this.threadPool = threadPoolFn.bind(bindObj);

  // Deprecated: Use allPitSegments instead.
  this.all_pit_segments = allPitSegmentsFn.bind(bindObj);
  // Deprecated: Use clusterManager instead.
  this.cluster_manager = clusterManagerFn.bind(bindObj);
  // Deprecated: Use pendingTasks instead.
  this.pending_tasks = pendingTasksFn.bind(bindObj);
  // Deprecated: Use pitSegments instead.
  this.pit_segments = pitSegmentsFn.bind(bindObj);
  // Deprecated: Use segmentReplication instead.
  this.segment_replication = segmentReplicationFn.bind(bindObj);
  // Deprecated: Use threadPool instead.
  this.thread_pool = threadPoolFn.bind(bindObj);
}

export = CatApi;
