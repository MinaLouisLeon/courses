import { useState } from "react";
import { Provider } from "react-redux";
import { stats } from "../../src/data/api.ts";
import { formatEGP } from "../../src/data/products.ts";
import { makeStore, searchChanged, useAppDispatch, useAppSelector } from "./searchStore.ts";

function Search() {
  const dispatch = useAppDispatch();
  const { query, results, status } = useAppSelector((state) => state.search);
  return (
    <>
      <label>Search <input value={query} onChange={(e) => dispatch(searchChanged(e.target.value))} placeholder="Try “lamp”" /></label>
      <p className="hint">Requests sent to the server so far: {stats.search}. Type quickly: only the last search is sent.</p>
      {status === "loading" && <p role="status">Searching…</p>}
      {status === "succeeded" && <p>{results.length} found</p>}
      <ul>{results.map((p) => <li key={p.id}>{p.name} · {formatEGP(p.price)}</li>)}</ul>
    </>
  );
}

export function SagaDemo() {
  const [store] = useState(makeStore);
  return <Provider store={store}><Search /></Provider>;
}
