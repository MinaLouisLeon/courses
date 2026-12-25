import { defineConfig } from "vitest/config";

// Vitest. Jest runs the same test files with jest.config.js: describe, it, expect and the hooks are globals in both.
export default defineConfig({
  test: {
    globals: true,
    environment: "node",
    include: ["**/*.test.ts"],
    setupFiles: ["./test/setup.ts"],
    hookTimeout: 60_000, // the first run downloads MongoDB for the in-memory server
    coverage: {
      include: ["src/**/*.ts"],
      exclude: ["src/server.ts", "src/seed.ts"],
      reporter: ["text", "html", "lcov"],
      thresholds: { statements: 75, branches: 60, functions: 65, lines: 80 }, // CI fails below these (milestone 9)
    },
  },
});
