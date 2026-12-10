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

import intoStream from "into-stream";
import { onTestFinished, test } from "vitest";

// oxlint-disable-next-line import/default -- export = compiles to module.exports
import opensearch from "../../index.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import Connection from "../../lib/Connection.js";
import {
  ConnectionError,
  DeserializationError,
  RequestAbortedError,
  ResponseError,
  SerializationError,
  TimeoutError,
} from "../../lib/errors.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import utils from "../utils/index.js";
import { planned } from "./planned.js";

const { events } = opensearch;
const {
  Client,
  buildServer,
  connection: { MockConnection, MockConnectionError, MockConnectionTimeout, buildMockConnection },
} = utils;

test("No errors", async () => {
  const t = planned(10);

  const client = new Client({
    node: "http://localhost:9200",
    Connection: MockConnection,
  });

  const order = [events.SERIALIZATION, events.REQUEST, events.DESERIALIZATION, events.RESPONSE];

  client.on(events.SERIALIZATION, (err) => {
    t.error(err);
    t.equal(order.shift(), events.SERIALIZATION);
  });

  client.on(events.REQUEST, (err) => {
    t.error(err);
    t.equal(order.shift(), events.REQUEST);
  });

  client.on(events.DESERIALIZATION, (err) => {
    t.error(err);
    t.equal(order.shift(), events.DESERIALIZATION);
  });

  client.on(events.RESPONSE, (err) => {
    t.error(err);
    t.equal(order.shift(), events.RESPONSE);
  });

  client.info((err) => {
    t.error(err);
    t.equal(order.length, 0);
  });

  await t.done;
});

test("Connection error", async () => {
  const t = planned(10);

  const client = new Client({
    node: "http://localhost:9200",
    Connection: MockConnectionError,
    maxRetries: 1,
  });

  const order = [events.SERIALIZATION, events.REQUEST, events.REQUEST, events.RESPONSE];

  client.on(events.SERIALIZATION, (err) => {
    t.error(err);
    t.equal(order.shift(), events.SERIALIZATION);
  });

  client.on(events.REQUEST, (err) => {
    t.error(err);
    t.equal(order.shift(), events.REQUEST);
  });

  client.on(events.DESERIALIZATION, () => {
    t.fail("Should not be called");
  });

  client.on(events.RESPONSE, (err) => {
    t.ok(err instanceof ConnectionError);
    t.equal(order.shift(), events.RESPONSE);
  });

  client.info((err) => {
    t.ok(err instanceof ConnectionError);
    t.equal(order.length, 0);
  });

  await t.done;
});

test("TimeoutError error", async () => {
  const t = planned(10);

  const client = new Client({
    node: "http://localhost:9200",
    Connection: MockConnectionTimeout,
    maxRetries: 1,
  });

  const order = [events.SERIALIZATION, events.REQUEST, events.REQUEST, events.RESPONSE];

  client.on(events.SERIALIZATION, (err) => {
    t.error(err);
    t.equal(order.shift(), events.SERIALIZATION);
  });

  client.on(events.REQUEST, (err) => {
    t.error(err);
    t.equal(order.shift(), events.REQUEST);
  });

  client.on(events.DESERIALIZATION, () => {
    t.fail("Should not be called");
  });

  client.on(events.RESPONSE, (err) => {
    t.ok(err instanceof TimeoutError);
    t.equal(order.shift(), events.RESPONSE);
  });

  client.info((err) => {
    t.ok(err instanceof TimeoutError);
    t.equal(order.length, 0);
  });

  await t.done;
});

test("RequestAbortedError error", async () => {
  const t = planned(8);

  const client = new Client({
    node: "http://localhost:9200",
    Connection: MockConnectionTimeout,
    maxRetries: 1,
  });

  const order = [events.SERIALIZATION, events.REQUEST, events.RESPONSE];

  client.on(events.SERIALIZATION, (err) => {
    t.error(err);
    t.equal(order.shift(), events.SERIALIZATION);
  });

  client.on(events.REQUEST, (err) => {
    t.error(err);
    t.equal(order.shift(), events.REQUEST);
  });

  client.on(events.DESERIALIZATION, () => {
    t.fail("Should not be called");
  });

  client.on(events.RESPONSE, (err) => {
    t.ok(err instanceof RequestAbortedError);
    t.equal(order.shift(), events.RESPONSE);
  });

  const request = client.info((err) => {
    t.ok(err instanceof RequestAbortedError);
    t.equal(order.length, 0);
  });

  request.abort();
  await t.done;
});

test("ResponseError error (no retry)", async () => {
  const t = planned(10);

  const Connection400 = buildMockConnection({
    onRequest() {
      return {
        statusCode: 400,
        body: { hello: "world" },
      };
    },
  });

  const client = new Client({
    node: "http://localhost:9200",
    Connection: Connection400,
    maxRetries: 1,
  });

  const order = [events.SERIALIZATION, events.REQUEST, events.DESERIALIZATION, events.RESPONSE];

  client.on(events.SERIALIZATION, (err) => {
    t.error(err);
    t.equal(order.shift(), events.SERIALIZATION);
  });

  client.on(events.REQUEST, (err) => {
    t.error(err);
    t.equal(order.shift(), events.REQUEST);
  });

  client.on(events.DESERIALIZATION, (err) => {
    t.error(err);
    t.equal(order.shift(), events.DESERIALIZATION);
  });

  client.on(events.RESPONSE, (err) => {
    t.ok(err instanceof ResponseError);
    t.equal(order.shift(), events.RESPONSE);
  });

  client.info((err) => {
    t.ok(err instanceof ResponseError);
    t.equal(order.length, 0);
  });

  await t.done;
});

