import { cleanup, fireEvent, render, renderHook, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { renderCounts, resetRenderCounts } from "../../src/perf/renderCount.ts";
import { CartProvider, STORAGE_KEY, useCart, useCartDispatch } from "./CartContext.tsx";
import { AddButton, CartBadge, CartSummary } from "./CartWidgets.tsx";

afterEach(() => {
  cleanup();
  localStorage.clear();
});

function Shop() {
  return (
    <CartProvider>
      <CartBadge />
      <AddButton id="lamp" />
      <AddButton id="hub" />
      <CartSummary />
    </CartProvider>
  );
}
const add = (name: string) => fireEvent.click(screen.getByRole("button", { name: `Add ${name}` }));
const badge = () => screen.getByLabelText("Cart").textContent;

describe("CartProvider", () => {
  it("shares one cart between components", () => {
    render(<Shop />);
    add("Arc LED desk lamp");
    add("Arc LED desk lamp");
    add("7-in-1 USB-C hub");
    expect(badge()).toBe("Cart (3)");
    expect(screen.getByText("Subtotal: 2,200 EGP")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Remove lamp" }));
    expect(badge()).toBe("Cart (1)");
  });

  it("doesn't re-render components that only dispatch", () => {
    render(<Shop />);
    resetRenderCounts();
    add("Arc LED desk lamp");
    add("7-in-1 USB-C hub");
    expect(renderCounts.badge).toBe(2);
    expect(renderCounts["add:lamp"]).toBeUndefined();
    expect(renderCounts["add:hub"]).toBeUndefined();
  });

  it("saves the cart in localStorage, and starts from it", () => {
    const first = render(<Shop />);
    add("7-in-1 USB-C hub");
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!)).toEqual([{ id: "hub", qty: 1 }]);
    first.unmount();
    render(<Shop />);
    expect(badge()).toBe("Cart (1)");
  });

  it("reads localStorage only once, and ignores broken data", () => {
    localStorage.setItem(STORAGE_KEY, "{broken");
    const read = vi.spyOn(Storage.prototype, "getItem");
    render(<Shop />);
    add("Arc LED desk lamp");
    expect(badge()).toBe("Cart (1)");
    expect(read).toHaveBeenCalledTimes(1);
    read.mockRestore();
  });

  it("throws clear errors outside a provider", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => renderHook(() => useCart())).toThrow("useCart must be used inside <CartProvider>");
    expect(() => renderHook(() => useCartDispatch())).toThrow("useCartDispatch must be used inside <CartProvider>");
    vi.restoreAllMocks();
  });
});
