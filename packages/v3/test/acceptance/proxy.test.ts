/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 */

import type http from "node:http";
import type { AddressInfo } from "node:net";
import net from "node:net";

import { expect, test } from "vitest";

// oxlint-disable-next-line import/default -- export = compiles to module.exports
import utils from "../utils/index.js";

// We are using self-signed certificates
process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";

const {
  Client,
  buildProxy: { createProxy, createSecureProxy, createServer, createSecureServer },
} = utils;

type Listening = {
  address(): AddressInfo | string | null;
  close(): void;
};

function origin(server: Listening) {
  const address = server.address();
  if (address == null || typeof address === "string") {
    throw new Error("server is not listening");
  }
  return address;
}

type Authenticating = http.Server & {
  authenticate?: (req: http.IncomingMessage, fn: (err: Error | null, ok: boolean) => void) => void;
};

test("http-http proxy support", async () => {
  const server = await createServer();
  const proxy = await createProxy();
  server.on("request", (req, res) => {
    expect(req.url).toBe("/_cluster/health");
    res.setHeader("content-type", "application/json");
    res.end(JSON.stringify({ hello: "world" }));
  });

  const serverAddress = origin(server);
  const proxyAddress = origin(proxy);
  const client = new Client({
    node: `http://${serverAddress.address}:${serverAddress.port}`,
    proxy: `http://${proxyAddress.address}:${proxyAddress.port}`,
  });

  const response = await client.cluster.health();
  expect(response.body).toEqual({ hello: "world" });

  server.close();
  proxy.close();
});

test("http-https proxy support", async () => {
  const server = await createSecureServer();
  const proxy = await createProxy();
  server.on("request", (req, res) => {
    expect(req.url).toBe("/_cluster/health");
    res.setHeader("content-type", "application/json");
    res.end(JSON.stringify({ hello: "world" }));
  });

  const serverAddress = origin(server);
  const proxyAddress = origin(proxy);
  const client = new Client({
    node: `https://${serverAddress.address}:${serverAddress.port}`,
    proxy: `http://${proxyAddress.address}:${proxyAddress.port}`,
  });

  const response = await client.cluster.health();
  expect(response.body).toEqual({ hello: "world" });

  server.close();
  proxy.close();
});

test("https-http proxy support", async () => {
  const server = await createServer();
  const proxy = await createSecureProxy();
  server.on("request", (req, res) => {
    expect(req.url).toBe("/_cluster/health");
    res.setHeader("content-type", "application/json");
    res.end(JSON.stringify({ hello: "world" }));
  });

  const serverAddress = origin(server);
  const proxyAddress = origin(proxy);
  const client = new Client({
    node: `http://${serverAddress.address}:${serverAddress.port}`,
    proxy: `https://${proxyAddress.address}:${proxyAddress.port}`,
  });

  const response = await client.cluster.health();
  expect(response.body).toEqual({ hello: "world" });

  server.close();
  proxy.close();
});

test("https-https proxy support", async () => {
  const server = await createSecureServer();
  const proxy = await createSecureProxy();
  server.on("request", (req, res) => {
    expect(req.url).toBe("/_cluster/health");
    res.setHeader("content-type", "application/json");
    res.end(JSON.stringify({ hello: "world" }));
  });

  const serverAddress = origin(server);
  const proxyAddress = origin(proxy);
  const client = new Client({
    node: `https://${serverAddress.address}:${serverAddress.port}`,
    proxy: `https://${proxyAddress.address}:${proxyAddress.port}`,
  });

  const response = await client.cluster.health();
  expect(response.body).toEqual({ hello: "world" });

  server.close();
  proxy.close();
});

