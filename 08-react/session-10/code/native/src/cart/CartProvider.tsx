// In a real app, persist the cart with expo-sqlite's key-value store or AsyncStorage (there's no localStorage).
import { useMemo, useReducer, type ReactNode } from "react";
import { CartContext } from "./CartContext";
import { cartReducer, type CartLine } from "./cartReducer";

export function CartProvider({ children, initial = [] }: { children: ReactNode; initial?: CartLine[] }) {
  const [lines, dispatch] = useReducer(cartReducer, initial);
  const value = useMemo(() => ({ lines, dispatch }), [lines]);
  return <CartContext value={value}>{children}</CartContext>;
}
