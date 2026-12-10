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

import type http from "node:http";

import debugFactory from "debug";
import workq from "workq";

// oxlint-disable-next-line import/default -- export = compiles to module.exports
import buildServer from "./buildServer.js";

const debug = debugFactory("opensearch-test");

interface ClusterNode {
  url: string;
  server: { stop: (callback?: () => void) => void };
}

interface Cluster {
  nodes: Record<string, ClusterNode>;
  shutdown: () => void;
  kill: (id: string, callback?: () => void) => void;
  spawn: (id: string, callback: () => void) => void;
}

interface ClusterOptions {
  numberOfNodes?: number;
  hostPublishAddress?: boolean;
  handler?: http.RequestListener;
}

let id = 0;
function buildCluster(
  options: ClusterOptions | ((cluster: Cluster) => void),
  callback?: (cluster: Cluster) => void,
) {
  const clusterId = id++;
  debug(`Booting cluster '${clusterId}'`);
  if (typeof options === "function") {
    callback = options;
    options = {};
  }

  const q = workq();
  const nodes: Record<string, ClusterNode> = {};
  const sniffResult: { nodes: Record<string, unknown> } = { nodes: {} };

  const clusterOptions = options;
  clusterOptions.numberOfNodes = clusterOptions.numberOfNodes || 4;
  for (let i = 0; i < clusterOptions.numberOfNodes; i++) {
    q.add(bootNode, { id: `node${i}` });
  }

  function bootNode(_q: unknown, opts: { id: string }, done: () => void) {
    function handler(req: http.IncomingMessage, res: http.ServerResponse) {
      res.setHeader("content-type", "application/json");
      if (req.url === "/_nodes/_all/http") {
        res.end(JSON.stringify(sniffResult));
      } else {
        res.end(JSON.stringify({ hello: "world" }));
      }
    }

    buildServer(clusterOptions.handler || handler, ({ port }, server) => {
      nodes[opts.id] = {
        url: `http://127.0.0.1:${port}`,
        server,
      };
      sniffResult.nodes[opts.id] = {
        http: {
          publish_address: clusterOptions.hostPublishAddress
            ? `localhost/127.0.0.1:${port}`
            : `127.0.0.1:${port}`,
        },
        // @ts-expect-error TS2872 upstream keeps both role lists; the first is always used
        roles: ["master", "data", "ingest"] || ["cluster_manager", "data", "ingest"], // oxlint-disable-line no-constant-binary-expression -- upstream keeps both role lists
      };
      debug(`Booted cluster node '${opts.id}' on port ${port} (cluster id: '${clusterId}')`);
      done();
    });
  }

  function shutdown() {
    debug(`Shutting down cluster '${clusterId}'`);
    for (const nodeId in nodes) {
      kill(nodeId);
    }
  }

  function kill(nodeId: string, done?: () => void) {
    debug(`Shutting down cluster node '${nodeId}' (cluster id: '${clusterId}')`);
    const node = nodes[nodeId];
    delete nodes[nodeId];
    delete sniffResult.nodes[nodeId];
    node.server.stop(done);
  }

  function spawn(nodeId: string, done: () => void) {
    debug(`Spawning cluster node '${nodeId}' (cluster id: '${clusterId}')`);
    q.add(bootNode, { id: nodeId });
    q.add((_queue, finished) => {
      done();
      finished();
    });
  }

  const cluster = {
    nodes,
    shutdown,
    kill,
    spawn,
  };

  q.drain((done) => {
    debug(`Cluster '${clusterId}' booted with ${clusterOptions.numberOfNodes} nodes`);
    callback!(cluster);
    done();
  });
}

export = buildCluster;
