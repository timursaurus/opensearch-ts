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

import { URL } from "node:url";

import { describe, expect, test } from "vitest";

// oxlint-disable-next-line import/default -- export = compiles to module.exports
import Connection from "../../lib/Connection.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import ConnectionPool from "../../lib/pool/ConnectionPool.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import connectionMocks from "../utils/MockConnection.js";

const { MockConnection, MockConnectionTimeout } = connectionMocks;

// Copied from Transport.internals. Phase 3 owns these with Transport.
function defaultNodeFilter(node: Connection): boolean {
  // avoid cluster_manager or master only nodes
  // TODO: remove role check on master when master is not supported
  if (
    (node.roles.cluster_manager === true || node.roles.master === true) &&
    node.roles.data === false &&
    node.roles.ingest === false
  ) {
    return false;
  }
  return true;
}

function roundRobinSelector(): (connections: Connection[]) => Connection {
  let current = -1;
  return function _roundRobinSelector(connections: Connection[]): Connection {
    if (++current >= connections.length) {
      current = 0;
    }
    return connections[current];
  };
}

function host(value: {
  url: URL;
  id?: string;
  roles?: Connection.ConnectionRoles | null | boolean;
}): Connection.ConnectionOptions {
  return value as unknown as Connection.ConnectionOptions;
}

function asConnections(
  values: Array<{
    url: URL;
    id?: string;
    roles?: Connection.ConnectionRoles | null | boolean;
  }>,
): Connection[] {
  return values as unknown as Connection[];
}

