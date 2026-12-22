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

import { Agent, type IncomingMessage, type RequestListener } from "node:http";
import { Readable } from "node:stream";
import { URL } from "node:url";
import { inspect } from "node:util";

import intoStream from "into-stream";
import { describe, expect, test } from "vitest";

// oxlint-disable-next-line import/default -- export = compiles to module.exports
import Connection, {
  type AgentOptions,
  type ConnectionOptions,
  type ConnectionRoles,
  type agentFn,
} from "../../lib/Connection.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import ProxyAgent from "../../lib/ProxyAgent.js";
import { ConfigurationError, RequestAbortedError, TimeoutError } from "../../lib/errors.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import buildServer from "../utils/buildServer.js";

const { HttpProxyAgent, HttpsProxyAgent } = ProxyAgent;

const _typecheckOptions: ConnectionOptions = { url: new URL("http://localhost:9200") };
const _typecheckRoles: ConnectionRoles = { data: true, ingest: true };
const _typecheckAgent: AgentOptions = { keepAlive: true };
const _typecheckAgentFn: agentFn = () => undefined;
void _typecheckOptions;
void _typecheckRoles;
void _typecheckAgent;
void _typecheckAgentFn;

type LooseRequest = {
  path?: string;
  method?: string;
  headers?: Record<string, string | number | boolean | string[]>;
  querystring?: string | null;
  body?: string | Buffer | Readable | null;
  timeout?: number;
  asStream?: boolean;
};

function send(connection: Connection, params: LooseRequest) {
  return new Promise<{ err: Error | null; res: IncomingMessage | null }>((resolve) => {
    connection.request(params as Connection.RequestOptions, (err, res) => {
      resolve({ err, res });
    });
  });
}

function readUtf8(res: IncomingMessage) {
  return new Promise<string>((resolve, reject) => {
    let payload = "";
    res.setEncoding("utf8");
    res.on("data", (chunk) => {
      payload += chunk;
    });
    res.on("error", reject);
    res.on("end", () => resolve(payload));
  });
}

function listen(handler: RequestListener, opts?: { secure?: boolean }) {
  return new Promise<
    [{ key: string; cert: string; port: number }, { stop: (cb?: () => void) => void }]
  >((resolve) => {
    const ready = (
      cfg: { key: string; cert: string; port: number },
      server: { stop: (cb?: () => void) => void },
    ) => resolve([cfg, server]);
    if (opts) buildServer(handler, opts, ready);
    else buildServer(handler, ready);
  });
}

function stopServer(server: { stop: (cb?: () => void) => void }) {
  return new Promise<void>((resolve) => {
    server.stop(() => resolve());
  });
}

async function withServer(
  handler: RequestListener,
  opts: { secure?: boolean } | undefined,
  run: (info: { port: number; key: string; cert: string }) => Promise<void>,
) {
  const [cfg, server] = await listen(handler, opts);
  try {
    await run(cfg);
  } finally {
    await stopServer(server);
  }
}

test("Basic (http)", async () => {
  expect.assertions(4);

  await withServer(
    (req, res) => {
      expect(req.headers).toMatchObject({
        "x-custom-test": "true",
        connection: "keep-alive",
      });
      res.end("ok");
    },
    undefined,
    async ({ port }) => {
      const connection = new Connection({
        url: new URL(`http://localhost:${port}`),
      });
      try {
        const { err, res } = await send(connection, {
          path: "/hello",
          method: "GET",
          headers: {
            "X-Custom-Test": true,
          },
        });
        expect(err).toBeFalsy();
        expect(res!.headers).toMatchObject({
          connection: "keep-alive",
        });
        expect(await readUtf8(res!)).toBe("ok");
      } finally {
        connection.close();
      }
    },
  );
});

test("Basic (https)", async () => {
  expect.assertions(4);

  await withServer(
    (req, res) => {
      expect(req.headers).toMatchObject({
        "x-custom-test": "true",
        connection: "keep-alive",
      });
      res.end("ok");
    },
    { secure: true },
    async ({ port }) => {
      const connection = new Connection({
        url: new URL(`https://localhost:${port}`),
      });
      try {
        const { err, res } = await send(connection, {
          path: "/hello",
          method: "GET",
          headers: {
            "X-Custom-Test": true,
          },
        });
        expect(err).toBeFalsy();
        expect(res!.headers).toMatchObject({
          connection: "keep-alive",
        });
        expect(await readUtf8(res!)).toBe("ok");
      } finally {
        connection.close();
      }
    },
  );
});

