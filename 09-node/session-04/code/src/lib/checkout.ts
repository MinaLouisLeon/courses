// Checkout rules (homework two): coupons, the order summary and the cash-on-delivery limit.
import { deliveryFee } from "./delivery.ts";
import type { CheckoutSummary, CouponCode, Governorate } from "./types.ts";

export const COD_LIMIT = 5000;

const COUPONS: readonly CouponCode[] = ["WELCOME10", "SAVE200", "FREESHIP"];

const clean = (code: string): string => code.trim().toUpperCase();

export const isKnownCoupon = (code: string): boolean => (COUPONS as readonly string[]).includes(clean(code));

const toCoupon = (code: string): CouponCode | null => {
  const c = clean(code);
  return COUPONS.find((known) => known === c) ?? null;
};

export function couponDiscount(code: string, subtotal: number): number {
  switch (toCoupon(code)) {
    case "WELCOME10":
      return Math.round(subtotal * 0.1);
    case "SAVE200":
      return subtotal >= 1000 ? 200 : 0;
    case "FREESHIP":
    case null:
      return 0;
  }
}

export interface CheckoutInput {
  subtotal: number;
  /** null until the customer chooses one: delivery is then shown as 0. */
  governorate: Governorate | null;
  coupon?: string;
}

export function checkoutSummary({ subtotal, governorate, coupon = "" }: CheckoutInput): CheckoutSummary {
  const discount = couponDiscount(coupon, subtotal);
  const delivery = toCoupon(coupon) === "FREESHIP" || governorate === null ? 0 : deliveryFee(governorate, subtotal - discount);
  const total = subtotal - discount + delivery;
  return { subtotal, discount, delivery, total, cashOnDelivery: total <= COD_LIMIT };
}
