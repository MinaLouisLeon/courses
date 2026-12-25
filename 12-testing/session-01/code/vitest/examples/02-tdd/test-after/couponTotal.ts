// Written first, tested afterwards. The rule (from the spec): SAVE200 takes 200 EGP off orders of 2,000 EGP or more.
export function couponTotal(subtotal: number, coupon: string | null): number {
  if (coupon === "WELCOME10") return Math.round(subtotal * 0.9);
  if (coupon === "SAVE200") return subtotal - 200; // the minimum was forgotten
  return subtotal;
}
