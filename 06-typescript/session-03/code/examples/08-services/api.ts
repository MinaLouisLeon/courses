// A type-safe service layer: fetch returns unknown data, so check it before trusting the types
import type { Product } from "../types.ts";

// A type guard for one product (Session 4 goes further with validation)
export function isProduct(value: unknown): value is Product {
  if (typeof value !== "object" || value === null) return false;
  const p = value as Record<string, unknown>;
  return (
    typeof p.id === "string" && typeof p.name === "string" && typeof p.category === "string" &&
    typeof p.price === "number" && (p.was === null || typeof p.was === "number") &&
    typeof p.stock === "number" && typeof p.short === "string"
  );
}

// A generic GET helper: the caller says what it expects, and how to check it
export async function getJSON<T>(url: string, check: (data: unknown) => data is T, signal?: AbortSignal): Promise<T> {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
  const data: unknown = await response.json();    // json() returns any: store it as unknown
  if (!check(data)) throw new Error(`${url}: the data doesn't have the expected shape`);
  return data;
}

const isProductList = (data: unknown): data is Product[] => Array.isArray(data) && data.every(isProduct);

// The service: the rest of the app calls this and gets real Product objects, or an error
export const productService = {
  list: (signal?: AbortSignal) => getJSON("/products.json", isProductList, signal),
};
