// URL search parameters as state: /products?category=Audio&sort=price-asc can be bookmarked and shared.
import { Link, useSearchParams } from "react-router";
import { formatEGP, PRODUCTS } from "../../../src/data/products.ts";

const CATEGORIES = [...new Set(PRODUCTS.map((p) => p.category))];

export function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get("category") ?? "";
  const sort = searchParams.get("sort") ?? "featured";

  function update(name: string, value: string) {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(name, value);
    else next.delete(name); // keep the URL tidy
    setSearchParams(next);
  }

  const visible = PRODUCTS
    .filter((p) => !category || p.category === category)
    .toSorted((a, b) => (sort === "price-asc" ? a.price - b.price : sort === "price-desc" ? b.price - a.price : 0));

  return (
    <>
      <h1>All products</h1>
      <div className="row">
        <label>
          Category{" "}
          <select value={category} onChange={(e) => update("category", e.target.value)}>
            <option value="">All categories</option>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>
        <label>
          Sort{" "}
          <select value={sort} onChange={(e) => update("sort", e.target.value === "featured" ? "" : e.target.value)}>
            <option value="featured">Featured</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
          </select>
        </label>
      </div>
      <ul className="grid" style={{ listStyle: "none", padding: 0 }}>
        {visible.map((p) => (
          <li key={p.id} className="card">
            <img src={`/images/products/${p.id}-400.jpg`} alt="" width={400} height={300} />
            {/* Link: navigates without reloading the page */}
            <h2 className="h6"><Link to={`/products/${p.id}`}>{p.name}</Link></h2>
            <p className="price">{formatEGP(p.price)}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
