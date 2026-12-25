// Given: filtering the catalogue (slow on purpose). Don't change this file.
import { slowDown } from "../../src/data/catalogue.ts";
import type { Product } from "../../src/data/products.ts";

export const filterStats = { calls: 0 };

export function filterProducts(products: Product[], query: string, category: string): Product[] {
  filterStats.calls++;
  slowDown(5);
  const q = query.trim().toLowerCase();
  return products.filter((p) => (!category || p.category === category) && p.name.toLowerCase().includes(q));
}
