import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    typecheck: {
      enabled: false,
      tsconfig: "./tsconfig.types.json",
      include: ["test/types/**/*.test-d.ts"],
    },
    projects: [
      {
        extends: true,
        test: {
          name: "v3",
          include: ["test/**/*.test.ts"],
          exclude: ["test/acceptance/**", "test/package/**"],
        },
      },
      {
        extends: true,
        test: {
          name: "v3-acceptance",
          include: ["test/acceptance/**/*.test.ts"],
          pool: "forks",
          testTimeout: 30_000,
          hookTimeout: 30_000,
        },
      },
      {
        extends: true,
        test: {
          name: "v3-package",
          include: ["test/package/**/*.test.ts"],
          pool: "forks",
          fileParallelism: false,
          testTimeout: 300_000,
          hookTimeout: 360_000,
        },
      },
    ],
  },
});
