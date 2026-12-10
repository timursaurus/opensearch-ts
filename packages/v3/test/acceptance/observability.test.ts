/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 */

// Assertions live in planned(), which calls expect.
/* oxlint-disable vitest/expect-expect */

import { describe, expect, test } from "vitest";

// oxlint-disable-next-line import/default -- export = compiles to module.exports
import opensearch from "../../index.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import utils from "../utils/index.js";
import { planned, useDateClock } from "./planned.js";

const { Transport } = opensearch;
const {
  Client,
  connection: { MockConnection, MockConnectionSniff },
} = utils;

const noop = () => {};

describe("Request id", () => {
  test("Default generateRequestId", () => {
    const { generateRequestId } = Transport.internals;
    expect(typeof generateRequestId).toBe("function");

    const genReqId = generateRequestId() as () => number;
    expect(typeof genReqId).toBe("function");

    for (let i = 1; i <= 10; i++) {
      expect(genReqId()).toBe(i);
    }
  });

  test("Custom generateRequestId", async () => {
    const t = planned(7);

    const options = { context: { winter: "is coming" } };

    const client = new Client({
      node: "http://localhost:9200",
      Connection: MockConnection,
      generateRequestId: function (requestParams, requestOptions) {
        t.match(requestParams, { method: "GET", path: "/" });
        t.match(requestOptions, options);
        return "custom-id";
      },
    });

    client.on("request", (err, result) => {
      const { meta } = result as { meta: { request: { id: unknown } } };
      t.error(err);
      t.equal(meta.request.id, "custom-id");
    });

    client.on("response", (err, result) => {
      const { meta } = result as { meta: { request: { id: unknown } } };
      t.error(err);
      t.equal(meta.request.id, "custom-id");
    });

    client.info({}, options, (err) => t.error(err));
    await t.done;
  });

  test("Custom request id in method options", async () => {
    const t = planned(5);

    const client = new Client({
      node: "http://localhost:9200",
      Connection: MockConnection,
    });

    client.on("request", (err, result) => {
      const { meta } = result as { meta: { request: { id: unknown } } };
      t.error(err);
      t.equal(meta.request.id, "custom-id");
    });

    client.on("response", (err, result) => {
      const { meta } = result as { meta: { request: { id: unknown } } };
      t.error(err);
      t.equal(meta.request.id, "custom-id");
    });

    client.info({}, { id: "custom-id" }, (err) => t.error(err));
    await t.done;
  });

  describe("Sniff and correlation id", () => {
    test("sniffOnStart - should autogenerate the id", async () => {
      const t = planned(2);

      const client = new Client({
        node: "http://localhost:9200",
        Connection: MockConnectionSniff,
        sniffOnStart: true,
      });

      client.on("sniff", (err, result) => {
        const { meta } = result as { meta: { request: { id: unknown } } };
        t.error(err);
        t.equal(meta.request.id, 1);
      });

      await t.done;
    });

    test("sniffOnConnectionFault - should use the request id", async () => {
      const t = planned(5);

      const client = new Client({
        nodes: ["http://localhost:9200", "http://localhost:9201"],
        Connection: MockConnectionSniff,
        sniffOnConnectionFault: true,
        maxRetries: 0,
      });

      client.on("request", (_err, result) => {
        const { meta } = result as { meta: { request: { id: unknown } } };
        t.equal(meta.request.id, "custom");
      });

      client.on("response", (_err, result) => {
        const { meta } = result as { meta: { request: { id: unknown } } };
        t.equal(meta.request.id, "custom");
      });

      client.on("sniff", (_err, result) => {
        const { meta } = result as { meta: { request: { id: unknown } } };
        t.equal(meta.request.id, "custom");
      });

      client.transport.request(
        {
          path: "/500",
          method: "GET",
        },
        {
          id: "custom",
          headers: { timeout: "true" },
        },
        noop,
      );

      await t.done;
    });
  });

  test("Resurrect should use the same request id of the request that starts it", async () => {
    const t = planned(2);
    const clock = useDateClock();
    const client = new Client({
      node: "http://localhost:9200",
      Connection: MockConnection,
      sniffOnConnectionFault: true,
      maxRetries: 0,
    });

    const conn = client.connectionPool.getConnection();
    client.connectionPool.markDead(conn!);
    clock.tick(1000 * 61);

    client.on("resurrect", (err, meta) => {
      const event = meta as { request: { id: unknown } };
      t.error(err);
      t.equal(event.request.id, "custom");
      clock.uninstall();
    });

    client.info({}, { id: "custom" }, noop);
    await t.done;
  });
});

