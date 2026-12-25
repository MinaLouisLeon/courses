// Runs before every test file (setupFilesAfterEnv in jest.config.js).
import "@testing-library/jest-dom/jest-globals"; // toBeInTheDocument(), toBeDisabled()…
import { afterAll, afterEach, beforeAll } from "@jest/globals";
import { cleanup } from "@testing-library/react";
import { server } from "../src/mocks/server.ts";

beforeAll(() => server.listen({ onUnhandledFrame: "error" })); // a request with no handler fails the test (MSW 2: onUnhandledRequest)
afterEach(() => {
  cleanup(); // unmount what the test rendered
  server.resetHandlers(); // drop handlers added with server.use() in a test
});
afterAll(() => server.close());
