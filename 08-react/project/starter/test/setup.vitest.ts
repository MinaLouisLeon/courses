// Runs before every test file in Vitest (setupFiles in vite.config.ts).
import "@testing-library/jest-dom/vitest"; // toBeInTheDocument(), toHaveValue()…
import { cleanup } from "@testing-library/react";
import { server } from "../src/mocks/server.ts";
import { resetDb } from "../src/mocks/db.ts";

window.scrollTo = () => {}; // jsdom doesn't scroll (React Router's <ScrollRestoration> calls it)

beforeAll(() => server.listen({ onUnhandledFrame: "error" })); // a request with no handler fails the test
afterEach(() => {
  cleanup(); // unmount what the test rendered
  server.resetHandlers(); // drop handlers added with server.use() in a test
  resetDb();
  localStorage.clear();
});
afterAll(() => server.close());
