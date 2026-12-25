// Before reaching for memo: move state down to the component that uses it. In PageBefore, every keystroke in the
// note re-renders the whole product grid, because the note's state lives in the page. In PageAfter the note owns
// its state, and the grid is never touched.
import { useState } from "react";
import { useRenderCount } from "./renderLog.ts";
import type { Item } from "./catalogue.ts";

function ProductGrid({ items }: { items: readonly Item[] }) {
  useRenderCount("ProductGrid");
  return (
    <ul aria-label="Products">
      {items.map((item) => (
        <li key={item.id}>{item.name}</li>
      ))}
    </ul>
  );
}

export function PageBefore({ items }: { items: readonly Item[] }) {
  const [note, setNote] = useState("");
  return (
    <>
      <label>
        Gift note <input value={note} onChange={(e) => setNote(e.target.value)} />
      </label>
      <ProductGrid items={items} />
    </>
  );
}

function GiftNote() {
  const [note, setNote] = useState("");
  return (
    <label>
      Gift note <input value={note} onChange={(e) => setNote(e.target.value)} />
    </label>
  );
}

export function PageAfter({ items }: { items: readonly Item[] }) {
  return (
    <>
      <GiftNote />
      <ProductGrid items={items} />
    </>
  );
}
