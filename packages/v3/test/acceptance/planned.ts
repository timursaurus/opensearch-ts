import FakeTimers from "@sinonjs/fake-timers";
import { expect, onTestFinished } from "vitest";

function tapMatch(actual: unknown, expected: unknown) {
  if (expected instanceof RegExp) {
    expect(actual).toMatch(expected);
    return;
  }
  if (typeof expected === "string" && typeof actual === "string") {
    expect(actual.includes(expected)).toBe(true);
    return;
  }
  if (
    expected != null &&
    actual != null &&
    typeof expected === "object" &&
    typeof actual === "object"
  ) {
    expect(actual).toMatchObject(expected as Record<string, unknown>);
    return;
  }
  expect(actual).toEqual(expected);
}

// t.plan(n). The returned promise resolves once n assertions have passed.
export function planned(count: number) {
  expect.assertions(count);
  let remaining = count;
  let settled = false;
  let resolve: () => void;
  let reject: (err: unknown) => void;
  const done = new Promise<void>((res, rej) => {
    resolve = res;
    reject = rej;
  });

  function check(fn: () => void) {
    try {
      fn();
      remaining -= 1;
      if (!settled && remaining <= 0) {
        settled = true;
        resolve();
      }
    } catch (err) {
      if (!settled) {
        settled = true;
        reject(err);
      }
    }
  }

  return {
    done,
    error(err: unknown) {
      check(() => expect(err).toBeFalsy());
    },
    equal(actual: unknown, expectedValue: unknown) {
      check(() => expect(actual).toBe(expectedValue));
    },
    same(actual: unknown, expectedValue: unknown) {
      check(() => expect(actual).toEqual(expectedValue));
    },
    ok(value: unknown) {
      check(() => expect(value).toBeTruthy());
    },
    notOk(value: unknown) {
      check(() => expect(value).toBeFalsy());
    },
    match(actual: unknown, expectedValue: unknown) {
      check(() => tapMatch(actual, expectedValue));
    },
    type(value: unknown, typeName: string) {
      check(() => expect(typeof value).toBe(typeName));
    },
    pass() {
      check(() => expect(true).toBe(true));
    },
    fail(message: string) {
      check(() => expect.fail(message));
    },
  };
}

// @sinonjs/fake-timers, Date only, matching the upstream acceptance tests.
export function useDateClock() {
  const clock = FakeTimers.install({ toFake: ["Date"] });
  let closed = false;
  const uninstall = () => {
    if (closed) return;
    closed = true;
    clock.uninstall();
  };
  onTestFinished(uninstall);
  return {
    tick(ms: number) {
      clock.tick(ms);
    },
    uninstall,
  };
}
