// Homework two solution.
import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import { formatEGP } from "../../src/data/products.js";

export function Filters({ filters, categories, onChange }) {
  function handleChange(e) {
    const { name, type, value, checked } = e.target;
    onChange({ ...filters, [name]: type === "checkbox" ? checked : value });
  }
  return (
    <form role="search" aria-label="Filter products" className="row" onSubmit={(e) => e.preventDefault()}>
      <label>Search <input type="search" name="query" value={filters.query} onChange={handleChange} /></label>
      <label>
        Category{" "}
        <select name="category" value={filters.category} onChange={handleChange}>
          <option value="">All categories</option>
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </label>
      <label><input type="checkbox" name="inStockOnly" checked={filters.inStockOnly} onChange={handleChange} /> In stock only</label>
    </form>
  );
}

export function QuickView({ product, onClose }) {
  if (!product) return null;
  return createPortal(
    <div className="overlay">
      <div role="dialog" aria-modal="true" aria-label={product.name} className="dialog">
        <h2>{product.name}</h2>
        <p>{formatEGP(product.price)}</p>
        <p>{product.description}</p>
        <button type="button" onClick={onClose}>Close</button>
      </div>
    </div>,
    document.body,
  );
}

export function ProductBrowser({ products }) {
  const [filters, setFilters] = useState({ query: "", category: "", inStockOnly: false });
  const [viewing, setViewing] = useState(null);
  const buttons = useRef(new Map());
  const categories = [...new Set(products.map((p) => p.category))];
  const q = filters.query.trim().toLowerCase();
  const visible = products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) &&
      (!filters.category || p.category === filters.category) &&
      (!filters.inStockOnly || p.stock > 0),
  );

  function close() {
    const id = viewing.id;
    setViewing(null);
    buttons.current.get(id)?.focus(); // back to the button that opened it
  }

  return (
    <>
      <Filters filters={filters} categories={categories} onChange={setFilters} />
      {visible.length === 0 ? (
        <p>No products match your filters.</p>
      ) : (
        <ul aria-label="Products">
          {visible.map((p) => (
            <li key={p.id}>
              {p.name}{" "}
              <button
                type="button"
                ref={(node) => {
                  buttons.current.set(p.id, node);
                  return () => buttons.current.delete(p.id);
                }}
                onClick={() => setViewing(p)}
              >
                Quick view {p.name}
              </button>
            </li>
          ))}
        </ul>
      )}
      <QuickView product={viewing} onClose={close} />
    </>
  );
}
