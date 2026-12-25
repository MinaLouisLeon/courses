// Given: components that use the cart. Don't change this file.
import { PRODUCTS, formatEGP } from "../../src/data/products.ts";
import { countRender } from "../../src/perf/renderCount.ts";
import { useCart, useCartDispatch } from "./CartContext.tsx";
import { countOf, subtotalOf } from "./cartReducer.ts";

export function AddButton({ id }: { id: string }) {
  countRender(`add:${id}`);
  const dispatch = useCartDispatch();
  const p = PRODUCTS.find((x) => x.id === id)!;
  return <button type="button" onClick={() => dispatch({ type: "added", id })}>Add {p.name}</button>;
}

export function CartBadge() {
  countRender("badge");
  const lines = useCart();
  return <span aria-label="Cart">Cart ({countOf(lines)})</span>;
}

export function CartSummary() {
  const lines = useCart();
  const dispatch = useCartDispatch();
  return (
    <div>
      <ul aria-label="Cart lines">
        {lines.map((l) => (
          <li key={l.id}>
            {PRODUCTS.find((p) => p.id === l.id)?.name} × {l.qty}{" "}
            <button type="button" onClick={() => dispatch({ type: "removed", id: l.id })}>Remove {l.id}</button>
          </li>
        ))}
      </ul>
      <p>Subtotal: {formatEGP(subtotalOf(lines))}</p>
    </div>
  );
}
