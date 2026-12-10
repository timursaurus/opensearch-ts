/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 */

"use strict";

// oxlint-disable-next-line import/default -- export = compiles to module.exports
import AwsSigv4Signer from "./AwsSigv4Signer-sdk-v3.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import AwsSigv4SignerError from "./errors.js";

export type { AwsSigv4SignerOptions, AwsSigv4SignerResponse } from "./index.js";

export { AwsSigv4Signer, AwsSigv4SignerError };
