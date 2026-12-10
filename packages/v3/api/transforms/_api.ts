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

/** @namespace API-Transforms */

// All operation modules are required once at module load time (not per
// instance) to avoid paying `require()` resolution cost on every Client
// construction.
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import deleteFn from "./delete.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import explainFn from "./explain.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import getFn from "./get.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import previewFn from "./preview.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import putFn from "./put.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import searchFn from "./search.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import startFn from "./start.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import stopFn from "./stop.js";

function TransformsApi(this: any, bindObj: any) {
  this.delete = deleteFn.bind(bindObj);
  this.explain = explainFn.bind(bindObj);
  this.get = getFn.bind(bindObj);
  this.preview = previewFn.bind(bindObj);
  this.put = putFn.bind(bindObj);
  this.search = searchFn.bind(bindObj);
  this.start = startFn.bind(bindObj);
  this.stop = stopFn.bind(bindObj);
}

export = TransformsApi;
