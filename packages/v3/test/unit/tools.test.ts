/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 */

import { expect, test } from "vitest";
import { strongPasswordRequired } from "../../lib/tools.js";

test("strongPasswordRequired", () => {
  expect.assertions(9);

  expect(() => strongPasswordRequired()).toThrow(
    "OPENSEARCH_VERSION environment variable is not set",
  );

  expect(strongPasswordRequired("latest")).toBeTruthy();
  expect(strongPasswordRequired("3.0")).toBeTruthy();
  expect(strongPasswordRequired("2.12.x")).toBeTruthy();
  expect(strongPasswordRequired("2.12.0")).toBeTruthy();

  expect(strongPasswordRequired("2.11")).toBeFalsy();
  expect(strongPasswordRequired("2.11.x")).toBeFalsy();
  expect(strongPasswordRequired("1.13.0")).toBeFalsy();
  expect(strongPasswordRequired("1.x")).toBeFalsy();
});
