/* oxlint-disable no-unused-vars, no-unused-expressions -- ported type tests */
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

import { URL } from "node:url";
import { expectTypeOf } from "vitest";

import * as errors from "../../lib/errors.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import Connection from "../../lib/Connection.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import opensearch from "../../index.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import Serializer from "../../lib/Serializer.js";
// oxlint-disable-next-line import/default -- export = compiles to module.exports
import Transport from "../../lib/Transport.js";
import { ConnectionPool } from "../../lib/pool/index.js";

const Client = opensearch.Client;
type Client = opensearch.Client;
type TransportGetConnectionOptions = Transport.TransportGetConnectionOptions;

/**
 * `node` option
 */
expectTypeOf(
  new Client({
    node: "http://localhost:9200",
  }),
).toEqualTypeOf<Client>();

expectTypeOf(
  new Client({
    nodes: ["http://localhost:9200", "http://localhost:9200"],
  }),
).toEqualTypeOf<Client>();

expectTypeOf(
  new Client({
    node: {
      url: new URL("http://localhost:9200"),
      id: "my-node",
    },
  }),
).toEqualTypeOf<Client>();

expectTypeOf(
  new Client({
    nodes: [
      {
        url: new URL("http://localhost:9200"),
        id: "my-node-1",
      },
      {
        url: new URL("http://localhost:9201"),
        id: "my-node-2",
      },
    ],
  }),
).toEqualTypeOf<Client>();

new Client({
  // @ts-expect-error
  node: 42,
});

new Client({
  // @ts-expect-error
  node: {
    url: "http://localhost:9200",
    id: "my-node",
  },
});

/**
 * `maxRetries` option
 */
expectTypeOf(
  new Client({
    node: "http://localhost:9200",
    maxRetries: 5,
  }),
).toEqualTypeOf<Client>();

new Client({
  node: "http://localhost:9200",
  // @ts-expect-error
  maxRetries: "five",
});

/**
 * `requestTimeout` option
 */
expectTypeOf(
  new Client({
    node: "http://localhost:9200",
    requestTimeout: 5,
  }),
).toEqualTypeOf<Client>();

new Client({
  node: "http://localhost:9200",
  // @ts-expect-error
  requestTimeout: "five",
});

/**
 * `pingTimeout` option
 */
expectTypeOf(
  new Client({
    node: "http://localhost:9200",
    pingTimeout: 5,
  }),
).toEqualTypeOf<Client>();

new Client({
  node: "http://localhost:9200",
  // @ts-expect-error
  pingTimeout: "five",
});

/**
 * `sniffInterval` option
 */
expectTypeOf(
  new Client({
    node: "http://localhost:9200",
    sniffInterval: 5,
  }),
).toEqualTypeOf<Client>();

expectTypeOf(
  new Client({
    node: "http://localhost:9200",
    sniffInterval: false,
  }),
).toEqualTypeOf<Client>();

new Client({
  node: "http://localhost:9200",
  // @ts-expect-error
  sniffInterval: "five",
});

/**
 * `sniffOnStart` option
 */
expectTypeOf(
  new Client({
    node: "http://localhost:9200",
    sniffOnStart: true,
  }),
).toEqualTypeOf<Client>();

new Client({
  node: "http://localhost:9200",
  // @ts-expect-error
  sniffOnStart: "no",
});

/**
 * `sniffEndpoint` option
 */
expectTypeOf(
  new Client({
    node: "http://localhost:9200",
    sniffEndpoint: "/custom",
  }),
).toEqualTypeOf<Client>();

new Client({
  node: "http://localhost:9200",
  // @ts-expect-error
  sniffEndpoint: false,
});

/**
 * `sniffOnConnectionFault` option
 */
expectTypeOf(
  new Client({
    node: "http://localhost:9200",
    sniffOnConnectionFault: true,
  }),
).toEqualTypeOf<Client>();

new Client({
  node: "http://localhost:9200",
  // @ts-expect-error
  sniffOnConnectionFault: "yes",
});

