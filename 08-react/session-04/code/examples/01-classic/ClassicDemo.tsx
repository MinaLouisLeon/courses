// Redux on its own: no react-redux. The component subscribes to the store itself.
import { useState, useSyncExternalStore } from "react";
import { formatEGP, PRODUCTS } from "../../src/data/products.ts";
import { actionLog, cartCleared, categoryChosen, itemAdded, itemRemoved, makeClassicStore, selectCount, selectTotal } from "./classicStore.ts";

export function ClassicDemo() {
  const [store] = useState(makeClassicStore); // one store for this demo
  // Subscribe to the store and read its state (react-redux does this for you, in tab 2)
  const state = useSyncExternalStore(store.subscribe, store.getState);
  const visible = PRODUCTS.filter((p) => !state.filters.category || p.category === state.filters.category);

  return (
    <div className="cols">
      <div>
        <h2>Products</h2>
        <label>
          Category{" "}
          <select value={state.filters.category} onChange={(e) => store.dispatch(categoryChosen(e.target.value))}>
            <option value="">All</option>
            {[...new Set(PRODUCTS.map((p) => p.category))].map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>
        <ul>
          {visible.map((p) => (
            <li key={p.id}>
              {p.name} · {formatEGP(p.price)}{" "}
              <button type="button" onClick={() => store.dispatch(itemAdded(p.id))}>Add</button>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h2>Cart: {selectCount(state)} · {formatEGP(selectTotal(state))}</h2>
        <ul>
          {state.cart.items.map((i) => (
            <li key={i.id}>
              {i.id} × {i.qty} <button type="button" onClick={() => store.dispatch(itemRemoved(i.id))}>Remove</button>
            </li>
          ))}
        </ul>
        <button type="button" onClick={() => store.dispatch(cartCleared())}>Clear</button>
        <h3>Logger middleware</h3>
        <ol className="log">{actionLog.slice(0, 6).map((line, n) => <li key={n}>{line}</li>)}</ol>
      </div>
    </div>
  );
}
