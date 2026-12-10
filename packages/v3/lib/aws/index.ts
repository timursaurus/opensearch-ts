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

import type { Credentials } from "@aws-sdk/types";
import type * as http from "node:http";

// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Connection from "../Connection.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import type Transport from "../Transport.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import AwsSigv4Signer from "./AwsSigv4Signer.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import AwsSigv4SignerError from "./errors.js";

export interface AwsSigv4SignerOptions {
  getCredentials?: () => Promise<Credentials>;
  region: string;
  service?: "es" | "aoss";
}

export interface AwsSigv4SignerResponse {
  Connection: typeof Connection;
  Transport: typeof Transport;
  buildSignedRequestObject(request: any): http.ClientRequestArgs;
}

export { AwsSigv4Signer, AwsSigv4SignerError };
