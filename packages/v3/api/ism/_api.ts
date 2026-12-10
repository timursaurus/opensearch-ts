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

/** @namespace API-Ism */

// All operation modules are required once at module load time (not per
// instance) to avoid paying `require()` resolution cost on every Client
// construction.
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import addPolicyFn from "./addPolicy.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import changePolicyFn from "./changePolicy.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import deletePolicyFn from "./deletePolicy.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import existsPolicyFn from "./existsPolicy.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import explainPolicyFn from "./explainPolicy.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import getPoliciesFn from "./getPolicies.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import getPolicyFn from "./getPolicy.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import putPoliciesFn from "./putPolicies.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import putPolicyFn from "./putPolicy.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import refreshSearchAnalyzersFn from "./refreshSearchAnalyzers.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import removePolicyFn from "./removePolicy.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import retryIndexFn from "./retryIndex.js";

function IsmApi(this: any, bindObj: any) {
  this.addPolicy = addPolicyFn.bind(bindObj);
  this.changePolicy = changePolicyFn.bind(bindObj);
  this.deletePolicy = deletePolicyFn.bind(bindObj);
  this.existsPolicy = existsPolicyFn.bind(bindObj);
  this.explainPolicy = explainPolicyFn.bind(bindObj);
  this.getPolicies = getPoliciesFn.bind(bindObj);
  this.getPolicy = getPolicyFn.bind(bindObj);
  this.putPolicies = putPoliciesFn.bind(bindObj);
  this.putPolicy = putPolicyFn.bind(bindObj);
  this.refreshSearchAnalyzers = refreshSearchAnalyzersFn.bind(bindObj);
  this.removePolicy = removePolicyFn.bind(bindObj);
  this.retryIndex = retryIndexFn.bind(bindObj);

  // Deprecated: Use addPolicy instead.
  this.add_policy = addPolicyFn.bind(bindObj);
  // Deprecated: Use changePolicy instead.
  this.change_policy = changePolicyFn.bind(bindObj);
  // Deprecated: Use deletePolicy instead.
  this.delete_policy = deletePolicyFn.bind(bindObj);
  // Deprecated: Use existsPolicy instead.
  this.exists_policy = existsPolicyFn.bind(bindObj);
  // Deprecated: Use explainPolicy instead.
  this.explain_policy = explainPolicyFn.bind(bindObj);
  // Deprecated: Use getPolicies instead.
  this.get_policies = getPoliciesFn.bind(bindObj);
  // Deprecated: Use getPolicy instead.
  this.get_policy = getPolicyFn.bind(bindObj);
  // Deprecated: Use putPolicies instead.
  this.put_policies = putPoliciesFn.bind(bindObj);
  // Deprecated: Use putPolicy instead.
  this.put_policy = putPolicyFn.bind(bindObj);
  // Deprecated: Use refreshSearchAnalyzers instead.
  this.refresh_search_analyzers = refreshSearchAnalyzersFn.bind(bindObj);
  // Deprecated: Use removePolicy instead.
  this.remove_policy = removePolicyFn.bind(bindObj);
  // Deprecated: Use retryIndex instead.
  this.retry_index = retryIndexFn.bind(bindObj);
}

export = IsmApi;
