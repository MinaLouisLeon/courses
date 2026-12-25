import { createContext, useContext, type Dispatch } from "react";
import type { CartAction, CartLine } from "./cartReducer";

export const CartContext = createContext<{ lines: CartLine[]; dispatch: Dispatch<CartAction> } | null>(null);

export function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error("useCart must be used inside <CartProvider>");
  return value;
}
