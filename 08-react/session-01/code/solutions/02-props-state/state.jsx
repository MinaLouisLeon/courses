// Task 02 solution.
import { useState } from "react";
import { formatEGP } from "../../src/data/products.js";

export function QuantityPicker({ max = 10 }) {
  const [qty, setQty] = useState(1);
  return (
    <span className="qty">
      <button type="button" aria-label="Decrease quantity" disabled={qty <= 1} onClick={() => setQty(qty - 1)}>−</button>
      <output>{qty}</output>
      <button type="button" aria-label="Increase quantity" disabled={qty >= max} onClick={() => setQty(qty + 1)}>+</button>
    </span>
  );
}

export function QtyStepper({ value, min = 1, max = 10, label = "quantity", onChange }) {
  return (
    <span className="qty">
      <button type="button" aria-label={`Decrease ${label}`} disabled={value <= min} onClick={() => onChange(value - 1)}>−</button>
      <output>{value}</output>
      <button type="button" aria-label={`Increase ${label}`} disabled={value >= max} onClick={() => onChange(value + 1)}>+</button>
    </span>
  );
}

const FREE_DELIVERY = 1000;

export function CartSummary({ items }) {
  const count = items.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = items.reduce((sum, i) => sum + i.qty * i.product.price, 0);
  return (
    <section aria-label="Cart summary">
      <p>{count} {count === 1 ? "item" : "items"} · {formatEGP(subtotal)}</p>
      {count > 0 &&
        (subtotal >= FREE_DELIVERY ? <p>Free delivery</p> : <p>Add {formatEGP(FREE_DELIVERY - subtotal)} more for free delivery</p>)}
    </section>
  );
}

export function MiniShop({ products }) {
  const [quantities, setQuantities] = useState(() => Object.fromEntries(products.map((p) => [p.id, 0])));
  const items = products.filter((p) => quantities[p.id] > 0).map((p) => ({ product: p, qty: quantities[p.id] }));
  return (
    <>
      <ul>
        {products.map((p) => (
          <li key={p.id}>
            {p.name}{" "}
            <QtyStepper value={quantities[p.id]} min={0} max={p.stock} label={p.name}
              onChange={(qty) => setQuantities({ ...quantities, [p.id]: qty })} />
          </li>
        ))}
      </ul>
      <CartSummary items={items} />
    </>
  );
}
