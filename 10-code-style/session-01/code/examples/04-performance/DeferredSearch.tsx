// useDeferredValue: the input updates immediately; the slow list catches up when React has time, and its render
// can be interrupted by the next keystroke. Try it with 20,000 items in npm run dev.
import { memo, useDeferredValue, useState } from "react";
import type { Item } from "./catalogue.ts";

const Results = memo(function Results({ items, query }: { items: readonly Item[]; query: string }) {
  const needle = query.trim().toLowerCase();
  const found = items.filter((item) => item.name.toLowerCase().includes(needle));
  return (
    <>
      <p role="status">{found.length} results</p>
      <ul>
        {found.slice(0, 200).map((item) => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
    </>
  );
});

export function DeferredSearch({ items }: { items: readonly Item[] }) {
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const stale = query !== deferredQuery;
  return (
    <>
      <label>
        Search <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} />
      </label>
      <div style={{ opacity: stale ? 0.6 : 1 }}>
        <Results items={items} query={deferredQuery} />
      </div>
    </>
  );
}
