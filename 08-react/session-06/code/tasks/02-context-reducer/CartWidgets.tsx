// Given: components that use the cart. Don't change this file.
import { PRODUCTS, formatEGP } from "../../src/data/products.ts";
import { useCart } from "./CartContext.tsx";

export function CartBadge() {
  const { count } = useCart();
  return <span aria-label="Cart">Cart ({count})</span>;
}

export function AddToCartButton({ id }: { id: string }) {
  const { add } = useCart();
  const p = PRODUCTS.find((x) => x.id === id)!;
  return <button type="button" onClick={() => add(id)}>Add {p.name}</button>;
}

export function CartLines() {
  const { lines, subtotal, setQty, remove, clear } = useCart();
  if (lines.length === 0) return <p>Your cart is empty.</p>;
  return (
    <div>
      <ul aria-label="Cart lines">
        {lines.map((l) => {
          const p = PRODUCTS.find((x) => x.id === l.id)!;
          return (
            <li key={l.id}>
              {p.name} × {l.qty}{" "}
              <button type="button" onClick={() => setQty(l.id, l.qty - 1)}>One less {p.name}</button>
              <button type="button" onClick={() => remove(l.id)}>Remove {p.name}</button>
            </li>
          );
        })}
      </ul>
      <p>Subtotal: {formatEGP(subtotal)}</p>
      <button type="button" onClick={clear}>Clear the cart</button>
    </div>
  );
}
