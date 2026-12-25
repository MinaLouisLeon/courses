// Lists: map() data to elements. Keys tell React which item is which between renders.
import { Fragment, useState } from "react";
import { formatEGP, PRODUCTS } from "../../src/data/products.js";

// filter + map, with a stable key from the data
export function FilteredList() {
  const [max, setMax] = useState(1000);
  const visible = PRODUCTS.filter((p) => p.price <= max);
  return (
    <>
      <label>Up to {formatEGP(max)} <input type="range" min={300} max={2500} step={50} value={max} onChange={(e) => setMax(Number(e.target.value))} /></label>
      {visible.length === 0 ? <p>Nothing that cheap.</p> : (
        <ul>{visible.map((p) => <li key={p.id}>{p.name} · {formatEGP(p.price)}</li>)}</ul>
      )}
    </>
  );
}

// Why index keys break: each row has its own state (a text input). Reverse the list and compare.
function NoteRow({ product }) {
  return <li>{product.name} <input aria-label={`Note for ${product.name}`} placeholder="type a note" /></li>;
}
export function KeyComparison() {
  const [items, setItems] = useState(PRODUCTS.slice(0, 3));
  return (
    <>
      <button type="button" onClick={() => setItems([...items].reverse())}>Reverse the lists</button>
      <div className="cols">
        <div><h4>key={"{index}"}</h4><ul>{items.map((p, i) => <NoteRow key={i} product={p} />)}</ul></div>
        <div><h4>key={"{product.id}"}</h4><ul>{items.map((p) => <NoteRow key={p.id} product={p} />)}</ul></div>
      </div>
      <p className="hint">Type a note in the first row of each list, then reverse. With index keys the note stays in row 1 and now belongs to the wrong product.</p>
    </>
  );
}

// Several elements per item: a keyed Fragment
export function SpecList() {
  const specs = [["Switches", "Quiet linear"], ["Frame", "Aluminium"], ["Connection", "USB-C"]];
  return (
    <dl>
      {specs.map(([name, value]) => (
        <Fragment key={name}>
          <dt>{name}</dt>
          <dd>{value}</dd>
        </Fragment>
      ))}
    </dl>
  );
}

// Changing a key throws the old component away and makes a new one: an easy way to reset state
function Counter() {
  const [n, setN] = useState(0);
  return <button type="button" onClick={() => setN(n + 1)}>Clicked {n}</button>;
}
export function KeyReset() {
  const [productId, setProductId] = useState("lamp");
  return (
    <>
      <select aria-label="Product" value={productId} onChange={(e) => setProductId(e.target.value)}>
        {PRODUCTS.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
      </select>{" "}
      <Counter key={productId} />
    </>
  );
}
