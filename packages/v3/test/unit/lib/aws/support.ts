/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 */

import { expect } from "vitest";

// oxlint-disable-next-line import/default -- export = compiles to module.exports
import clientMod from "../../../../lib/Client.js";

const BaseClient = clientMod.Client;

function skipCompatibleCheck(client: { transport: object }) {
  const tSymbol = Object.getOwnPropertySymbols(client.transport).filter(
    (symbol) => symbol.description === "compatible check",
  )[0];
  (client.transport as Record<symbol, unknown>)[tSymbol!] = 2;
}

// Upstream test utils skip the product check so the mock server only sees search.
export class Client extends BaseClient {
  constructor(opts: any) {
    super(opts);
    skipCompatibleCheck(this);
  }
}

export function tap(planned: number) {
  expect.assertions(planned);
  let remaining = planned;
  let resolve!: () => void;
  let reject!: (err: unknown) => void;
  const promise = new Promise<void>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  function hit() {
    remaining -= 1;
    if (remaining <= 0) resolve();
  }
  function check(fn: () => void) {
    try {
      fn();
      hit();
    } catch (err) {
      reject(err);
      throw err;
    }
  }
  return {
    promise,
    error(err: unknown) {
      check(() => expect(err).toBeFalsy());
    },
    same(actual: unknown, expected: unknown) {
      check(() => expect(actual).toEqual(expected));
    },
    equal(actual: unknown, expected: unknown) {
      check(() => expect(actual).toBe(expected));
    },
    ok(value: unknown) {
      check(() => expect(value).toBeTruthy());
    },
    hasProp(obj: object, prop: string) {
      check(() => expect(obj).toHaveProperty(prop));
    },
    notSame(actual: unknown, expected: unknown) {
      check(() => expect(actual).not.toEqual(expected));
    },
    fail(message?: unknown): never {
      const err =
        message instanceof Error ? message : new Error(message == null ? "fail" : String(message));
      reject(err);
      throw err;
    },
  };
}
