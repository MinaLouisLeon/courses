import { defineConfig } from "vitest/config";

const mutant = process.env.MUTANT?.split("="); // set by npm run task, to swap in a file with a planted bug
const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Vitest. Jest runs the same test files with jest.config.js: describe, it, expect and the hooks are globals in both.
export default defineConfig({
  resolve: { alias: mutant ? [{ find: new RegExp(`^(.*/)?${escape(mutant[0]!)}$`), replacement: mutant[1]! }] : [] },
  test: {
    globals: true,
    environment: "node",
    include: ["**/*.test.ts"],
    exclude: ["**/node_modules/**", "**/mutants/**"],
    setupFiles: ["./test/setup.ts"],
    hookTimeout: 60_000, // the first run downloads MongoDB for the in-memory server
  },
});
