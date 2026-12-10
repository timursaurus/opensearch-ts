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

/** @namespace API-List */

// All operation modules are required once at module load time (not per
// instance) to avoid paying `require()` resolution cost on every Client
// construction.
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import helpFn from "./help.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import indicesFn from "./indices.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import shardsFn from "./shards.js";

function ListApi(this: any, bindObj: any) {
  this.help = helpFn.bind(bindObj);
  this.indices = indicesFn.bind(bindObj);
  this.shards = shardsFn.bind(bindObj);
}

export = ListApi;
