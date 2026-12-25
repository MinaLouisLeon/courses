import { useState } from "react";
import { List } from "./List.tsx";
import { Select } from "./Select.tsx";
import { SAMPLE, formatEGP } from "../types.ts";

type Sort = "featured" | "price-asc" | "price-desc";
const SORTS = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
] as const;

export function GenericsDemo() {
  const [sort, setSort] = useState<Sort>("featured");       // setSort only accepts a Sort
  const products =
    sort === "featured" ? SAMPLE : SAMPLE.toSorted((a, b) => (sort === "price-asc" ? a.price - b.price : b.price - a.price));

  return (
    <div className="card">
      <Select label="Sort" value={sort} options={SORTS} onChange={setSort} />
      {/* T is Product here: renderItem's parameter is typed automatically */}
      <List items={products} getKey={(p) => p.id} renderItem={(p) => `${p.name}: ${formatEGP(p.price)}`} />
      {/* T is string here */}
      <List items={["Cairo", "Gharbia"]} getKey={(g) => g} renderItem={(g) => <strong>{g}</strong>} />
      <List items={[]} getKey={String} renderItem={String} empty="Your cart is empty." />
    </div>
  );
}
