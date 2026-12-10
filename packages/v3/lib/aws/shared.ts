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

import crypto from "node:crypto";

import { type Credentials, sign } from "aws4";

// oxlint-disable-next-line import/default -- export = compiles to module.exports
import Connection from "../Connection.js";
import { RequestAbortedError } from "../errors.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import Transport from "../Transport.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import AwsSigv4SignerError from "./errors.js";

const { toMs } = Transport.internals;

const noop = () => {};

// SDK v2 (needsRefresh, expired, expireTime, refreshPromise) and SDK v3 (expiration).
interface AwsRuntimeCredentials extends Credentials {
  needsRefresh?: () => boolean;
  expired?: boolean;
  expireTime?: Date;
  expiration?: Date;
  refreshPromise?: () => Promise<unknown>;
}

interface AwsV4SignerOptions {
  region?: string | null;
  service?: string;
  getCredentials?: () => Promise<AwsRuntimeCredentials>;
}

interface SignableRequest {
  service?: string;
  region?: string;
  hostname?: string;
  body?: string | Buffer;
  headers?: Record<string, any>;
  auth?: {
    credentials: {
      accessKeyId?: string;
      secretAccessKey?: string;
      sessionToken?: string;
    };
    region?: string;
    service?: string;
  };
  [key: string]: any;
}

type CredentialProvider = () => Promise<any>;

export function giveAwsCredentialProviderLoader(
  getAwsSDKCredentialsProvider: () => Promise<CredentialProvider | undefined>,
) {
  return function loadAwsCredentialProvider() {
    return new Promise((resolve, reject) => {
      getAwsSDKCredentialsProvider()
        .then((provider) => {
          provider!().then(resolve).catch(reject);
        })
        .catch((err) => {
          reject(err);
        });
    });
  };
}

export function giveAwsV4Signer(awsDefaultCredentialsProvider: () => Promise<any>): (opts?: {
  region?: string | null;
  service?: string;
  getCredentials?: () => Promise<any>;
}) => {
  Transport: typeof Transport;
  Connection: typeof Connection;
  buildSignedRequestObject(request: any): any;
} {
  return function AwsSigv4Signer(opts: AwsV4SignerOptions = {}) {
    const credentialsState: { credentials: AwsRuntimeCredentials | null } = {
      credentials: null,
    };
    if (!opts.region) {
      throw new AwsSigv4SignerError("Region cannot be empty");
    }
    if (!opts.service) {
      opts.service = "es";
    }
    if (typeof opts.getCredentials !== "function") {
      opts.getCredentials = awsDefaultCredentialsProvider;
    }

    function buildSignedRequestObject(request: SignableRequest = {}) {
      request.service = opts.service;
      request.region = opts.region || undefined;
      request.headers = request.headers || {};
      request.headers["host"] = request.headers["host"] || request.hostname;

      if (request["auth"]) {
        const awssigv4Cred = request["auth"];
        credentialsState.credentials = {
          accessKeyId: awssigv4Cred.credentials.accessKeyId,
          secretAccessKey: awssigv4Cred.credentials.secretAccessKey,
          sessionToken: awssigv4Cred.credentials.sessionToken,
        };
        request.region = awssigv4Cred.region;
        request.service = awssigv4Cred.service;
        delete request["auth"];
      }

      request.headers["x-amz-content-sha256"] = crypto
        .createHash("sha256")
        .update((request.body || "") as string, "utf8")
        .digest("hex");
      const signed = sign(
        request as Parameters<typeof sign>[0],
        credentialsState.credentials ?? undefined,
      );
      return signed;
    }

    class AwsSigv4SignerConnection extends Connection {
      buildRequestObject(params: any) {
        const request = super.buildRequestObject(params);
        return buildSignedRequestObject(request as SignableRequest) as typeof request;
      }
    }

    class AwsSigv4SignerTransport extends Transport {
      request(params: any, options: any = {}, callback: any = undefined): any {
        // options is optional so if options is a function, it's the callback.
        if (typeof options === "function") {
          callback = options;
          options = {};
        }

        const currentCredentials = credentialsState.credentials;
        /**
         * For AWS SDK V3
         * Make sure token will expire no earlier than `expiryBufferMs` milliseconds in the future.
         */
        const expiryBufferMs = toMs(options.requestTimeout || this.requestTimeout);

        let expired = false;
        if (!currentCredentials) {
          // Credentials haven't been acquired yet.
          expired = true;
        }
        // AWS SDK V2, needsRefresh should be available.
        else if (typeof currentCredentials.needsRefresh === "function") {
          expired = currentCredentials.needsRefresh();
        }
        // AWS SDK V2, alternative to needsRefresh.
        else if (currentCredentials.expired === true) {
          expired = true;
        }
        // AWS SDK V2, alternative to needsRefresh and expired.
        else if (currentCredentials.expireTime && currentCredentials.expireTime < new Date()) {
          expired = true;
        }
        // AWS SDK V3, Credentials.expiration is a Date object
        else if (
          currentCredentials.expiration &&
          currentCredentials.expiration.getTime() - Date.now() < expiryBufferMs
        ) {
          expired = true;
        }

        if (!expired) {
          if (callback === undefined) {
            return super.request(params, options);
          } else {
            return super.request(params, options, callback);
          }
        }

        let p = null;

        // promises support
        if (callback === undefined) {
          let onFulfilled = null;
          let onRejected = null;
          p = new Promise((resolve, reject) => {
            onFulfilled = resolve;
            onRejected = reject;
          });
          callback = function callback(err: Error | null, result: unknown) {
            if (err) onRejected!(err);
            else onFulfilled!(result);
          };
        }

        const meta = {
          aborted: false,
        };

        let request: { abort: () => void } = { abort: noop };

        const transportReturn = {
          then(onFulfilled: any, onRejected: any) {
            if (p != null) {
              return p.then(onFulfilled, onRejected);
            }
          },
          catch(onRejected: any) {
            if (p != null) {
              return p.catch(onRejected);
            }
          },
          abort() {
            meta.aborted = true;
            request.abort();
            return this;
          },
          finally(onFinally: any) {
            if (p != null) {
              return p.finally(onFinally);
            }
          },
        };

        const makeRequest = () => {
          // In AWS SDK V2 Credentials.refreshPromise should be available.
          if (currentCredentials && typeof currentCredentials.refreshPromise === "function") {
            currentCredentials
              .refreshPromise()
              .then(() => {
                if (meta.aborted) {
                  // @ts-expect-error 3.10.0 constructs RequestAbortedError with no arguments
                  return callback(new RequestAbortedError());
                }
                request = super.request(params, options, callback);
              })
              .catch(callback);
          }
          // For AWS SDK V3.
          else {
            opts.getCredentials!()
              .then((credentials) => {
                if (meta.aborted) {
                  // @ts-expect-error 3.10.0 constructs RequestAbortedError with no arguments
                  return callback(new RequestAbortedError());
                }
                credentialsState.credentials = credentials;
                request = super.request(params, options, callback);
              })
              .catch(callback);
          }
        };

        makeRequest();

        return transportReturn;
      }
    }

    return {
      Transport: AwsSigv4SignerTransport,
      Connection: AwsSigv4SignerConnection,
      buildSignedRequestObject,
    } as {
      Transport: typeof Transport;
      Connection: typeof Connection;
      buildSignedRequestObject(request: any): any;
    };
  };
}
