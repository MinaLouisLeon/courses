// A big catalogue for the performance demos: the six products, repeated with numbered names.
import { PRODUCTS, type Product } from "./products.ts";

export function makeCatalogue(size: number): Product[] {
  return Array.from({ length: size }, (_, i) => {
    const base = PRODUCTS[i % PRODUCTS.length];
    return { ...base, id: `${base.id}-${i + 1}`, name: `${base.name} #${i + 1}`, price: base.price + (i % 7) * 10 };
  });
}

/** Burns about `ms` milliseconds of CPU: a stand-in for an expensive render or calculation. */
export function slowDown(ms: number) {
  const end = performance.now() + ms;
  while (performance.now() < end) {
    // busy wait on purpose
  }
}
