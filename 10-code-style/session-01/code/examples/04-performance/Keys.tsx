// Keys tell React which item is which. With the index as the key, sorting the list moves the names but not the
// state inside each row: the quantity you typed for the lamp now belongs to the cable.
import { useState } from "react";
import type { Item } from "./catalogue.ts";

export function QuantityList({ items, keyBy }: { items: readonly Item[]; keyBy: "index" | "id" }) {
  const [cheapestFirst, setCheapestFirst] = useState(false);
  const shown = cheapestFirst ? [...items].sort((a, b) => a.price - b.price) : items;
  return (
    <>
      <button type="button" onClick={() => setCheapestFirst(true)}>
        Cheapest first
      </button>
      <ul>
        {shown.map((item, index) => (
          <li key={keyBy === "id" ? item.id : index}>
            <label>
              {item.name} <input type="number" min={0} aria-label={`Quantity of ${item.name}`} />
            </label>
          </li>
        ))}
      </ul>
    </>
  );
}
