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
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */

"use strict";

import type { Readable as ReadableStream } from "node:stream";

// Inlined: Transport.ts imports this module, so importing ApiResponse back would cycle.
type RequestBody<T = Record<string, any>> = T | string | Buffer | ReadableStream;
type RequestNDBody<T = Record<string, any>[]> = T | string | string[] | Buffer | ReadableStream;

interface TransportRequestParams {
  method: string;
  path: string;
  body?: RequestBody;
  bulkBody?: RequestNDBody;
  querystring?: Record<string, any> | string;
}

interface TransportRequestOptions {
  ignore?: number[];
  requestTimeout?: number | string;
  maxRetries?: number;
  asStream?: boolean;
  headers?: Record<string, any>;
  querystring?: Record<string, any>;
  compression?: "gzip";
  id?: any;
  context?: unknown;
  warnings?: string[];
  opaqueId?: string;
}

interface ApiResponse {
  body: any;
  statusCode: number | null;
  headers: Record<string, any> | null;
  warnings: string[] | null;
  meta: {
    context: unknown;
    name: string | symbol;
    request: {
      params: TransportRequestParams;
      options: TransportRequestOptions;
      id: any;
    };
    connection: object;
    attempts: number;
    aborted: boolean;
    sniff?: {
      hosts: any[];
      reason: string;
    };
  };
}

export class OpenSearchClientError extends Error {
  constructor(message?: string) {
    super(message);
    this.name = "OpenSearchClientError";
  }
}

export class TimeoutError extends OpenSearchClientError {
  name: string;
  message: string;
  meta: ApiResponse;
  constructor(message: string, meta: ApiResponse) {
    super(message);
    Error.captureStackTrace(this, TimeoutError);
    this.name = "TimeoutError";
    this.message = message || "Timeout Error";
    this.meta = meta;
  }
}

export class ConnectionError extends OpenSearchClientError {
  name: string;
  message: string;
  meta: ApiResponse;
  constructor(message: string, meta?: ApiResponse) {
    super(message);
    Error.captureStackTrace(this, ConnectionError);
    this.name = "ConnectionError";
    this.message = message || "Connection Error";
    this.meta = meta as ApiResponse;
  }
}

export class NoLivingConnectionsError extends OpenSearchClientError {
  name: string;
  message: string;
  meta: ApiResponse;
  constructor(message: string, meta: ApiResponse) {
    super(message);
    Error.captureStackTrace(this, NoLivingConnectionsError);
    this.name = "NoLivingConnectionsError";
    this.message =
      message ||
      "Given the configuration, the ConnectionPool was not able to find a usable Connection for this request.";
    this.meta = meta;
  }
}

export class SerializationError extends OpenSearchClientError {
  name: string;
  message: string;
  data: any;
  constructor(message: string, data: any) {
    super(message);
    Error.captureStackTrace(this, SerializationError);
    this.name = "SerializationError";
    this.message = message || "Serialization Error";
    this.data = data;
  }
}

export class DeserializationError extends OpenSearchClientError {
  name: string;
  message: string;
  data: string;
  constructor(message: string, data: string) {
    super(message);
    Error.captureStackTrace(this, DeserializationError);
    this.name = "DeserializationError";
    this.message = message || "Deserialization Error";
    this.data = data;
  }
}

export class ConfigurationError extends OpenSearchClientError {
  name: string;
  message: string;
  constructor(message: string) {
    super(message);
    Error.captureStackTrace(this, ConfigurationError);
    this.name = "ConfigurationError";
    this.message = message || "Configuration Error";
  }
}

export class ResponseError extends OpenSearchClientError {
  name: string;
  message: string;
  meta: ApiResponse;
  constructor(meta: ApiResponse) {
    super("Response Error");
    Error.captureStackTrace(this, ResponseError);
    this.name = "ResponseError";
    if (meta.body && meta.body.error && meta.body.error.type) {
      if (Array.isArray(meta.body.error.root_cause)) {
        this.message = meta.body.error.type + ": ";
        this.message += meta.body.error.root_cause
          .map(
            (entry: { type: string; reason: string }) => `[${entry.type}] Reason: ${entry.reason}`,
          )
          .join("; ");
      } else {
        this.message = meta.body.error.type;
      }
    } else {
      this.message = "Response Error";
    }
    this.meta = meta;
  }

  get body(): Record<string, any> {
    return this.meta.body;
  }

  get statusCode(): number {
    if (this.meta.body && typeof this.meta.body.status === "number") {
      return this.meta.body.status;
    }
    return this.meta.statusCode as number;
  }

  get headers(): Record<string, any> {
    return this.meta.headers as Record<string, any>;
  }

  toString(): string {
    return JSON.stringify(this.meta.body);
  }
}

export class RequestAbortedError extends OpenSearchClientError {
  name: string;
  message: string;
  meta: ApiResponse;
  constructor(message: string, meta?: ApiResponse) {
    super(message);
    Error.captureStackTrace(this, RequestAbortedError);
    this.name = "RequestAbortedError";
    this.message = message || "Request aborted";
    this.meta = meta as ApiResponse;
  }
}

export class NotCompatibleError extends OpenSearchClientError {
  name: string;
  message: string;
  meta: ApiResponse;
  constructor(meta: ApiResponse) {
    super("Not Compatible Error");
    Error.captureStackTrace(this, NotCompatibleError);
    this.name = "NotCompatibleError";
    this.message = "The client noticed that the server is not a supported distribution";
    this.meta = meta;
  }
}
