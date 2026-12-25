import { CartProvider, useCart } from "./CartContext.tsx";
import { SAMPLE } from "../types.ts";

function CartBadge() {
  const { count } = useCart();     // count: number, no null check needed here
  return <p role="status">Cart: {count} items</p>;
}

function AddButtons() {
  const { add } = useCart();
  return (
    <p>
      {SAMPLE.map((p) => (
        <button key={p.id} type="button" onClick={() => add(p.id)}>Add {p.id}</button>
      ))}
    </p>
  );
}

export function ContextDemo() {
  return (
    <div className="card">
      <CartProvider>
        <CartBadge />
        <AddButtons />
      </CartProvider>
    </div>
  );
}
