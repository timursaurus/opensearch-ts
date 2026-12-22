/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 */

// Assertions live in tap(), which calls expect. The vitest plugin only sees the test body.
/* oxlint-disable vitest/expect-expect */

import { debug } from "node:console";
import { URL } from "node:url";

import { v4 as uuidv4 } from "uuid";
import { expect, test } from "vitest";

// oxlint-disable-next-line import/default -- export = compiles to module.exports
import AwsSigv4Signer from "../../../../lib/aws/AwsSigv4Signer.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import AwsSigv4SignerError from "../../../../lib/aws/errors.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import Connection from "../../../../lib/Connection.js";
import { RequestAbortedError } from "../../../../lib/errors.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import buildServer from "../../../utils/buildServer.js";
import { Client, tap } from "./support.js";

test("Sign with SigV4", async () => {
  const t = tap(6);

  const mockCreds = {
    accessKeyId: uuidv4(),
    secretAccessKey: uuidv4(),
  };

  const mockRegion = "us-west-2";

  const AwsSigv4SignerOptions = {
    getCredentials: () =>
      new Promise((resolve) => {
        setTimeout(() => resolve(mockCreds), 100);
      }),
    region: mockRegion,
  };

  const auth = AwsSigv4Signer(AwsSigv4SignerOptions);

  const connection = new Connection({
    url: new URL("https://localhost:9200"),
  });

  const request = connection.buildRequestObject({
    path: "/hello",
    method: "GET",
    headers: {
      "X-Custom-Test": true,
    },
  });

  const signedRequest = auth.buildSignedRequestObject(request);
  const headers = signedRequest.headers as Record<string, string>;
  t.hasProp(headers, "X-Amz-Date");
  t.hasProp(headers, "Authorization");
  t.same(
    headers["x-amz-content-sha256"],
    "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
  );
  t.same(signedRequest.service, "es");

  const authHeader = headers["Authorization"];
  const signedHeadersMatch = authHeader.match(/SignedHeaders=([^,]+)/);
  t.ok(signedHeadersMatch);
  t.ok(signedHeadersMatch?.[1]?.includes("x-amz-content-sha256"));
  await t.promise;
});

test("Sign with SigV4 failure (with empty region)", () => {
  const mockCreds = {
    accessKeyId: uuidv4(),
    secretAccessKey: uuidv4(),
  };

  const mockRegions = [{ region: undefined }, { region: null }, { region: "" }, {}];

  const AwsSigv4SignerOptions = {
    getCredentials: () =>
      new Promise((resolve) => {
        setTimeout(() => resolve(mockCreds), 100);
      }),
  };

  for (const region of mockRegions) {
    let thrown: unknown;
    try {
      AwsSigv4Signer(Object.assign({}, AwsSigv4SignerOptions, region));
    } catch (err) {
      thrown = err;
    }
    expect(thrown).toBeInstanceOf(AwsSigv4SignerError);
    expect((thrown as Error).message).toBe("Region cannot be empty");
  }
});

test("Sign with SigV4 and provided service", async () => {
  const t = tap(1);

  const mockCreds = {
    accessKeyId: uuidv4(),
    secretAccessKey: uuidv4(),
  };

  const mockRegion = "us-west-2";
  const mockService = "foo";

  const AwsSigv4SignerOptions = {
    getCredentials: () =>
      new Promise((resolve) => {
        setTimeout(() => resolve(mockCreds), 100);
      }),
    region: mockRegion,
    service: mockService,
  };

  const auth = AwsSigv4Signer(AwsSigv4SignerOptions);

  const connection = new Connection({
    url: new URL("https://localhost:9200"),
  });

  const request = connection.buildRequestObject({
    path: "/hello",
    method: "GET",
  });

  const signedRequest = auth.buildSignedRequestObject(request);
  t.same(signedRequest.service, mockService);
  await t.promise;
});

test("Sign with SigV4 preserves user-provided host header", async () => {
  const t = tap(1);

  const mockCreds = {
    accessKeyId: uuidv4(),
    secretAccessKey: uuidv4(),
  };

  const mockRegion = "us-west-2";

  const AwsSigv4SignerOptions = {
    getCredentials: () =>
      new Promise((resolve) => {
        setTimeout(() => resolve(mockCreds), 100);
      }),
    region: mockRegion,
  };

  const auth = AwsSigv4Signer(AwsSigv4SignerOptions);

  const connection = new Connection({
    url: new URL("https://localhost:9200"),
  });

  const customHost = "custom.example.com";

  const request = connection.buildRequestObject({
    path: "/hello",
    method: "GET",
    headers: {
      host: customHost,
    },
  });

  const signedRequest = auth.buildSignedRequestObject(request);
  t.same(signedRequest.headers?.host, customHost);
  await t.promise;
});

