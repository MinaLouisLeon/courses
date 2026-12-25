import { formatEGP } from "../../src/data/products.ts";
import { useDebouncedValue, useLocalStorage, useOnlineStatus, useProductSearch, useToggle } from "./hooks.ts";

function DebouncedSearch() {
  const [query, setQuery] = useLocalStorage("shoplite.lastSearch", "");
  const debounced = useDebouncedValue(query, 300);
  const search = useProductSearch(debounced); // hooks compose: one hook's output is another's input
  return (
    <div className="card">
      <h2 className="h6">useLocalStorage + useDebouncedValue + useProductSearch</h2>
      <label>Search <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} /></label>
      <p className="hint">Searching for “{debounced}” · {search.status}</p>
      {search.status === "error" && <p className="error">{search.error}</p>}
      <ul>{search.products.map((p) => <li key={p.id}>{p.name} · {formatEGP(p.price)}</li>)}</ul>
    </div>
  );
}

function Details() {
  const [open, toggle] = useToggle();
  return (
    <div className="card">
      <h2 className="h6">useToggle</h2>
      <button type="button" aria-expanded={open} onClick={toggle}>Delivery details</button>
      {open && <p>Free delivery from 1,000 EGP in Cairo, Giza and Alexandria.</p>}
    </div>
  );
}

function Online() {
  const online = useOnlineStatus();
  return (
    <div className="card">
      <h2 className="h6">useOnlineStatus</h2>
      <p className={online ? "badge" : "badge badge--out"}>{online ? "Online" : "Offline: changes will sync later"}</p>
      <p className="hint">Turn the network off in DevTools (Network → Offline).</p>
    </div>
  );
}

export function CustomHooksDemo() {
  return (
    <div className="cols">
      <DebouncedSearch />
      <Details />
      <Details /> {/* the same hook, a separate state: opening one doesn't open the other */}
      <Online />
    </div>
  );
}
