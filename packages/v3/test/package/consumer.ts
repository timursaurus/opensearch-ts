// User code written against @opensearch-project/opensearch@3.10.0.
// `pnpm typecheck` compiles it against upstream. publish.test.ts compiles it against the
// packed v3 tarball. Both must pass. The @ts-expect-error lines prove a type is not `any`.
import {
  type ApiError,
  type ApiResponse,
  type BaseConnectionPool,
  Client,
  type ClientExtendsCallbackOptions,
  type ClientOptions,
  type CloudConnectionPool,
  Connection,
  ConnectionPool,
  errors,
  events,
  type API,
  type NodeOptions,
  type ResurrectEvent,
  Serializer,
  Transport,
  type Types,
} from "@opensearch-project/opensearch";
import { AwsSigv4Signer, type AwsSigv4SignerOptions } from "@opensearch-project/opensearch/aws";
import { AwsSigv4Signer as AwsSigv4SignerV3 } from "@opensearch-project/opensearch/aws-v3";
import { Client as DeepClient } from "@opensearch-project/opensearch/lib/Client.js";
import type {
  Action,
  BulkHelperOptions,
  CreateAction,
  DeleteAction,
  IndexAction,
  IndexActionOperation,
  OnDropDocument,
  UpdateAction,
} from "@opensearch-project/opensearch/lib/Helpers.js";
import type { TransportRequestOptions } from "@opensearch-project/opensearch/lib/Transport.js";

const node: NodeOptions = { url: new URL("http://localhost:9200") };
const options: ClientOptions = { node, auth: { username: "u", password: "p" } };
export const client: Client = new Client(options);
export const child: Client = client.child({ name: "child" });

// Classes work as types and as base classes.
export const transport: Transport = client.transport;
export const pool: ConnectionPool = client.connectionPool;
export const serializer: Serializer = client.serializer;
export const connection: Connection = new Connection(node);
export const pools: Array<BaseConnectionPool | CloudConnectionPool> = [pool];
export class MyTransport extends Transport {}
export class MyConnection extends Connection {}
export class MyPool extends ConnectionPool {}
export class MySerializer extends Serializer {}
export class MyClient extends Client {}
export const custom = new Client({
  node: "http://localhost:9200",
  Transport: MyTransport,
  Connection: MyConnection,
  ConnectionPool: MyPool,
  Serializer: MySerializer,
});

// Property types stay as narrow as upstream.
export const sniffInterval: number = transport.sniffInterval;
export const sniffEndpoint: string = transport.sniffEndpoint;
export const pingTimeout: number = pool.pingTimeout;
export const emitted: boolean = transport.emit("request");

// `errors`, `API` and `Types` are namespaces.
export function statusOf(err: unknown): number | undefined {
  if (err instanceof errors.ResponseError) {
    const known: errors.ResponseError = err;
    const host: Connection = known.meta.meta.connection;
    void host;
    return known.statusCode;
  }
  return undefined;
}
export const request: API.Search_Request = { index: "books", body: { query: { match_all: {} } } };
export const id: Types.Common.Id = "1";
// @ts-expect-error
export const badId: Types.Common.Id = { not: "an id" };
// @ts-expect-error
export const badIndex: API.Search_Request = { index: 5 };

export async function search(requestOptions?: TransportRequestOptions) {
  const response: API.Search_Response = await client.search(request, requestOptions);
  const generic: ApiResponse = response;
  // @ts-expect-error
  const wrong: number = response.body.hits;
  void wrong;
  return generic.statusCode;
}

// Listener arguments are typed, and calls chain on the client.
client
  .on("response", (err, result) => {
    const error: ApiError = err;
    const meta: ApiResponse["meta"] = result.meta;
    // @ts-expect-error
    const wrong: number = result;
    void [error, meta, wrong];
  })
  .once("resurrect", (_err, event) => {
    const resurrect: ResurrectEvent = event;
    // @ts-expect-error
    const wrong: number = event.isAlive;
    void [resurrect, wrong];
  })
  .search({ index: "books" });
client.on(events.RESPONSE as "response", () => {});
const listener = () => {};
client.off("response", listener).close();
client.close(listener as Function);

client.extend("custom.ping", ({ makeRequest }: ClientExtendsCallbackOptions) => {
  return () => makeRequest({ method: "GET", path: "/" });
});

// Deep imports.
export const deep: DeepClient = new DeepClient(options);
const indexOperation: IndexActionOperation = { index: { _index: "books" } };
const indexAction: IndexAction = indexOperation;
const createAction: CreateAction = { create: { _index: "books" } };
const updateAction: UpdateAction = [{ update: { _index: "books" } }, { doc: {} }];
const deleteAction: DeleteAction = { delete: { _index: "books" } };
export const actions: Action[] = [indexAction, createAction, updateAction, deleteAction];
// @ts-expect-error
export const badAction: Action = { index: 5 };
export const bulk: BulkHelperOptions<{ title: string }> = {
  datasource: [{ title: "a" }],
  onDocument: (): Action => indexAction,
  onDrop: (doc: OnDropDocument<{ title: string }>) => void doc.document.title,
};
export const stats = client.helpers.bulk(bulk).then((result) => {
  const total: number = result.total;
  // @ts-expect-error
  const wrong: string = result.total;
  void wrong;
  return total;
});

const awsOptions: AwsSigv4SignerOptions = { region: "us-east-1", service: "aoss" };
export const aws = new Client({ ...AwsSigv4Signer(awsOptions), node: "https://example.com" });
export const awsV3 = new Client({ ...AwsSigv4SignerV3(awsOptions), node: "https://example.com" });
