// Solution: Task 01
export type Governorate = "Cairo" | "Alexandria" | "Giza" | "Gharbia" | "Aswan";

export const SHOP_NAME: string = "ShopLite";
export const FREE_FROM: number = 1000;
export const NEAR: readonly Governorate[] = ["Cairo", "Alexandria", "Giza"];

export function deliveryFee(governorate: Governorate, subtotal: number): number {
  if (subtotal >= FREE_FROM) return 0;
  return NEAR.includes(governorate) ? 60 : 85;
}

export const formatEGP = (amount: number): string => `${amount.toLocaleString("en-US")} EGP`;

export type Line = { name: string; price: number; qty: number };

export function subtotal(lines: Line[]): number {
  let sum = 0;
  for (const line of lines) sum += line.price * line.qty;
  return sum;
}

export function couponLabel(coupon: string | undefined): string {
  return coupon === undefined ? "No coupon" : `Coupon: ${coupon.toUpperCase()}`;
}
