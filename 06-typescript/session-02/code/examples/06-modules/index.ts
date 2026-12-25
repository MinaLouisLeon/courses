// index.ts: a "barrel" that re-exports the public parts of the folder
export { cartTotal, describeTotal } from "./cart.ts";
export { formatEGP } from "./money.ts";
export type { CartLine, Governorate, Product } from "./types.ts";
