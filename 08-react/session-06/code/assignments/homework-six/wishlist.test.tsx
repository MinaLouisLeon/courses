import { cleanup, fireEvent, render, renderHook, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  STORAGE_KEY, WishlistButton, WishlistLink, WishlistPage, WishlistProvider, useWishlist, wishlistReducer,
} from "./wishlist.tsx";

afterEach(() => {
  cleanup();
  localStorage.clear();
});

function Shop() {
  return (
    <WishlistProvider>
      <WishlistLink />
      <WishlistButton productId="lamp" />
      <WishlistButton productId="headphones" />
      <WishlistButton productId="hub" />
      <WishlistPage />
    </WishlistProvider>
  );
}
const save = (name: string) => screen.getByRole("button", { name: `Save ${name}` });
const link = () => screen.getByRole("link", { name: /^Wishlist/ });

describe("wishlistReducer", () => {
  it("adds and removes ids in order, ignores unknown products, and clears", () => {
    const start = Object.freeze(["lamp"]) as string[];
    expect(wishlistReducer(start, { type: "toggled", id: "hub" })).toEqual(["lamp", "hub"]);
    expect(wishlistReducer(start, { type: "toggled", id: "lamp" })).toEqual([]);
    expect(wishlistReducer(start, { type: "toggled", id: "sofa" })).toEqual(["lamp"]);
    expect(wishlistReducer(start, { type: "cleared" })).toEqual([]);
  });
});

describe("the wishlist", () => {
  it("starts empty", () => {
    render(<Shop />);
    expect(link().textContent).toBe("Wishlist (0)");
    expect(screen.getByText("Your wishlist is empty.")).toBeTruthy();
    expect(save("Arc LED desk lamp").getAttribute("aria-pressed")).toBe("false");
  });

  it("toggles products with a pressed button, and updates the link", () => {
    render(<Shop />);
    fireEvent.click(save("Arc LED desk lamp"));
    fireEvent.click(save("7-in-1 USB-C hub"));
    expect(save("Arc LED desk lamp").getAttribute("aria-pressed")).toBe("true");
    expect(link().textContent).toBe("Wishlist (2)");
    fireEvent.click(save("Arc LED desk lamp"));
    expect(save("Arc LED desk lamp").getAttribute("aria-pressed")).toBe("false");
    expect(link().textContent).toBe("Wishlist (1)");
  });

  it("lists the saved products with prices, sold out ones, and the total", () => {
    render(<Shop />);
    fireEvent.click(save("Arc LED desk lamp"));
    fireEvent.click(save("Calm H5 noise-cancelling headphones"));
    const page = screen.getByRole("region", { name: "Your wishlist" });
    const items = within(page).getAllByRole("listitem").map((li) => li.textContent);
    expect(items[0]).toContain("Arc LED desk lamp · 650 EGP");
    expect(items[1]).toContain("Calm H5 noise-cancelling headphones · 2,300 EGP · Sold out");
    expect(within(page).getByText("Total: 2,950 EGP")).toBeTruthy();
    fireEvent.click(within(page).getByRole("button", { name: "Remove Arc LED desk lamp" }));
    expect(link().textContent).toBe("Wishlist (1)");
    fireEvent.click(within(page).getByRole("button", { name: "Clear the wishlist" }));
    expect(screen.getByText("Your wishlist is empty.")).toBeTruthy();
  });

  it("is saved in localStorage and comes back after a reload", () => {
    const first = render(<Shop />);
    fireEvent.click(save("7-in-1 USB-C hub"));
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!)).toEqual(["hub"]);
    first.unmount();
    render(<Shop />);
    expect(link().textContent).toBe("Wishlist (1)");
    expect(save("7-in-1 USB-C hub").getAttribute("aria-pressed")).toBe("true");
  });

  it("ignores saved ids of products that no longer exist", () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(["sofa", "lamp"]));
    render(<Shop />);
    expect(link().textContent).toBe("Wishlist (1)");
  });

  it("throws a clear error outside a provider", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => renderHook(() => useWishlist())).toThrow("useWishlist must be used inside <WishlistProvider>");
    vi.restoreAllMocks();
  });
});
