// AFTER: the rules are pure, typed, named functions with tests (cart.test.ts).
import { PRODUCTS } from "../../../src/data/products.ts";

export interface CartLine {
  id: string;
  qty: number;
}

export const FREE_SHIPPING_FROM = 1000;
export const SHIPPING_FEE = 60;

export function lineTotal(line: CartLine): number {
  const product = PRODUCTS.find((p) => p.id === line.id);
  return product ? product.price * line.qty : 0; // an unknown id costs nothing, instead of crashing
}

export function subtotalOf(lines: CartLine[]): number {
  return lines.reduce((sum, line) => sum + lineTotal(line), 0);
}

export function shippingFor(subtotal: number): number {
  return subtotal === 0 || subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE;
}

const egp = new Intl.NumberFormat("en-EG", { maximumFractionDigits: 0 });
export const formatEGP = (amount: number) => `${egp.format(amount)} EGP`;
