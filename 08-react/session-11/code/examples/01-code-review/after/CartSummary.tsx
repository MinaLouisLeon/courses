// AFTER: typed props, values computed during render, stable keys, real buttons, the parent owns the state.
import { PRODUCTS } from "../../../src/data/products.ts";
import { formatEGP, shippingFor, subtotalOf, lineTotal, type CartLine } from "./cart.ts";

interface Props {
  lines: CartLine[];
  onRemove: (id: string) => void;
}

export function CartSummary({ lines, onRemove }: Props) {
  const subtotal = subtotalOf(lines); // derived: no state, no effect, never out of sync
  const shipping = shippingFor(subtotal);
  if (lines.length === 0) return <p>Your cart is empty.</p>;
  return (
    <section aria-labelledby="cart-summary-title">
      <h2 id="cart-summary-title">Your cart</h2>
      <ul>
        {lines.map((line) => {
          const name = PRODUCTS.find((p) => p.id === line.id)?.name ?? line.id;
          return (
            <li key={line.id}>
              {name} × {line.qty} · {formatEGP(lineTotal(line))}{" "}
              <button type="button" onClick={() => onRemove(line.id)}>
                Remove <span className="visually-hidden">{name}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <dl>
        <dt>Subtotal</dt><dd>{formatEGP(subtotal)}</dd>
        <dt>Shipping</dt><dd>{shipping === 0 ? "Free" : formatEGP(shipping)}</dd>
        <dt>Total</dt><dd>{formatEGP(subtotal + shipping)}</dd>
      </dl>
    </section>
  );
}
