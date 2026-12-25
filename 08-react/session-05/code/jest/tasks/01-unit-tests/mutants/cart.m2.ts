// Mutant: free shipping starts above 1,000 instead of at 1,000. Don't fix this file: your tests must FAIL with it.
// Pure functions: the easiest code to test. Unit tests in examples/01-unit and tasks/01-unit-tests.
import { PRODUCTS, type Product } from "../../../src/data/products.ts";

export interface CartLine {
  id: string;
  qty: number;
}

export const FREE_SHIPPING_FROM = 1000;
export const SHIPPING_FEE = 60;
const COUPONS: Record<string, number> = { SAVE10: 10, EID20: 20 };

/** Sum of price × quantity. Unknown ids count as 0. */
export function subtotal(lines: CartLine[], products: Product[] = PRODUCTS): number {
  return lines.reduce((sum, line) => sum + (products.find((p) => p.id === line.id)?.price ?? 0) * line.qty, 0);
}

/** 60 EGP, free from 1,000 EGP. An empty cart has no shipping. */
export function shippingFor(amount: number): number {
  if (amount === 0) return 0;
  return amount > FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE;
}

/** "save10", " SAVE10 " → 10% off. Returns the discount in EGP (rounded), or an error. */
export function applyCoupon(amount: number, code: string): { discount: number; error?: string } {
  const percent = COUPONS[code.trim().toUpperCase()];
  if (percent === undefined) return { discount: 0, error: "Unknown coupon" };
  return { discount: Math.round((amount * percent) / 100) };
}

/** 010, 011, 012 or 015, then 8 digits; spaces allowed. */
export function isEgyptianMobile(phone: string): boolean {
  return /^01[0125]\d{8}$/.test(phone.replace(/\s/g, ""));
}
