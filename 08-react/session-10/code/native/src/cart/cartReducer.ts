// The same pure reducer as the web cart (Session 8): logic is shared between platforms; only the UI differs.
import { PRODUCTS } from "../data/products";

export interface CartLine {
  id: string;
  qty: number;
}
export type CartAction =
  | { type: "added"; id: string }
  | { type: "qtyChanged"; id: string; qty: number }
  | { type: "removed"; id: string }
  | { type: "cleared" };

export function cartReducer(lines: CartLine[], action: CartAction): CartLine[] {
  switch (action.type) {
    case "added": {
      const stock = PRODUCTS.find((p) => p.id === action.id)?.stock ?? 0;
      const current = lines.find((l) => l.id === action.id)?.qty ?? 0;
      if (current >= stock) return lines;
      return current ? lines.map((l) => (l.id === action.id ? { ...l, qty: l.qty + 1 } : l)) : [...lines, { id: action.id, qty: 1 }];
    }
    case "qtyChanged":
      return action.qty <= 0 ? lines.filter((l) => l.id !== action.id) : lines.map((l) => (l.id === action.id ? { ...l, qty: action.qty } : l));
    case "removed":
      return lines.filter((l) => l.id !== action.id);
    case "cleared":
      return [];
  }
}

export const countOf = (lines: CartLine[]) => lines.reduce((n, l) => n + l.qty, 0);
export const subtotalOf = (lines: CartLine[]) =>
  lines.reduce((sum, l) => sum + (PRODUCTS.find((p) => p.id === l.id)?.price ?? 0) * l.qty, 0);
export const shippingFor = (subtotal: number) => (subtotal === 0 || subtotal >= 1000 ? 0 : 60);