/**
 * `resurrectStrategy` option
 */
expectTypeOf(
  new Client({
    node: "http://localhost:9200",
    resurrectStrategy: "ping",
  }),
).toEqualTypeOf<Client>();

expectTypeOf(
  new Client({
    node: "http://localhost:9200",
    resurrectStrategy: "optimistic",
  }),
).toEqualTypeOf<Client>();

expectTypeOf(
  new Client({
    node: "http://localhost:9200",
    resurrectStrategy: "none",
  }),
).toEqualTypeOf<Client>();

new Client({
  node: "http://localhost:9200",
  // @ts-expect-error
  resurrectStrategy: "custom",
});

/**
 * `suggestCompression` option
 */
expectTypeOf(
  new Client({
    node: "http://localhost:9200",
    suggestCompression: true,
  }),
).toEqualTypeOf<Client>();

new Client({
  node: "http://localhost:9200",
  // @ts-expect-error
  suggestCompression: "no",
});

/**
 * `compression` option
 */
expectTypeOf(
  new Client({
    node: "http://localhost:9200",
    compression: "gzip",
  }),
).toEqualTypeOf<Client>();

new Client({
  node: "http://localhost:9200",
  // @ts-expect-error
  compression: "deflate",
});

/**
 * `headers` option
 */
expectTypeOf(
  new Client({
    node: "http://localhost:9200",
    headers: { foo: "bar" },
  }),
).toEqualTypeOf<Client>();

new Client({
  node: "http://localhost:9200",
  // @ts-expect-error
  headers: "foo=bar",
});

/**
 * `opaqueIdPrefix` option
 */
expectTypeOf(
  new Client({
    node: "http://localhost:9200",
    opaqueIdPrefix: "foo-",
  }),
).toEqualTypeOf<Client>();

new Client({
  node: "http://localhost:9200",
  // @ts-expect-error
  opaqueIdPrefix: 42,
});

/**
 * `name` option
 */
expectTypeOf(
  new Client({
    node: "http://localhost:9200",
    name: "foo",
  }),
).toEqualTypeOf<Client>();

expectTypeOf(
  new Client({
    node: "http://localhost:9200",
    name: Symbol("foo"),
  }),
).toEqualTypeOf<Client>();

new Client({
  node: "http://localhost:9200",
  // @ts-expect-error
  name: 42,
});

/**
 * `auth` option
 */
expectTypeOf(
  new Client({
    node: "http://localhost:9200",
    auth: {
      username: "username",
      password: "password",
    },
  }),
).toEqualTypeOf<Client>();

new Client({
  node: "http://localhost:9200",
  // @ts-expect-error
  auth: "password",
});

/**
 * `cloud` option
 */
expectTypeOf(
  new Client({
    cloud: {
      id: "localhost:9200",
    },
  }),
).toEqualTypeOf<Client>();

new Client({
  cloud: {
    // @ts-expect-error
    id: 42,
  },
});

/**
 * `agent` option
 */
expectTypeOf(
  new Client({
    node: "http://localhost:9200",
    agent: {
      keepAlive: true,
      keepAliveMsecs: 42,
      maxSockets: 42,
      maxFreeSockets: 42,
    },
  }),
).toEqualTypeOf<Client>();

expectTypeOf(
  new Client({
    node: "http://localhost:9200",
    agent: false,
  }),
).toEqualTypeOf<Client>();

new Client({
  node: "http://localhost:9200",
  agent: {
    // @ts-expect-error
    keepAlive: "yes",
    // @ts-expect-error
    keepAliveMsecs: true,
    // @ts-expect-error
    maxSockets: "all",
    // @ts-expect-error
    maxFreeSockets: null,
  },
});

/**
 * `ssl` option
 */
expectTypeOf(
  new Client({
    node: "http://localhost:9200",
    ssl: {
      ca: "cert",
      rejectUnauthorized: true,
    },
  }),
).toEqualTypeOf<Client>();

