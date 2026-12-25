import type { Expect, Equal } from "../../expect.ts";
import { List, Select, useCart } from "./Shared.tsx";
import type { CartContextValue } from "./Shared.tsx";
import type { CartLine } from "./types.ts";

export type Checks = [
  Expect<Equal<CartContextValue, { lines: CartLine[]; count: number; add: (id: string) => void }>>,
  Expect<Equal<ReturnType<typeof useCart>, CartContextValue>>,
];

type Sort = "featured" | "price";
declare const setSort: (value: Sort) => void;

export const fine = [
  <List key="1" items={[1, 2]} getKey={(n) => n} renderItem={(n) => n.toFixed(1)} />,
  <Select key="2" label="Sort" value={"featured" as Sort} options={["featured", "price"] as const} onChange={setSort} />,
];

export const wrong = [
  // @ts-expect-error renderItem gets a number here, and numbers have no toUpperCase
  <List key="3" items={[1, 2]} getKey={(n) => n} renderItem={(n) => n.toUpperCase()} />,
  // @ts-expect-error "name" isn't one of the options' type
  <Select key="4" label="Sort" value={"name"} options={["featured", "price"] as const} onChange={setSort} />,
];
