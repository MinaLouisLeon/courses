import type { Expect, Equal } from "../../expect.ts";
import { formatPrice, addItem, getProduct, total, inStock, PRODUCTS } from "./functions.ts";
import type { CartLine, Product, PriceFormatter, InStockProduct } from "./functions.ts";

const one = getProduct(PRODUCTS, "lamp");
const many = getProduct(PRODUCTS, ["lamp"]);
const filtered = PRODUCTS.filter(inStock);

export type Checks = [
  Expect<Equal<Product, { readonly id: string; name: string; price: number; was: number | null; stock: number }>>,
  Expect<Equal<CartLine, { readonly id: string; qty: number }>>,
  Expect<Equal<PriceFormatter, (amount: number, currency?: "EGP" | "USD") => string>>,
  Expect<Equal<typeof formatPrice, PriceFormatter>>,
  Expect<Equal<typeof addItem, (cart: readonly CartLine[], id: string, qty?: number) => CartLine[]>>,
  Expect<Equal<typeof total, (cart: readonly CartLine[], products: readonly Product[], ...discounts: number[]) => number>>,
  Expect<Equal<typeof one, Product | undefined>>,
  Expect<Equal<typeof many, Product[]>>,
  Expect<Equal<typeof filtered, InStockProduct[]>>,
];

// @ts-expect-error "GBP" is not an allowed currency
formatPrice(10, "GBP");
const cart: readonly CartLine[] = [];
// @ts-expect-error a readonly array has no push
cart.push({ id: "x", qty: 1 });
// @ts-expect-error discounts must be numbers
total(cart, PRODUCTS, "100");
