// The pretend database behind the pretend API. Since milestone 7 the real one is MongoDB (api/); this stays for the
// tests and for VITE_API_MOCK=true. Passwords are kept as plain text here ONLY because nothing leaves the browser.
import data from "../../data/products.json";
import { STARTER_COUPONS } from "../lib/checkout.ts";
import { parseProducts } from "../lib/validate.ts";
import type { PlacedOrder } from "../lib/types.ts";
import type { AdminCoupon, Review } from "../app/api.ts";
import type { User } from "../features/auth/authSlice.ts";

export interface MockUser extends User {
  password: string;
}

const ADMIN: MockUser = { id: "u-admin", name: "Store Admin", email: "admin@shoplite.test", role: "admin", password: "shoplite-admin" };

const seed = parseProducts(data).products; // the same checks the shop runs
const seedCoupons = (): AdminCoupon[] =>
  STARTER_COUPONS.map((c) => ({ ...c, active: true, expiresAt: null, maxUses: null, uses: 0, createdAt: "2026-12-01T00:00:00.000Z" }));

export const db = {
  products: structuredClone(seed),
  orders: new Map<string, PlacedOrder>(),
  /** Who placed each order (null for guests). */
  owners: new Map<string, string | null>(),
  users: [structuredClone(ADMIN)] as MockUser[],
  reviews: new Map<string, (Review & { userId: string })[]>(),
  /** Newest first, like the API's list. */
  coupons: seedCoupons(),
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
  db.owners.clear();
  db.users = [structuredClone(ADMIN)];
  db.reviews.clear();
  db.coupons = seedCoupons();
  db.nextOrder = 1001;
  db.messages = 0;
  db.requests = 0;
}
