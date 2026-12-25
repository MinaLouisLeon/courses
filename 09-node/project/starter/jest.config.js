// Jest runs the same tests as Vitest. Jest compiles TypeScript with Babel (babel.config.json), in CommonJS.
// Run it with npm run test:jest: MongoDB's driver 7 loads part of itself with import(), which Jest only allows
// with Node.js's --experimental-vm-modules flag (without it, connecting fails with an odd handshake error).
export default {
  testEnvironment: "node",
  testMatch: ["<rootDir>/test/**/*.test.ts", "<rootDir>/src/**/*.test.ts"],
  setupFilesAfterEnv: ["<rootDir>/test/setup.ts"],
  transform: { "^.+\\.(m?[jt]s)$": "babel-jest" },
  // jose ships ES modules only: let Babel compile it too
  transformIgnorePatterns: ["/node_modules/(?!(jose)/)"],
  testTimeout: 30_000,
};