test("Sign with SigV4 using default getCredentials provider", async () => {
  const t = tap(2);

  function handler(_req: unknown, res: import("node:http").ServerResponse) {
    res.setHeader("Content-Type", "application/json;utf=8");
    res.end(JSON.stringify({ hello: "world" }));
  }

  buildServer(handler, ({ port }, server) => {
    const mockRegion = "us-east-1";

    const AwsSigv4SignerOptions = {
      region: mockRegion,
    };
    const client = new Client({
      ...AwsSigv4Signer(AwsSigv4SignerOptions),
      node: `http://localhost:${port}`,
    });

    client
      .search({
        index: "test",
        q: "foo:bar",
      })
      .then(() => {
        t.fail("Should fail");
      })
      .catch((err: unknown) => {
        t.ok(err instanceof AwsSigv4SignerError);
        t.same(
          (err as Error).message,
          "Unable to find a valid AWS SDK, please provide a valid getCredentials function to AwsSigv4Signer options.",
        );
      })
      .finally(() => {
        server.stop();
      });
  });
  await t.promise;
});

test("Basic aws (promises)", async () => {
  const t = tap(4);

  function handler(_req: unknown, res: import("node:http").ServerResponse) {
    res.setHeader("Content-Type", "application/json;utf=8");
    res.end(JSON.stringify({ hello: "world" }));
  }

  buildServer(handler, ({ port }, server) => {
    const mockRegion = "us-east-1";

    let getCredentialsCalled = 0;
    const AwsSigv4SignerOptions = {
      region: mockRegion,
      getCredentials: () =>
        new Promise((resolve) => {
          setTimeout(() => {
            getCredentialsCalled++;
            resolve({
              accessKeyId: uuidv4(),
              secretAccessKey: uuidv4(),
              expired: false,
              expireTime: new Date(Date.now() + 1000 * 60 * 60),
            });
          }, 100);
        }),
    };
    const client = new Client({
      ...AwsSigv4Signer(AwsSigv4SignerOptions),
      node: `http://localhost:${port}`,
    });

    client
      .search({
        index: "test",
        q: "foo:bar",
      })
      .then(({ body }) => {
        t.same(body, { hello: "world" });
        t.same(getCredentialsCalled, 1);
        client
          .search({
            index: "test",
            q: "foo:bar",
          })
          .then(({ body }) => {
            t.same(body, { hello: "world" });
            t.same(getCredentialsCalled, 1);

            server.stop();
          })
          .catch(t.fail);
      })
      .catch(t.fail);
  });
  await t.promise;
});

test("Basic with expired token (promises)", async () => {
  const t = tap(4);

  function handler(_req: unknown, res: import("node:http").ServerResponse) {
    res.setHeader("Content-Type", "application/json;utf=8");
    res.end(JSON.stringify({ hello: "world" }));
  }

  buildServer(handler, ({ port }, server) => {
    const mockRegion = "us-east-1";

    let getCredentialsCalled = 0;
    const getCredentials = () =>
      new Promise((resolve) => {
        setTimeout(() => {
          getCredentialsCalled++;
          resolve({
            accessKeyId: uuidv4(),
            secretAccessKey: uuidv4(),
            expired: true,
            expireTime: new Date(Date.now() - 1000),
          });
        }, 100);
      });

    const AwsSigv4SignerOptions = {
      getCredentials: getCredentials,
      region: mockRegion,
    };

    const auth = AwsSigv4Signer(AwsSigv4SignerOptions);

    const client = new Client({
      ...auth,
      node: `http://localhost:${port}`,
    });

    client
      .search({
        index: "test",
        q: "foo:bar",
      })
      .then(({ body }) => {
        t.same(body, { hello: "world" });
        t.same(getCredentialsCalled, 1);
        client
          .search({
            index: "test",
            q: "foo:bar",
          })
          .then(({ body }) => {
            t.same(body, { hello: "world" });
            t.same(getCredentialsCalled, 2);

            server.stop();
          })
          .catch(t.fail);
      })
      .catch(t.fail);
  });
  await t.promise;
});

