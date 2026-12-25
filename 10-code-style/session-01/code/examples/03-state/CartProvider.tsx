// Context + reducer for state many components share. Two contexts: components that only change the cart (an "Add"
// button on every product card) read the dispatch context, which never changes, so they don't re-render when the
// cart does.
import { useReducer, type ReactNode } from "react";
import { CartDispatchContext, CartStateContext } from "./cartContext.ts";
import { cartReducer, emptyCart } from "./cartReducer.ts";

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, emptyCart);
  return (
    <CartDispatchContext value={dispatch}>
      <CartStateContext value={state}>{children}</CartStateContext>
    </CartDispatchContext>
  );
}
