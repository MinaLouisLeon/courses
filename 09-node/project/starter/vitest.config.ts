import { defineConfig } from "vitest/config";

// Vitest. Jest runs the same test files with jest.config.js: describe, it, expect and the hooks are globals in both.
export default defineConfig({
  test: {
    globals: true,
    environment: "node",
    include: ["**/*.test.ts"],
    setupFiles: ["./test/setup.ts"],
    hookTimeout: 60_000, // the first run downloads MongoDB for the in-memory server
  },
});
