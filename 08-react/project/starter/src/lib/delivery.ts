// Delivery rules (Session 2, task 01). One place for the policy, used by the product, cart and checkout pages.
export const FREE_FROM = 1000;
export const NEAR_FEE = 60;
export const FAR_FEE = 85;

// All 27 governorates. "as const" keeps each name as a literal type, so Governorate is a union of the 27 names.
export const GOVERNORATES = [
  "Alexandria", "Aswan", "Asyut", "Beheira", "Beni Suef", "Cairo", "Dakahlia", "Damietta", "Faiyum",
  "Gharbia", "Giza", "Ismailia", "Kafr El Sheikh", "Luxor", "Matrouh", "Minya", "Monufia", "New Valley",
  "North Sinai", "Port Said", "Qalyubia", "Qena", "Red Sea", "Sharqia", "Sohag", "South Sinai", "Suez",
] as const;

export type Governorate = (typeof GOVERNORATES)[number];

export const NEAR: readonly Governorate[] = ["Cairo", "Alexandria", "Giza"];

/** A type guard for values from forms and localStorage. */
export const isGovernorate = (value: unknown): value is Governorate =>
  typeof value === "string" && (GOVERNORATES as readonly string[]).includes(value);

export const isNear = (governorate: Governorate): boolean => NEAR.includes(governorate);

export function deliveryFee(governorate: Governorate, subtotal: number): number {
  if (subtotal >= FREE_FROM) return 0;
  return isNear(governorate) ? NEAR_FEE : FAR_FEE;
}

export const deliveryDays = (governorate: Governorate): "1–2" | "3–5" => (isNear(governorate) ? "1–2" : "3–5");
