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

import { OpenSearchClientError } from "../errors.js";

class AwsSigv4SignerError extends OpenSearchClientError {
  name: string;
  message: string;
  data: any;
  constructor(message?: string, data?: any) {
    super(message);
    Error.captureStackTrace(this, AwsSigv4SignerError);
    this.name = "AwsSigv4SignerError";
    this.message = message || "AwsSigv4Signer Error";
    this.data = data;
  }
}

export = AwsSigv4SignerError;