test("ResponseError error (with retry)", async () => {
  const t = planned(14);

  const Connection504 = buildMockConnection({
    onRequest() {
      return {
        statusCode: 504,
        body: { hello: "world" },
      };
    },
  });

  const client = new Client({
    node: "http://localhost:9200",
    Connection: Connection504,
    maxRetries: 1,
  });

  const order = [
    events.SERIALIZATION,
    events.REQUEST,
    events.DESERIALIZATION,
    events.REQUEST,
    events.DESERIALIZATION,
    events.RESPONSE,
  ];

  client.on(events.SERIALIZATION, (err) => {
    t.error(err);
    t.equal(order.shift(), events.SERIALIZATION);
  });

  client.on(events.REQUEST, (err) => {
    t.error(err);
    t.equal(order.shift(), events.REQUEST);
  });

  client.on(events.DESERIALIZATION, (err) => {
    t.error(err);
    t.equal(order.shift(), events.DESERIALIZATION);
  });

  client.on(events.RESPONSE, (err) => {
    t.ok(err instanceof ResponseError);
    t.equal(order.shift(), events.RESPONSE);
  });

  client.info((err) => {
    t.ok(err instanceof ResponseError);
    t.equal(order.length, 0);
  });

  await t.done;
});

test("Serialization Error", async () => {
  const t = planned(6);

  const client = new Client({
    node: "http://localhost:9200",
    Connection: MockConnection,
    maxRetries: 1,
  });

  const order = [events.SERIALIZATION, events.REQUEST];

  client.on(events.SERIALIZATION, (err) => {
    t.error(err);
    t.equal(order.shift(), events.SERIALIZATION);
  });

  client.on(events.REQUEST, (err) => {
    t.ok(err instanceof SerializationError);
    t.equal(order.shift(), events.REQUEST);
  });

  client.on(events.DESERIALIZATION, () => {
    t.fail("Should not be called");
  });

  client.on(events.RESPONSE, () => {
    t.fail("Should not be called");
  });

  const body: Record<string, unknown> = {};
  body.o = body;
  client.index({ index: "test", body }, (err) => {
    t.ok(err instanceof SerializationError);
    t.equal(order.length, 0);
  });

  await t.done;
});

test("Deserialization Error", async () => {
  const t = planned(10);

  class BrokenConnection extends Connection {
    request(
      _params: Connection.RequestOptions,
      callback: (err: Error | null, response: http.IncomingMessage | null) => void,
    ) {
      const body = '{"hello":"wor';
      const stream = intoStream(body) as http.IncomingMessage;
      stream.statusCode = 200;
      stream.headers = {
        "content-type": "application/json;utf=8",
        "content-length": String(body.length),
        connection: "keep-alive",
        date: new Date().toISOString(),
      };
      stream.on("close", () => t.pass());
      process.nextTick(callback, null, stream);
      return { abort() {} } as http.ClientRequest;
    }
  }

  const client = new Client({
    node: "http://localhost:9200",
    Connection: BrokenConnection,
    maxRetries: 1,
  });

  const order = [events.SERIALIZATION, events.REQUEST, events.DESERIALIZATION, events.RESPONSE];

  client.on(events.SERIALIZATION, (err) => {
    t.error(err);
    t.equal(order.shift(), events.SERIALIZATION);
  });

  client.on(events.REQUEST, (err) => {
    t.error(err);
    t.equal(order.shift(), events.REQUEST);
  });

  client.on(events.DESERIALIZATION, (err) => {
    t.error(err);
    t.equal(order.shift(), events.DESERIALIZATION);
  });

  client.on(events.RESPONSE, (err) => {
    t.ok(err instanceof DeserializationError);
    t.equal(order.shift(), events.RESPONSE);
  });

  client.info((err) => {
    t.ok(err instanceof DeserializationError);
    t.equal(order.length, 0);
  });

  await t.done;
});

test("Socket destroyed while reading the body", async () => {
  const t = planned(14);
  let stop = () => {};
  onTestFinished(() => stop());

  function handler(_req: http.IncomingMessage, res: http.ServerResponse) {
    const body = JSON.stringify({ hello: "world" });
    res.setHeader("Content-Type", "application/json;utf=8");
    res.setHeader("Content-Length", body.length + "");
    res.write(body.slice(0, -5));
    setTimeout(() => {
      res.socket!.destroy();
    }, 500);
  }

  buildServer(handler, ({ port }, server) => {
    let stopped = false;
    stop = () => {
      if (stopped) return;
      stopped = true;
      server.stop();
    };

    const client = new Client({ node: `http://localhost:${port}`, maxRetries: 1 });

    const order = [
      events.SERIALIZATION,
      events.REQUEST,
      events.DESERIALIZATION,
      events.REQUEST,
      events.DESERIALIZATION,
      events.RESPONSE,
    ];

    client.on(events.SERIALIZATION, (err) => {
      t.error(err);
      t.equal(order.shift(), events.SERIALIZATION);
    });

    client.on(events.REQUEST, (err) => {
      t.error(err);
      t.equal(order.shift(), events.REQUEST);
    });

    client.on(events.DESERIALIZATION, (err) => {
      t.error(err);
      t.equal(order.shift(), events.DESERIALIZATION);
    });

    client.on(events.RESPONSE, (err) => {
      t.ok(err instanceof ConnectionError);
      t.equal(order.shift(), events.RESPONSE);
    });

    client.info((err) => {
      t.ok(err instanceof ConnectionError);
      t.equal(order.length, 0);
      stop();
    });
  });

  await t.done;
});
