// Task 03, part 2 solution: search parameters as state, and navigate(-1).
import { useNavigate, useSearchParams } from "react-router";
import { PRODUCTS } from "../../src/data/products.ts";

export const CATEGORIES = [...new Set(PRODUCTS.map((p) => p.category))];

export function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get("category") ?? "";
  const sort = searchParams.get("sort") ?? "featured";

  function update(name: string, value: string, empty: string) {
    const next = new URLSearchParams(searchParams);
    if (value === empty) next.delete(name);
    else next.set(name, value);
    setSearchParams(next);
  }

  const visible = PRODUCTS.filter((p) => !category || p.category === category).toSorted((a, b) =>
    sort === "price-asc" ? a.price - b.price : sort === "price-desc" ? b.price - a.price : 0,
  );

  return (
    <>
      <h1>All products</h1>
      <label>
        Category{" "}
        <select value={category} onChange={(e) => update("category", e.target.value, "")}>
          <option value="">All categories</option>
          {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </label>
      <label>
        Sort{" "}
        <select value={sort} onChange={(e) => update("sort", e.target.value, "featured")}>
          <option value="featured">Featured</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
        </select>
      </label>
      <ul aria-label="Products">
        {visible.map((p) => <li key={p.id}>{p.name}</li>)}
      </ul>
    </>
  );
}

export function BackButton() {
  const navigate = useNavigate();
  return <button type="button" onClick={() => navigate(-1)}>← Back</button>;
}
