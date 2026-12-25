import { defineConfig } from "vitest/config";

// Tests run in Node (no browser): supertest sends real HTTP requests to the Express app, without opening a port.
export default defineConfig({
  test: {
    environment: "node",
    include: ["**/*.test.ts"],
    exclude: ["**/node_modules/**"],
    setupFiles: ["./test/setup.ts"],
    hookTimeout: 60_000, // the first run downloads MongoDB for the in-memory server
  },
});
