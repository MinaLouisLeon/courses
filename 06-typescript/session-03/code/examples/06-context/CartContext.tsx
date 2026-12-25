// Typing context: null as the default, and a hook that checks for the provider
import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";
import type { CartLine } from "../types.ts";

type CartContextValue = {
  lines: CartLine[];
  count: number;
  add: (id: string) => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const add = (id: string) =>
    setLines((ls) => (ls.some((l) => l.id === id) ? ls.map((l) => (l.id === id ? { ...l, qty: l.qty + 1 } : l)) : [...ls, { id, qty: 1 }]));
  const count = lines.reduce((sum, l) => sum + l.qty, 0);
  // React 19: <CartContext value={...}> works directly (before: <CartContext.Provider value={...}>)
  return <CartContext value={{ lines, count, add }}>{children}</CartContext>;
}

// Components call useCart(), never useContext(CartContext) directly, so the null check lives in one place.
// (A hook next to a component only affects hot reload in development, so the lint warning is switched off here.)
// oxlint-disable-next-line react/only-export-components
export function useCart(): CartContextValue {
  const value = useContext(CartContext);
  if (value === null) throw new Error("useCart must be used inside <CartProvider>");
  return value;
}
