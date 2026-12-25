// A pure cart (Session 3, task 01). A cart is an array of { id, qty } lines; every function returns a new array.
import type { Cart, CartLine, Product } from "./types.ts";

export const MAX_QTY = 5;

const clamp = (qty: number): number => Math.min(qty, MAX_QTY);

export function addItem(cart: Cart, id: string, qty = 1): CartLine[] {
  const existing = cart.find((line) => line.id === id);
  if (existing) {
    return cart.map((line) => (line.id === id ? { ...line, qty: clamp(line.qty + qty) } : line));
  }
  return [...cart, { id, qty: clamp(qty) }];
}

export const removeItem = (cart: Cart, id: string): CartLine[] => cart.filter((line) => line.id !== id);

export function setQty(cart: Cart, id: string, qty: number): CartLine[] {
  if (qty <= 0) return removeItem(cart, id);
  return cart.map((line) => (line.id === id ? { ...line, qty: clamp(qty) } : line));
}

/** Puts a removed line back where it was (for "Undo"). */
export function restoreItem(cart: Cart, line: CartLine, index: number): CartLine[] {
  if (cart.some((l) => l.id === line.id)) return [...cart];
  return cart.toSpliced(Math.min(index, cart.length), 0, line);
}

export const cartCount = (cart: Cart): number => cart.reduce((count, line) => count + line.qty, 0);

export const cartSubtotal = (cart: Cart, prices: Readonly<Record<string, number>>): number =>
  cart.reduce((sum, line) => sum + (prices[line.id] ?? 0) * line.qty, 0);

/**
 * Lines joined with their product, skipping ids that are no longer in the catalogue.
 * Generic, so it works with full Products (giving CartRow[]) and with any object that has an id and a price.
 */
export function cartLines<P extends Pick<Product, "id" | "price">>(
  cart: Cart,
  products: readonly P[],
): (CartLine & { product: P; total: number })[] {
  return cart.flatMap((line) => {
    const product = products.find((p) => p.id === line.id);
    return product ? [{ ...line, product, total: product.price * line.qty }] : [];
  });
}