test("Basic with expired token and credentials sdk refresh (promises)", async () => {
  const t = tap(6);

  function handler(_req: unknown, res: import("node:http").ServerResponse) {
    res.setHeader("Content-Type", "application/json;utf=8");
    res.end(JSON.stringify({ hello: "world" }));
  }

  buildServer(handler, ({ port }, server) => {
    const mockRegion = "us-east-1";

    let getCredentialsCalled = 0;
    let refreshPromiseCalled = 0;
    const getCredentials = () =>
      new Promise((resolve) => {
        setTimeout(() => {
          getCredentialsCalled++;
          resolve({
            accessKeyId: uuidv4(),
            secretAccessKey: uuidv4(),
            needsRefresh: () => true,
            refreshPromise: () =>
              new Promise((resolve) => {
                refreshPromiseCalled++;
                resolve({
                  accessKeyId: uuidv4(),
                  secretAccessKey: uuidv4(),
                  expired: false,
                });
              }),
          });
        }, 100);
      });

    const AwsSigv4SignerOptions = {
      getCredentials: getCredentials,
      region: mockRegion,
    };

    const auth = AwsSigv4Signer(AwsSigv4SignerOptions);

    const client = new Client({
      ...auth,
      node: `http://localhost:${port}`,
    });

    client
      .search({
        index: "test",
        q: "foo:bar",
      })
      .then(({ body }) => {
        t.same(body, { hello: "world" });
        t.same(getCredentialsCalled, 1);
        t.same(refreshPromiseCalled, 0);
        client
          .search({
            index: "test",
            q: "foo:bar",
          })
          .then(({ body }) => {
            t.same(body, { hello: "world" });
            t.same(getCredentialsCalled, 1);
            t.same(refreshPromiseCalled, 1);

            server.stop();
          })
          .catch(t.fail);
      })
      .catch(t.fail);
  });
  await t.promise;
});

test("Basic aws (callback)", async () => {
  const t = tap(6);

  function handler(_req: unknown, res: import("node:http").ServerResponse) {
    res.setHeader("Content-Type", "application/json;utf=8");
    res.end(JSON.stringify({ hello: "world" }));
  }

  buildServer(handler, ({ port }, server) => {
    const mockRegion = "us-east-1";

    let getCredentialsCalled = 0;
    const AwsSigv4SignerOptions = {
      region: mockRegion,
      getCredentials: () =>
        new Promise((resolve) => {
          setTimeout(() => {
            getCredentialsCalled++;
            resolve({
              accessKeyId: uuidv4(),
              secretAccessKey: uuidv4(),
              expiration: new Date(Date.now() + 1000 * 60 * 60),
            });
          }, 100);
        }),
    };
    const client = new Client({
      ...AwsSigv4Signer(AwsSigv4SignerOptions),
      node: `http://localhost:${port}`,
    });

    client.search(
      {
        index: "test",
        q: "foo:bar",
      },
      (err, { body }) => {
        t.error(err);
        t.same(body, { hello: "world" });
        t.same(getCredentialsCalled, 1);
        client.search(
          {
            index: "test",
            q: "foo:bar",
          },
          (err, { body }) => {
            t.error(err);
            t.same(body, { hello: "world" });
            t.same(getCredentialsCalled, 1);
            server.stop();
          },
        );
      },
    );
  });
  await t.promise;
});

test("Basic aws failure to refresh credentials", async () => {
  const t = tap(4);

  function handler(_req: unknown, res: import("node:http").ServerResponse) {
    res.setHeader("Content-Type", "application/json;utf=8");
    res.end(JSON.stringify({ hello: "world" }));
  }

  buildServer(handler, ({ port }, server) => {
    const mockRegion = "us-east-1";

    let getCredentialsCalled = 0;
    const AwsSigv4SignerOptions = {
      region: mockRegion,
      getCredentials: () =>
        new Promise((resolve, reject) => {
          setTimeout(() => {
            getCredentialsCalled++;
            if (getCredentialsCalled === 1) {
              resolve({
                accessKeyId: uuidv4(),
                secretAccessKey: uuidv4(),
                expireTime: new Date(Date.now() - 1000 * 60 * 60),
              });
            } else {
              reject(new Error("Failed to refresh credentials"));
            }
          }, 100);
        }),
    };
    const client = new Client({
      ...AwsSigv4Signer(AwsSigv4SignerOptions),
      node: `http://localhost:${port}`,
    });

    client
      .search({
        index: "test",
        q: "foo:bar",
      })
      .then(({ body }) => {
        t.same(body, { hello: "world" });
        t.same(getCredentialsCalled, 1);
        client
          .search({
            index: "test",
            q: "foo:bar",
          })
          .then(() => {
            t.same(getCredentialsCalled, 2);
            t.fail("Should fail");
          })
          .catch((err: unknown) => {
            t.ok(err);
            t.same(getCredentialsCalled, 2);
          })
          .finally(() => {
            server.stop();
          });
      })
      .catch(t.fail);
  });
  await t.promise;
});

