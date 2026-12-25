// Task 01: this component works, and the first describe block in the tests proves it ("characterization tests").
// Refactor it WITHOUT changing what it does. See README.md.
import { useEffect, useState } from "react";
import { PRODUCTS, formatEGP, type Product } from "../../src/data/products.ts";

export type Sort = "featured" | "price-asc" | "price-desc";

export interface Filters {
  query: string;
  category: string;
  inStockOnly: boolean;
  sort: Sort;
}

/** TODO: pure function: products → filtered and sorted products. */
export function filterProducts(products: Product[], filters: Filters): Product[] {
  void filters;
  return products;
}

/** TODO: a hook that owns the filters and returns { filters, setFilter, reset, results }. */
export function useProductFilters(products: Product[]): {
  filters: Filters;
  setFilter: <K extends keyof Filters>(key: K, value: Filters[K]) => void;
  reset: () => void;
  results: Product[];
} | null {
  void products;
  return null;
}

export function ProductFilters() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("");
  const [stock, setStock] = useState(false);
  const [sort, setSort] = useState("featured");
  const [results, setResults] = useState<Product[]>(PRODUCTS);

  useEffect(() => {
    let r = PRODUCTS.filter((p) => p.name.toLowerCase().indexOf(q.toLowerCase().trim()) != -1);
    if (cat != "") r = r.filter((p) => p.category == cat);
    if (stock) r = r.filter((p) => p.stock > 0);
    if (sort == "price-asc") r = r.sort((a, b) => a.price - b.price);
    if (sort == "price-desc") r = r.sort((a, b) => b.price - a.price);
    setResults(r);
  }, [q, cat, stock, sort]);

  return (
    <div>
      <label>Search <input value={q} onChange={(e) => setQ(e.target.value)} /></label>
      <label>
        Category
        <select value={cat} onChange={(e) => setCat(e.target.value)}>
          <option value="">All</option>
          {[...new Set(PRODUCTS.map((p) => p.category))].map((c) => <option key={c}>{c}</option>)}
        </select>
      </label>
      <label><input type="checkbox" checked={stock} onChange={(e) => setStock(e.target.checked)} /> In stock only</label>
      <label>
        Sort
        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="featured">Featured</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
        </select>
      </label>
      <button type="button" onClick={() => { setQ(""); setCat(""); setStock(false); setSort("featured"); }}>Reset</button>
      <p>{results.length} products</p>
      <ul aria-label="Results">
        {results.map((p, i) => <li key={i}>{p.name} · {formatEGP(p.price)}</li>)}
      </ul>
    </div>
  );
}
