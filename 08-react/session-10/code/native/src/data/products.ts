// ShopLite's six products, shared with the web app (the same data as shoplite/data/products.json, shortened)
export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  was: number | null; // the old price when it's on sale
  stock: number;
  description: string;
}

export const PRODUCTS: Product[] = [
  { id: "mouse", name: "Glide M2 wireless mouse", category: "Keyboards and mice", price: 350, was: null, stock: 42, description: "Silent clicks, 18-month battery, works on glass." },
  { id: "keyboard", name: "KX-80 mechanical keyboard", category: "Keyboards and mice", price: 1450, was: 1600, stock: 15, description: "Quiet switches, aluminium frame, USB-C." },
  { id: "hub", name: "7-in-1 USB-C hub", category: "Accessories", price: 900, was: null, stock: 30, description: "HDMI 4K, 3 × USB-A, SD card, 100 W charging." },
  { id: "lamp", name: "Arc LED desk lamp", category: "Accessories", price: 650, was: 750, stock: 8, description: "Warm to cool light, USB charging port." },
  { id: "headphones", name: "Calm H5 noise-cancelling headphones", category: "Audio", price: 2300, was: null, stock: 0, description: "Active noise cancelling, 40-hour battery." },
  { id: "backpack", name: "Commuter laptop backpack", category: "Bags", price: 1100, was: null, stock: 22, description: "Fits 15.6-inch laptops, water-resistant." },
];

const egp = new Intl.NumberFormat("en-EG", { maximumFractionDigits: 0 });
/** 1450 → "1,450 EGP" */
export const formatEGP = (amount: number): string => `${egp.format(amount)} EGP`;