test("Basic (https with ssl agent)", async () => {
  expect.assertions(4);

  await withServer(
    (req, res) => {
      expect(req.headers).toMatchObject({
        "x-custom-test": "true",
        connection: "keep-alive",
      });
      res.end("ok");
    },
    { secure: true },
    async ({ port, key, cert }) => {
      const connection = new Connection({
        url: new URL(`https://localhost:${port}`),
        ssl: { key, cert },
      });
      try {
        const { err, res } = await send(connection, {
          path: "/hello",
          method: "GET",
          headers: {
            "X-Custom-Test": true,
          },
        });
        expect(err).toBeFalsy();
        expect(res!.headers).toMatchObject({
          connection: "keep-alive",
        });
        expect(await readUtf8(res!)).toBe("ok");
      } finally {
        connection.close();
      }
    },
  );
});

test("Custom http agent", async () => {
  expect.assertions(6);

  await withServer(
    (req, res) => {
      expect(req.headers).toMatchObject({
        "x-custom-test": "true",
        connection: "keep-alive",
      });
      res.end("ok");
    },
    undefined,
    async ({ port }) => {
      const agent = new Agent({
        keepAlive: true,
        keepAliveMsecs: 1000,
        maxSockets: 256,
        maxFreeSockets: 256,
      }) as Agent & { custom?: boolean };
      agent.custom = true;
      const connection = new Connection({
        url: new URL(`http://localhost:${port}`),
        agent: (opts) => {
          expect(opts).toMatchObject({
            url: new URL(`http://localhost:${port}`),
          });
          return agent;
        },
      });
      try {
        expect((connection.agent as { custom?: boolean }).custom).toBeTruthy();
        const { err, res } = await send(connection, {
          path: "/hello",
          method: "GET",
          headers: {
            "X-Custom-Test": true,
          },
        });
        expect(err).toBeFalsy();
        expect(res!.headers).toMatchObject({
          connection: "keep-alive",
        });
        expect(await readUtf8(res!)).toBe("ok");
      } finally {
        connection.close();
      }
    },
  );
});

test("Disable keep alive", async () => {
  expect.assertions(3);

  await withServer(
    (req, res) => {
      expect(req.headers).toMatchObject({
        "x-custom-test": "true",
        connection: "close",
      });
      res.end("ok");
    },
    undefined,
    async ({ port }) => {
      const connection = new Connection({
        url: new URL(`http://localhost:${port}`),
        headers: { connection: "close" },
      });
      try {
        const { err, res } = await send(connection, {
          path: "/hello",
          method: "GET",
          headers: {
            "X-Custom-Test": true,
          },
        });
        expect(err).toBeFalsy();
        expect(res!.headers).toMatchObject({
          connection: "close",
        });
        res!.resume();
      } finally {
        connection.close();
      }
    },
  );
});

test("Timeout support", async () => {
  expect.assertions(1);

  await withServer(
    (_req, res) => {
      setTimeout(() => res.end("ok"), 1000);
    },
    undefined,
    async ({ port }) => {
      const connection = new Connection({
        url: new URL(`http://localhost:${port}`),
      });
      try {
        const { err } = await send(connection, {
          path: "/hello",
          method: "GET",
          timeout: 500,
        });
        expect(err).toBeInstanceOf(TimeoutError);
      } finally {
        connection.close();
      }
    },
  );
});

describe("querystring", () => {
  test("Should concatenate the querystring", async () => {
    expect.assertions(2);

    await withServer(
      (req, res) => {
        expect(req.url).toBe("/hello?hello=world&you_know=for%20search");
        res.end("ok");
      },
      undefined,
      async ({ port }) => {
        const connection = new Connection({
          url: new URL(`http://localhost:${port}`),
        });
        try {
          const { err, res } = await send(connection, {
            path: "/hello",
            method: "GET",
            querystring: "hello=world&you_know=for%20search",
          });
          expect(err).toBeFalsy();
          res?.resume();
        } finally {
          connection.close();
        }
      },
    );
  });

  test("If the querystring is null should not do anything", async () => {
    expect.assertions(2);

    await withServer(
      (req, res) => {
        expect(req.url).toBe("/hello");
        res.end("ok");
      },
      undefined,
      async ({ port }) => {
        const connection = new Connection({
          url: new URL(`http://localhost:${port}`),
        });
        try {
          const { err, res } = await send(connection, {
            path: "/hello",
            method: "GET",
            querystring: null,
          });
          expect(err).toBeFalsy();
          res?.resume();
        } finally {
          connection.close();
        }
      },
    );
  });
});

