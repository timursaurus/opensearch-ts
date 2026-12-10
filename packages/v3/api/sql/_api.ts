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

/** @namespace API-Sql */

// All operation modules are required once at module load time (not per
// instance) to avoid paying `require()` resolution cost on every Client
// construction.
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import closeFn from "./close.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import explainFn from "./explain.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import getStatsFn from "./getStats.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import postStatsFn from "./postStats.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import queryFn from "./query.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import settingsFn from "./settings.js";

function SqlApi(this: any, bindObj: any) {
  this.close = closeFn.bind(bindObj);
  this.explain = explainFn.bind(bindObj);
  this.getStats = getStatsFn.bind(bindObj);
  this.postStats = postStatsFn.bind(bindObj);
  this.query = queryFn.bind(bindObj);
  this.settings = settingsFn.bind(bindObj);

  // Deprecated: Use getStats instead.
  this.get_stats = getStatsFn.bind(bindObj);
  // Deprecated: Use postStats instead.
  this.post_stats = postStatsFn.bind(bindObj);
}

export = SqlApi;
