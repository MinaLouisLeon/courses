import { useEffect, useState } from "react";
import { Provider } from "react-redux";
import { failures } from "../../src/data/api.ts";
import { formatEGP } from "../../src/data/products.ts";
import { fetchProducts, logProductCount, makeStore, useAppDispatch, useAppSelector } from "./productsSlice.ts";

function Products() {
  const dispatch = useAppDispatch();
  const { items, status, error } = useAppSelector((state) => state.products);

  useEffect(() => {
    if (status === "idle") dispatch(fetchProducts()); // load once, when first shown
  }, [status, dispatch]);

  async function reload() {
    // dispatch(thunk) returns a promise; unwrap() throws if the thunk was rejected
    try {
      await dispatch(fetchProducts()).unwrap();
      dispatch(logProductCount());
    } catch {
      /* the slice already stored the error */
    }
  }

  return (
    <>
      <div className="row">
        <button type="button" onClick={reload}>Reload</button>
        <button type="button" onClick={() => { failures.next = true; reload(); }}>Reload with a server error</button>
      </div>
      <p>Status: <span className="badge">{status}</span></p>
      {status === "loading" && <p role="status">Loading products…</p>}
      {status === "failed" && <p role="alert" className="error">Couldn't load products: {error}</p>}
      <ul>{items.map((p) => <li key={p.id}>{p.name} · {formatEGP(p.price)}</li>)}</ul>
    </>
  );
}

export function ThunkDemo() {
  const [store] = useState(makeStore);
  return <Provider store={store}><Products /></Provider>;
}
