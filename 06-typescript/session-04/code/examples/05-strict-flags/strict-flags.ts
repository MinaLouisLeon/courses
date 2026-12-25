// Extra strict flags (on in examples/tsconfig.json):  node examples/05-strict-flags/strict-flags.ts
import type { Product } from "../types.ts";

const products: Product[] = [{ id: "lamp", name: "Arc LED desk lamp", price: 650, was: 750, stock: 8 }];
const fees: Record<string, number> = { Cairo: 60, Giza: 60 };

// noUncheckedIndexedAccess: an index may be missing, so products[0] is Product | undefined
const first = products[0];
console.log(first?.name ?? "no products");     // without the flag, first.name compiles and can crash
const aswan = fees["Aswan"];                     // number | undefined
console.log("Aswan fee:", aswan ?? 85);

// exactOptionalPropertyTypes: "optional" means "may be missing", not "may be set to undefined"
type Filters = { category?: string; maxPrice?: number };
const filters: Filters = { category: "Audio" };
// const bad: Filters = { category: undefined };   // error with the flag: leave the property out instead
console.log(filters);

// noImplicitOverride: a method that replaces a parent's must say override
class Payment {
  fee(_total: number): number {
    return 0;
  }
}
class CashOnDelivery extends Payment {
  override fee(): number {
    return 10;
  }
}
console.log("COD fee:", new CashOnDelivery().fee());

// noImplicitReturns: every path must return
function label(stock: number): string {
  if (stock === 0) return "Sold out";
  if (stock < 5) return `Only ${stock} left`;
  return "In stock";                 // remove this line: "Not all code paths return a value"
}
console.log(label(3));
