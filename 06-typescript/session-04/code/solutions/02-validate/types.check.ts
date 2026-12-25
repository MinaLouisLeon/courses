import type { Expect, Equal } from "../../expect.ts";
import { assertProduct, isGovernorate, parseCart, parseProducts } from "./validate.ts";
import type { CartLine, Governorate, Product } from "./types.ts";

export type Checks = [
  Expect<Equal<typeof isGovernorate, (value: unknown) => value is Governorate>>,
  Expect<Equal<typeof assertProduct, (value: unknown, position: number) => asserts value is Product>>,
  Expect<Equal<typeof parseProducts, (data: unknown) => { products: Product[]; issues: string[] }>>,
  Expect<Equal<typeof parseCart, (json: string | null) => CartLine[]>>,
];

declare const value: unknown;
assertProduct(value, 1);
export const price: number = value.price;   // narrowed by the assertion
