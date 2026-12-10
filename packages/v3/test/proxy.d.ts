declare module "proxy" {
  import type * as http from "node:http";
  import type * as https from "node:https";

  function setup<T extends http.Server | https.Server>(server: T, options?: object): T;
  export = setup;
}
