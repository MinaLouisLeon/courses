// Homework one solution
export type Category = "Keyboards and mice" | "Accessories" | "Audio" | "Bags";

export type Product = {
  readonly id: string;
  name: string;
  category: Category;
  price: number;
  was: number | null;
  stock: number;
  short: string;
  description: string;
  specs: Record<string, string>;
};

export const GOVERNORATES = [
  "Alexandria", "Aswan", "Asyut", "Beheira", "Beni Suef", "Cairo", "Dakahlia", "Damietta", "Faiyum",
  "Gharbia", "Giza", "Ismailia", "Kafr El Sheikh", "Luxor", "Matrouh", "Minya", "Monufia", "New Valley",
  "North Sinai", "Port Said", "Qalyubia", "Qena", "Red Sea", "Sharqia", "Sohag", "South Sinai", "Suez",
] as const;

export type Governorate = (typeof GOVERNORATES)[number];

export type CartLine = { readonly id: string; qty: number };

export type DisplayLine = { id: string; name: string; qty: number; total: number };

export function isOnSale(product: Product): boolean {
  return product.was !== null && product.was > product.price;
}

export function percentOff(product: Product): number {
  if (product.was === null || product.was <= product.price) return 0;
  return Math.round(((product.was - product.price) / product.was) * 100);
}

export function parseGovernorate(text: string): Governorate | null {
  const cleaned = text.trim().toLowerCase();
  return GOVERNORATES.find((g) => g.toLowerCase() === cleaned) ?? null;
}

export function cartLines(cart: CartLine[], products: Product[]): DisplayLine[] {
  const lines: DisplayLine[] = [];
  for (const line of cart) {
    const product = products.find((p) => p.id === line.id);
    if (product === undefined) continue;
    lines.push({ id: product.id, name: product.name, qty: line.qty, total: product.price * line.qty });
  }
  return lines;
}