describe("API", () => {
  test("addConnection", () => {
    const pool = new ConnectionPool({ Connection });
    const href = "http://localhost:9200/";
    pool.addConnection(href);
    expect(pool.connections.find((c) => c.id === href) instanceof Connection).toBeTruthy();
    expect(pool.connections.find((c) => c.id === href)!.status).toBe(Connection.statuses.ALIVE);
    expect(pool.dead).toEqual([]);
  });

  test("addConnection should throw with two connections with the same id", () => {
    const pool = new ConnectionPool({ Connection });
    const href = "http://localhost:9200/";
    pool.addConnection(href);
    let thrown: Error | undefined;
    try {
      pool.addConnection(href);
    } catch (err) {
      thrown = err as Error;
    }
    expect(thrown?.message).toBe(`Connection with id '${href}' is already present`);
  });

  test("addConnection should handle not-friendly url parameters for user and password", () => {
    const pool = new ConnectionPool({ Connection });
    const href = 'http://us"er:p@assword@localhost:9200/';
    pool.addConnection(href);
    const conn = pool.getConnection()!;
    expect(conn.url.username).toBe("us%22er");
    expect(conn.url.password).toBe("p%40assword");
    expect(conn.headers).toMatchObject({
      authorization: "Basic " + Buffer.from('us"er:p@assword').toString("base64"),
    });
  });

  test("markDead", () => {
    const pool = new ConnectionPool({ Connection, sniffEnabled: true });
    const href = "http://localhost:9200/";
    let connection = pool.addConnection(href);
    pool.markDead(connection);
    connection = pool.connections.find((c) => c.id === href)!;
    expect(connection.deadCount).toBe(1);
    expect(connection.resurrectTimeout > 0).toBeTruthy();
    expect(pool.dead).toEqual([href]);
  });

  test("markDead should sort the dead queue by deadTimeout", async () => {
    const pool = new ConnectionPool({ Connection });
    const href1 = "http://localhost:9200/1";
    const href2 = "http://localhost:9200/2";
    const conn1 = pool.addConnection(href1);
    const conn2 = pool.addConnection(href2);
    pool.markDead(conn2);
    await new Promise<void>((resolve) => {
      setTimeout(() => {
        pool.markDead(conn1);
        expect(pool.dead).toEqual([href2, href1]);
        resolve();
      }, 10);
    });
  });

  test("markDead should ignore connections that no longer exists", () => {
    const pool = new ConnectionPool({ Connection, sniffEnabled: true });
    pool.addConnection("http://localhost:9200/");
    pool.markDead({ id: "foo-bar" } as Connection);
    expect(pool.dead).toEqual([]);
  });

  test("markAlive", () => {
    const pool = new ConnectionPool({ Connection, sniffEnabled: true });
    const href = "http://localhost:9200/";
    let connection = pool.addConnection(href);
    pool.markDead(connection);
    pool.markAlive(connection);
    connection = pool.connections.find((c) => c.id === href)!;
    expect(connection.deadCount).toBe(0);
    expect(connection.resurrectTimeout).toBe(0);
    expect(connection.status).toBe(Connection.statuses.ALIVE);
    expect(pool.dead).toEqual([]);
  });

  describe("resurrect", () => {
    describe("ping strategy", () => {
      test("alive", async () => {
        const pool = new ConnectionPool({
          resurrectStrategy: "ping",
          pingTimeout: 3000,
          Connection: MockConnection,
          sniffEnabled: true,
        });
        const href = "http://localhost:9200/";
        const connection = pool.addConnection(href);
        pool.markDead(connection);
        const opts = {
          now: Date.now() + 1000 * 60 * 3,
          requestId: 1,
          name: "opensearch-js",
        };
        await new Promise<void>((resolve) => {
          pool.resurrect(opts, (isAlive, found) => {
            expect(isAlive).toBeTruthy();
            const current = pool.connections.find((c) => c.id === found!.id)!;
            expect(current.deadCount).toBe(0);
            expect(current.resurrectTimeout).toBe(0);
            expect(current.status).toBe(Connection.statuses.ALIVE);
            expect(pool.dead).toEqual([]);
            resolve();
          });
        });
      });

      test("dead", async () => {
        const pool = new ConnectionPool({
          resurrectStrategy: "ping",
          pingTimeout: 3000,
          Connection: MockConnectionTimeout,
          sniffEnabled: true,
        });
        const href = "http://localhost:9200/";
        const connection = pool.addConnection(href);
        pool.markDead(connection);
        const opts = {
          now: Date.now() + 1000 * 60 * 3,
          requestId: 1,
          name: "opensearch-js",
        };
        await new Promise<void>((resolve) => {
          pool.resurrect(opts, (isAlive, found) => {
            expect(isAlive).toBeFalsy();
            const current = pool.connections.find((c) => c.id === found!.id)!;
            expect(current.deadCount).toBe(2);
            expect(current.resurrectTimeout > 0).toBeTruthy();
            expect(current.status).toBe(Connection.statuses.DEAD);
            expect(pool.dead).toEqual([href]);
            resolve();
          });
        });
      });
    });

    test("optimistic strategy", async () => {
      const pool = new ConnectionPool({
        resurrectStrategy: "optimistic",
        Connection,
        sniffEnabled: true,
      });
      const href = "http://localhost:9200/";
      const connection = pool.addConnection(href);
      pool.markDead(connection);
      const opts = {
        now: Date.now() + 1000 * 60 * 3,
        requestId: 1,
        name: "opensearch-js",
      };
      await new Promise<void>((resolve) => {
        pool.resurrect(opts, (isAlive, found) => {
          expect(isAlive).toBeTruthy();
          const current = pool.connections.find((c) => c.id === found!.id)!;
          expect(current.deadCount).toBe(1);
          expect(current.resurrectTimeout > 0).toBeTruthy();
          expect(current.status).toBe(Connection.statuses.ALIVE);
          expect(pool.dead).toEqual([]);
          resolve();
        });
      });
    });

    test("none strategy", async () => {
      const pool = new ConnectionPool({
        resurrectStrategy: "none",
        Connection,
        sniffEnabled: true,
      });
      const href = "http://localhost:9200/";
      const connection = pool.addConnection(href);
      pool.markDead(connection);
      const opts = {
        now: Date.now() + 1000 * 60 * 3,
        requestId: 1,
        name: "opensearch-js",
      };
      await new Promise<void>((resolve) => {
        pool.resurrect(opts, (isAlive, found) => {
          expect(isAlive === null).toBeTruthy();
          expect(found === null).toBeTruthy();
          const current = pool.connections.find((c) => c.id === href)!;
          expect(current.deadCount).toBe(1);
          expect(current.resurrectTimeout > 0).toBeTruthy();
          expect(current.status).toBe(Connection.statuses.DEAD);
          expect(pool.dead).toEqual([href]);
          resolve();
        });
      });
    });
  });

  describe("getConnection", () => {
    test("Should return a connection", () => {
      const pool = new ConnectionPool({ Connection });
      const href = "http://localhost:9200/";
      pool.addConnection(href);
      expect(pool.getConnection() instanceof Connection).toBeTruthy();
    });

    test("filter option", () => {
      const pool = new ConnectionPool({ Connection });
      const href1 = "http://localhost:9200/";
      const href2 = "http://localhost:9200/other";
      pool.addConnection([href1, href2]);

      const filter = (node: Connection) => node.id === href1;
      expect(pool.getConnection({ filter })!.id).toBe(href1);
    });

    test("filter should get Connection objects", () => {
      expect.assertions(2);
      const pool = new ConnectionPool({ Connection });
      const href1 = "http://localhost:9200/";
      const href2 = "http://localhost:9200/other";
      pool.addConnection([href1, href2]);

      const filter = (node: Connection) => {
        expect(node instanceof Connection).toBeTruthy();
        return true;
      };
      pool.getConnection({ filter });
    });

    test("filter should get alive connections", () => {
      expect.assertions(2);
      const pool = new ConnectionPool({ Connection });
      const href1 = "http://localhost:9200/";
      const href2 = "http://localhost:9200/other";
      const conn = pool.addConnection(href1);
      pool.addConnection([href2, `${href2}/stuff`]);
      pool.markDead(conn);

      const filter = (node: Connection) => {
        expect(node.status).toBe(Connection.statuses.ALIVE);
        return true;
      };
      pool.getConnection({ filter });
    });

    test("If all connections are marked as dead, getConnection should return a dead connection", () => {
      const pool = new ConnectionPool({ Connection });
      const href1 = "http://localhost:9200/";
      const href2 = "http://localhost:9200/other";
      const conn1 = pool.addConnection(href1);
      const conn2 = pool.addConnection(href2);
      pool.markDead(conn1);
      pool.markDead(conn2);
      const conn = pool.getConnection();
      expect(conn instanceof Connection).toBeTruthy();
      expect(conn!.status).toBe("dead");
    });
  });

  test("removeConnection", () => {
    const pool = new ConnectionPool({ Connection });
    const href = "http://localhost:9200/";
    const connection = pool.addConnection(href);
    expect(pool.getConnection() instanceof Connection).toBeTruthy();
    pool.removeConnection(connection);
    expect(pool.getConnection()).toBe(null);
  });

  test("empty", async () => {
    const pool = new ConnectionPool({ Connection });
    pool.addConnection("http://localhost:9200/");
    pool.addConnection("http://localhost:9201/");
    await new Promise<void>((resolve) => {
      pool.empty(() => {
        expect(pool.size).toBe(0);
        expect(pool.dead).toEqual([]);
        resolve();
      });
    });
  });

  test("empty with no callback", () => {
    const pool = new ConnectionPool({ Connection });
    pool.addConnection("http://localhost:9200/");
    pool.addConnection("http://localhost:9201/");
    pool.empty();
    expect(pool.size).toBe(0);
    expect(pool.dead).toEqual([]);
  });

  test("urlToHost", () => {
    const pool = new ConnectionPool({ Connection });
    const url = "http://localhost:9200";
    expect(pool.urlToHost(url)).toEqual({ url: new URL(url) });
  });

  // TODO: modify node roles when master is not supported
  describe("nodesToHost", () => {
    test("publish_address as ip address (IPv4)", () => {
      const pool = new ConnectionPool({ Connection });
      const nodes = {
        a1: {
          http: {
            publish_address: "127.0.0.1:9200",
          },
          roles: ["cluster_manager", "data", "ingest"],
        },
        a2: {
          http: {
            publish_address: "127.0.0.1:9201",
          },
          roles: ["master", "data", "ingest"],
        },
      };

      expect(pool.nodesToHost(nodes, "http:")).toEqual([
        {
          url: new URL("http://127.0.0.1:9200"),
          id: "a1",
          roles: {
            cluster_manager: true,
            data: true,
            ingest: true,
          },
        },
        {
          url: new URL("http://127.0.0.1:9201"),
          id: "a2",
          roles: {
            master: true,
            data: true,
            ingest: true,
          },
        },
      ]);

      expect(pool.nodesToHost(nodes, "http:")[0].url.host).toBe("127.0.0.1:9200");
      expect(pool.nodesToHost(nodes, "http:")[1].url.host).toBe("127.0.0.1:9201");
    });

    test("publish_address as ip address (IPv6)", () => {
      const pool = new ConnectionPool({ Connection });
      const nodes = {
        a1: {
          http: {
            publish_address: "[::1]:9200",
          },
          roles: ["cluster_manager", "data", "ingest"],
        },
        a2: {
          http: {
            publish_address: "[::1]:9201",
          },
          roles: ["master", "data", "ingest"],
        },
      };

      expect(pool.nodesToHost(nodes, "http:")).toEqual([
        {
          url: new URL("http://[::1]:9200"),
          id: "a1",
          roles: {
            cluster_manager: true,
            data: true,
            ingest: true,
          },
        },
        {
          url: new URL("http://[::1]:9201"),
          id: "a2",
          roles: {
            master: true,
            data: true,
            ingest: true,
          },
        },
      ]);

      expect(pool.nodesToHost(nodes, "http:")[0].url.host).toBe("[::1]:9200");
      expect(pool.nodesToHost(nodes, "http:")[1].url.host).toBe("[::1]:9201");
    });

    test("publish_address as host/ip (IPv4)", () => {
      const pool = new ConnectionPool({ Connection });
      const nodes = {
        a1: {
          http: {
            publish_address: "example.com/127.0.0.1:9200",
          },
          roles: ["cluster_manager", "data", "ingest"],
        },
        a2: {
          http: {
            publish_address: "example.com/127.0.0.1:9201",
          },
          roles: ["master", "data", "ingest"],
        },
      };

      expect(pool.nodesToHost(nodes, "http:")).toEqual([
        {
          url: new URL("http://example.com:9200"),
          id: "a1",
          roles: {
            cluster_manager: true,
            data: true,
            ingest: true,
          },
        },
        {
          url: new URL("http://example.com:9201"),
          id: "a2",
          roles: {
            master: true,
            data: true,
            ingest: true,
          },
        },
      ]);

      expect(pool.nodesToHost(nodes, "http:")[0].url.host).toBe("example.com:9200");
      expect(pool.nodesToHost(nodes, "http:")[1].url.host).toBe("example.com:9201");
    });

    test("publish_address as host/ip (IPv6)", () => {
      const pool = new ConnectionPool({ Connection });
      const nodes = {
        a1: {
          http: {
            publish_address: "example.com/[::1]:9200",
          },
          roles: ["cluster_manager", "data", "ingest"],
        },
        a2: {
          http: {
            publish_address: "example.com/[::1]:9201",
          },
          roles: ["master", "data", "ingest"],
        },
      };

      expect(pool.nodesToHost(nodes, "http:")).toEqual([
        {
          url: new URL("http://example.com:9200"),
          id: "a1",
          roles: {
            cluster_manager: true,
            data: true,
            ingest: true,
          },
        },
        {
          url: new URL("http://example.com:9201"),
          id: "a2",
          roles: {
            master: true,
            data: true,
            ingest: true,
          },
        },
      ]);

      expect(pool.nodesToHost(nodes, "http:")[0].url.host).toBe("example.com:9200");
      expect(pool.nodesToHost(nodes, "http:")[1].url.host).toBe("example.com:9201");
    });

    test("Should use the configure protocol", () => {
      const pool = new ConnectionPool({ Connection });
      const nodes = {
        a1: {
          http: {
            publish_address: "example.com/127.0.0.1:9200",
          },
          roles: ["cluster_manager", "data", "ingest"],
        },
        a2: {
          http: {
            publish_address: "example.com/127.0.0.1:9201",
          },
          roles: ["master", "data", "ingest"],
        },
      };

      expect(pool.nodesToHost(nodes, "https:")[0].url.protocol).toBe("https:");
      expect(pool.nodesToHost(nodes, "http:")[1].url.protocol).toBe("http:");
    });

    test("Should map roles", () => {
      const pool = new ConnectionPool({ Connection });
      const nodes = {
        a1: {
          http: {
            publish_address: "example.com:9200",
          },
          roles: ["cluster_manager", "data", "ingest"],
        },
        a2: {
          http: {
            publish_address: "example.com:9201",
          },
          roles: [],
        },
      };
      expect(pool.nodesToHost(nodes, "http:")).toEqual([
        {
          url: new URL("http://example.com:9200"),
          id: "a1",
          roles: {
            cluster_manager: true,
            data: true,
            ingest: true,
          },
        },
        {
          url: new URL("http://example.com:9201"),
          id: "a2",
          roles: {
            data: false,
            ingest: false,
          },
        },
      ]);
    });
  });

  // TODO: modify node roles when master is not supported
  describe("update", () => {
    test("Should not update existing connections", () => {
      expect.assertions(2);
      const pool = new ConnectionPool({ Connection });
      pool.addConnection([
        {
          url: new URL("http://127.0.0.1:9200"),
          id: "a1",
          roles: {
            cluster_manager: true,
            data: true,
            ingest: true,
          },
        },
        {
          url: new URL("http://127.0.0.1:9201"),
          id: "a2",
          roles: {
            master: true,
            data: true,
            ingest: true,
          },
        },
      ]);

      pool.update(
        asConnections([
          {
            url: new URL("http://127.0.0.1:9200"),
            id: "a1",
            roles: null,
          },
          {
            url: new URL("http://127.0.0.1:9201"),
            id: "a2",
            roles: null,
          },
        ]),
      );

      expect(pool.connections.find((c) => c.id === "a1")!.roles !== null).toBeTruthy();
      expect(pool.connections.find((c) => c.id === "a2")!.roles !== null).toBeTruthy();
    });

    test("Should not update existing connections (mark alive)", () => {
      expect.assertions(5);
      class CustomConnectionPool extends ConnectionPool {
        markAlive(connection: Connection): this {
          expect("called").toBeTruthy();
          return super.markAlive(connection);
        }
      }
      const pool = new CustomConnectionPool({ Connection });
      const conn1 = pool.addConnection({
        url: new URL("http://127.0.0.1:9200"),
        id: "a1",
        roles: {
          cluster_manager: true,
          data: true,
          ingest: true,
        },
      });

      const conn2 = pool.addConnection({
        url: new URL("http://127.0.0.1:9201"),
        id: "a2",
        roles: {
          master: true,
          data: true,
          ingest: true,
        },
      });

      pool.markDead(conn1);
      pool.markDead(conn2);

      pool.update(
        asConnections([
          {
            url: new URL("http://127.0.0.1:9200"),
            id: "a1",
            roles: null,
          },
          {
            url: new URL("http://127.0.0.1:9201"),
            id: "a2",
            roles: null,
          },
        ]),
      );

      expect(pool.connections.find((c) => c.id === "a1")!.roles !== null).toBeTruthy();
      expect(pool.connections.find((c) => c.id === "a2")!.roles !== null).toBeTruthy();
    });

    // remove this test when master is not supported
    test("Should not update existing connections (master, same url, different id)", () => {
      expect.assertions(3);
      class CustomConnectionPool extends ConnectionPool {
        markAlive(connection: Connection): this {
          expect("called").toBeTruthy();
          return super.markAlive(connection);
        }
      }
      const pool = new CustomConnectionPool({ Connection });
      pool.addConnection([
        {
          url: new URL("http://127.0.0.1:9200"),
          id: "http://127.0.0.1:9200/",
          roles: {
            master: true,
            data: true,
            ingest: true,
          },
        },
      ]);

      pool.update(
        asConnections([
          {
            url: new URL("http://127.0.0.1:9200"),
            id: "a1",
            roles: true,
          },
        ]),
      );

      // roles will never be updated, we only use it to do
      // a dummy check to see if the connection has been updated
      expect(pool.connections.find((c) => c.id === "a1")!.roles).toEqual({
        master: true,
        data: true,
        ingest: true,
      });
      expect(pool.connections.find((c) => c.id === "http://127.0.0.1:9200/")).toBe(undefined);
    });

    test("Should not update existing connections (cluster_manager, same url, different id)", () => {
      expect.assertions(3);
      class CustomConnectionPool extends ConnectionPool {
        markAlive(connection: Connection): this {
          expect("called").toBeTruthy();
          return super.markAlive(connection);
        }
      }
      const pool = new CustomConnectionPool({ Connection });
      pool.addConnection([
        {
          url: new URL("http://127.0.0.1:9200"),
          id: "http://127.0.0.1:9200/",
          roles: {
            cluster_manager: true,
            data: true,
            ingest: true,
          },
        },
      ]);

      pool.update(
        asConnections([
          {
            url: new URL("http://127.0.0.1:9200"),
            id: "a1",
            roles: true,
          },
        ]),
      );

      // roles will never be updated, we only use it to do
      // a dummy check to see if the connection has been updated
      expect(pool.connections.find((c) => c.id === "a1")!.roles).toEqual({
        cluster_manager: true,
        data: true,
        ingest: true,
      });
      expect(pool.connections.find((c) => c.id === "http://127.0.0.1:9200/")).toBe(undefined);
    });

    test("Add a new connection", () => {
      expect.assertions(2);
      const pool = new ConnectionPool({ Connection });
      pool.addConnection({
        url: new URL("http://127.0.0.1:9200"),
        id: "a1",
        roles: {
          cluster_manager: true,
          data: true,
          ingest: true,
        },
      });

      pool.update(
        asConnections([
          {
            url: new URL("http://127.0.0.1:9200"),
            id: "a1",
            roles: null,
          },
          {
            url: new URL("http://127.0.0.1:9201"),
            id: "a2",
            roles: null,
          },
        ]),
      );

      expect(pool.connections.find((c) => c.id === "a1")!.roles !== null).toBeTruthy();
      expect(pool.connections.find((c) => c.id === "a2")).toBeTruthy();
    });

    test("Remove old connections", () => {
      expect.assertions(3);
      const pool = new ConnectionPool({ Connection });
      pool.addConnection(
        host({
          url: new URL("http://127.0.0.1:9200"),
          id: "a1",
          roles: null,
        }),
      );

      pool.update(
        asConnections([
          {
            url: new URL("http://127.0.0.1:9200"),
            id: "a2",
            roles: null,
          },
          {
            url: new URL("http://127.0.0.1:9201"),
            id: "a3",
            roles: null,
          },
        ]),
      );

      expect(pool.connections.find((c) => c.id === "a1")).toBeFalsy();
      expect(pool.connections.find((c) => c.id === "a2")).toBeTruthy();
      expect(pool.connections.find((c) => c.id === "a3")).toBeTruthy();
    });

    test("Remove old connections (markDead)", () => {
      expect.assertions(5);
      const pool = new ConnectionPool({ Connection, sniffEnabled: true });
      const conn = pool.addConnection(
        host({
          url: new URL("http://127.0.0.1:9200"),
          id: "a1",
          roles: null,
        }),
      );

      pool.markDead(conn);
      expect(pool.dead).toEqual(["a1"]);

      pool.update(
        asConnections([
          {
            url: new URL("http://127.0.0.1:9200"),
            id: "a2",
            roles: null,
          },
          {
            url: new URL("http://127.0.0.1:9201"),
            id: "a3",
            roles: null,
          },
        ]),
      );

      expect(pool.dead).toEqual([]);
      expect(pool.connections.find((c) => c.id === "a1")).toBeFalsy();
      expect(pool.connections.find((c) => c.id === "a2")).toBeTruthy();
      expect(pool.connections.find((c) => c.id === "a3")).toBeTruthy();
    });
  });
});

