// memo + stable props: toggling one favourite should re-render one row, not all of them.
// RowsBefore passes a new function to every row on every render, so even a memoized row would re-render.
// RowsAfter memoizes the row and passes one stable callback that takes the id.
// (With the React Compiler enabled, it adds this memoization for you; knowing why it matters still helps.)
import { memo, useCallback, useState } from "react";
import { useRenderCount } from "./renderLog.ts";
import type { Item } from "./catalogue.ts";

interface RowProps {
  item: Item;
  isFavourite: boolean;
  onToggle: (id: string) => void;
}

function Row({ item, isFavourite, onToggle }: RowProps) {
  useRenderCount("Row");
  return (
    <li>
      {item.name}{" "}
      <button type="button" aria-pressed={isFavourite} onClick={() => onToggle(item.id)}>
        Favourite {item.name}
      </button>
    </li>
  );
}

const MemoRow = memo(Row);

export function RowsBefore({ items }: { items: readonly Item[] }) {
  const [favourites, setFavourites] = useState<ReadonlySet<string>>(new Set());
  return (
    <ul>
      {items.map((item) => (
        <Row
          key={item.id}
          item={item}
          isFavourite={favourites.has(item.id)}
          onToggle={(id) => setFavourites((set) => toggled(set, id))}
        />
      ))}
    </ul>
  );
}

export function RowsAfter({ items }: { items: readonly Item[] }) {
  const [favourites, setFavourites] = useState<ReadonlySet<string>>(new Set());
  const toggle = useCallback((id: string) => setFavourites((set) => toggled(set, id)), []);
  return (
    <ul>
      {items.map((item) => (
        <MemoRow
          key={item.id}
          item={item}
          isFavourite={favourites.has(item.id)}
          onToggle={toggle}
        />
      ))}
    </ul>
  );
}

function toggled(set: ReadonlySet<string>, id: string): ReadonlySet<string> {
  const next = new Set(set);
  if (!next.delete(id)) next.add(id);
  return next;
}
