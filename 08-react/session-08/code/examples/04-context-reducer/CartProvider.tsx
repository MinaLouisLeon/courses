import { useEffect, useReducer, type ReactNode } from "react";
import { CartDispatchContext, CartStateContext } from "./CartContext.ts";
import { cartReducer, type CartState } from "./cartReducer.ts";

const KEY = "shoplite.cart";

function load(): CartState {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "[]") as CartState;
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, dispatch] = useReducer(cartReducer, undefined, load); // read storage once
  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(lines)); // side effects live in the provider, not the reducer
  }, [lines]);
  return (
    <CartStateContext value={lines}>
      <CartDispatchContext value={dispatch}>{children}</CartDispatchContext>
    </CartStateContext>
  );
}