describe("Node selector", () => {
  test("round-robin", () => {
    expect.assertions(1);
    const pool = new ConnectionPool({ Connection });
    pool.addConnection("http://localhost:9200/");
    expect(
      pool.getConnection({ selector: roundRobinSelector() }) instanceof Connection,
    ).toBeTruthy();
  });

  test("random", () => {
    expect.assertions(1);
    const pool = new ConnectionPool({ Connection });
    pool.addConnection("http://localhost:9200/");
    expect(
      pool.getConnection({ selector: roundRobinSelector() }) instanceof Connection,
    ).toBeTruthy();
  });
});

describe("Node filter", () => {
  test("default", () => {
    expect.assertions(1);
    const pool = new ConnectionPool({ Connection });
    pool.addConnection({ url: new URL("http://localhost:9200/") });
    expect(pool.getConnection({ filter: defaultNodeFilter }) instanceof Connection).toBeTruthy();
  });

  test("Should filter cluster_manager only nodes", () => {
    expect.assertions(1);
    const pool = new ConnectionPool({ Connection });
    pool.addConnection({
      url: new URL("http://localhost:9200/"),
      roles: {
        cluster_manager: true,
        data: false,
        ingest: false,
      },
    });
    expect(pool.getConnection({ filter: defaultNodeFilter })).toBe(null);
  });

  // TODO: delete this test when master is not a node role
  test("Should filter master only nodes", () => {
    expect.assertions(1);
    const pool = new ConnectionPool({ Connection });
    pool.addConnection({
      url: new URL("http://localhost:9200/"),
      roles: {
        master: true,
        data: false,
        ingest: false,
      },
    });
    expect(pool.getConnection({ filter: defaultNodeFilter })).toBe(null);
  });
});
