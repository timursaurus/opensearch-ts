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

/** @namespace API-Asynchronous-Search */

// All operation modules are required once at module load time (not per
// instance) to avoid paying `require()` resolution cost on every Client
// construction.
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import deleteFn from "./delete.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import getFn from "./get.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import searchFn from "./search.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import statsFn from "./stats.js";

function AsynchronousSearchApi(this: any, bindObj: any) {
  this.delete = deleteFn.bind(bindObj);
  this.get = getFn.bind(bindObj);
  this.search = searchFn.bind(bindObj);
  this.stats = statsFn.bind(bindObj);
}

export = AsynchronousSearchApi;