test("Body request", async () => {
  expect.assertions(2);

  await withServer(
    (req, res) => {
      void readUtf8(req).then((payload) => {
        expect(payload).toBe("hello");
        res.end("ok");
      });
    },
    undefined,
    async ({ port }) => {
      const connection = new Connection({
        url: new URL(`http://localhost:${port}`),
      });
      try {
        const { err, res } = await send(connection, {
          path: "/hello",
          method: "POST",
          body: "hello",
        });
        expect(err).toBeFalsy();
        res?.resume();
      } finally {
        connection.close();
      }
    },
  );
});

test("Send body as buffer", async () => {
  expect.assertions(2);

  await withServer(
    (req, res) => {
      void readUtf8(req).then((payload) => {
        expect(payload).toBe("hello");
        res.end("ok");
      });
    },
    undefined,
    async ({ port }) => {
      const connection = new Connection({
        url: new URL(`http://localhost:${port}`),
      });
      try {
        const { err, res } = await send(connection, {
          path: "/hello",
          method: "POST",
          body: Buffer.from("hello"),
        });
        expect(err).toBeFalsy();
        res?.resume();
      } finally {
        connection.close();
      }
    },
  );
});

test("Send body as stream", async () => {
  expect.assertions(2);

  await withServer(
    (req, res) => {
      void readUtf8(req).then((payload) => {
        expect(payload).toBe("hello");
        res.end("ok");
      });
    },
    undefined,
    async ({ port }) => {
      const connection = new Connection({
        url: new URL(`http://localhost:${port}`),
      });
      try {
        const { err, res } = await send(connection, {
          path: "/hello",
          method: "POST",
          body: intoStream("hello"),
        });
        expect(err).toBeFalsy();
        res?.resume();
      } finally {
        connection.close();
      }
    },
  );
});

test("Should not close a connection if there are open requests", async () => {
  expect.assertions(4);

  await withServer(
    (_req, res) => {
      setTimeout(() => res.end("ok"), 1000);
    },
    undefined,
    async ({ port }) => {
      const connection = new Connection({
        url: new URL(`http://localhost:${port}`),
      });
      const pending = send(connection, {
        path: "/hello",
        method: "GET",
      });
      await new Promise((resolve) => setTimeout(resolve, 500));
      expect(connection._openRequests).toBe(1);
      connection.close();
      const { err, res } = await pending;
      expect(err).toBeFalsy();
      expect(connection._openRequests).toBe(0);
      expect(await readUtf8(res!)).toBe("ok");
      connection.close();
    },
  );
});

test("Should not close a connection if there are open requests (with agent disabled)", async () => {
  expect.assertions(4);

  await withServer(
    (_req, res) => {
      setTimeout(() => res.end("ok"), 1000);
    },
    undefined,
    async ({ port }) => {
      const connection = new Connection({
        url: new URL(`http://localhost:${port}`),
        // @ts-expect-error 3.10.0 accepts false at runtime; its types only allow it on the client
        agent: false,
      });
      const pending = send(connection, {
        path: "/hello",
        method: "GET",
      });
      await new Promise((resolve) => setTimeout(resolve, 500));
      expect(connection._openRequests).toBe(1);
      connection.close();
      const { err, res } = await pending;
      expect(err).toBeFalsy();
      expect(connection._openRequests).toBe(0);
      expect(await readUtf8(res!)).toBe("ok");
      connection.close();
    },
  );
});

test("Url with auth", async () => {
  expect.assertions(2);

  await withServer(
    (req, res) => {
      expect(req.headers).toMatchObject({
        authorization: "Basic Zm9vOmJhcg==",
      });
      res.end("ok");
    },
    undefined,
    async ({ port }) => {
      const connection = new Connection({
        url: new URL(`http://foo:bar@localhost:${port}`),
        auth: { username: "foo", password: "bar" },
      });
      try {
        const { err, res } = await send(connection, {
          path: "/hello",
          method: "GET",
        });
        expect(err).toBeFalsy();
        res?.resume();
      } finally {
        connection.close();
      }
    },
  );
});

test("Url with querystring", async () => {
  expect.assertions(2);

  await withServer(
    (req, res) => {
      expect(req.url).toBe("/hello?foo=bar&baz=faz");
      res.end("ok");
    },
    undefined,
    async ({ port }) => {
      const connection = new Connection({
        url: new URL(`http://localhost:${port}?foo=bar`),
      });
      try {
        const { err, res } = await send(connection, {
          path: "/hello",
          method: "GET",
          querystring: "baz=faz",
        });
        expect(err).toBeFalsy();
        res?.resume();
      } finally {
        connection.close();
      }
    },
  );
});

