import { defineConfig } from "vitest/config";

const mutant = process.env.MUTANT?.split("="); // set by npm run task, to swap in a file with a planted bug
const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export default defineConfig({
  resolve: { alias: mutant ? [{ find: new RegExp(`^(.*/)?${escape(mutant[0]!)}$`), replacement: mutant[1]! }] : [] },
  test: {
    environment: "node",
    // npm run task sets TASK, to run a task's tests (tasks/ is left out of npm test: the starters are meant to fail)
    include: process.env.TASK ? ["tasks/**/*.test.ts", "solutions/**/*.test.ts"] : ["src/**/*.test.ts", "examples/**/*.test.ts", "solutions/**/*.test.ts"],
    setupFiles: ["./test/clock.ts"],
    exclude: ["**/node_modules/**", "**/mutants/**"],
    // The tests run in a time zone far from Cairo, so a test that depends on the computer's zone fails here, not in CI
    env: { TZ: process.env.TZ ?? "Pacific/Kiritimati" },
    coverage: {
      provider: "v8",
      include: ["src/**/*.ts"],
      exclude: ["src/**/*.test.ts", "src/returns/types.ts"],
      thresholds: { statements: 90, branches: 85, functions: 90, lines: 90 }, // CI fails below these
      reporter: ["text", "html", "lcov"],
    },
  },
});
