// main.ts: uses the barrel and the declared JavaScript file.   Run:  node examples/06-modules/main.ts
import { cartTotal, describeTotal, formatEGP } from "./index.ts";
import type { Product, CartLine } from "./index.ts";
import { slugify } from "./legacy-lib.js";

const products: Product[] = [
  { id: "mouse", name: "Glide M2 wireless mouse", price: 350 },
  { id: "lamp", name: "Arc LED desk lamp", price: 650 },
];
const cart: CartLine[] = [{ id: "mouse", qty: 2 }, { id: "lamp", qty: 1 }];

console.log(describeTotal(cartTotal(cart, products)));
console.log(formatEGP(1450), slugify("Keyboards and mice"));
