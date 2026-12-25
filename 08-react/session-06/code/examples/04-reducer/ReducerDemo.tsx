import { useReducer, useState } from "react";
import { PRODUCTS, formatEGP } from "../../src/data/products.ts";
import { cartReducer, countOf, emptyCart, subtotalOf, type CartAction, type CartState } from "./cartReducer.ts";

function loadCart(): CartState {
  try {
    return JSON.parse(localStorage.getItem("shoplite.cart") ?? "") as CartState;
  } catch {
    return emptyCart;
  }
}

export function ReducerDemo() {
  // The third argument is an initialiser, like useState(fn): it runs on the first render only
  const [cart, dispatch] = useReducer(cartReducer, null, loadCart);
  const [log, setLog] = useState<string[]>([]);

  function send(action: CartAction) {
    dispatch(action);
    setLog((all) => [...all.slice(-6), JSON.stringify(action)]);
  }
  const save = () => localStorage.setItem("shoplite.cart", JSON.stringify(cart));

  return (
    <div className="cols">
      <div className="grid">
        {PRODUCTS.filter((p) => p.stock > 0).slice(0, 4).map((p) => (
          <article key={p.id} className="card">
            <h3 className="h6">{p.name}</h3>
            <p className="price">{formatEGP(p.price)}</p>
            <button type="button" className="primary" onClick={() => send({ type: "added", id: p.id })}>Add to cart</button>
          </article>
        ))}
      </div>
      <div className="card">
        <h2 className="h6">Cart ({countOf(cart)})</h2>
        <ul>
          {cart.lines.map((l) => (
            <li key={l.id} className="row">
              {PRODUCTS.find((p) => p.id === l.id)?.name}
              <input
                type="number"
                min={0}
                value={l.qty}
                aria-label="Quantity"
                style={{ width: "4.5rem" }}
                onChange={(e) => send({ type: "qtyChanged", id: l.id, qty: Number(e.target.value) })}
              />
              <button type="button" onClick={() => send({ type: "removed", id: l.id })}>Remove</button>
            </li>
          ))}
        </ul>
        <p className="price">Subtotal: {formatEGP(subtotalOf(cart))}</p>
        <p className="row">
          <button type="button" onClick={() => send({ type: "cleared" })}>Clear</button>
          <button type="button" onClick={save}>Save (then reload the page)</button>
        </p>
        <ul className="log">{log.map((l, i) => <li key={i}>{l}</li>)}</ul>
      </div>
    </div>
  );
}
