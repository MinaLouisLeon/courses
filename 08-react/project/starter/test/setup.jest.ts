// Runs before every test file in Jest (setupFilesAfterEnv in jest.config.js). The same as test/setup.vitest.ts:
// only the jest-dom entry point differs. Jest has describe/it/expect/beforeAll as globals, like Vitest with globals: true.
import "@testing-library/jest-dom"; // toBeInTheDocument(), toHaveValue()…
import { cleanup } from "@testing-library/react";
import { server } from "../src/mocks/server.ts";
import { resetDb } from "../src/mocks/db.ts";

beforeAll(() => server.listen({ onUnhandledFrame: "error" }));
afterEach(() => {
  cleanup();
  server.resetHandlers();
  resetDb();
  localStorage.clear();
});
afterAll(() => server.close());
