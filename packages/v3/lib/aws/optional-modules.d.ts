// Optional peer modules. They are loaded with import() and are not installed here.
declare module "@aws-sdk/credential-provider-node" {
  export function defaultProvider(init?: unknown): () => Promise<{
    accessKeyId?: string;
    secretAccessKey?: string;
    sessionToken?: string;
    expiration?: Date;
  }>;
}

declare module "aws-sdk" {
  interface AwsConfig {
    getCredentials(callback: (err: Error | null, credentials?: unknown) => void): void;
  }
  interface AwsSdk {
    config: AwsConfig;
  }
  const aws: AwsSdk;
  export default aws;
}
