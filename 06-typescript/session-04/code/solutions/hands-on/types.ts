export interface Product {
  readonly id: string;
  name: string;
  price: number;
  stock: number;
}

export interface CartLine {
  readonly id: string;
  qty: number;
}

export interface CartRow {
  readonly id: string;
  name: string;
  price: number;
  qty: number;
}

export type CouponCode = "WELCOME10" | "CAIRO15";
