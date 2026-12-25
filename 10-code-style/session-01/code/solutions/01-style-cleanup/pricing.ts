// Pricing rules for the order summary: plain functions, so each rule can be read (and tested) on its own.
export interface OrderLine {
  id: string;
  name: string;
  price: number;
  qty: number;
}

export type CouponCode = "SAVE10" | "EID50";

const FREE_DELIVERY_FROM = 1500;
const NEAR_DELIVERY_FEE = 50;
const FAR_DELIVERY_FEE = 85;
const NEAR_GOVERNORATES: ReadonlySet<string> = new Set(["Cairo", "Giza"]);

const SAVE10_RATE = 0.1;
const EID50_MINIMUM = 1000;
const EID50_AMOUNT = 500;

const egp = new Intl.NumberFormat("en-US");

export const formatEGP = (amount: number): string => `${egp.format(amount)} EGP`;

export const subtotalOf = (lines: readonly OrderLine[]): number =>
  lines.reduce((sum, line) => sum + line.price * line.qty, 0);

export function discountFor(coupon: CouponCode | undefined, subtotal: number): number {
  if (coupon === "SAVE10") return Math.round(subtotal * SAVE10_RATE);
  if (coupon === "EID50" && subtotal >= EID50_MINIMUM) return EID50_AMOUNT;
  return 0;
}

export function deliveryFee(governorate: string, amount: number): number {
  if (amount >= FREE_DELIVERY_FROM) return 0;
  return NEAR_GOVERNORATES.has(governorate) ? NEAR_DELIVERY_FEE : FAR_DELIVERY_FEE;
}
