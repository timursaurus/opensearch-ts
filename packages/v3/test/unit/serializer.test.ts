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

import { stringify } from "node:querystring";
import { expect, test } from "vitest";
import { DeserializationError, SerializationError } from "../../lib/errors.js";
// oxlint-disable-next-line import/default -- runtime is `export = Serializer`
import Serializer from "../../lib/Serializer.js";

test("Basic", () => {
  expect.assertions(2);
  const s = new Serializer();
  const obj = { hello: "world" };
  const json = JSON.stringify(obj);
  expect(s.serialize(obj)).toBe(json);
  expect(s.deserialize(json)).toEqual(obj);
});

test("Long numerals enabled", () => {
  expect.assertions(3);
  const s = new Serializer({ enableLongNumeralSupport: true });
  const longPositive = BigInt(Number.MAX_SAFE_INTEGER) * 2n; // eslint-disable-line no-undef
  const longNegative = BigInt(Number.MIN_SAFE_INTEGER) * 2n; // eslint-disable-line no-undef
  const json =
    `{` +
    // The space before and after the values, and the lack of spaces before comma are intentional
    `"\\":${longPositive}": "[ ${longNegative.toString()}, ${longPositive.toString()} ]", ` +
    `"positive": ${longPositive.toString()}, ` +
    `"array": [ ${longNegative.toString()}, ${longPositive.toString()} ], ` +
    `"negative": ${longNegative.toString()},` +
    `"false-positive-1": "෴${longNegative.toString()}", ` +
    `"false-positive-2": "[ ߷${longPositive.toString()} ]", ` +
    `"false-positive-3": "\\": ֍${longPositive.toString()}\\"", ` +
    `"false-positive-4": "෴߷֍${longPositive.toString()}", ` +
    `"hardcoded": 102931203123987` +
    `}`;
  const obj = s.deserialize(json);
  const res = s.serialize(obj);
  expect(obj).toEqual({
    hardcoded: 102931203123987,
    "false-positive-4": `෴߷֍${longPositive.toString()}`,
    "false-positive-3": `": ֍${longPositive.toString()}"`,
    "false-positive-2": `[ ߷${longPositive.toString()} ]`,
    "false-positive-1": `෴${longNegative.toString()}`,
    negative: longNegative,
    array: [longNegative, longPositive],
    positive: longPositive,
    ['":' + longPositive]: `[ ${longNegative.toString()}, ${longPositive.toString()} ]`,
  });
  // The space before and after the values, and the lack of spaces before comma are intentional
  expect(res.replace(/\s+/g, "")).toBe(json.replace(/\s+/g, ""));
  expect(res).toContain(`"[ ${longNegative.toString()}, ${longPositive.toString()} ]"`);
});

test("Long numerals enabled and json not includes large numbers", () => {
  expect.assertions(2);
  const s = new Serializer({ enableLongNumeralSupport: true });
  const longPositive = BigInt(Number.MAX_SAFE_INTEGER) * 2n; // eslint-disable-line no-undef
  const longNegative = BigInt(Number.MIN_SAFE_INTEGER) * 2n; // eslint-disable-line no-undef
  const json =
    `{` +
    // The space before and after the values, and the lack of spaces before comma are intentional
    `"false-positive-1": "෴${longNegative.toString()}", ` +
    `"false-positive-2": "[ ߷${longPositive.toString()} ]", ` +
    `"false-positive-3": "\\": ֍${longPositive.toString()}\\"", ` +
    `"false-positive-4": "෴߷֍${longPositive.toString()}", ` +
    `"normal-number": 2024,` +
    `"max-safe-integer": ${Number.MAX_SAFE_INTEGER},` +
    `"min-safe-integer": ${Number.MIN_SAFE_INTEGER}` +
    `}`;
  const obj = s.deserialize(json);
  const res = s.serialize(obj);
  // tap t.same uses ==, so the 3.10.0 literals `${Number.MAX_SAFE_INTEGER}` pass there.
  // The serializer returns numbers. toEqual is strict.
  expect(obj).toEqual({
    "normal-number": 2024,
    "max-safe-integer": Number.MAX_SAFE_INTEGER,
    "min-safe-integer": Number.MIN_SAFE_INTEGER,
    "false-positive-4": `෴߷֍${longPositive.toString()}`,
    "false-positive-3": `": ֍${longPositive.toString()}"`,
    "false-positive-2": `[ ߷${longPositive.toString()} ]`,
    "false-positive-1": `෴${longNegative.toString()}`,
  });
  // The space before and after the values, and the lack of spaces before comma are intentional
  expect(res.replace(/\s+/g, "")).toBe(json.replace(/\s+/g, ""));
});

