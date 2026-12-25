import { PRODUCTS } from "./products.ts";
import type { CartLine, CartRow } from "./types.ts";

export const formatEGP = (amount: number): string => `${amount.toLocaleString("en-US")} EGP`;

// Bug 1 (strict null checks): find() can return undefined. Lines for products the shop no longer sells are skipped.
export function cartRows(lines: readonly CartLine[]): CartRow[] {
  return lines.flatMap((line) => {
    const product = PRODUCTS.find((p) => p.id === line.id);
    return product ? [{ id: line.id, name: product.name, price: product.price, qty: line.qty }] : [];
  });
}

// Bug 2: "prize" doesn't exist on CartRow
export function subtotal(rows: readonly CartRow[]): number {
  return rows.reduce((sum, row) => sum + row.price * row.qty, 0);
}

export function setQty(lines: readonly CartLine[], id: string, qty: number): CartLine[] {
  return lines.map((l) => (l.id === id ? { ...l, qty } : l));
}
