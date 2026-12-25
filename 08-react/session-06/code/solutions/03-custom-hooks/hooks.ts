// Task 03 solution.
import { useEffect, useState } from "react";
import { searchProducts } from "../../src/data/api.ts";
import type { Product } from "../../src/data/products.ts";

export function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved === null ? initial : (JSON.parse(saved) as T);
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);
  return [value, setValue] as const;
}

export function useDebouncedValue<T>(value: T, ms: number): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), ms);
    return () => clearTimeout(id);
  }, [value, ms]);
  return debounced;
}

export type SearchState =
  | { status: "idle" | "loading" | "success"; products: Product[] }
  | { status: "error"; products: Product[]; error: string };

export function useProductSearch(query: string): SearchState {
  // Store only the answers; "idle" and "loading" are worked out from the query during render
  const [answer, setAnswer] = useState<{ query: string; state: SearchState } | null>(null);
  useEffect(() => {
    if (!query.trim()) return;
    const controller = new AbortController();
    searchProducts(query, controller.signal).then(
      (products) => setAnswer({ query, state: { status: "success", products } }),
      (error: unknown) => {
        if (controller.signal.aborted) return; // cancelled on purpose
        const message = error instanceof Error ? error.message : String(error);
        setAnswer({ query, state: { status: "error", products: [], error: message } });
      },
    );
    return () => controller.abort();
  }, [query]);

  if (!query.trim()) return { status: "idle", products: [] };
  if (answer?.query !== query) return { status: "loading", products: [] };
  return answer.state;
}
