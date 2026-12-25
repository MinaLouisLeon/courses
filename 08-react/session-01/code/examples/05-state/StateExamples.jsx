// State: data a component owns and changes. Changing it re-renders the component.
import { useState } from "react";
import { formatEGP, PRODUCTS } from "../../src/data/products.js";

export function QuantityPicker({ max = 10 }) {
  const [qty, setQty] = useState(1);
  return (
    <span className="qty">
      <button type="button" aria-label="Decrease quantity" disabled={qty <= 1} onClick={() => setQty(qty - 1)}>−</button>
      <output aria-live="polite">{qty}</output>
      <button type="button" aria-label="Increase quantity" disabled={qty >= max} onClick={() => setQty(qty + 1)}>+</button>
    </span>
  );
}

// State is a snapshot: inside one event, count is the value from this render
export function SnapshotGotcha() {
  const [count, setCount] = useState(0);
  return (
    <p className="row">
      <button type="button" onClick={() => { setCount(count + 1); setCount(count + 1); setCount(count + 1); }}>+3 (wrong): {count}</button>
      <button type="button" onClick={() => { setCount((c) => c + 1); setCount((c) => c + 1); setCount((c) => c + 1); }}>+3 (updater): {count}</button>
    </p>
  );
}

// State for a filter; the visible list is DERIVED, not stored
export function FilterState() {
  const [category, setCategory] = useState("");
  const visible = PRODUCTS.filter((p) => !category || p.category === category);
  return (
    <>
      <label>Category{" "}
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All</option>
          {[...new Set(PRODUCTS.map((p) => p.category))].map((c) => <option key={c}>{c}</option>)}
        </select>
      </label>
      <ul>{visible.map((p) => <li key={p.id}>{p.name}</li>)}</ul>
    </>
  );
}

// Lifting state up: two children share the cart, so the parent owns it and passes it down
function AddList({ onAdd }) {
  return (
    <ul>
      {PRODUCTS.slice(0, 3).map((p) => (
        <li key={p.id}>{p.name} <button type="button" onClick={() => onAdd(p)}>Add</button></li>
      ))}
    </ul>
  );
}
function CartTotal({ items }) {
  const total = items.reduce((sum, p) => sum + p.price, 0);
  return <p><strong>{items.length} items · {formatEGP(total)}</strong></p>;
}
export function MiniCart() {
  const [items, setItems] = useState([]);
  return (
    <>
      <AddList onAdd={(p) => setItems([...items, p])} /> {/* a new array: never push into state */}
      <CartTotal items={items} />
    </>
  );
}
