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

// Assertions live in planned(), which calls expect.
/* oxlint-disable vitest/expect-expect */

import type http from "node:http";
import { URL } from "node:url";

import workq from "workq";
import { onTestFinished, test } from "vitest";

// oxlint-disable-next-line import/default -- export = compiles to module.exports
import opensearch from "../../index.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import utils from "../utils/index.js";
import { planned, useDateClock } from "./planned.js";

const { events } = opensearch;
const { Client, buildCluster } = utils;

/**
 * The aim of this test is to verify how the resurrect logic behaves
 * in a multi node situation.
 * The `buildCluster` utility can boot an arbitrary number
 * of nodes, that you can kill or spawn at your will.
 * The resurrect API can be tested with its callback
 * or by using the `resurrect` event (to handle automatically
 * triggered resurrections).
 */

type ResurrectMeta = {
  strategy: string;
  isAlive: unknown;
  connection: { id: string };
  name: unknown;
  request: { id: unknown };
};

test("Should execute the recurrect API with the ping strategy", async () => {
  const t = planned(8);
  const clock = useDateClock();
  const q = workq();
  let shutdown = () => {};
  onTestFinished(() => shutdown());

  buildCluster({ numberOfNodes: 2 }, (cluster) => {
    shutdown = () => {
      clock.uninstall();
      cluster.shutdown();
    };
    const ids = Object.keys(cluster.nodes);
    const client = new Client({
      nodes: [
        {
          url: new URL(cluster.nodes[ids[0]].url),
          id: "node0",
        },
        {
          url: new URL(cluster.nodes[ids[1]].url),
          id: "node1",
        },
      ],
      maxRetries: 0,
    });

    client.on(events.RESURRECT, (err, meta) => {
      const event = meta as ResurrectMeta;
      t.error(err);
      t.equal(event.strategy, "ping");
      t.notOk(event.isAlive);
      t.equal(event.connection.id, "node0");
      t.equal(event.name, "opensearch-js");
      t.same(event.request, { id: 2 });
    });

    q.add((_queue, done) => {
      cluster.kill("node0", done);
    });

    q.add((_queue, done) => {
      client.info((err) => {
        t.ok(err);
        done();
      });
    });

    q.add((_queue, done) => {
      clock.tick(1000 * 61);
      client.info((err) => {
        t.error(err);
        done();
      });
    });
  });

  await t.done;
});

test("Resurrect a node and handle 502/3/4 status code", async () => {
  const t = planned(15);
  const clock = useDateClock();
  const q = workq();
  let shutdown = () => {};
  onTestFinished(() => shutdown());

  let count = 0;
  function handler(_req: http.IncomingMessage, res: http.ServerResponse) {
    res.statusCode = count++ < 2 ? 502 : 200;
    res.setHeader("content-type", "application/json");
    res.end(JSON.stringify({ hello: "world" }));
  }

  buildCluster({ handler, numberOfNodes: 2 }, ({ nodes, shutdown: stop }) => {
    shutdown = () => {
      clock.uninstall();
      stop();
    };
    const ids = Object.keys(nodes);
    const client = new Client({
      nodes: [
        {
          url: new URL(nodes[ids[0]].url),
          id: "node0",
        },
        {
          url: new URL(nodes[ids[1]].url),
          id: "node1",
        },
      ],
      maxRetries: 0,
    });

    let idCount = 2;
    client.on(events.RESURRECT, (err, meta) => {
      const event = meta as ResurrectMeta;
      t.error(err);
      t.equal(event.strategy, "ping");
      t.equal(event.connection.id, "node0");
      t.equal(event.name, "opensearch-js");
      t.same(event.request, { id: idCount++ });
      if (count < 4) {
        t.notOk(event.isAlive);
      } else {
        t.ok(event.isAlive);
      }
    });

    q.add((_queue, done) => {
      client.info((err) => {
        t.ok(err);
        done();
      });
    });

    q.add((_queue, done) => {
      clock.tick(1000 * 61);
      client.info((err) => {
        t.error(err);
        done();
      });
    });

    q.add((_queue, done) => {
      clock.tick(1000 * 10 * 60);
      client.info((err) => {
        t.error(err);
        done();
      });
    });
  });

  await t.done;
});

test("Should execute the recurrect API with the optimistic strategy", async () => {
  const t = planned(8);
  const clock = useDateClock();
  const q = workq();
  let shutdown = () => {};
  onTestFinished(() => shutdown());

  buildCluster({ numberOfNodes: 2 }, (cluster) => {
    shutdown = () => {
      clock.uninstall();
      cluster.shutdown();
    };
    const ids = Object.keys(cluster.nodes);
    const client = new Client({
      nodes: [
        {
          url: new URL(cluster.nodes[ids[0]].url),
          id: "node0",
        },
        {
          url: new URL(cluster.nodes[ids[1]].url),
          id: "node1",
        },
      ],
      maxRetries: 0,
      resurrectStrategy: "optimistic",
    });

    client.on(events.RESURRECT, (err, meta) => {
      const event = meta as ResurrectMeta;
      t.error(err);
      t.equal(event.strategy, "optimistic");
      t.ok(event.isAlive);
      t.equal(event.connection.id, "node0");
      t.equal(event.name, "opensearch-js");
      t.same(event.request, { id: 2 });
    });

    q.add((_queue, done) => {
      cluster.kill("node0", done);
    });

    q.add((_queue, done) => {
      client.info((err) => {
        t.ok(err);
        done();
      });
    });

    q.add((_queue, done) => {
      clock.tick(1000 * 61);
      client.info((err) => {
        t.error(err);
        done();
      });
    });
  });

  await t.done;
});
