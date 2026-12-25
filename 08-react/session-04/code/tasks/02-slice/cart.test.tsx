import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Provider } from "react-redux";
import { cartCleared, cartSlice, itemAdded, itemRemoved, quantityChanged } from "./cartSlice.ts";
import { selectCount, selectLines, selectSubtotal } from "./selectors.ts";
import { makeStore } from "./store.ts";
import { AddToCartButton, CartSummary } from "./CartWidgets.tsx";

afterEach(cleanup);

describe("cartSlice", () => {
  const r = cartSlice.reducer;
  it("generates action creators with the slice's name", () => {
    expect(itemAdded("lamp")).toEqual({ type: "cart/itemAdded", payload: "lamp" });
    expect(quantityChanged({ id: "hub", qty: 2 }).type).toBe("cart/quantityChanged");
  });
  it("adds, respects the stock, removes and clears", () => {
    let s = r(undefined, itemAdded("lamp"));
    s = r(s, itemAdded("lamp"));
    s = r(s, itemAdded("headphones")); // stock 0
    expect(s.items).toEqual([{ id: "lamp", qty: 2 }]);
    expect(r({ items: [{ id: "lamp", qty: 8 }] }, itemAdded("lamp")).items[0]!.qty).toBe(8);
    expect(r(s, itemRemoved("lamp")).items).toEqual([]);
    expect(r(s, cartCleared()).items).toEqual([]);
  });
  it("changes quantities: 0 removes, the stock caps", () => {
    const s = { items: [{ id: "lamp", qty: 2 }, { id: "hub", qty: 1 }] };
    expect(r(s, quantityChanged({ id: "hub", qty: 4 })).items[1]).toEqual({ id: "hub", qty: 4 });
    expect(r(s, quantityChanged({ id: "lamp", qty: 0 })).items).toEqual([{ id: "hub", qty: 1 }]);
    expect(r(s, quantityChanged({ id: "lamp", qty: 50 })).items[0]!.qty).toBe(8);
    expect(s.items[0]!.qty).toBe(2); // Immer never changed the original
  });
});

describe("selectors", () => {
  it("compute the count, the lines and the subtotal, memoized", () => {
    const store = makeStore();
    store.dispatch(itemAdded("lamp"));
    store.dispatch(itemAdded("lamp"));
    store.dispatch(itemAdded("mouse"));
    const state = store.getState();
    expect(selectCount(state)).toBe(3);
    expect(selectLines(state).map((l) => [l.product.name, l.qty, l.lineTotal])).toEqual([
      ["Arc LED desk lamp", 2, 1300],
      ["Glide M2 wireless mouse", 1, 350],
    ]);
    expect(selectSubtotal(state)).toBe(1650);
    expect(selectLines(state)).toBe(selectLines(store.getState())); // same input → same array
  });
});

describe("components", () => {
  const renderShop = () =>
    render(
      <Provider store={makeStore()}>
        <AddToCartButton productId="lamp" />
        <AddToCartButton productId="headphones" />
        <AddToCartButton productId="mouse" />
        <CartSummary />
      </Provider>,
    );

  it("start with an empty cart and a disabled Sold out button", () => {
    renderShop();
    expect(screen.getByRole("heading", { name: "Cart: 0 items · 0 EGP" })).toBeTruthy();
    expect(screen.getByText("Your cart is empty.")).toBeTruthy();
    expect((screen.getByRole("button", { name: "Sold out" }) as HTMLButtonElement).disabled).toBe(true);
  });
  it("add products and update the summary", async () => {
    const user = userEvent.setup();
    renderShop();
    const [lamp, mouse] = screen.getAllByRole("button", { name: "Add to cart" });
    await user.click(lamp!);
    expect(screen.getByRole("heading", { level: 2 }).textContent).toBe("Cart: 1 item · 650 EGP");
    await user.click(lamp!);
    await user.click(mouse!);
    expect(screen.getByRole("heading", { level: 2 }).textContent).toBe("Cart: 3 items · 1,650 EGP");
    const cart = screen.getByRole("region", { name: "Cart" });
    expect(within(cart).getAllByRole("listitem")).toHaveLength(2);
  });
  it("change quantities, remove lines and clear the cart", async () => {
    const user = userEvent.setup();
    renderShop();
    const [lamp, mouse] = screen.getAllByRole("button", { name: "Add to cart" });
    await user.click(lamp!);
    await user.click(mouse!);
    fireEvent.change(screen.getByRole("spinbutton", { name: "Quantity for Arc LED desk lamp" }), { target: { value: "3" } });
    expect(screen.getByRole("heading", { level: 2 }).textContent).toBe("Cart: 4 items · 2,300 EGP");
    await user.click(screen.getByRole("button", { name: "Remove Glide M2 wireless mouse" }));
    expect(screen.getByRole("heading", { level: 2 }).textContent).toBe("Cart: 3 items · 1,950 EGP");
    await user.click(screen.getByRole("button", { name: "Clear cart" }));
    expect(screen.getByText("Your cart is empty.")).toBeTruthy();
  });
});
