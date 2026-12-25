import { cleanup, fireEvent, render, renderHook, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CartProvider, useCart } from "./CartContext.tsx";
import { cartReducer, countOf, emptyCart, subtotalOf, type CartState } from "./cartReducer.ts";
import { AddToCartButton, CartBadge, CartLines } from "./CartWidgets.tsx";

afterEach(cleanup);

const frozen = (state: CartState) => Object.freeze({ lines: Object.freeze(state.lines.map((l) => Object.freeze({ ...l }))) }) as CartState;

describe("cartReducer", () => {
  it("adds new lines and increments existing ones", () => {
    let s = cartReducer(frozen(emptyCart), { type: "added", id: "lamp" });
    s = cartReducer(frozen(s), { type: "added", id: "hub" });
    s = cartReducer(frozen(s), { type: "added", id: "lamp" });
    expect(s.lines).toEqual([{ id: "lamp", qty: 2 }, { id: "hub", qty: 1 }]);
  });

  it("never goes above the stock (the lamp has 8; the headphones none)", () => {
    let s = frozen({ lines: [{ id: "lamp", qty: 8 }] });
    s = cartReducer(s, { type: "added", id: "lamp" });
    expect(s.lines).toEqual([{ id: "lamp", qty: 8 }]);
    expect(cartReducer(frozen(emptyCart), { type: "added", id: "headphones" }).lines).toEqual([]);
    expect(cartReducer(s, { type: "qtyChanged", id: "lamp", qty: 50 }).lines).toEqual([{ id: "lamp", qty: 8 }]);
  });

  it("changes quantities, and removes a line at 0", () => {
    const s = frozen({ lines: [{ id: "lamp", qty: 2 }, { id: "hub", qty: 1 }] });
    expect(cartReducer(s, { type: "qtyChanged", id: "hub", qty: 3 }).lines).toEqual([{ id: "lamp", qty: 2 }, { id: "hub", qty: 3 }]);
    expect(cartReducer(s, { type: "qtyChanged", id: "lamp", qty: 0 }).lines).toEqual([{ id: "hub", qty: 1 }]);
    expect(cartReducer(s, { type: "removed", id: "hub" }).lines).toEqual([{ id: "lamp", qty: 2 }]);
    expect(cartReducer(s, { type: "cleared" }).lines).toEqual([]);
  });

  it("counts items and adds up the subtotal", () => {
    const s = { lines: [{ id: "lamp", qty: 2 }, { id: "hub", qty: 1 }] };
    expect(countOf(s)).toBe(3);
    expect(subtotalOf(s)).toBe(2 * 650 + 900);
  });
});

describe("CartProvider and useCart", () => {
  it("shares one cart between components", () => {
    render(
      <CartProvider>
        <CartBadge />
        <AddToCartButton id="lamp" />
        <AddToCartButton id="mouse" />
        <CartLines />
      </CartProvider>,
    );
    expect(screen.getByLabelText("Cart").textContent).toBe("Cart (0)");
    fireEvent.click(screen.getByRole("button", { name: "Add Arc LED desk lamp" }));
    fireEvent.click(screen.getByRole("button", { name: "Add Arc LED desk lamp" }));
    fireEvent.click(screen.getByRole("button", { name: "Add Glide M2 wireless mouse" }));
    expect(screen.getByLabelText("Cart").textContent).toBe("Cart (3)");
    expect(screen.getByText("Subtotal: 1,650 EGP")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "One less Arc LED desk lamp" }));
    fireEvent.click(screen.getByRole("button", { name: "Remove Glide M2 wireless mouse" }));
    expect(screen.getByRole("list", { name: "Cart lines" }).textContent).toContain("Arc LED desk lamp × 1");
    fireEvent.click(screen.getByRole("button", { name: "Clear the cart" }));
    expect(screen.getByText("Your cart is empty.")).toBeTruthy();
  });

  it("starts from the initial cart, and each provider has its own", () => {
    render(
      <>
        <CartProvider initial={{ lines: [{ id: "hub", qty: 2 }] }}><CartBadge /></CartProvider>
        <CartProvider><CartBadge /></CartProvider>
      </>,
    );
    expect(screen.getAllByLabelText("Cart").map((b) => b.textContent)).toEqual(["Cart (2)", "Cart (0)"]);
  });

  it("throws a clear error outside a provider", () => {
    vi.spyOn(console, "error").mockImplementation(() => {}); // React logs the error too
    expect(() => renderHook(() => useCart())).toThrow("useCart must be used inside <CartProvider>");
    vi.restoreAllMocks();
  });
});