test("Custom headers for connection", async () => {
  expect.assertions(3);

  await withServer(
    (req, res) => {
      expect(req.headers).toMatchObject({
        "x-custom-test": "true",
        "x-foo": "bar",
      });
      res.end("ok");
    },
    undefined,
    async ({ port }) => {
      const connection = new Connection({
        url: new URL(`http://localhost:${port}`),
        headers: { "x-foo": "bar" },
      });
      try {
        const { err, res } = await send(connection, {
          path: "/hello",
          method: "GET",
          headers: {
            "X-Custom-Test": true,
          },
        });
        expect(err).toBeFalsy();
        // should not update the default
        expect(connection.headers).toEqual({ "x-foo": "bar" });
        res?.resume();
      } finally {
        connection.close();
      }
    },
  );
});

test("mutability of connection headers", async () => {
  expect.assertions(3);

  await withServer(
    (req, res) => {
      expect(req.headers).toMatchObject({
        "x-foo": "bar",
      });
      req.headers["x-custom-test"] = "true";
      res.end("ok");
    },
    undefined,
    async ({ port }) => {
      const connection = new Connection({
        url: new URL(`http://localhost:${port}`),
        headers: { "x-foo": "bar" },
      });
      try {
        const { err, res } = await send(connection, {
          path: "/hello",
          method: "GET",
        });
        expect(err).toBeFalsy();
        // should not update the default
        expect(connection.headers).toEqual({ "x-foo": "bar" });
        res?.resume();
      } finally {
        connection.close();
      }
    },
  );
});

// TODO: add a check that the response is not decompressed
test("asStream set to true", async () => {
  expect.assertions(2);

  await withServer(
    (_req, res) => {
      res.end("ok");
    },
    undefined,
    async ({ port }) => {
      const connection = new Connection({
        url: new URL(`http://localhost:${port}`),
      });
      try {
        const { err, res } = await send(connection, {
          path: "/hello",
          method: "GET",
          asStream: true,
        });
        expect(err).toBeFalsy();
        expect(await readUtf8(res!)).toBe("ok");
      } finally {
        connection.close();
      }
    },
  );
});

test("Connection id should not contain credentials", () => {
  const connection = new Connection({
    url: new URL("http://user:password@localhost:9200"),
  });
  expect(connection.id).toBe("http://localhost:9200/");
  connection.close();
});

test("Ipv6 support", () => {
  const connection = new Connection({
    url: new URL("http://[::1]:9200"),
  });
  expect(connection.buildRequestObject({}).hostname).toBe("::1");
  connection.close();
});

test("Should throw if the protocol is not http or https", () => {
  let thrown: unknown;
  try {
    new Connection({
      url: new URL("nope://nope"),
    });
  } catch (err) {
    thrown = err;
  }
  expect(thrown).toBeInstanceOf(ConfigurationError);
  expect((thrown as Error).message).toBe("Invalid protocol: 'nope:'");
});

// https://github.com/nodejs/node/commit/b961d9fd83
test("Should disallow two-byte characters in URL path", async () => {
  expect.assertions(1);

  const connection = new Connection({
    url: new URL("http://localhost:9200"),
  });
  try {
    const { err } = await send(connection, {
      path: "/thisisinvalid\uffe2",
      method: "GET",
    });
    expect(err!.message).toBe("ERR_UNESCAPED_CHARACTERS: /thisisinvalid\uffe2");
  } finally {
    connection.close();
  }
});

describe("should set cluster_manager role", () => {
  test("Update the value of a role", () => {
    expect.assertions(2);

    const connection = new Connection({
      url: new URL("http://localhost:9200"),
    });

    expect(connection.roles).toEqual({
      data: true,
      ingest: true,
    });

    connection.setRole("cluster_manager", true);

    expect(connection.roles).toEqual({
      cluster_manager: true,
      data: true,
      ingest: true,
    });
    connection.close();
  });

  test("Invalid role", () => {
    expect.assertions(2);

    const connection = new Connection({
      url: new URL("http://localhost:9200"),
    });

    let thrown: unknown;
    try {
      connection.setRole("car", true);
    } catch (err) {
      thrown = err;
    }
    expect(thrown).toBeInstanceOf(ConfigurationError);
    expect((thrown as Error).message).toBe("Unsupported role: 'car'");
    connection.close();
  });

  test("Invalid value", () => {
    expect.assertions(2);

    const connection = new Connection({
      url: new URL("http://localhost:9200"),
    });

    let thrown: unknown;
    try {
      connection.setRole("cluster_manager", 1 as unknown as boolean);
    } catch (err) {
      thrown = err;
    }
    expect(thrown).toBeInstanceOf(ConfigurationError);
    expect((thrown as Error).message).toBe("enabled should be a boolean");
    connection.close();
  });
});

