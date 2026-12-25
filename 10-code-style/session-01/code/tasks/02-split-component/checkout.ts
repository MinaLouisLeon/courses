// Shared by the starter and your solution: the data and the rules. You may use these as they are.
export interface CartLine {
  id: string;
  name: string;
  price: number;
  qty: number;
}

export const GOVERNORATES = ["Cairo", "Giza", "Alexandria", "Luxor", "Aswan"] as const;
export type Governorate = (typeof GOVERNORATES)[number];

export const MAX_QTY = 5;
export const COUPONS: Readonly<Record<string, number>> = { SAVE10: 0.1, WELCOME5: 0.05 };

export const deliveryFee = (governorate: Governorate | "", subtotal: number): number | null => {
  if (governorate === "") return null; // not chosen yet
  if (subtotal >= 1500) return 0;
  return governorate === "Cairo" || governorate === "Giza" ? 50 : 85;
};

export const formatEGP = (amount: number): string => `${amount.toLocaleString("en-US")} EGP`;
