// Task 01 solution: the same behaviour, refactored into a pure function, a hook and a component.
import { useMemo, useState } from "react";
import { PRODUCTS, formatEGP, type Product } from "../../src/data/products.ts";

export type Sort = "featured" | "price-asc" | "price-desc";

export interface Filters {
  query: string;
  category: string;
  inStockOnly: boolean;
  sort: Sort;
}

const DEFAULT_FILTERS: Filters = { query: "", category: "", inStockOnly: false, sort: "featured" };
const CATEGORIES = [...new Set(PRODUCTS.map((p) => p.category))];

const compare: Record<Sort, ((a: Product, b: Product) => number) | null> = {
  featured: null,
  "price-asc": (a, b) => a.price - b.price,
  "price-desc": (a, b) => b.price - a.price,
};

export function filterProducts(products: Product[], { query, category, inStockOnly, sort }: Filters): Product[] {
  const q = query.trim().toLowerCase();
  const found = products.filter(
    (p) => p.name.toLowerCase().includes(q) && (!category || p.category === category) && (!inStockOnly || p.stock > 0),
  );
  const order = compare[sort];
  return order ? found.toSorted(order) : found; // toSorted: never reorders the caller's array
}

export function useProductFilters(products: Product[]) {
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const results = useMemo(() => filterProducts(products, filters), [products, filters]);
  const setFilter = <K extends keyof Filters>(key: K, value: Filters[K]) => setFilters((f) => ({ ...f, [key]: value }));
  const reset = () => setFilters(DEFAULT_FILTERS);
  return { filters, setFilter, reset, results };
}

export function ProductFilters() {
  const { filters, setFilter, reset, results } = useProductFilters(PRODUCTS);
  return (
    <div>
      <label>Search <input value={filters.query} onChange={(e) => setFilter("query", e.target.value)} /></label>
      <label>
        Category
        <select value={filters.category} onChange={(e) => setFilter("category", e.target.value)}>
          <option value="">All</option>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
      </label>
      <label>
        <input type="checkbox" checked={filters.inStockOnly} onChange={(e) => setFilter("inStockOnly", e.target.checked)} /> In stock only
      </label>
      <label>
        Sort
        <select value={filters.sort} onChange={(e) => setFilter("sort", e.target.value as Sort)}>
          <option value="featured">Featured</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
        </select>
      </label>
      <button type="button" onClick={reset}>Reset</button>
      <p>{results.length} products</p>
      <ul aria-label="Results">
        {results.map((p) => <li key={p.id}>{p.name} · {formatEGP(p.price)}</li>)}
      </ul>
    </div>
  );
}
