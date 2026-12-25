// All of the checkout's state and rules. No markup: the components below only show what this returns.
import { useState } from "react";
import { COUPONS, MAX_QTY, deliveryFee, type CartLine, type Governorate } from "./checkout.ts";

export function useCheckout(initialLines: readonly CartLine[]) {
  const [lines, setLines] = useState<CartLine[]>([...initialLines]);
  const [coupon, setCoupon] = useState<string | null>(null);
  const [governorate, setGovernorate] = useState<Governorate | "">("");

  function changeQty(id: string, qty: number) {
    setLines((current) =>
      qty <= 0
        ? current.filter((line) => line.id !== id)
        : current.map((line) => (line.id === id ? { ...line, qty: Math.min(MAX_QTY, qty) } : line)),
    );
  }

  /** Applies the coupon, or returns why it can't. */
  function applyCoupon(input: string): string | null {
    const code = input.trim().toUpperCase();
    if (code === "") return "Enter a coupon code";
    if (!(code in COUPONS)) return `"${code}" isn't a valid coupon`;
    setCoupon(code);
    return null;
  }

  // Derived during render: nothing to keep in sync
  const subtotal = lines.reduce((sum, line) => sum + line.price * line.qty, 0);
  const discount = coupon ? Math.round(subtotal * (COUPONS[coupon] ?? 0)) : 0;
  const delivery = deliveryFee(governorate, subtotal - discount);
  const total = subtotal - discount + (delivery ?? 0);

  return {
    lines,
    changeQty,
    coupon,
    applyCoupon,
    governorate,
    setGovernorate,
    totals: { subtotal, discount, delivery, total },
  };
}
