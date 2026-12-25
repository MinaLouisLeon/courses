// Shared by the starter and your solution: the products and the bundle's rules. Don't change this file.
export interface Product {
  id: string;
  name: string;
  price: number;
}

export const PRODUCTS: readonly Product[] = [
  { id: "kb", name: "Keyboard", price: 1450 },
  { id: "mouse", name: "Mouse", price: 350 },
  { id: "hub", name: "USB-C hub", price: 900 },
  { id: "lamp", name: "Desk lamp", price: 650 },
];

export const MAX_ITEMS = 4; // a bundle holds at most 4 items
export const DISCOUNT_FROM = 3; // 3 items or more…
export const DISCOUNT_RATE = 0.1; // …get 10% off
