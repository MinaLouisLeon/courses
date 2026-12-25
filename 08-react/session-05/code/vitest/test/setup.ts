// Runs before every test file (setupFiles in vite.config.ts).
import "@testing-library/jest-dom/vitest"; // toBeInTheDocument(), toBeDisabled()…
import { afterAll, afterEach, beforeAll } from "vitest";
import { cleanup } from "@testing-library/react";
import { server } from "../src/mocks/server.ts";

beforeAll(() => server.listen({ onUnhandledFrame: "error" })); // a request with no handler fails the test (MSW 2: onUnhandledRequest)
afterEach(() => {
  cleanup(); // unmount what the test rendered
  server.resetHandlers(); // drop handlers added with server.use() in a test
});
afterAll(() => server.close());
