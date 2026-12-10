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
import BaseConnectionPool from "../../lib/pool/BaseConnectionPool.js";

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
    const pool = new BaseConnectionPool({ Connection });
    const href = "http://localhost:9200/";
    pool.addConnection(href);
    expect(pool.connections.find((c) => c.id === href) instanceof Connection).toBeTruthy();
    expect(pool.connections.find((c) => c.id === href)!.status).toBe(Connection.statuses.ALIVE);
  });

  test("addConnection should throw with two connections with the same id", () => {
    const pool = new BaseConnectionPool({ Connection });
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
    const pool = new BaseConnectionPool({ Connection });
    const href = 'http://us"er:p@assword@localhost:9200/';
    pool.addConnection(href);
    const conn = pool.connections[0];
    expect(conn.url.username).toBe("us%22er");
    expect(conn.url.password).toBe("p%40assword");
    expect(conn.headers).toMatchObject({
      authorization: "Basic " + Buffer.from('us"er:p@assword').toString("base64"),
    });
  });

  test("addConnection with only URL", () => {
    const pool = new BaseConnectionPool({ Connection });
    const href = "http://localhost:9200/";
    pool.addConnection({ url: new URL(href) });
    expect(pool.connections.find((c) => c.id === href) instanceof Connection).toBeTruthy();
    expect(pool.connections.find((c) => c.id === href)!.status).toBe(Connection.statuses.ALIVE);
  });

  test("markDead", () => {
    const pool = new BaseConnectionPool({ Connection, sniffEnabled: true });
    const href = "http://localhost:9200/";
    let connection = pool.addConnection(href);
    expect(pool.markDead(connection)).toEqual(pool);
    connection = pool.connections.find((c) => c.id === href)!;
    expect(connection.status).toBe(Connection.statuses.ALIVE);
  });

  test("markAlive", () => {
    const pool = new BaseConnectionPool({ Connection, sniffEnabled: true });
    const href = "http://localhost:9200/";
    let connection = pool.addConnection(href);
    expect(pool.markAlive(connection)).toEqual(pool);
    connection = pool.connections.find((c) => c.id === href)!;
    expect(connection.status).toBe(Connection.statuses.ALIVE);
  });

  test("getConnection should throw", () => {
    const pool = new BaseConnectionPool({ Connection });
    const href = "http://localhost:9200/";
    pool.addConnection(href);
    let thrown: Error | undefined;
    try {
      pool.getConnection();
    } catch (err) {
      thrown = err as Error;
    }
    expect(thrown?.message).toBe("getConnection must be implemented");
  });

  test("removeConnection", () => {
    const pool = new BaseConnectionPool({ Connection });
    const href = "http://localhost:9200/";
    const connection = pool.addConnection(href);
    pool.removeConnection(connection);
    expect(pool.size).toBe(0);
  });

  test("empty", async () => {
    const pool = new BaseConnectionPool({ Connection });
    pool.addConnection("http://localhost:9200/");
    pool.addConnection("http://localhost:9201/");
    await new Promise<void>((resolve) => {
      pool.empty(() => {
        expect(pool.size).toBe(0);
        resolve();
      });
    });
  });

  test("empty with no callback", () => {
    const pool = new BaseConnectionPool({ Connection });
    pool.addConnection("http://localhost:9200/");
    pool.addConnection("http://localhost:9201/");
    pool.empty();
    expect(pool.size).toBe(0);
  });

  test("call empty twice", () => {
    const pool = new BaseConnectionPool({ Connection });
    pool.addConnection("http://localhost:9200/");
    pool.addConnection("http://localhost:9201/");
    expect(() => {
      pool.empty();
      pool.empty(() => {
        expect(pool.size).toBe(0);
        expect(true).toBeTruthy();
      });
    }).not.toThrow();
  });

  test("urlToHost", () => {
    const pool = new BaseConnectionPool({ Connection });
    const url = "http://localhost:9200";
    expect(pool.urlToHost(url)).toEqual({ url: new URL(url) });
  });

  // TODO: modify node roles when master is not supported
  describe("nodesToHost", () => {
    test("publish_address as ip address (IPv4)", () => {
      const pool = new BaseConnectionPool({ Connection });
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
      const pool = new BaseConnectionPool({ Connection });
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
      const pool = new BaseConnectionPool({ Connection });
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
      const pool = new BaseConnectionPool({ Connection });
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
      const pool = new BaseConnectionPool({ Connection });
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
  });

  // TODO: modify node roles when master is not supported
  describe("update", () => {
    test("Should not update existing connections", () => {
      expect.assertions(2);
      const pool = new BaseConnectionPool({ Connection });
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
      class CustomBaseConnectionPool extends BaseConnectionPool {
        markAlive(connection: Connection): this {
          expect("called").toBeTruthy();
          return super.markAlive(connection);
        }
      }
      const pool = new CustomBaseConnectionPool({ Connection });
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

    // TODO: remove this test when master is not supported
    test("Should not update existing connections (master, same url, different id)", () => {
      expect.assertions(3);
      class CustomBaseConnectionPool extends BaseConnectionPool {
        markAlive(connection: Connection): this {
          expect("called").toBeTruthy();
          return super.markAlive(connection);
        }
      }
      const pool = new CustomBaseConnectionPool({ Connection });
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
      class CustomBaseConnectionPool extends BaseConnectionPool {
        markAlive(connection: Connection): this {
          expect("called").toBeTruthy();
          return super.markAlive(connection);
        }
      }
      const pool = new CustomBaseConnectionPool({ Connection });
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
      const pool = new BaseConnectionPool({ Connection });
      pool.addConnection({
        url: new URL("http://127.0.0.1:9200"),
        id: "a1",
        roles: {
          master: true,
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
      const pool = new BaseConnectionPool({ Connection });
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
  });

  test("CreateConnection", () => {
    expect.assertions(1);
    const pool = new BaseConnectionPool({ Connection });
    const conn = pool.createConnection("http://localhost:9200");
    pool.connections.push(conn);
    let thrown: Error | undefined;
    try {
      pool.createConnection("http://localhost:9200");
    } catch (err) {
      thrown = err as Error;
    }
    expect(thrown?.message).toBe("Connection with id 'http://localhost:9200/' is already present");
  });

  test("Create Connection with a Connection instance", () => {
    expect.assertions(1);
    const pool = new BaseConnectionPool({ Connection });
    const conn = pool.createConnection("http://localhost:9200");
    pool.connections.push(conn);
    let thrown = false;
    try {
      pool.createConnection(conn);
    } catch {
      thrown = true;
    }
    expect(thrown).toBeTruthy();
  });

  test("Should skip nodes when the http property is undefined", () => {
    const pool = new BaseConnectionPool({ Connection });
    const nodes = {
      a1: {
        http: {
          publish_address: "127.0.0.1:9200",
        },
        roles: ["master", "data", "ingest"],
      },
      a2: {
        roles: ["master", "data", "ingest"],
      },
    };

    expect(pool.nodesToHost(nodes, "http:")).toEqual([
      {
        url: new URL("http://127.0.0.1:9200"),
        id: "a1",
        roles: {
          master: true,
          data: true,
          ingest: true,
        },
      },
    ]);
  });
});
