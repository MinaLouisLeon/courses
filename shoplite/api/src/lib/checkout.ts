// Checkout rules: coupons, the order summary and the cash-on-delivery limit.
// Since the capstone (docs/requirements/coupons.md) coupons live in the database and the admin manages them; these
// functions only do the arithmetic, so the shop, the pretend API and the real API all agree on it.
import { deliveryFee } from "./delivery.ts";
import { formatEGP } from "./money.ts";
import type { CheckoutSummary, Coupon, Governorate } from "./types.ts";

export const COD_LIMIT = 5000;

/** Coupon codes are kept in capitals: " welcome10 " and "WELCOME10" are the same coupon. */
export const normalizeCode = (code: string): string => code.trim().toUpperCase();

/** The three coupons ShopLite started with (milestone 3). The API seeds them; the pretend API serves them. */
export const STARTER_COUPONS: readonly Coupon[] = [
  { code: "WELCOME10", kind: "percent", value: 10, minSubtotal: 0 },
  { code: "SAVE200", kind: "fixed", value: 200, minSubtotal: 1000 },
  { code: "FREESHIP", kind: "freeship", value: 0, minSubtotal: 0 },
];

export const findCoupon = (coupons: readonly Coupon[], code: string): Coupon | null =>
  coupons.find((c) => c.code === normalizeCode(code)) ?? null;

/** A coupon works only from its minimum subtotal; below it, it is accepted but saves nothing (CPN-03). */
const reaches = (coupon: Coupon, subtotal: number) => subtotal >= coupon.minSubtotal;

export function couponDiscount(coupon: Coupon | null, subtotal: number): number {
  if (!coupon || !reaches(coupon, subtotal)) return 0;
  switch (coupon.kind) {
    case "percent":
      return Math.round((subtotal * coupon.value) / 100);
    case "fixed":
      return Math.min(coupon.value, subtotal); // never below zero
    case "freeship":
      return 0;
  }
}

/** "10% off", "200 EGP off on orders from 1,000 EGP", "Free delivery" */
export function describeCoupon(coupon: Coupon): string {
  const what = coupon.kind === "percent" ? `${coupon.value}% off` : coupon.kind === "fixed" ? `${formatEGP(coupon.value)} off` : "Free delivery";
  return coupon.minSubtotal > 0 ? `${what} on orders from ${formatEGP(coupon.minSubtotal)}` : what;
}

export interface CheckoutInput {
  subtotal: number;
  /** null until the customer chooses one: delivery is then shown as 0. */
  governorate: Governorate | null;
  coupon?: Coupon | null;
}

export function checkoutSummary({ subtotal, governorate, coupon = null }: CheckoutInput): CheckoutSummary {
  const discount = couponDiscount(coupon, subtotal);
  const freeDelivery = coupon?.kind === "freeship" && reaches(coupon, subtotal);
  const delivery = freeDelivery || governorate === null ? 0 : deliveryFee(governorate, subtotal - discount);
  const total = subtotal - discount + delivery;
  return { subtotal, discount, delivery, total, cashOnDelivery: total <= COD_LIMIT };
}
