// Delivery rules: plain functions, no React. A component file exports components only (Fast Refresh needs that),
// so shared rules and constants live next to it.
export interface NoteLine {
  id: string;
  name: string;
  price: number;
  qty: number;
}

const FREE_DELIVERY_FROM = 1500; // EGP
const NEAR_FEE = 50;
const ALEXANDRIA_FEE = 60;
const FAR_FEE = 85;
const NEAR_GOVERNORATES = new Set(["Cairo", "Giza"]);

export const subtotalOf = (lines: readonly NoteLine[]): number =>
  lines.reduce((sum, line) => sum + line.price * line.qty, 0);

export function deliveryFee(governorate: string, subtotal: number): number {
  if (subtotal >= FREE_DELIVERY_FROM) return 0;
  if (NEAR_GOVERNORATES.has(governorate)) return NEAR_FEE;
  if (governorate === "Alexandria") return ALEXANDRIA_FEE;
  return FAR_FEE;
}
