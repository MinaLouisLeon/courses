import type { Expect, Equal } from "../../expect.ts";
import { last, pluck, groupBy, parseQty, Store } from "./generics.ts";
import type { Product, Result } from "./generics.ts";

declare const products: Product[];
const lastPrice = last([350, 650]);
const names = pluck(products, "name");
const stock = pluck(products, "stock");
const groups = groupBy(products, (p) => (p.stock > 0 ? "inStock" : "soldOut"));
const qty = parseQty("2");
const store = new Store("lamp");

export type Checks = [
  Expect<Equal<typeof lastPrice, number | undefined>>,
  Expect<Equal<typeof names, string[]>>,
  Expect<Equal<typeof stock, number[]>>,
  Expect<Equal<typeof groups, Record<"inStock" | "soldOut", Product[]>>>,
  Expect<Equal<typeof qty, Result<number, string>>>,
  Expect<Equal<Result<number>, { ok: true; value: number } | { ok: false; error: string }>>,
  Expect<Equal<ReturnType<typeof store.get>, string>>,
];

// @ts-expect-error "colour" is not a key of Product
pluck(products, "colour");
// @ts-expect-error the store holds strings
store.set(5);
if (qty.ok) {
  const n: number = qty.value;
  console.log(n);
} else {
  // @ts-expect-error value doesn't exist on the error side
  console.log(qty.value);
}
