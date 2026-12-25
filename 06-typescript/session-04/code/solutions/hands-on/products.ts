import type { CouponCode, Product } from "./types.ts";

export const PRODUCTS: readonly Product[] = [
  { id: "mouse", name: "Glide M2 wireless mouse", price: 350, stock: 42 },
  { id: "lamp", name: "Arc LED desk lamp", price: 650, stock: 8 },
  { id: "hub", name: "7-in-1 USB-C hub", price: 900, stock: 15 },
];

export const COUPONS: Record<CouponCode, number> = { WELCOME10: 10, CAIRO15: 15 };

export const isCouponCode = (code: string): code is CouponCode => Object.hasOwn(COUPONS, code);
