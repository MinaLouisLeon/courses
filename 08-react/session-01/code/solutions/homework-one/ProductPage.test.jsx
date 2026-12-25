import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PRODUCTS } from "../../src/data/products.js";
import { KEYBOARD } from "./data.js";
import { BuyBox, ProductPage, Specs } from "./ProductPage.jsx";

afterEach(cleanup);

describe("Specs", () => {
  it("lists the specs as a description list", () => {
    render(<Specs specs={KEYBOARD.specs} />);
    const section = screen.getByRole("region", { name: "Specifications" });
    expect(within(section).getByRole("heading", { level: 2 }).textContent).toBe("Specifications");
    const terms = [...section.querySelectorAll("dt")].map((dt) => dt.textContent);
    const values = [...section.querySelectorAll("dd")].map((dd) => dd.textContent);
    expect(terms).toEqual(["Switches", "Layout", "Frame", "Connection"]);
    expect(values[1]).toBe("80% (tenkeyless)");
  });
});

describe("BuyBox", () => {
  it("shows the price with the old price", () => {
    render(<BuyBox product={KEYBOARD} onAdd={() => {}} />);
    expect(document.querySelector("p.price").textContent).toBe("1,450 EGP 1,600 EGP");
    expect(document.querySelector("p.price del").textContent).toBe("1,600 EGP");
  });
  it("chooses a quantity up to the stock", async () => {
    const user = userEvent.setup();
    render(<BuyBox product={{ ...KEYBOARD, stock: 2 }} onAdd={() => {}} />);
    const plus = screen.getByRole("button", { name: "Increase quantity" });
    await user.click(plus);
    expect(document.querySelector("output").textContent).toBe("2");
    expect(plus.disabled).toBe(true);
    expect(screen.getByRole("button", { name: "Decrease quantity" }).disabled).toBe(false);
  });
  it("calls onAdd with the id and quantity, then confirms", async () => {
    const user = userEvent.setup();
    const onAdd = vi.fn();
    render(<BuyBox product={KEYBOARD} onAdd={onAdd} />);
    expect(screen.queryByText(/to your cart/)).toBeNull();
    await user.click(screen.getByRole("button", { name: "Increase quantity" }));
    await user.click(screen.getByRole("button", { name: "Add to cart" }));
    expect(onAdd).toHaveBeenCalledWith("keyboard", 2);
    expect(screen.getByText("Added 2 to your cart.").getAttribute("role")).toBe("status");
  });
  it("says Sold out with no button for a product without stock", () => {
    render(<BuyBox product={PRODUCTS.find((p) => p.id === "headphones")} onAdd={() => {}} />);
    expect(screen.getByText("Sold out")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
  });
});

describe("ProductPage", () => {
  it("puts it all together", () => {
    render(<ProductPage product={KEYBOARD} onAdd={() => {}} />);
    const article = screen.getByRole("article");
    expect(within(article).getByRole("heading", { level: 1 }).textContent).toBe("KX-80 mechanical keyboard");
    const img = within(article).getByRole("img", { name: "KX-80 mechanical keyboard" });
    expect(img.getAttribute("src")).toBe("/images/products/keyboard-800.jpg");
    expect([img.getAttribute("width"), img.getAttribute("height")]).toEqual(["800", "600"]);
    expect(within(article).getByText("Quiet switches, aluminium frame, USB-C.")).toBeTruthy();
    expect(within(article).getByRole("region", { name: "Buy" })).toBeTruthy();
    expect(within(article).getByRole("region", { name: "Specifications" })).toBeTruthy();
  });
  it("keeps the BuyBox before the Specs", () => {
    render(<ProductPage product={KEYBOARD} onAdd={() => {}} />);
    const [first, second] = screen.getAllByRole("region");
    expect(first.getAttribute("aria-label")).toBe("Buy");
    expect(second.getAttribute("aria-label")).toBe("Specifications");
  });
});