new Client({
  node: "http://localhost:9200",
  ssl: {
    // @ts-expect-error
    ca: 42,
    // @ts-expect-error
    rejectUnauthorized: "yes",
  },
});

/**
 * `generateRequestId` option
 */
expectTypeOf(
  new Client({
    node: "http://localhost:9200",
    generateRequestId(params, options) {
      return "id";
    },
  }),
).toEqualTypeOf<Client>();

new Client({
  node: "http://localhost:9200",
  // @ts-expect-error
  generateRequestId: "id",
});

/**
 * `nodeSelector` option
 */
expectTypeOf(
  new Client({
    node: "http://localhost:9200",
    nodeSelector(connections) {
      return connections[0];
    },
  }),
).toEqualTypeOf<Client>();

expectTypeOf(
  new Client({
    node: "http://localhost:9200",
    nodeSelector: "round-robin",
  }),
).toEqualTypeOf<Client>();

new Client({
  node: "http://localhost:9200",
  // @ts-expect-error
  nodeSelector(connections) {
    return "id";
  },
});

/**
 * `nodeFilter` option
 */
expectTypeOf(
  new Client({
    node: "http://localhost:9200",
    nodeFilter(connection) {
      return true;
    },
  }),
).toEqualTypeOf<Client>();

new Client({
  node: "http://localhost:9200",
  // @ts-expect-error
  nodeFilter(connection) {
    return "id";
  },
});

/**
 * `Serializer` option
 */
{
  class CustomSerializer extends Serializer {
    deserialize(str: string) {
      return super.deserialize(str);
    }
  }

  expectTypeOf(
    new Client({
      node: "http://localhost:9200",
      Serializer: CustomSerializer,
    }),
  ).toEqualTypeOf<Client>();
}

/**
 * `Connection` option
 */
{
  class CustomConnection extends Connection {
    close() {
      return super.close();
    }
  }

  expectTypeOf(
    new Client({
      node: "http://localhost:9200",
      Connection: CustomConnection,
    }),
  ).toEqualTypeOf<Client>();
}

{
  class CustomConnection {
    close() {
      return Promise.resolve();
    }
  }

  new Client({
    node: "http://localhost:9200",
    // @ts-expect-error
    Connection: CustomConnection,
  });
}

/**
 * `ConnectionPool` option
 */
{
  class CustomConnectionPool extends ConnectionPool {
    empty() {
      return super.empty();
    }
  }

  expectTypeOf(
    new Client({
      node: "http://localhost:9200",
      ConnectionPool: CustomConnectionPool,
    }),
  ).toEqualTypeOf<Client>();
}

{
  class CustomConnectionPool {
    empty() {
      return this;
    }
  }

  new Client({
    node: "http://localhost:9200",
    // @ts-expect-error
    ConnectionPool: CustomConnectionPool,
  });
}

/**
 * `Transport` option
 */
{
  class CustomTransport extends Transport {
    getConnection(opts: TransportGetConnectionOptions) {
      return super.getConnection(opts);
    }
  }

  expectTypeOf(
    new Client({
      node: "http://localhost:9200",
      Transport: CustomTransport,
    }),
  ).toEqualTypeOf<Client>();
}

{
  class CustomTransport {
    getConnection(opts: TransportGetConnectionOptions) {
      return null;
    }
  }

  new Client({
    node: "http://localhost:9200",
    // @ts-expect-error
    Transport: CustomTransport,
  });
}

/**
 * `context` option
 */
expectTypeOf(
  new Client({
    node: "http://localhost:9200",
    context: { hello: "world" },
  }),
).toEqualTypeOf<Client>();

/**
 * `proxy` option
 */
expectTypeOf(
  new Client({
    node: "http://localhost:9200",
    proxy: "http://localhost:8080",
  }),
).toEqualTypeOf<Client>();

expectTypeOf(
  new Client({
    node: "http://localhost:9200",
    proxy: new URL("http://localhost:8080"),
  }),
).toEqualTypeOf<Client>();

new Client({
  node: "http://localhost:9200",
  // @ts-expect-error
  proxy: 42,
});
