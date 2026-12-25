import { useState } from "react";
import { cartRows, formatEGP, setQty, subtotal } from "./cart.ts";
import { CartRow } from "./CartRow.tsx";
import { CouponForm } from "./CouponForm.tsx";
import type { CartLine } from "./types.ts";

// "speaker" was in the cart, but the shop no longer sells it
const SAVED_CART: CartLine[] = [
  { id: "lamp", qty: 2 },
  { id: "mouse", qty: 1 },
  { id: "speaker", qty: 1 },
];

export function App() {
  const [lines, setLines] = useState<CartLine[]>(SAVED_CART);
  const [percent, setPercent] = useState(0);

  const rows = cartRows(lines);
  const sub = subtotal(rows);
  const total = sub - Math.round((sub * percent) / 100);

  return (
    <main>
      <h1>Your cart</h1>
      <table>
        <thead>
          <tr>
            <th scope="col">Product</th>
            <th scope="col">Price</th>
            <th scope="col">Qty</th>
            <th scope="col"><span className="visually-hidden">Actions</span></th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <CartRow
              key={row.id}
              row={row}
              onQty={(id, qty) => setLines((ls) => setQty(ls, id, qty))}
              onRemove={(id) => setLines((ls) => ls.filter((l) => l.id !== id))}
            />
          ))}
        </tbody>
      </table>
      <CouponForm onApply={setPercent} />
      <p className="total">Total: <span data-testid="total">{formatEGP(total)}</span></p>
    </main>
  );
}
