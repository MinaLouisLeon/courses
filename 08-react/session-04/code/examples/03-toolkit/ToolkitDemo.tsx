import { useState } from "react";
import { Provider } from "react-redux";
import { formatEGP, PRODUCTS } from "../../src/data/products.ts";
import { cartCleared, itemAdded, quantityChanged, selectCount, selectLines, selectSubtotal } from "./cartSlice.ts";
import { makeStore, useAppDispatch, useAppSelector } from "./store.ts";

function ProductGrid() {
  const dispatch = useAppDispatch();
  return (
    <ul className="grid" style={{ listStyle: "none", padding: 0 }}>
      {PRODUCTS.map((p) => (
        <li key={p.id} className="card">
          <img src={`/images/products/${p.id}-400.jpg`} alt="" width={400} height={300} />
          <h3 className="h6">{p.name}</h3>
          <p className="price">{formatEGP(p.price)}</p>
          <button type="button" className="primary" disabled={p.stock === 0} onClick={() => dispatch(itemAdded(p.id))}>
            {p.stock === 0 ? "Sold out" : "Add to cart"}
          </button>
        </li>
      ))}
    </ul>
  );
}

function Cart() {
  const dispatch = useAppDispatch();
  const count = useAppSelector(selectCount);
  const lines = useAppSelector(selectLines);
  const subtotal = useAppSelector(selectSubtotal);
  return (
    <aside className="card">
      <h2>Cart ({count})</h2>
      {lines.length === 0 ? <p>Your cart is empty.</p> : (
        <ul>
          {lines.map((l) => (
            <li key={l.id}>
              {l.name}{" "}
              <input className="qty" type="number" min={0} aria-label={`Quantity for ${l.name}`} value={l.qty}
                onChange={(e) => dispatch(quantityChanged({ id: l.id, qty: Number(e.target.value) }))} />{" "}
              {formatEGP(l.lineTotal)}
            </li>
          ))}
        </ul>
      )}
      <p><strong>Subtotal: {formatEGP(subtotal)}</strong></p>
      <button type="button" onClick={() => dispatch(cartCleared())}>Clear cart</button>
      <p className="hint">Install the Redux DevTools browser extension to see every action and state.</p>
    </aside>
  );
}

export function ToolkitDemo() {
  const [store] = useState(makeStore);
  return (
    <Provider store={store}>
      <div className="cols"><ProductGrid /><Cart /></div>
    </Provider>
  );
}
