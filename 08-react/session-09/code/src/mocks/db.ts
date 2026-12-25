// An in-memory "database" for the mock API. resetDb() puts it back as it started (the tests call it).
import { PRODUCTS } from "../data/products.ts";
import type { Order, Product } from "../api/types.ts";

const ORDERS: Order[] = [
  { id: "SL-1042", customer: "Layla Hassan", governorate: "Cairo", total: 1650, status: "new", placedAt: "2026-12-20T10:15:00Z" },
  { id: "SL-1041", customer: "Omar Fathy", governorate: "Alexandria", total: 2360, status: "shipped", placedAt: "2026-12-19T16:40:00Z" },
  { id: "SL-1040", customer: "Nour Adel", governorate: "Gharbia", total: 435, status: "delivered", placedAt: "2026-12-18T09:05:00Z" },
  { id: "SL-1039", customer: "Karim Said", governorate: "Giza", total: 900, status: "cancelled", placedAt: "2026-12-17T13:30:00Z" },
];

export const db = {
  products: structuredClone(PRODUCTS) as Product[],
  orders: structuredClone(ORDERS),
};

/** How long the mock API waits before answering (0 in tests). */
export const latency = { ms: 300 };
/** How many requests each endpoint received, e.g. requests["GET /products"]. */
export const requests: Record<string, number> = {};

export function resetDb() {
  db.products = structuredClone(PRODUCTS) as Product[];
  db.orders = structuredClone(ORDERS);
  for (const key of Object.keys(requests)) delete requests[key];
}
