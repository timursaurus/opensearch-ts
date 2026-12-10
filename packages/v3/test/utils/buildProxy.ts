/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 */

// Licensed to Elasticsearch B.V under one or more agreements.
// Elasticsearch B.V licenses this file to you under the Apache 2.0 License.
// See the LICENSE file in the project root for more information

import { readFileSync } from "node:fs";
import http from "node:http";
import https from "node:https";
import { join } from "node:path";

import proxy from "proxy";

const ssl = {
  key: readFileSync(join(__dirname, "..", "..", "..", "..", "fixtures", "https.key")),
  cert: readFileSync(join(__dirname, "..", "..", "..", "..", "fixtures", "https.cert")),
};

function createProxy() {
  return new Promise<http.Server>((resolve) => {
    const server = proxy(http.createServer());
    server.listen(0, "127.0.0.1", () => {
      resolve(server);
    });
  });
}

function createSecureProxy() {
  return new Promise<https.Server>((resolve) => {
    const server = proxy(https.createServer(ssl));
    server.listen(0, "127.0.0.1", () => {
      resolve(server);
    });
  });
}

function createServer() {
  return new Promise<http.Server>((resolve) => {
    const server = http.createServer();
    server.listen(0, "127.0.0.1", () => {
      resolve(server);
    });
  });
}

function createSecureServer() {
  return new Promise<https.Server>((resolve) => {
    const server = https.createServer(ssl);
    server.listen(0, "127.0.0.1", () => {
      resolve(server);
    });
  });
}

export = {
  ssl,
  createProxy,
  createSecureProxy,
  createServer,
  createSecureServer,
};
