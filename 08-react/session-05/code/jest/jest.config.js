// Jest runs tests in Node with a fake browser (jsdom). It compiles TypeScript and JSX with Babel (babel.config.json).
const mutant = process.env.MUTANT?.split("="); // set by npm run task, to swap in a file with a planted bug
const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export default {
  // jsdom, plus the fetch, Request and Response that MSW needs (plain jest-environment-jsdom leaves them out)
  testEnvironment: "jest-fixed-jsdom",
  setupFiles: ["<rootDir>/test/polyfills.ts"], // runs first, before the test framework
  setupFilesAfterEnv: ["<rootDir>/test/setup.ts"],
  // Jest runs CommonJS: these ESM-only packages must be compiled too (.mjs included)
  transform: { "^.+\\.(m?[jt]sx?)$": "babel-jest" },
  transformIgnorePatterns: ["/node_modules/(?!(react-router|@remix-run|cookie-es|msw|@msw|@mswjs|until-async|rettime|@open-draft|cookie)/)"],
  testPathIgnorePatterns: ["/node_modules/", "/mutants/"],
  moduleNameMapper: mutant ? { [`(^|/)${escape(mutant[0])}$`]: mutant[1] } : {},
  collectCoverageFrom: ["src/**/*.{ts,tsx}", "!src/main.tsx", "!src/mocks/**"],
};
