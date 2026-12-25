// Jest runs the same test files as Vitest (src/**/*.test.ts(x)), in Node with a fake browser (jsdom).
// It compiles TypeScript and JSX with Babel (babel.config.json); Vite and Vitest aren't involved.
export default {
  // jsdom, plus the fetch, Request and Response that MSW and RTK Query need (test/jest-environment.cjs)
  testEnvironment: "<rootDir>/test/jest-environment.cjs",
  setupFiles: ["<rootDir>/test/polyfills.ts"],
  setupFilesAfterEnv: ["<rootDir>/test/setup.jest.ts"],
  testMatch: ["<rootDir>/src/**/*.test.{ts,tsx}"],
  // Jest runs CommonJS: these ESM-only packages must be compiled too (.mjs included)
  transform: { "^.+\\.(m?[jt]sx?)$": "babel-jest" },
  transformIgnorePatterns: ["/node_modules/(?!(react-router|@remix-run|cookie-es|msw|@msw|@mswjs|until-async|rettime|@open-draft|cookie)/)"],
  // Vite imports styles and images; Jest only needs to know they exist
  moduleNameMapper: { "\\.(css|scss)$": "<rootDir>/test/style-stub.cjs" },
  collectCoverageFrom: ["src/**/*.{ts,tsx}", "!src/main.tsx", "!src/mocks/browser.ts"],
};
