// Task 01, part 2 solution.
import { useCallback, useMemo, useState } from "react";
import { PRODUCTS } from "../../src/data/products.ts";
import { filterProducts } from "./filterProducts.ts";
import { ProductCard } from "./ProductCard.tsx";

export function ProductBrowser() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [note, setNote] = useState("");
  const [cart, setCart] = useState<Record<string, number>>({});

  const shown = useMemo(() => filterProducts(PRODUCTS, query, category), [query, category]);
  // No dependencies: the functional update reads the latest cart, so the function never needs to change
  const add = useCallback((id: string) => setCart((c) => ({ ...c, [id]: (c[id] ?? 0) + 1 })), []);

  return (
    <div>
      <label>Search <input value={query} onChange={(e) => setQuery(e.target.value)} /></label>
      <label>
        Category{" "}
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All</option>
          <option>Accessories</option>
          <option>Audio</option>
          <option>Bags</option>
          <option>Keyboards and mice</option>
        </select>
      </label>
      <label>Note to the seller <input value={note} onChange={(e) => setNote(e.target.value)} /></label>
      <p>{Object.values(cart).reduce((n, q) => n + q, 0)} in cart</p>
      <ul aria-label="Products">
        {shown.map((p) => <ProductCard key={p.id} product={p} inCart={cart[p.id] ?? 0} onAdd={add} />)}
      </ul>
    </div>
  );
}