test("Basic aws sdk v3 when token expires earlier than `requestTimeout` ms in the future.", async () => {
  const t = tap(4);

  function handler(_req: unknown, res: import("node:http").ServerResponse) {
    res.setHeader("Content-Type", "application/json;utf=8");
    res.end(JSON.stringify({ hello: "world" }));
  }

  buildServer(handler, ({ port }, server) => {
    const mockRegion = "us-east-1";

    let getCredentialsCalled = 0;

    const AwsSigv4SignerOptions = {
      getCredentials: () =>
        new Promise((resolve) => {
          setTimeout(() => {
            getCredentialsCalled++;
            resolve({
              accessKeyId: uuidv4(),
              secretAccessKey: uuidv4(),
              expiration: new Date(Date.now() + 1000 * 25),
            });
          }, 100);
        }),
      region: mockRegion,
    };

    const auth = AwsSigv4Signer(AwsSigv4SignerOptions);

    const client = new Client({
      ...auth,
      node: `http://localhost:${port}`,
      requestTimeout: 1000 * 30,
    });

    client
      .search({
        index: "test",
        q: "foo:bar",
      })
      .then(({ body }) => {
        t.same(body, { hello: "world" });
        t.same(getCredentialsCalled, 1);
        client
          .search({
            index: "test",
            q: "foo:bar",
          })
          .then(({ body }) => {
            t.same(body, { hello: "world" });
            t.same(getCredentialsCalled, 2);

            server.stop();
          })
          .catch(t.fail);
      })
      .catch(t.fail);
  });
  await t.promise;
});

test("Basic aws sdk v3 when token expires later than `requestTimeout` ms in the future.", async () => {
  const t = tap(4);

  function handler(_req: unknown, res: import("node:http").ServerResponse) {
    res.setHeader("Content-Type", "application/json;utf=8");
    res.end(JSON.stringify({ hello: "world" }));
  }

  buildServer(handler, ({ port }, server) => {
    const mockRegion = "us-east-1";

    let getCredentialsCalled = 0;

    const AwsSigv4SignerOptions = {
      getCredentials: () =>
        new Promise((resolve) => {
          setTimeout(() => {
            getCredentialsCalled++;
            resolve({
              accessKeyId: uuidv4(),
              secretAccessKey: uuidv4(),
              expiration: new Date(Date.now() + 1000 * 45),
            });
          }, 100);
        }),
      region: mockRegion,
    };

    const auth = AwsSigv4Signer(AwsSigv4SignerOptions);

    const client = new Client({
      ...auth,
      node: `http://localhost:${port}`,
      requestTimeout: 1000 * 30,
    });

    client
      .search({
        index: "test",
        q: "foo:bar",
      })
      .then(({ body }) => {
        t.same(body, { hello: "world" });
        t.same(getCredentialsCalled, 1);
        client
          .search({
            index: "test",
            q: "foo:bar",
          })
          .then(({ body }) => {
            t.same(body, { hello: "world" });
            t.same(getCredentialsCalled, 1);

            server.stop();
          })
          .catch(t.fail);
      })
      .catch(t.fail);
  });
  await t.promise;
});

test("Should create child client", async () => {
  const t = tap(8);
  const childClientCred = {
    auth: {
      credentials: {
        accessKeyId: "foo",
        secretAccessKey: "bar",
        sessionToken: "foobar",
      },
      region: "eu-west-1",
      service: "es",
    },
  };
  const childClientCred2 = {
    auth: {
      credentials: {
        accessKeyId: "foo2",
        secretAccessKey: "bar2",
        sessionToken: "foobar2",
      },
      region: "eu-west-2",
      service: "es-2",
    },
  };
  let count = 0;
  function handler(_req: unknown, res: import("node:http").ServerResponse) {
    res.setHeader("Content-Type", "application/json;utf=8");
    res.end(JSON.stringify({ hello: "world" }));
  }

  buildServer(handler, ({ port }, server) => {
    const mockRegion = "us-east-1";

    let getCredentialsCalled = 0;
    const getCredentials = () =>
      new Promise((resolve) => {
        setTimeout(() => {
          getCredentialsCalled++;
          resolve({
            accessKeyId: uuidv4(),
            secretAccessKey: uuidv4(),
            sessionToken: uuidv4(),
          });
        }, 100);
      });

    const AwsSigv4SignerOptions = {
      getCredentials: getCredentials,
      region: mockRegion,
    };

    const auth = AwsSigv4Signer(AwsSigv4SignerOptions);

    const client = new Client({
      ...auth,
      node: `http://localhost:${port}`,
    });
    const child = client.child(childClientCred);
    const child2 = client.child(childClientCred2);

    client
      .search({
        index: "test",
        q: "foo:bar",
      })
      .then(({ body }) => {
        t.same(body, { hello: "world" });
        t.same(getCredentialsCalled, 1);
        child
          .search({
            index: "test",
            q: "foo:bar",
          })
          .then(({ body }) => {
            t.same(body, { hello: "world" });
            t.same(getCredentialsCalled, 1);
            child2
              .search({
                index: "test",
                q: "foo:bar",
              })
              .then(() => {
                server.stop();
              })
              .catch(t.fail);
          })
          .catch(t.fail);
      })
      .catch(t.fail);

    child.on("request", (_err, { meta }) => {
      debug("Count", count);
      // 3.10.0 adds `auth` to the request params at runtime; its types do not declare it.
      const sentAuth = (meta.request.params as { auth?: unknown }).auth;
      if (count === 0) {
        t.equal(JSON.stringify(sentAuth), undefined);
      } else if (count === 1) {
        t.equal(JSON.stringify(sentAuth), JSON.stringify(childClientCred.auth));
      } else if (count === 2) {
        t.equal(JSON.stringify(sentAuth), JSON.stringify(childClientCred2.auth));
      }
      count++;
    });
    t.notSame(child.transport._auth, child2.transport._auth);
  });
  await t.promise;
});

