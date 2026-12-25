// Given: the ShopLite types for this task
export interface Product {
  readonly id: string;
  name: string;
  price: number;
  was: number | null;
  stock: number;
  short: string;
}

export interface CartLine {
  readonly id: string;
  qty: number;
}

export const LAMP: Product = { id: "lamp", name: "Arc LED desk lamp", price: 650, was: 750, stock: 8, short: "Three colour temperatures." };
export const HEADPHONES: Product = { id: "headphones", name: "Calm H5 headphones", price: 2300, was: null, stock: 0, short: "30 hours of quiet." };
