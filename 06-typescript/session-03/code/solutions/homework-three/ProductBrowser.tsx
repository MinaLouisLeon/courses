// ProductBrowser.tsx
import { useState } from "react";
import type { ChangeEvent } from "react";
import { useProducts } from "./useProducts.ts";
import type { Product, ProductService, Sort } from "./types.ts";

const SORTS: readonly { value: Sort; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
];

const formatEGP = (amount: number) => `${amount.toLocaleString("en-US")} EGP`;

function visible(products: readonly Product[], query: string, sort: Sort): Product[] {
  const q = query.trim().toLowerCase();
  const found = q === "" ? [...products] : products.filter((p) => p.name.toLowerCase().includes(q));
  if (sort === "price-asc") return found.toSorted((a, b) => a.price - b.price);
  if (sort === "price-desc") return found.toSorted((a, b) => b.price - a.price);
  return found;
}

export function ProductBrowser({ service }: { service: ProductService }) {
  const { state, reload } = useProducts(service);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("featured");

  if (state.status === "loading") return <p>Loading products…</p>;
  if (state.status === "error") {
    return (
      <div>
        <p role="alert">Couldn't load products: {state.message}</p>
        <button type="button" onClick={reload}>Try again</button>
      </div>
    );
  }

  const shown = visible(state.products, query, sort);
  return (
    <section>
      <label htmlFor="search">Search</label>
      <input id="search" type="search" value={query} onChange={(e: ChangeEvent<HTMLInputElement>) => setQuery(e.target.value)} />
      <label htmlFor="sort">Sort</label>
      <select id="sort" value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
        {SORTS.map((s) => (
          <option key={s.value} value={s.value}>{s.label}</option>
        ))}
      </select>
      <p role="status">Showing {shown.length} of {state.products.length} products</p>
      {shown.length === 0 ? (
        <p>No products match.</p>
      ) : (
        <ul>
          {shown.map((p) => (
            <li key={p.id}>{p.name}: {formatEGP(p.price)}</li>
          ))}
        </ul>
      )}
    </section>
  );
}
