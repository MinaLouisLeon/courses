// Task 03: three custom hooks. Tests use renderHook.
import { useState } from "react";
import type { Product } from "../../src/data/products.ts";
// import { searchProducts } from "../../src/data/api.ts";

/**
 * Like useState, but saved in localStorage as JSON under `key`.
 * - The first value comes from storage (read it only on the first render), or `initial` if missing or not valid JSON.
 * - The setter accepts a value or a function, like useState's.
 */
export function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(initial); // TODO
  void key;
  return [value, setValue] as const;
}

/** `value`, but only once it has stayed the same for `ms` milliseconds. */
export function useDebouncedValue<T>(value: T, ms: number): T {
  void ms; // TODO
  return value;
}

export type SearchState =
  | { status: "idle" | "loading" | "success"; products: Product[] }
  | { status: "error"; products: Product[]; error: string };

/**
 * Calls searchProducts(query, signal) whenever `query` changes.
 * - A blank query: { status: "idle", products: [] }, and no request.
 * - While waiting: status "loading"; then "success" with the products, or "error" with the error's message.
 * - When the query changes (or the component unmounts) before the answer, abort the old request: its answer must
 *   never be shown.
 */
export function useProductSearch(query: string): SearchState {
  void query; // TODO
  return { status: "idle", products: [] };
}
