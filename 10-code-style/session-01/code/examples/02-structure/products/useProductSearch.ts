// The logic: what the search box and the sort do to the list. No markup, so it's easy to test and to reuse.
import { useState } from "react";
import type { Product } from "./products.ts";

export type SortOrder = "name" | "price-asc" | "price-desc";

const compare: Record<SortOrder, (a: Product, b: Product) => number> = {
  name: (a, b) => a.name.localeCompare(b.name),
  "price-asc": (a, b) => a.price - b.price,
  "price-desc": (a, b) => b.price - a.price,
};

export function useProductSearch(products: readonly Product[]) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortOrder>("name");

  // Derived during render, not stored: there's nothing to keep in sync
  const needle = query.trim().toLowerCase();
  const results = products.filter((p) => p.name.toLowerCase().includes(needle)).sort(compare[sort]);

  return { query, setQuery, sort, setSort, results };
}
