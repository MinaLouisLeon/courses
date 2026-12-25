import { PRODUCTS, formatEGP } from "../../src/data/products.ts";
import { countRender, renderCounts } from "../../src/perf/renderCount.ts";
import { useCart, useCartDispatch } from "./CartContext.ts";
import { CartProvider } from "./CartProvider.tsx";
import { countOf, subtotalOf } from "./cartReducer.ts";

function AddButton({ id }: { id: string }) {
  countRender(`add:${id}`);
  const dispatch = useCartDispatch(); // only dispatch: this button doesn't re-render when the cart changes
  const p = PRODUCTS.find((x) => x.id === id)!;
  return (
    <button type="button" onClick={() => dispatch({ type: "added", id })}>
      Add {p.name} <span className="count">{renderCounts[`add:${id}`]}</span>
    </button>
  );
}

function CartBadge() {
  countRender("badge");
  const lines = useCart();
  return <span className="badge">Cart ({countOf(lines)}) <span className="count">{renderCounts.badge}</span></span>;
}

function CartPanel() {
  const lines = useCart();
  const dispatch = useCartDispatch();
  if (lines.length === 0) return <p>Your cart is empty.</p>;
  return (
    <div>
      <ul>
        {lines.map((l) => {
          const p = PRODUCTS.find((x) => x.id === l.id)!;
          return (
            <li key={l.id} className="row">
              {p.name} × {l.qty}
              <button type="button" onClick={() => dispatch({ type: "qtyChanged", id: l.id, qty: l.qty - 1 })}>−</button>
              <button type="button" onClick={() => dispatch({ type: "removed", id: l.id })}>Remove</button>
            </li>
          );
        })}
      </ul>
      <p className="price">Subtotal: {formatEGP(subtotalOf(lines))}</p>
      <button type="button" onClick={() => dispatch({ type: "cleared" })}>Clear</button>
    </div>
  );
}

export function ReducerDemo() {
  return (
    <CartProvider>
      <div className="cols">
        <div className="card">
          <p><CartBadge /></p>
          <p className="row">
            <AddButton id="lamp" />
            <AddButton id="hub" />
            <AddButton id="mouse" />
          </p>
          <p className="hint">The buttons' counts stay the same as the cart changes; the badge's goes up. Reload: the cart is saved.</p>
        </div>
        <div className="card"><CartPanel /></div>
      </div>
    </CartProvider>
  );
}
