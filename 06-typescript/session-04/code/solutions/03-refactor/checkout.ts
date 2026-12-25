// Solution: Task 03
import type { CartLine, Governorate, Product } from "./types.ts";

export type PaymentMethod = "card" | "cod" | "wallet";
export type CouponCode = "WELCOME10" | "CAIRO15";

export interface OrderSummary {
  subtotal: number;
  discount: number;
  delivery: number;
  paymentFee: number;
  total: number;
}

const FREE_DELIVERY_FROM = 1000;
const NEAR: readonly Governorate[] = ["Cairo", "Giza", "Alexandria"];
const COUPONS: Record<CouponCode, { percent: number; only?: Governorate }> = {
  WELCOME10: { percent: 10 },
  CAIRO15: { percent: 15, only: "Cairo" },
};

export function subtotal(lines: readonly CartLine[], products: readonly Pick<Product, "id" | "price">[]): number {
  return lines.reduce((sum, line) => {
    const product = products.find((p) => p.id === line.id);
    return product ? sum + product.price * line.qty : sum;
  }, 0);
}

export function discount(amount: number, code: CouponCode | null, governorate: Governorate): number {
  if (code === null) return 0;
  const coupon = COUPONS[code];
  if (coupon.only !== undefined && coupon.only !== governorate) return 0;
  return Math.round((amount * coupon.percent) / 100);
}

export function deliveryFee(amount: number, governorate: Governorate): number {
  if (amount >= FREE_DELIVERY_FROM) return 0;
  return NEAR.includes(governorate) ? 60 : 85;
}

export function paymentFee(amount: number, method: PaymentMethod): number {
  switch (method) {
    case "card":
      return 0;
    case "cod":
      return 10;
    case "wallet":
      return Math.round(amount * 0.01);
  }
}

export function orderSummary(
  lines: readonly CartLine[],
  products: readonly Pick<Product, "id" | "price">[],
  governorate: Governorate,
  code: CouponCode | null,
  method: PaymentMethod,
): OrderSummary {
  const sub = subtotal(lines, products);
  const off = discount(sub, code, governorate);
  const delivery = deliveryFee(sub - off, governorate);
  const fee = paymentFee(sub - off + delivery, method);
  return { subtotal: sub, discount: off, delivery, paymentFee: fee, total: sub - off + delivery + fee };
}

// The old API, kept for existing callers, now a thin wrapper. Mark it so editors show it crossed out.
/** @deprecated Use orderSummary. */
export function calc(
  cart: readonly CartLine[],
  products: readonly Pick<Product, "id" | "price">[],
  gov: Governorate,
  coupon: CouponCode | null,
  pay: PaymentMethod,
): { t: number; d: number; del: number; f: number; total: number } {
  const s = orderSummary(cart, products, gov, coupon, pay);
  return { t: s.subtotal, d: s.discount, del: s.delivery, f: s.paymentFee, total: s.total };
}
