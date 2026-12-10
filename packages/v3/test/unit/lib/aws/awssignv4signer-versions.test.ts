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

import { test } from "vitest";

// oxlint-disable-next-line import/default -- export = compiles to module.exports
import AwsSigv4Signer from "../../../../lib/aws/AwsSigv4Signer.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import AwsSigv4SignerV3 from "../../../../lib/aws/AwsSigv4Signer-sdk-v3.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import AwsSigv4SignerError from "../../../../lib/aws/errors.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import buildServer from "../../../utils/buildServer.js";
import { Client, tap } from "./support.js";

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

test("Sign with SigV4 using default getCredentials provider aws sdk v3", async () => {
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
      ...AwsSigv4SignerV3(AwsSigv4SignerOptions),
      node: `http://localhost:${port}`,
    });

    client
      .search({
        index: "test",
        q: "foo:bar",
      })
      .catch((err: unknown) => {
        t.ok(err instanceof AwsSigv4SignerError);
        t.same(
          (err as Error).message,
          "Missing '@aws-sdk/credential-provider-node' module. Install it as a dependency.",
        );
      })
      .finally(() => {
        server.stop();
      });
  });
  await t.promise;
});