test("pre-request abort (promises)", async () => {
  const t = tap(1);

  function handler() {
    t.fail("Request should have been aborted");
  }

  buildServer(handler, ({ port }, server) => {
    const mockCreds = {
      accessKeyId: uuidv4(),
      secretAccessKey: uuidv4(),
    };

    const AwsSigv4SignerOptions = {
      region: "us-east-1",
      getCredentials: () =>
        new Promise((resolve) => {
          setTimeout(() => resolve(mockCreds), 100);
        }),
    };

    const client = new Client({
      ...AwsSigv4Signer(AwsSigv4SignerOptions),
      node: `http://localhost:${port}`,
    });

    const promise = client.search({
      index: "test",
      q: "foo:bar",
    });

    promise
      .then(() => {
        t.fail("Should fail");
      })
      .catch((err: unknown) => {
        t.ok(err instanceof RequestAbortedError);
      })
      .finally(() => {
        server.stop();
      });

    promise.abort();
  });
  await t.promise;
});

test("pre-request abort (callback)", async () => {
  const t = tap(1);

  function handler() {
    t.fail("Request should have been aborted");
  }

  buildServer(handler, ({ port }, server) => {
    const mockCreds = {
      accessKeyId: uuidv4(),
      secretAccessKey: uuidv4(),
    };

    const AwsSigv4SignerOptions = {
      region: "us-east-1",
      getCredentials: () =>
        new Promise((resolve) => {
          setTimeout(() => resolve(mockCreds), 100);
        }),
    };

    const client = new Client({
      ...AwsSigv4Signer(AwsSigv4SignerOptions),
      node: `http://localhost:${port}`,
    });

    const cb = client.search(
      {
        index: "test",
        q: "foo:bar",
      },
      (err) => {
        t.ok(err instanceof RequestAbortedError);
        server.stop();
      },
    );

    cb.abort();
  });
  await t.promise;
});

test("in-flight abort", async () => {
  const t = tap(4);

  let handlerStartFn: (() => void) | null = null;
  const handleStart = new Promise<void>((resolve) => {
    handlerStartFn = resolve;
  });

  function handler(req: import("node:http").IncomingMessage) {
    t.ok(req);
    req.on("close", () => {
      t.ok(true);
    });
    handlerStartFn!();
  }

  buildServer(handler, ({ port }, server) => {
    const mockCreds = {
      accessKeyId: uuidv4(),
      secretAccessKey: uuidv4(),
    };

    const AwsSigv4SignerOptions = {
      region: "us-east-1",
      getCredentials: () =>
        new Promise((resolve) => {
          setTimeout(() => resolve(mockCreds), 100);
        }),
    };

    const client = new Client({
      ...AwsSigv4Signer(AwsSigv4SignerOptions),
      node: `http://localhost:${port}`,
    });

    const promise = client.search({
      index: "test",
      q: "foo:bar",
    });

    promise
      .then(() => {
        t.fail("Should fail");
      })
      .catch((err: unknown) => {
        t.ok(err instanceof RequestAbortedError);
      })
      .finally(() => {
        server.stop();
      });

    handleStart.then(() => {
      t.ok(true);
      promise.abort();
    });
  });
  await t.promise;
});
