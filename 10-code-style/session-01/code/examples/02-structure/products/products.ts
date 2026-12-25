// The feature's data and types. In ShopLite this comes from the API (RTK Query); here a fixed list keeps it simple.
export interface Product {
  id: string;
  name: string;
  category: "Audio" | "Accessories" | "Keyboards and mice" | "Bags";
  price: number;
}

export const PRODUCTS: readonly Product[] = [
  { id: "kb", name: "KX-80 mechanical keyboard", category: "Keyboards and mice", price: 1450 },
  { id: "mouse", name: "Glide M2 wireless mouse", category: "Keyboards and mice", price: 350 },
  { id: "hub", name: "7-in-1 USB-C hub", category: "Accessories", price: 900 },
  { id: "lamp", name: "Arc LED desk lamp", category: "Accessories", price: 650 },
  { id: "headphones", name: "Calm H5 noise-cancelling headphones", category: "Audio", price: 2300 },
  { id: "backpack", name: "Commuter laptop backpack", category: "Bags", price: 1100 },
];
