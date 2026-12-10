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

/** @namespace API-Flow-Framework */

// All operation modules are required once at module load time (not per
// instance) to avoid paying `require()` resolution cost on every Client
// construction.
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import createFn from "./create.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import deleteFn from "./delete.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import deprovisionFn from "./deprovision.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import getFn from "./get.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import getStatusFn from "./getStatus.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import getStepsFn from "./getSteps.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import provisionFn from "./provision.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import searchFn from "./search.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import searchStateFn from "./searchState.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import updateFn from "./update.js";

function FlowFrameworkApi(this: any, bindObj: any) {
  this.create = createFn.bind(bindObj);
  this.delete = deleteFn.bind(bindObj);
  this.deprovision = deprovisionFn.bind(bindObj);
  this.get = getFn.bind(bindObj);
  this.getStatus = getStatusFn.bind(bindObj);
  this.getSteps = getStepsFn.bind(bindObj);
  this.provision = provisionFn.bind(bindObj);
  this.search = searchFn.bind(bindObj);
  this.searchState = searchStateFn.bind(bindObj);
  this.update = updateFn.bind(bindObj);

  // Deprecated: Use getStatus instead.
  this.get_status = getStatusFn.bind(bindObj);
  // Deprecated: Use getSteps instead.
  this.get_steps = getStepsFn.bind(bindObj);
  // Deprecated: Use searchState instead.
  this.search_state = searchStateFn.bind(bindObj);
}

export = FlowFrameworkApi;