test("http basic authentication", async () => {
  const server = await createServer();
  const proxy = await createProxy();
  server.on("request", (req, res) => {
    expect(req.url).toBe("/_cluster/health");
    res.setHeader("content-type", "application/json");
    res.end(JSON.stringify({ hello: "world" }));
  });

  (proxy as Authenticating).authenticate = function (req, fn) {
    fn(
      null,
      req.headers["proxy-authorization"] ===
        `Basic ${Buffer.from("hello:world").toString("base64")}`,
    );
  };

  const serverAddress = origin(server);
  const proxyAddress = origin(proxy);
  const client = new Client({
    node: `http://${serverAddress.address}:${serverAddress.port}`,
    proxy: `http://hello:world@${proxyAddress.address}:${proxyAddress.port}`,
  });

  const response = await client.cluster.health();
  expect(response.body).toEqual({ hello: "world" });

  server.close();
  proxy.close();
});

test("https basic authentication", async () => {
  const server = await createSecureServer();
  const proxy = await createProxy();
  server.on("request", (req, res) => {
    expect(req.url).toBe("/_cluster/health");
    res.setHeader("content-type", "application/json");
    res.end(JSON.stringify({ hello: "world" }));
  });

  (proxy as Authenticating).authenticate = function (req, fn) {
    fn(
      null,
      req.headers["proxy-authorization"] ===
        `Basic ${Buffer.from("hello:world").toString("base64")}`,
    );
  };

  const serverAddress = origin(server);
  const proxyAddress = origin(proxy);
  const client = new Client({
    node: `https://${serverAddress.address}:${serverAddress.port}`,
    proxy: `http://hello:world@${proxyAddress.address}:${proxyAddress.port}`,
  });

  const response = await client.cluster.health();
  expect(response.body).toEqual({ hello: "world" });

  server.close();
  proxy.close();
});

test("https proxy TLS servername", async () => {
  const server = await createServer();
  server.on("request", (_req, res) => {
    res.setHeader("content-type", "application/json");
    res.end(JSON.stringify({ hello: "world" }));
  });

  // SNI must carry a proxy hostname, and must be empty for a proxy IP address.
  for (const [host, expected] of [
    ["localhost", "localhost"],
    ["127.0.0.1", false],
  ] as const) {
    const proxy = await createSecureProxy();
    let servername: string | false | null | undefined;
    proxy.on("secureConnection", (socket) => {
      servername = socket.servername;
    });

    const serverAddress = origin(server);
    const client = new Client({
      node: `http://${serverAddress.address}:${serverAddress.port}`,
      proxy: `https://${host}:${origin(proxy).port}`,
    });

    const response = await client.cluster.health();
    expect(response.body).toEqual({ hello: "world" });
    expect(servername, `servername for proxy ${host}`).toBe(expected);

    await client.close();
    proxy.close();
  }

  server.close();
});

test("proxy errors", async () => {
  const server = await createServer();
  const serverAddress = origin(server);
  const node = `http://${serverAddress.address}:${serverAddress.port}`;

  // The proxy refuses the CONNECT request.
  const proxy = await createProxy();
  (proxy as Authenticating).authenticate = (_req, fn) => fn(null, false);
  let client = new Client({
    node,
    proxy: `http://${origin(proxy).address}:${origin(proxy).port}`,
    maxRetries: 0,
  });
  await expect(client.cluster.health()).rejects.toMatchObject({ message: "Bad response: 407" });
  await client.close();
  proxy.close();

  // The proxy accepts the connection, but does not answer the CONNECT request.
  const sockets: net.Socket[] = [];
  const silent = net.createServer((socket) => sockets.push(socket));
  await new Promise<void>((resolve) => silent.listen(0, "127.0.0.1", resolve));
  client = new Client({
    node,
    proxy: `http://127.0.0.1:${origin(silent).port}`,
    maxRetries: 0,
    requestTimeout: 100,
  });
  await expect(client.cluster.health()).rejects.toMatchObject({ message: "Proxy timeout" });
  await client.close();
  sockets.forEach((socket) => socket.destroy());
  silent.close();

  server.close();
});
