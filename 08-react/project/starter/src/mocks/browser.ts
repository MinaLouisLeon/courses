// The pretend API in the browser: a service worker (public/mockServiceWorker.js, from npm run msw:init) answers /api/*.
import { setupWorker } from "msw/browser";
import { handlers } from "./handlers.ts";
import { db } from "./db.ts";
import type { PlacedOrder } from "../lib/types.ts";

db.latency = 400; // slow enough to see the loading states

// Keep the pretend database for this tab, so reloading the thank-you page still finds the order
const KEY = "shoplite-mock-db";
try {
  const saved = JSON.parse(sessionStorage.getItem(KEY) ?? "null") as { products: typeof db.products; orders: [string, PlacedOrder][]; nextOrder: number } | null;
  if (saved) Object.assign(db, { products: saved.products, orders: new Map(saved.orders), nextOrder: saved.nextOrder });
} catch {
  // damaged or blocked: start fresh
}
db.save = () => {
  try {
    sessionStorage.setItem(KEY, JSON.stringify({ products: db.products, orders: [...db.orders], nextOrder: db.nextOrder }));
  } catch {
    // ignore
  }
};
export const worker = setupWorker(...handlers);