describe("Request context", () => {
  test("no value", async () => {
    const t = planned(5);

    const client = new Client({
      node: "http://localhost:9200",
      Connection: MockConnection,
    });

    client.on("request", (err, result) => {
      const { meta } = result as { meta: { context: unknown } };
      t.error(err);
      t.equal(meta.context, null);
    });

    client.on("response", (err, result) => {
      const { meta } = result as { meta: { context: unknown } };
      t.error(err);
      t.equal(meta.context, null);
    });

    client.info((err) => t.error(err));
    await t.done;
  });

  test("custom value", async () => {
    const t = planned(5);

    const client = new Client({
      node: "http://localhost:9200",
      Connection: MockConnection,
    });

    client.on("request", (err, result) => {
      const { meta } = result as { meta: { context: unknown } };
      t.error(err);
      t.same(meta.context, { winter: "is coming" });
    });

    client.on("response", (err, result) => {
      const { meta } = result as { meta: { context: unknown } };
      t.error(err);
      t.same(meta.context, { winter: "is coming" });
    });

    client.info({}, { context: { winter: "is coming" } }, (err) => t.error(err));
    await t.done;
  });

  test("global value", async () => {
    const t = planned(5);

    const client = new Client({
      node: "http://localhost:9200",
      Connection: MockConnection,
      context: { winter: "is coming" },
    });

    client.on("request", (err, result) => {
      const { meta } = result as { meta: { context: unknown } };
      t.error(err);
      t.same(meta.context, { winter: "is coming" });
    });

    client.on("response", (err, result) => {
      const { meta } = result as { meta: { context: unknown } };
      t.error(err);
      t.same(meta.context, { winter: "is coming" });
    });

    client.info((err) => t.error(err));
    await t.done;
  });

  test("override global", async () => {
    const t = planned(5);

    const client = new Client({
      node: "http://localhost:9200",
      Connection: MockConnection,
      context: { winter: "is coming" },
    });

    client.on("request", (err, result) => {
      const { meta } = result as { meta: { context: unknown } };
      t.error(err);
      t.same(meta.context, { winter: "has come" });
    });

    client.on("response", (err, result) => {
      const { meta } = result as { meta: { context: unknown } };
      t.error(err);
      t.same(meta.context, { winter: "has come" });
    });

    client.info({}, { context: { winter: "has come" } }, (err) => t.error(err));
    await t.done;
  });
});

describe("Client name", () => {
  test("Property of the client instance", () => {
    const client = new Client({
      node: "http://localhost:9200",
      name: "cluster",
    });
    expect(client.name).toBe("cluster");
  });

  test("Is present in the event metadata (as string)", async () => {
    const t = planned(6);
    const client = new Client({
      node: "http://localhost:9200",
      Connection: MockConnection,
      name: "cluster",
    });

    client.on("request", (err, result) => {
      const { meta } = result as { meta: { name: unknown } };
      t.error(err);
      t.equal(meta.name, "cluster");
    });

    client.on("response", (err, result) => {
      const { meta } = result as { meta: { name: unknown } };
      t.error(err);
      t.equal(meta.name, "cluster");
    });

    client.info((err, result) => {
      t.error(err);
      t.equal(result.meta.name, "cluster");
    });

    await t.done;
  });

  test("Is present in the event metadata (as symbol)", async () => {
    const t = planned(6);
    const symbol = Symbol("cluster");
    const client = new Client({
      node: "http://localhost:9200",
      Connection: MockConnection,
      name: symbol,
    });

    client.on("request", (err, result) => {
      const { meta } = result as { meta: { name: unknown } };
      t.error(err);
      t.equal(meta.name, symbol);
    });

    client.on("response", (err, result) => {
      const { meta } = result as { meta: { name: unknown } };
      t.error(err);
      t.equal(meta.name, symbol);
    });

    client.info((err, result) => {
      t.error(err);
      t.equal(result.meta.name, symbol);
    });

    await t.done;
  });

  describe("Sniff and client name", () => {
    test("sniffOnStart", async () => {
      const t = planned(2);

      const client = new Client({
        node: "http://localhost:9200",
        Connection: MockConnectionSniff,
        sniffOnStart: true,
      });

      client.on("sniff", (err, result) => {
        const { meta } = result as { meta: { name: unknown } };
        t.error(err);
        t.equal(meta.name, "opensearch-js");
      });

      await t.done;
    });

    test("sniffOnConnectionFault", async () => {
      const t = planned(5);

      const client = new Client({
        nodes: ["http://localhost:9200", "http://localhost:9201"],
        Connection: MockConnectionSniff,
        sniffOnConnectionFault: true,
        maxRetries: 0,
      });

      client.on("request", (_err, result) => {
        const { meta } = result as { meta: { name: unknown } };
        t.equal(meta.name, "opensearch-js");
      });

      client.on("response", (_err, result) => {
        const { meta } = result as { meta: { name: unknown } };
        t.equal(meta.name, "opensearch-js");
      });

      client.on("sniff", (_err, result) => {
        const { meta } = result as { meta: { name: unknown } };
        t.equal(meta.name, "opensearch-js");
      });

      client.transport.request(
        {
          path: "/500",
          method: "GET",
        },
        {
          headers: { timeout: "true" },
        },
        noop,
      );

      await t.done;
    });
  });

  test("Resurrect should have the client name configured", async () => {
    const t = planned(2);
    const clock = useDateClock();
    const client = new Client({
      node: "http://localhost:9200",
      Connection: MockConnection,
      sniffOnConnectionFault: true,
      maxRetries: 0,
    });

    const conn = client.connectionPool.getConnection();
    client.connectionPool.markDead(conn!);
    clock.tick(1000 * 61);

    client.on("resurrect", (err, meta) => {
      const event = meta as { name: unknown };
      t.error(err);
      t.equal(event.name, "opensearch-js");
    });

    client.info({}, { id: "custom" }, noop);
    clock.uninstall();
    await t.done;
  });

  test("Resurrect should have the client name configured (child client)", async () => {
    const t = planned(2);
    const clock = useDateClock();
    const client = new Client({
      node: "http://localhost:9200",
      Connection: MockConnection,
      sniffOnConnectionFault: true,
      maxRetries: 0,
    });

    const child = client.child({
      name: "child-client",
    });

    const conn = client.connectionPool.getConnection();
    client.connectionPool.markDead(conn!);
    clock.tick(1000 * 61);

    client.on("resurrect", (err, meta) => {
      const event = meta as { name: unknown };
      t.error(err);
      t.equal(event.name, "child-client");
    });

    child.info({}, { id: "custom" }, noop);
    clock.uninstall();
    await t.done;
  });
});
