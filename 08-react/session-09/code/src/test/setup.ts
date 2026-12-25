import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterAll, afterEach, beforeAll, beforeEach } from "vitest";
import { latency, resetDb } from "../mocks/db.ts";
import { server } from "../mocks/server.ts";
import { setAuthToken } from "../api/client.ts";

beforeAll(() => server.listen({ onUnhandledFrame: "error" }));
beforeEach(() => {
  latency.ms = 0;
  resetDb();
});
afterEach(() => {
  cleanup();
  server.resetHandlers();
  setAuthToken(null);
  sessionStorage.clear();
});
afterAll(() => server.close());
