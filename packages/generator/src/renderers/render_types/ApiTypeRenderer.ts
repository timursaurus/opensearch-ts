/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 */

import BaseRenderer from "../BaseRenderer";
import FunctionTypesContainer from "./FunctionTypesContainer";

export default class ApiTypeRenderer extends BaseRenderer {
  protected template_file = "types.api.mustache";
  private readonly containers: FunctionTypesContainer[];

  constructor() {
    super();
    this.containers = FunctionTypesContainer.repo();
  }

  view(): Record<string, any> {
    return { type_exports: this.#type_exports() };
  }

  // Operation modules are `export =` the function, with request and response
  // types on the function namespace. Re-export each type through that namespace.
  #type_exports(): Array<{ name: string; path: string }> {
    return this.containers.flatMap((container) => {
      const module_path = FunctionTypesContainer.import_path(container, {
        file_path: "./index.d.ts",
      });
      return Object.keys(container.schemas).map((name) => ({ name, path: module_path }));
    });
  }
}