// TODO: delete this test when maste role is completed removed
describe("should set master role", () => {
  test("Update the value of a role", () => {
    expect.assertions(2);

    const connection = new Connection({
      url: new URL("http://localhost:9200"),
    });

    expect(connection.roles).toEqual({
      data: true,
      ingest: true,
    });

    connection.setRole("master", false);

    expect(connection.roles).toEqual({
      master: false,
      data: true,
      ingest: true,
    });
    connection.close();
  });

  test("Invalid value", () => {
    expect.assertions(2);

    const connection = new Connection({
      url: new URL("http://localhost:9200"),
    });

    let thrown: unknown;
    try {
      connection.setRole("master", 1 as unknown as boolean);
    } catch (err) {
      thrown = err;
    }
    expect(thrown).toBeInstanceOf(ConfigurationError);
    expect((thrown as Error).message).toBe("enabled should be a boolean");
    connection.close();
  });
});

describe("should set cluster_manager role", () => {
  test("Update the value of a role", () => {
    expect.assertions(2);

    const connection = new Connection({
      url: new URL("http://localhost:9200"),
    });

    expect(connection.roles).toEqual({
      data: true,
      ingest: true,
    });

    connection.setRole("cluster_manager", false);

    expect(connection.roles).toEqual({
      cluster_manager: false,
      data: true,
      ingest: true,
    });
    connection.close();
  });

  test("Invalid value", () => {
    expect.assertions(2);

    const connection = new Connection({
      url: new URL("http://localhost:9200"),
    });

    let thrown: unknown;
    try {
      connection.setRole("cluster_manager", 1 as unknown as boolean);
    } catch (err) {
      thrown = err;
    }
    expect(thrown).toBeInstanceOf(ConfigurationError);
    expect((thrown as Error).message).toBe("enabled should be a boolean");
    connection.close();
  });
});

test("Util.inspect Connection class should hide agent, ssl and auth", () => {
  expect.assertions(1);

  const connection = new Connection({
    url: new URL("http://user:password@localhost:9200"),
    id: "node-id",
    headers: { foo: "bar" },
  });

  // Removes spaces and new lines because
  // utils.inspect is handled differently
  // between major versions of Node.js
  function cleanStr(str: string) {
    return str.replace(/\s/g, "").replace(/(\r\n|\n|\r)/gm, "");
  }

  expect(cleanStr(inspect(connection))).toBe(
    cleanStr(`{ url: 'http://localhost:9200/',
  id: 'node-id',
  headers: { foo: 'bar' },
  deadCount: 0,
  resurrectTimeout: 0,
  _openRequests: 0,
  status: 'alive',
  roles: { data: true, ingest: true }}`),
  );
  connection.close();
});

test("connection.toJSON should hide agent, ssl and auth", () => {
  expect.assertions(1);

  const connection = new Connection({
    url: new URL("http://user:password@localhost:9200"),
    id: "node-id",
    headers: { foo: "bar" },
  });

  expect(connection.toJSON()).toEqual({
    url: "http://localhost:9200/",
    id: "node-id",
    headers: {
      foo: "bar",
    },
    deadCount: 0,
    resurrectTimeout: 0,
    _openRequests: 0,
    status: "alive",
    roles: {
      data: true,
      ingest: true,
    },
  });
  connection.close();
});

// https://github.com/elastic/elasticsearch-js/issues/843
describe("Port handling", () => {
  test("http 80", () => {
    const connection = new Connection({
      url: new URL("http://localhost:80"),
    });

    expect(connection.buildRequestObject({}).port).toBe(undefined);
    connection.close();
  });

  test("https 443", () => {
    const connection = new Connection({
      url: new URL("https://localhost:443"),
    });

    expect(connection.buildRequestObject({}).port).toBe(undefined);
    connection.close();
  });
});

