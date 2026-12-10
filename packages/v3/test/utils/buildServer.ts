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

import { readFileSync } from "node:fs";
import http from "node:http";
import https from "node:https";
import { join } from "node:path";

import debugFactory from "debug";
import stoppable from "stoppable";

const debug = debugFactory("opensearch-test");

// allow self signed certificates for testing purposes
process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";

const secureOpts = {
  key: readFileSync(join(__dirname, "..", "..", "..", "..", "fixtures", "https.key"), "utf8"),
  cert: readFileSync(join(__dirname, "..", "..", "..", "..", "fixtures", "https.cert"), "utf8"),
};

type SecureOpts = typeof secureOpts & { port: number };
type StartedServer = (http.Server | https.Server) & {
  stop: (callback?: (error: Error | undefined, gracefully: boolean) => void) => void;
};

let id = 0;
function buildServer(
  handler: http.RequestListener,
  opts?: { secure?: boolean } | ((opts: SecureOpts, server: StartedServer) => void),
  cb?: (opts: SecureOpts, server: StartedServer) => void,
): Promise<[SecureOpts, StartedServer]> | void {
  const serverId = id++;
  debug(`Booting server '${serverId}'`);
  if (cb == null) {
    cb = opts as ((opts: SecureOpts, server: StartedServer) => void) | undefined;
    opts = {};
  }

  const secure = typeof opts === "object" && opts.secure === true;
  const server = secure
    ? stoppable(https.createServer(secureOpts))
    : stoppable(http.createServer());

  server.on("request", handler);
  server.on("error", (err) => {
    console.log("http server error", err);
    process.exit(1);
  });
  if (cb === undefined) {
    return new Promise((resolve) => {
      server.listen(0, () => {
        const port = (server.address() as { port: number }).port;
        debug(`Server '${serverId}' booted on port ${port}`);
        resolve([Object.assign({}, secureOpts, { port }), server]);
      });
    });
  } else {
    server.listen(0, () => {
      const port = (server.address() as { port: number }).port;
      debug(`Server '${serverId}' booted on port ${port}`);
      cb(Object.assign({}, secureOpts, { port }), server);
    });
  }
}

export = buildServer;
