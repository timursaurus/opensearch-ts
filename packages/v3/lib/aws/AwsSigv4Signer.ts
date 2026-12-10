/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 */

// oxlint-disable-next-line typescript/triple-slash-reference -- ambient optional peers; test tsconfig does not include lib
/// <reference path="./optional-modules.d.ts" />

"use strict";

// oxlint-disable-next-line import/default -- export = compiles to module.exports
import AwsSigv4SignerError from "./errors.js";
import { giveAwsCredentialProviderLoader, giveAwsV4Signer } from "./shared.js";

const getAwsSDKCredentialsProvider = async () => {
  // First try V3
  try {
    const awsV3 = await import("@aws-sdk/credential-provider-node");
    if (typeof awsV3.defaultProvider === "function") {
      return awsV3.defaultProvider();
    }
  } catch {
    // Ignore
  }
  try {
    const awsV2 = await import("aws-sdk");
    if (awsV2.default && typeof awsV2.default.config.getCredentials === "function") {
      return () =>
        new Promise((resolve, reject) => {
          awsV2.default.config.getCredentials((err, credentials) => {
            if (err) {
              reject(err);
            } else {
              resolve(credentials);
            }
          });
        });
    }
  } catch {
    // Ignore
  }

  throw new AwsSigv4SignerError(
    "Unable to find a valid AWS SDK, please provide a valid getCredentials function to AwsSigv4Signer options.",
  );
};

const AwsSigv4Signer = giveAwsV4Signer(
  giveAwsCredentialProviderLoader(getAwsSDKCredentialsProvider),
);

export = AwsSigv4Signer;
