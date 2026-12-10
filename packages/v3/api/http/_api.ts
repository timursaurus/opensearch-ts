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

/** @namespace API-Http */

// All operation modules are required once at module load time (not per
// instance) to avoid paying `require()` resolution cost on every Client
// construction.
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import connectFn from "./connect.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import deleteFn from "./delete.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import getFn from "./get.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import headFn from "./head.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import optionsFn from "./options.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import patchFn from "./patch.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import postFn from "./post.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import putFn from "./put.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import traceFn from "./trace.js";

function HttpApi(this: any, bindObj: any) {
  this.connect = connectFn.bind(bindObj);
  this.delete = deleteFn.bind(bindObj);
  this.get = getFn.bind(bindObj);
  this.head = headFn.bind(bindObj);
  this.options = optionsFn.bind(bindObj);
  this.patch = patchFn.bind(bindObj);
  this.post = postFn.bind(bindObj);
  this.put = putFn.bind(bindObj);
  this.trace = traceFn.bind(bindObj);
}

export = HttpApi;
