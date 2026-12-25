// memo, useMemo and useCallback, with render counts. Try npm run dev:compiler: React Compiler adds them for you.
import { memo, useCallback, useMemo, useState } from "react";
import { makeCatalogue } from "../../src/data/catalogue.ts";
import { formatEGP, type Product } from "../../src/data/products.ts";
import { countRender, renderCounts } from "../../src/perf/renderCount.ts";

const CATALOGUE = makeCatalogue(60);
let filterRuns = 0;

function filterAndSort(products: Product[], query: string, sort: "price" | "name") {
  filterRuns++;
  const q = query.toLowerCase();
  return products.filter((p) => p.name.toLowerCase().includes(q)).toSorted((a, b) =>
    sort === "price" ? a.price - b.price : a.name.localeCompare(b.name),
  );
}

interface CardProps {
  product: Product;
  onAdd: (id: string) => void;
}

function PlainCard({ product, onAdd }: CardProps) {
  countRender(`plain:${product.id}`);
  return (
    <li>
      {product.name} · {formatEGP(product.price)} <button type="button" onClick={() => onAdd(product.id)}>Add</button>
    </li>
  );
}

// memo: skip re-rendering when every prop is the same as last time (compared with Object.is)
const MemoCard = memo(function MemoCard({ product, onAdd }: CardProps) {
  countRender(`memo:${product.id}`);
  return (
    <li>
      {product.name} · {formatEGP(product.price)} <button type="button" onClick={() => onAdd(product.id)}>Add</button>
    </li>
  );
});

function total(prefix: string) {
  return Object.entries(renderCounts).filter(([k]) => k.startsWith(prefix)).reduce((n, [, v]) => n + v, 0);
}

export function MemoDemo() {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<"price" | "name">("price");
  const [cart, setCart] = useState(0);
  const [note, setNote] = useState("");

  // useMemo: keep the result until query or sort change (typing a note doesn't re-filter)
  const shown = useMemo(() => filterAndSort(CATALOGUE, query, sort), [query, sort]);
  // useCallback: the same function on every render, so memo(MemoCard) sees an unchanged prop
  const add = useCallback((_id: string) => setCart((n) => n + 1), []);
  const addUnstable = (_id: string) => setCart((n) => n + 1); // a new function every render

  return (
    <div>
      <p className="row">
        <label>Search <input value={query} onChange={(e) => setQuery(e.target.value)} /></label>
        <label>
          Sort{" "}
          <select value={sort} onChange={(e) => setSort(e.target.value as "price" | "name")}>
            <option value="price">Price</option>
            <option value="name">Name</option>
          </select>
        </label>
        <label>Note (unrelated state) <input value={note} onChange={(e) => setNote(e.target.value)} /></label>
        <span className="badge">Cart: {cart}</span>
      </p>
      <div className="cols">
        <ul className="list" aria-label="Plain cards">{shown.slice(0, 15).map((p) => <PlainCard key={p.id} product={p} onAdd={addUnstable} />)}</ul>
        <ul className="list" aria-label="Memo cards, unstable callback">
          {shown.slice(0, 15).map((p) => <UnstableMemoCard key={p.id} product={p} onAdd={addUnstable} />)}
        </ul>
        <ul className="list" aria-label="Memo cards with useCallback">{shown.slice(0, 15).map((p) => <MemoCard key={p.id} product={p} onAdd={add} />)}</ul>
      </div>
      <RenderStats />
    </div>
  );
}

// Rendered after the lists (React renders children in order), so it reads this render's counts
function RenderStats() {
  return (
    <p className="hint">
      Filter runs: <span className="count">{filterRuns}</span> · plain cards rendered{" "}
      <span className="count">{total("plain:")}</span> · memo cards with an unstable onAdd{" "}
      <span className="count">{total("memo-unstable:")}</span> · memo cards with useCallback{" "}
      <span className="count">{total("memo:")}</span>
    </p>
  );
}

const UnstableMemoCard = memo(function UnstableMemoCard({ product, onAdd }: CardProps) {
  countRender(`memo-unstable:${product.id}`);
  return (
    <li>
      {product.name} <button type="button" onClick={() => onAdd(product.id)}>Add</button>
    </li>
  );
});
