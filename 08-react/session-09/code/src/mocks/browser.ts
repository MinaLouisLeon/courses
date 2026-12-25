// MSW in the browser: a service worker answers /api requests (public/mockServiceWorker.js, from npm run mocks).
import { setupWorker } from "msw/browser";
import { handlers } from "./handlers.ts";

export const worker = setupWorker(...handlers);
