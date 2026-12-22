import type * as Aws from "../../lib/aws/index.js";
import type * as AwsV3 from "../../lib/aws/index-v3.js";
import type * as V3 from "../../index.js";
import type * as OracleAws from "@opensearch-project/opensearch/aws";
import type * as Oracle from "@opensearch-project/opensearch";

// oxlint-disable-next-line no-unused-vars -- `From` is checked by its constraint
function assignable<From extends To, To>(): void {}

// Every root type export of 3.10.0. A v3 value must be usable wherever the 3.10.0 type is.
// test/package/consumer.ts checks usage. This file checks shapes.
//
// Known differences, excluded below:
// - v3 declares the static `internals` that the 3.10.0 classes have at runtime but not in their
//   types. Constructors that take those classes are therefore not comparable.
// - `extend` callbacks receive the ConfigurationError class. 3.10.0 types it as an instance.
//   Members that return the client inherit that difference. consumer.ts covers them.
type ReturnsClient = "extend" | "child" | "on" | "once" | "off";
type OwnClasses = "Connection" | "ConnectionPool" | "Transport" | "Serializer";

assignable<V3.ApiError, Oracle.ApiError>();
assignable<V3.ApiResponse, Oracle.ApiResponse>();
assignable<V3.BaseConnectionPool, Oracle.BaseConnectionPool>();
assignable<Omit<V3.Client, ReturnsClient>, Omit<Oracle.Client, ReturnsClient>>();
assignable<Omit<V3.ClientOptions, OwnClasses>, Omit<Oracle.ClientOptions, OwnClasses>>();
assignable<V3.CloudConnectionPool, Oracle.CloudConnectionPool>();
assignable<V3.Connection, Oracle.Connection>();
assignable<V3.ConnectionPool, Oracle.ConnectionPool>();
assignable<V3.NodeOptions, Oracle.NodeOptions>();
assignable<V3.ResurrectEvent, Oracle.ResurrectEvent>();
assignable<V3.Serializer, Oracle.Serializer>();
assignable<V3.Transport, Oracle.Transport>();
assignable<typeof V3.errors, typeof Oracle.errors>();
assignable<typeof V3.events, typeof Oracle.events>();

// Plain option objects written for 3.10.0 are accepted by v3.
assignable<Omit<Oracle.ClientOptions, OwnClasses>, Omit<V3.ClientOptions, OwnClasses>>();
assignable<Oracle.NodeOptions, V3.NodeOptions>();
assignable<OracleAws.AwsSigv4SignerOptions, Aws.AwsSigv4SignerOptions>();
assignable<Aws.AwsSigv4SignerOptions, OracleAws.AwsSigv4SignerOptions>();

type Signed = ReturnType<typeof Aws.AwsSigv4Signer>;
type SignedV3 = ReturnType<typeof AwsV3.AwsSigv4Signer>;
type OracleSigned = OracleAws.AwsSigv4SignerResponse;
assignable<Signed, Aws.AwsSigv4SignerResponse>();
assignable<SignedV3, Aws.AwsSigv4SignerResponse>();
assignable<InstanceType<Signed["Transport"]>, InstanceType<OracleSigned["Transport"]>>();
assignable<InstanceType<Signed["Connection"]>, InstanceType<OracleSigned["Connection"]>>();
