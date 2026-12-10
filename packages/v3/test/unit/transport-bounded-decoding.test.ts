/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 */

"use strict";

import type { IncomingMessage } from "node:http";
import { gzipSync } from "node:zlib";

import intoStream from "into-stream";
import { expect, test } from "vitest";

// oxlint-disable-next-line import/default -- export = compiles to module.exports
import Connection from "../../lib/Connection.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import ConnectionPool from "../../lib/pool/ConnectionPool.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import Serializer from "../../lib/Serializer.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import Transport from "../../lib/Transport.js";

// Client is phase 4. info() is transport.request({ method: 'GET', path: '/' }).
function clientInfo(
  ConnectionClass: typeof Connection,
  memoryCircuitBreaker?: { enabled: boolean; maxPercentage: number },
) {
  const pool = new ConnectionPool({ Connection: ConnectionClass });
  pool.addConnection("http://localhost:9200");
  const transport = new Transport({
    emit: () => {},
    connectionPool: pool,
    serializer: new Serializer(),
    maxRetries: 3,
    requestTimeout: 30000,
    sniffInterval: false,
    sniffOnStart: false,
    memoryCircuitBreaker,
  });
  return (
    callback: (err: Error | null, result: { body: unknown; meta: { attempts: number } }) => void,
  ) => {
    transport.request({ method: "GET", path: "/" }, callback);
  };
}

// Regression: a compressed response with no content-length (as on chunked
// gzip responses) must not be decoded without bound. Before the fix the size
// guards sat behind `if (content-length !== undefined)`, so none ran, the
// body was inflated with no limit, and payload.toString() threw an uncaught
// ERR_STRING_TOO_LONG that terminated the process. The decoded output is now
// capped, so an oversized body surfaces as a normal, catchable error.
test("Compressed response with no content-length is bounded, not crashing", async () => {
  expect.assertions(3);

  // A small, valid gzip body that decodes to far more than the cap below.
  const body = gzipSync(Buffer.alloc(4096, 0x61));

  class MockConnection extends Connection {
    request(
      _params: Connection.RequestOptions,
      callback: (err: Error | null, response: IncomingMessage | null) => void,
    ) {
      const stream = intoStream(body) as IncomingMessage;
      stream.statusCode = 200;
      stream.headers = {
        "content-type": "application/json;utf=8",
        "content-encoding": "gzip",
        // deliberately no content-length, as on a chunked gzip response
        connection: "keep-alive",
        date: new Date().toISOString(),
      };
      process.nextTick(callback, null, stream);
      return { abort() {} } as never;
    }
  }

  const info = clientInfo(MockConnection, { enabled: true, maxPercentage: 0.000001 });

  await new Promise<void>((resolve, reject) => {
    info((err, result) => {
      try {
        // The process reaching this callback at all is the regression check:
        // the overflow is reported, not thrown uncaught.
        expect(err instanceof Error).toBeTruthy();
        expect(result && result.body).toBeFalsy();
        expect(result.meta.attempts).toBe(0);
        resolve();
      } catch (error) {
        reject(error);
      }
    });
  });
});

// A normal compressed response with no content-length must still work; the
// byte-counting and output cap added for the fix must not break the happy path.
test("Compressed response with no content-length still deserializes", async () => {
  expect.assertions(2);

  const body = gzipSync(JSON.stringify({ hello: "world" }));

  class MockConnection extends Connection {
    request(
      _params: Connection.RequestOptions,
      callback: (err: Error | null, response: IncomingMessage | null) => void,
    ) {
      const stream = intoStream(body) as IncomingMessage;
      stream.statusCode = 200;
      stream.headers = {
        "content-type": "application/json;utf=8",
        "content-encoding": "gzip",
        // no content-length, as on a chunked response
        connection: "keep-alive",
        date: new Date().toISOString(),
      };
      process.nextTick(callback, null, stream);
      return { abort() {} } as never;
    }
  }

  const info = clientInfo(MockConnection);
  await new Promise<void>((resolve, reject) => {
    info((err, { body: payload }) => {
      try {
        expect(err).toBeFalsy();
        expect(payload).toEqual({ hello: "world" });
        resolve();
      } catch (error) {
        reject(error);
      }
    });
  });
});

// Regression: an uncompressed response with no content-length must also be
// bounded. The accumulated string is checked against the decoded-size limit,
// which the memory circuit breaker tightens, so an oversized body is reported
// rather than accumulated without bound.
test("Uncompressed response with no content-length is bounded", async () => {
  expect.assertions(2);

  class MockConnection extends Connection {
    request(
      _params: Connection.RequestOptions,
      callback: (err: Error | null, response: IncomingMessage | null) => void,
    ) {
      const stream = intoStream(
        JSON.stringify({ hello: "world", padding: "x".repeat(1024) }),
      ) as IncomingMessage;
      stream.statusCode = 200;
      stream.headers = {
        "content-type": "application/json;utf=8",
        // no content-length, as on a chunked response
        connection: "keep-alive",
        date: new Date().toISOString(),
      };
      process.nextTick(callback, null, stream);
      return { abort() {} } as never;
    }
  }

  const info = clientInfo(MockConnection, { enabled: true, maxPercentage: 0.000001 });

  await new Promise<void>((resolve, reject) => {
    info((err, result) => {
      try {
        expect(err instanceof Error).toBeTruthy();
        expect(result.meta.attempts).toBe(0);
        resolve();
      } catch (error) {
        reject(error);
      }
    });
  });
});

// An uncompressed response with no content-length must still work; the string
// byte-counting added for the fix must not break the happy path.
test("Uncompressed response with no content-length still deserializes", async () => {
  expect.assertions(2);

  class MockConnection extends Connection {
    request(
      _params: Connection.RequestOptions,
      callback: (err: Error | null, response: IncomingMessage | null) => void,
    ) {
      const stream = intoStream(JSON.stringify({ hello: "world" })) as IncomingMessage;
      stream.statusCode = 200;
      stream.headers = {
        "content-type": "application/json;utf=8",
        // no content-length
        connection: "keep-alive",
        date: new Date().toISOString(),
      };
      process.nextTick(callback, null, stream);
      return { abort() {} } as never;
    }
  }

  const info = clientInfo(MockConnection);
  await new Promise<void>((resolve, reject) => {
    info((err, { body }) => {
      try {
        expect(err).toBeFalsy();
        expect(body).toEqual({ hello: "world" });
        resolve();
      } catch (error) {
        reject(error);
      }
    });
  });
});
