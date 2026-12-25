// Task 02, part 2: share the cart with context.
// CartProvider keeps the cart with useReducer(cartReducer, initial) and provides the value below.
// useCart() returns it, and throws new Error("useCart must be used inside <CartProvider>") outside a provider.
import { createContext, type ReactNode } from "react";
import { emptyCart, type CartLine, type CartState } from "./cartReducer.ts";

export interface CartValue {
  lines: CartLine[];
  count: number;
  subtotal: number;
  add: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clear: () => void;
}

export const CartContext = createContext<CartValue | null>(null);

export function CartProvider({ children, initial = emptyCart }: { children: ReactNode; initial?: CartState }) {
  void initial; // TODO
  return <>{children}</>;
}

export function useCart(): CartValue {
  // TODO
  return { lines: [], count: 0, subtotal: 0, add() {}, setQty() {}, remove() {}, clear() {} };
}
