// .server.ts files never reach the browser bundle: a safe place for database code and secrets.
import { PRODUCTS } from "./products.ts";

/** Pretend this reads the live stock from the database. */
export async function liveStock(): Promise<Record<string, number>> {
  await new Promise((resolve) => setTimeout(resolve, 50));
  return Object.fromEntries(PRODUCTS.map((p) => [p.id, Math.max(0, p.stock - (new Date().getMinutes() % 3))]));
}
