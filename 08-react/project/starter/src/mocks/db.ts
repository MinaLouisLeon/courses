// The pretend database behind the pretend API. Milestone 7 replaces all of src/mocks with Node.js, Express and MongoDB.
import data from "../../data/products.json";
import { parseProducts } from "../lib/validate.ts";
import type { PlacedOrder } from "../lib/types.ts";

const seed = parseProducts(data).products; // the same checks the shop runs

export const db = {
  products: structuredClone(seed),
  orders: new Map<string, PlacedOrder>(),
  nextOrder: 1001,
  messages: 0,
  /** Milliseconds each answer waits in the browser, so loading states show. 0 in tests. */
  latency: 0,
  /** How many requests reached the API: tests use it to check RTK Query's cache. */
  requests: 0,
  /** Called after each change. In the browser, browser.ts keeps the data for the tab (sessionStorage). */
  save: () => {},
};

export function resetDb(): void {
  db.products = structuredClone(seed);
  db.orders.clear();
  db.nextOrder = 1001;
  db.messages = 0;
  db.requests = 0;
}
