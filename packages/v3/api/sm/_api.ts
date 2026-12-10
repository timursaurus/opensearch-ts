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

/** @namespace API-Sm */

// All operation modules are required once at module load time (not per
// instance) to avoid paying `require()` resolution cost on every Client
// construction.
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import createPolicyFn from "./createPolicy.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import deletePolicyFn from "./deletePolicy.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import explainPolicyFn from "./explainPolicy.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import getPoliciesFn from "./getPolicies.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import getPolicyFn from "./getPolicy.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import startPolicyFn from "./startPolicy.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import stopPolicyFn from "./stopPolicy.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import updatePolicyFn from "./updatePolicy.js";

function SmApi(this: any, bindObj: any) {
  this.createPolicy = createPolicyFn.bind(bindObj);
  this.deletePolicy = deletePolicyFn.bind(bindObj);
  this.explainPolicy = explainPolicyFn.bind(bindObj);
  this.getPolicies = getPoliciesFn.bind(bindObj);
  this.getPolicy = getPolicyFn.bind(bindObj);
  this.startPolicy = startPolicyFn.bind(bindObj);
  this.stopPolicy = stopPolicyFn.bind(bindObj);
  this.updatePolicy = updatePolicyFn.bind(bindObj);

  // Deprecated: Use createPolicy instead.
  this.create_policy = createPolicyFn.bind(bindObj);
  // Deprecated: Use deletePolicy instead.
  this.delete_policy = deletePolicyFn.bind(bindObj);
  // Deprecated: Use explainPolicy instead.
  this.explain_policy = explainPolicyFn.bind(bindObj);
  // Deprecated: Use getPolicies instead.
  this.get_policies = getPoliciesFn.bind(bindObj);
  // Deprecated: Use getPolicy instead.
  this.get_policy = getPolicyFn.bind(bindObj);
  // Deprecated: Use startPolicy instead.
  this.start_policy = startPolicyFn.bind(bindObj);
  // Deprecated: Use stopPolicy instead.
  this.stop_policy = stopPolicyFn.bind(bindObj);
  // Deprecated: Use updatePolicy instead.
  this.update_policy = updatePolicyFn.bind(bindObj);
}

export = SmApi;
