// types.ts: only types. "export type" makes it clear nothing exists at run time.
export type Governorate = "Cairo" | "Alexandria" | "Giza" | "Gharbia";

export interface Product {
  readonly id: string;
  name: string;
  price: number;
}

export interface CartLine {
  readonly id: string;
  qty: number;
}
