// Checkout rules. Start from your homework two solution, using deliveryFee from delivery.js.
import { deliveryFee } from "./delivery.js";

export const COD_LIMIT = 5000;

export function couponDiscount(code, subtotal) {}

export function isKnownCoupon(code) {}

export function checkoutSummary({ subtotal, governorate, coupon = "" }) {
  // { subtotal, discount, delivery, total, cashOnDelivery }
}
