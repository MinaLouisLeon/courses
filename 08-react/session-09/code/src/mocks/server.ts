// MSW in Node, for the tests (src/test/setup.ts starts it).
import { setupServer } from "msw/node";
import { handlers } from "./handlers.ts";

export const server = setupServer(...handlers);