test("long numerals not enabled", () => {
  expect.assertions(5);
  const s = new Serializer({ enableLongNumeralSupport: false });
  const longPositive = BigInt(Number.MAX_SAFE_INTEGER) * 3n; // eslint-disable-line no-undef
  const longNegative = BigInt(Number.MIN_SAFE_INTEGER) * 3n; // eslint-disable-line no-undef
  const json =
    `{` +
    `"positive": ${longPositive.toString()}, ` +
    `"negative": ${longNegative.toString()}` +
    `}`;
  const obj = s.deserialize(json);
  const res = s.serialize(obj);
  expect(obj.positive).not.toBe(longPositive);
  expect(obj.negative).not.toBe(longNegative);
  expect(typeof obj.positive).toBe("number");
  expect(typeof obj.negative).toBe("number");
  expect(res.replace(/\s+/g, "")).not.toBe(json.replace(/\s+/g, ""));
});

test("ndserialize", () => {
  expect.assertions(1);
  const s = new Serializer();
  const obj = [{ hello: "world" }, { winter: "is coming" }, { you_know: "for search" }];
  expect(s.ndserialize(obj)).toBe(
    JSON.stringify(obj[0]) + "\n" + JSON.stringify(obj[1]) + "\n" + JSON.stringify(obj[2]) + "\n",
  );
});

test("ndserialize (strings)", () => {
  expect.assertions(1);
  const s = new Serializer();
  const obj = [
    JSON.stringify({ hello: "world" }),
    JSON.stringify({ winter: "is coming" }),
    JSON.stringify({ you_know: "for search" }),
  ];
  expect(s.ndserialize(obj)).toBe(obj[0] + "\n" + obj[1] + "\n" + obj[2] + "\n");
});

test("qserialize", () => {
  expect.assertions(1);
  const s = new Serializer();
  const obj = {
    hello: "world",
    you_know: "for search",
  };

  expect(s.qserialize(obj)).toBe(stringify(obj));
});

test("qserialize (array)", () => {
  expect.assertions(1);
  const s = new Serializer();
  const obj = {
    hello: "world",
    arr: ["foo", "bar"],
  };

  expect(s.qserialize(obj)).toBe("hello=world&arr=foo%2Cbar");
});

test("qserialize (string)", () => {
  expect.assertions(1);
  const s = new Serializer();
  const obj = {
    hello: "world",
    you_know: "for search",
  };

  expect(s.qserialize(stringify(obj))).toBe(stringify(obj));
});

test("qserialize (key with undefined value)", () => {
  expect.assertions(1);
  const s = new Serializer();
  const obj = {
    hello: "world",
    key: undefined,
    foo: "bar",
  };

  expect(s.qserialize(obj)).toBe("hello=world&foo=bar");
});

test("SerializationError", () => {
  expect.assertions(1);
  const s = new Serializer();
  const obj: { hello: string; o?: unknown } = { hello: "world" };
  obj.o = obj;
  expect(() => s.serialize(obj)).toThrow(SerializationError);
});

test("SerializationError ndserialize", () => {
  expect.assertions(1);
  const s = new Serializer();
  expect(() => s.ndserialize({ hello: "world" } as never)).toThrow(SerializationError);
});

test("DeserializationError", () => {
  expect.assertions(1);
  const s = new Serializer();
  const json = '{"hello';
  expect(() => s.deserialize(json)).toThrow(DeserializationError);
});

test("prototype poisoning protection", () => {
  expect.assertions(2);
  const s = new Serializer();
  expect(() => s.deserialize('{"__proto__":{"foo":"bar"}}')).toThrow(DeserializationError);
  expect(() => s.deserialize('{"constructor":{"prototype":{"foo":"bar"}}}')).toThrow(
    DeserializationError,
  );
});

test("disable prototype poisoning protection", () => {
  expect.assertions(2);
  const s = new Serializer({ disablePrototypePoisoningProtection: true });
  expect(() => s.deserialize('{"__proto__":{"foo":"bar"}}')).not.toThrow();
  expect(() => s.deserialize('{"constructor":{"prototype":{"foo":"bar"}}}')).not.toThrow();
});

test("disable prototype poisoning protection only for proto", () => {
  expect.assertions(2);
  const s = new Serializer({ disablePrototypePoisoningProtection: "proto" });
  expect(() => s.deserialize('{"__proto__":{"foo":"bar"}}')).not.toThrow();
  expect(() => s.deserialize('{"constructor":{"prototype":{"foo":"bar"}}}')).toThrow(
    DeserializationError,
  );
});

test("disable prototype poisoning protection only for constructor", () => {
  expect.assertions(2);
  const s = new Serializer({ disablePrototypePoisoningProtection: "constructor" });
  expect(() => s.deserialize('{"__proto__":{"foo":"bar"}}')).toThrow(DeserializationError);
  expect(() => s.deserialize('{"constructor":{"prototype":{"foo":"bar"}}}')).not.toThrow();
});
