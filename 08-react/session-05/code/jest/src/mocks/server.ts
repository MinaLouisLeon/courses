// The MSW server for Node (the test environment). test/setup.ts starts and resets it.
import { setupServer } from "msw/node";
import { handlers } from "./handlers.ts";

export const server = setupServer(...handlers);
