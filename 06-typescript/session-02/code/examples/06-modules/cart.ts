// cart.ts: imports a value and some types
import { formatEGP } from "./money.ts";
import type { CartLine, Product } from "./types.ts";   // "import type": erased completely

export function cartTotal(cart: readonly CartLine[], products: readonly Product[]): number {
  return cart.reduce((sum, line) => sum + (products.find((p) => p.id === line.id)?.price ?? 0) * line.qty, 0);
}

export const describeTotal = (total: number): string => `Total: ${formatEGP(total)}`;
