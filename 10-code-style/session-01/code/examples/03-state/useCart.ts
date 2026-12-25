// The only way components reach the cart: a clear error outside the provider, and no context objects in sight.
import { use, type Dispatch } from "react";
import { CartDispatchContext, CartStateContext } from "./cartContext.ts";
import type { CartAction, CartState } from "./cartReducer.ts";

export function useCart(): CartState {
  const state = use(CartStateContext);
  if (!state) throw new Error("useCart() must be used inside <CartProvider>");
  return state;
}

export function useCartDispatch(): Dispatch<CartAction> {
  const dispatch = use(CartDispatchContext);
  if (!dispatch) throw new Error("useCartDispatch() must be used inside <CartProvider>");
  return dispatch;
}
