// A pretend server: the same data as products.ts, but asynchronous, like a real API (Session 9 uses a real one).
import { PRODUCTS, type Product } from "./products.ts";

/** How long each "request" takes. The tests set it to 0. */
export const latency = { ms: 400 };
const wait = () => new Promise<void>((resolve) => setTimeout(resolve, latency.ms));

export async function getProducts(): Promise<Product[]> {
  await wait();
  return PRODUCTS;
}

export async function getProduct(id: string): Promise<Product | undefined> {
  await wait();
  return PRODUCTS.find((p) => p.id === id);
}

export interface Order {
  id: string;
  date: string;
  total: number;
  status: "Delivered" | "On its way";
}

export const ORDERS: Order[] = [
  { id: "104512", date: "2026-11-02", total: 1800, status: "Delivered" },
  { id: "104513", date: "2026-11-20", total: 650, status: "On its way" },
];
