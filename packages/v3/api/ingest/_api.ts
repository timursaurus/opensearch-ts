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

/** @namespace API-Ingest */

// All operation modules are required once at module load time (not per
// instance) to avoid paying `require()` resolution cost on every Client
// construction.
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import deletePipelineFn from "./deletePipeline.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import getPipelineFn from "./getPipeline.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import processorGrokFn from "./processorGrok.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import putPipelineFn from "./putPipeline.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import simulateFn from "./simulate.js";

function IngestApi(this: any, bindObj: any) {
  this.deletePipeline = deletePipelineFn.bind(bindObj);
  this.getPipeline = getPipelineFn.bind(bindObj);
  this.processorGrok = processorGrokFn.bind(bindObj);
  this.putPipeline = putPipelineFn.bind(bindObj);
  this.simulate = simulateFn.bind(bindObj);

  // Deprecated: Use deletePipeline instead.
  this.delete_pipeline = deletePipelineFn.bind(bindObj);
  // Deprecated: Use getPipeline instead.
  this.get_pipeline = getPipelineFn.bind(bindObj);
  // Deprecated: Use processorGrok instead.
  this.processor_grok = processorGrokFn.bind(bindObj);
  // Deprecated: Use putPipeline instead.
  this.put_pipeline = putPipelineFn.bind(bindObj);
}

export = IngestApi;
