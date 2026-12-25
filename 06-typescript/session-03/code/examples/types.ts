// The ShopLite types shared by the examples
export interface Product {
  readonly id: string;
  name: string;
  category: string;
  price: number;
  was: number | null;
  stock: number;
  short: string;
}

export interface CartLine {
  readonly id: string;
  qty: number;
}

export const formatEGP = (amount: number): string => `${amount.toLocaleString("en-US")} EGP`;

export const SAMPLE: Product[] = [
  { id: "mouse", name: "Glide M2 wireless mouse", category: "Keyboards and mice", price: 350, was: null, stock: 42, short: "Quiet clicks, 18-month battery." },
  { id: "lamp", name: "Arc LED desk lamp", category: "Accessories", price: 650, was: 750, stock: 8, short: "Three colour temperatures." },
  { id: "headphones", name: "Calm H5 noise-cancelling headphones", category: "Audio", price: 2300, was: null, stock: 0, short: "30 hours of quiet." },
];
