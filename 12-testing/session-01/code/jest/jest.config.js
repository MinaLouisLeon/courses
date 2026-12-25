// Jest runs the TypeScript through Babel (babel.config.json), as CommonJS, in Node.js.
const mutant = process.env.MUTANT?.split("="); // set by npm run task, to swap in a file with a planted bug
const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// The tests run in a time zone far from Cairo, so a test that depends on the computer's zone fails here, not in CI
process.env.TZ ??= "Pacific/Kiritimati";

export default {
  testEnvironment: "node",
  // npm run task sets TASK, to run a task's tests (tasks/ is left out of npm test: the starters are meant to fail)
  testMatch: process.env.TASK
    ? ["<rootDir>/tasks/**/*.test.ts", "<rootDir>/solutions/**/*.test.ts"]
    : ["<rootDir>/src/**/*.test.ts", "<rootDir>/examples/**/*.test.ts", "<rootDir>/solutions/**/*.test.ts"],
  testPathIgnorePatterns: ["/node_modules/", "/mutants/"],
  setupFilesAfterEnv: ["<rootDir>/test/clock.ts"],
  transform: { "^.+\\.ts$": "babel-jest" },
  moduleNameMapper: mutant ? { [`(^|/)${escape(mutant[0])}$`]: mutant[1] } : {},
  collectCoverageFrom: ["src/**/*.ts", "!src/**/*.test.ts", "!src/returns/types.ts"],
  coverageReporters: ["text", "html", "lcov"],
  coverageThreshold: { global: { statements: 90, branches: 85, functions: 90, lines: 90 } }, // CI fails below these
};
