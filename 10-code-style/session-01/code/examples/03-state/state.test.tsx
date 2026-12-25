// State patterns, measured. Renders are counted with React's <Profiler>, or by an effect with no dependency list
// (it runs after every render of that one component).
import { Profiler, useEffect, type ReactNode } from "react";
import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QuantityDerived, QuantityWithEffect } from "./Derived.tsx";
import { cartReducer, emptyCart, itemCount, subtotal, type CartState } from "./cartReducer.ts";
import { CartProvider } from "./CartProvider.tsx";
import { useCart, useCartDispatch } from "./useCart.ts";
import { createStore, useStore } from "./createStore.ts";

function counted(id: string, renders: Record<string, number>, children: ReactNode) {
  return (
    <Profiler id={id} onRender={() => (renders[id] = (renders[id] ?? 0) + 1)}>
      {children}
    </Profiler>
  );
}

describe("derived state", () => {
  it("an effect that copies state costs an extra render per change", async () => {
    const user = userEvent.setup();
    const renders: Record<string, number> = {};
    render(
      <>
        {counted("effect", renders, <QuantityWithEffect />)}
        {counted("derived", renders, <QuantityDerived />)}
      </>,
    );
    const [withEffect, derived] = screen.getAllByRole("button", { name: "One more" });
    const before = { ...renders };
    await user.click(withEffect!);
    await user.click(derived!);
    expect(renders.effect! - before.effect!).toBe(2); // the click, then the effect's setTotal
    expect(renders.derived! - before.derived!).toBe(1);
    for (const total of screen.getAllByRole("status", { name: "Total" }))
      expect(total).toHaveTextContent("1300 EGP");
  });
});

describe("a reducer", () => {
  const lamp = { id: "lamp", name: "Desk lamp", price: 650 };
  const hub = { id: "hub", name: "USB-C hub", price: 900 };

  it("is a pure function: state in, state out", () => {
    let state: CartState = emptyCart;
    state = cartReducer(state, { type: "added", product: lamp });
    state = cartReducer(state, { type: "added", product: hub, qty: 2 });
    state = cartReducer(state, { type: "added", product: lamp, qty: 9 });
    expect(state.lines.map((l) => [l.id, l.qty])).toEqual([
      ["lamp", 5],
      ["hub", 2],
    ]); // at most 5 each
    expect(itemCount(state)).toBe(7);
    expect(subtotal(state)).toBe(5 * 650 + 2 * 900);
    expect(emptyCart).toEqual({ lines: [], coupon: null }); // nothing was mutated
  });

  it("keeps rules in one place: an empty cart drops its coupon", () => {
    let state = cartReducer(emptyCart, { type: "added", product: lamp });
    state = cartReducer(state, { type: "couponApplied", code: " save10 " });
    expect(state.coupon).toBe("SAVE10");
    state = cartReducer(state, { type: "qtyChanged", id: "lamp", qty: 0 });
    expect(state).toEqual(emptyCart);
  });
});

describe("context split into state and dispatch", () => {
  it("components that only dispatch don't re-render when the cart changes", async () => {
    const user = userEvent.setup();
    const renders = { button: 0, count: 0 };
    function AddButton() {
      const dispatch = useCartDispatch();
      useEffect(() => void renders.button++);
      const lamp = { id: "lamp", name: "Lamp", price: 650 };
      return (
        <button type="button" onClick={() => dispatch({ type: "added", product: lamp })}>
          Add
        </button>
      );
    }
    function Count() {
      const cart = useCart();
      useEffect(() => void renders.count++);
      return <span>{itemCount(cart)} items</span>;
    }
    render(
      <CartProvider>
        <AddButton />
        <Count />
      </CartProvider>,
    );
    await user.click(screen.getByRole("button", { name: "Add" }));
    await user.click(screen.getByRole("button", { name: "Add" }));
    expect(screen.getByText("2 items")).toBeInTheDocument();
    expect(renders).toEqual({ button: 1, count: 3 });
  });
});

describe("an external store with selectors", () => {
  it("re-renders a component only when the value it selected changes", () => {
    const store = createStore({ user: "Salma", cartCount: 0 });
    const renders: Record<string, number> = {};
    function Greeting() {
      return <p>Hello, {useStore(store, (s) => s.user)}</p>;
    }
    function Badge() {
      return <p>Cart: {useStore(store, (s) => s.cartCount)}</p>;
    }
    render(
      <>
        {counted("greeting", renders, <Greeting />)}
        {counted("badge", renders, <Badge />)}
      </>,
    );
    act(() => store.set((s) => ({ ...s, cartCount: s.cartCount + 1 })));
    act(() => store.set((s) => ({ ...s, cartCount: s.cartCount + 1 })));
    expect(screen.getByText("Cart: 2")).toBeInTheDocument();
    expect(renders).toEqual({ greeting: 1, badge: 3 });
  });
});
