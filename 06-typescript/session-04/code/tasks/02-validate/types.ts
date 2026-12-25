export const GOVERNORATES = ["Cairo", "Giza", "Alexandria", "Gharbia", "Dakahlia", "Aswan"] as const;
export type Governorate = (typeof GOVERNORATES)[number];

export interface Product {
  readonly id: string;
  name: string;
  price: number;
  was: number | null;
  stock: number;
}

export interface CartLine {
  readonly id: string;
  qty: number;
}