describe("Authorization header", () => {
  test("None", () => {
    const connection = new Connection({
      url: new URL("http://localhost:9200"),
    });

    expect(connection.headers).toEqual({});
    connection.close();
  });

  test("Basic", () => {
    const connection = new Connection({
      url: new URL("http://localhost:9200"),
      auth: { username: "foo", password: "bar" },
    });

    expect(connection.headers).toEqual({ authorization: "Basic Zm9vOmJhcg==" });
    connection.close();
  });
});

test("Should not add agent and ssl to the serialized connection", () => {
  const connection = new Connection({
    url: new URL("http://localhost:9200"),
  });

  expect(JSON.stringify(connection)).toBe(
    '{"url":"http://localhost:9200/","id":"http://localhost:9200/","headers":{},"deadCount":0,"resurrectTimeout":0,"_openRequests":0,"status":"alive","roles":{"data":true,"ingest":true}}',
  );
  connection.close();
});

test("Abort a request syncronously", async () => {
  expect.assertions(1);

  await withServer(
    () => {
      expect.fail("The server should not be contacted");
    },
    undefined,
    async ({ port }) => {
      const connection = new Connection({
        url: new URL(`http://localhost:${port}`),
      });
      try {
        const err = await new Promise<Error | null>((resolve) => {
          const request = connection.request({ path: "/hello", method: "GET" }, (error) => {
            resolve(error);
          });
          request.abort();
        });
        expect(err).toBeInstanceOf(RequestAbortedError);
      } finally {
        connection.close();
      }
    },
  );
});

test("Abort a request asyncronously", async () => {
  expect.assertions(1);

  await withServer(
    (_req, res) => {
      // might be called or not
      res.end("ok");
    },
    undefined,
    async ({ port }) => {
      const connection = new Connection({
        url: new URL(`http://localhost:${port}`),
      });
      try {
        const err = await new Promise<Error | null>((resolve) => {
          const request = connection.request({ path: "/hello", method: "GET" }, (error) => {
            resolve(error);
          });
          setImmediate(() => request.abort());
        });
        expect(err).toBeInstanceOf(RequestAbortedError);
      } finally {
        connection.close();
      }
    },
  );
});

test("Should correctly resolve request pathname", () => {
  expect.assertions(1);

  const connection = new Connection({
    url: new URL("http://localhost:80/test"),
  });

  expect(
    (
      connection.buildRequestObject({
        path: "hello",
      }) as { pathname?: string }
    ).pathname,
  ).toBe("/test/hello");
  connection.close();
});

test("Proxy agent (http)", () => {
  expect.assertions(1);

  const connection = new Connection({
    url: new URL("http://localhost:9200"),
    proxy: "http://localhost:8080",
  });

  expect(connection.agent).toBeInstanceOf(HttpProxyAgent);
  connection.close();
});

test("Proxy agent (https)", () => {
  expect.assertions(1);

  const connection = new Connection({
    url: new URL("https://localhost:9200"),
    proxy: "http://localhost:8080",
  });

  expect(connection.agent).toBeInstanceOf(HttpsProxyAgent);
  connection.close();
});

test("Abort with a slow body", async () => {
  expect.assertions(1);

  const connection = new Connection({
    url: new URL("https://localhost:9200"),
    proxy: "http://localhost:8080",
  });

  const slowBody = new Readable({
    read() {
      setTimeout(() => {
        this.push('{"size":1, "query":{"match_all":{}}}');
        this.push(null); // EOF
      }, 1000).unref();
    },
  });

  try {
    const err = await new Promise<Error | null>((resolve) => {
      const request = connection.request(
        {
          method: "GET",
          path: "/",
          body: slowBody,
        },
        (error) => {
          resolve(error);
        },
      );
      setImmediate(() => request.abort());
    });
    expect(err).toBeInstanceOf(RequestAbortedError);
  } finally {
    connection.close();
  }
});

test("Abort with message", async () => {
  expect.assertions(2);

  const connection = new Connection({
    url: new URL("https://localhost:9200"),
    proxy: "http://localhost:8080",
  });

  const slowBody = new Readable({
    read() {
      setTimeout(() => {
        this.push('{"size":1, "query":{"match_all":{}}}');
        this.push(null); // EOF
      }, 1000).unref();
    },
  });

  try {
    const err = await new Promise<Error | null>((resolve) => {
      const request = connection.request(
        {
          method: "GET",
          path: "/",
          body: slowBody,
        },
        (error) => {
          resolve(error);
        },
      );
      setImmediate(() => request.abort());
    });
    expect(err).toBeInstanceOf(RequestAbortedError);
    expect(err!.message).toBe("Request aborted");
  } finally {
    connection.close();
  }
});
