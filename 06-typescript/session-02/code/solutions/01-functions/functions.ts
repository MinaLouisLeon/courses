// Solution: Task 01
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

export const PRODUCTS: readonly Product[] = [
  { id: "mouse", name: "Glide M2 wireless mouse", price: 350, was: null, stock: 42 },
  { id: "keyboard", name: "KX-80 mechanical keyboard", price: 1450, was: 1600, stock: 15 },
  { id: "lamp", name: "Arc LED desk lamp", price: 650, was: 750, stock: 8 },
  { id: "headphones", name: "Calm H5 noise-cancelling headphones", price: 2300, was: null, stock: 0 },
];

export type PriceFormatter = (amount: number, currency?: "EGP" | "USD") => string;
export const formatPrice: PriceFormatter = (amount, currency = "EGP") => `${amount.toLocaleString("en-US")} ${currency}`;

export function addItem(cart: readonly CartLine[], id: string, qty = 1): CartLine[] {
  const existing = cart.find((line) => line.id === id);
  if (existing) return cart.map((line) => (line.id === id ? { ...line, qty: line.qty + qty } : line));
  return [...cart, { id, qty }];
}

export function total(cart: readonly CartLine[], products: readonly Product[], ...discounts: number[]): number {
  const subtotal = cart.reduce((sum, line) => sum + (products.find((p) => p.id === line.id)?.price ?? 0) * line.qty, 0);
  const off = discounts.reduce((sum, d) => sum + d, 0);
  return Math.max(0, subtotal - off);
}

export function getProduct(products: readonly Product[], id: string): Product | undefined;
export function getProduct(products: readonly Product[], ids: string[]): Product[];
export function getProduct(products: readonly Product[], idOrIds: string | string[]): Product | Product[] | undefined {
  if (typeof idOrIds === "string") return products.find((p) => p.id === idOrIds);
  return idOrIds.flatMap((id) => products.filter((p) => p.id === id));
}

export type InStockProduct = Product & { stock: number };
export function inStock(product: Product): product is InStockProduct {
  return product.stock > 0;
}
