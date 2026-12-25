// useEffect: synchronise with things outside React, and clean up after yourself.
import { useEffect, useState } from "react";
import { searchProducts, slowQueries } from "../../src/data/api.ts";
import { formatEGP, type Product } from "../../src/data/products.ts";

function TitleSync() {
  const [count, setCount] = useState(0);
  // Runs after every render where count changed: keeps the tab title in sync with the state
  useEffect(() => {
    const previous = document.title;
    document.title = `Cart (${count}) · ShopLite`;
    return () => {
      document.title = previous; // cleanup: put things back
    };
  }, [count]);
  return (
    <div className="card">
      <h2 className="h6">Sync the tab title</h2>
      <button type="button" onClick={() => setCount((c) => c + 1)}>Add to cart ({count})</button>
      <p className="hint">Look at the browser tab.</p>
    </div>
  );
}

function Clock({ log }: { log: (line: string) => void }) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    log("effect: start the interval");
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => {
      log("cleanup: clear the interval");
      clearInterval(id); // without this, every mount leaves an interval running forever
    };
  }, [log]);
  return <p className="timer">{now.toLocaleTimeString("en-GB")}</p>;
}

function ClockCard() {
  const [shown, setShown] = useState(true);
  const [lines, setLines] = useState<string[]>([]);
  // A stable function (state setters never change), so the effect doesn't restart on every render
  const [log] = useState(() => (line: string) => setLines((all) => [...all.slice(-7), line]));
  return (
    <div className="card">
      <h2 className="h6">Subscribe and clean up</h2>
      <button type="button" onClick={() => setShown((s) => !s)}>{shown ? "Hide" : "Show"} the clock</button>
      {shown && <Clock log={log} />}
      <ul className="log">{lines.map((l, i) => <li key={i}>{l}</li>)}</ul>
      <p className="hint">StrictMode mounts, cleans up and mounts again on the first render: a cleanup bug shows straight away.</p>
    </div>
  );
}

function WindowWidth() {
  const [width, setWidth] = useState(() => window.innerWidth);
  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []); // [] = only after the first render (and clean up when the component goes)
  return (
    <div className="card">
      <h2 className="h6">Browser events</h2>
      <p className="timer">{width}px</p>
    </div>
  );
}

function Search() {
  const [query, setQuery] = useState("");
  const [answer, setAnswer] = useState<{ query: string; products?: Product[]; failed?: boolean } | null>(null);
  const [buggy, setBuggy] = useState(false);

  useEffect(() => {
    slowQueries["l"] = 2000; // "l" answers late, after "la": a race
    if (!query.trim()) return;
    const controller = new AbortController();
    searchProducts(query, controller.signal)
      .then((products) => setAnswer({ query, products }))
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return; // we cancelled it: not an error
        setAnswer({ query, failed: true });
      });
    return () => {
      if (!buggy) controller.abort(); // the query changed: cancel the old request so its answer can't win
    };
  }, [query, buggy]);

  // Worked out during render, not stored: nothing to keep in sync
  const blank = !query.trim();
  const loading = !blank && answer?.query !== query && !buggy;
  const products = blank ? [] : (answer?.products ?? []);
  return (
    <div className="card">
      <h2 className="h6">Fetch data, and cancel what's stale</h2>
      <label>Search <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} /></label>
      <label className="hint"> <input type="checkbox" checked={buggy} onChange={(e) => setBuggy(e.target.checked)} /> No cleanup (buggy)</label>
      <p className="hint">Type “la” quickly: “l” answers after two seconds. Without the cleanup, its results replace the right ones.</p>
      <p aria-live="polite">{loading ? "Searching…" : answer?.failed && !blank ? "Search failed." : `${products.length} found${answer && !blank ? ` for “${answer.query}”` : ""}`}</p>
      <ul>{products.map((p) => <li key={p.id}>{p.name} · {formatEGP(p.price)}</li>)}</ul>
    </div>
  );
}

export function EffectsDemo() {
  return (
    <div className="cols">
      <TitleSync />
      <ClockCard />
      <WindowWidth />
      <Search />
    </div>
  );
}
