// The pretend API in Node, for Vitest and Jest (test/setup.*.ts starts and stops it).
import { setupServer } from "msw/node";
import { handlers } from "./handlers.ts";

export const server = setupServer(...handlers);
