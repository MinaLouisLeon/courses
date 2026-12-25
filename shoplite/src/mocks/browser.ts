// The pretend API in the browser: a service worker (public/mockServiceWorker.js, from npm run msw:init) answers /api/*.
import { setupWorker } from "msw/browser";
import { handlers } from "./handlers.ts";
import { db } from "./db.ts";
import type { PlacedOrder } from "../lib/types.ts";
import type { Review } from "../app/api.ts";

db.latency = 400; // slow enough to see the loading states

// Keep the pretend database for this tab, so reloading the thank-you page still finds the order
const KEY = "shoplite-mock-db";
try {
  type Saved = { products: typeof db.products; orders: [string, PlacedOrder][]; owners: [string, string | null][]; users: typeof db.users; reviews: [string, Review[]][]; coupons?: typeof db.coupons; nextOrder: number };
  const saved = JSON.parse(sessionStorage.getItem(KEY) ?? "null") as Saved | null;
  if (saved) {
    Object.assign(db, { products: saved.products, orders: new Map(saved.orders), owners: new Map(saved.owners ?? []), nextOrder: saved.nextOrder });
    if (saved.users) db.users = saved.users;
    if (saved.coupons) db.coupons = saved.coupons;
    if (saved.reviews) db.reviews = new Map(saved.reviews as [string, (Review & { userId: string })[]][]);
  }
} catch {
  // damaged or blocked: start fresh
}
db.save = () => {
  try {
    const { products, orders, owners, users, reviews, nextOrder } = db;
    sessionStorage.setItem(KEY, JSON.stringify({ products, orders: [...orders], owners: [...owners], users, reviews: [...reviews], coupons: db.coupons, nextOrder }));
  } catch {
    // ignore
  }
};
export const worker = setupWorker(...handlers);
