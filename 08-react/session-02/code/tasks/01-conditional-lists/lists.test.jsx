import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import { PRODUCTS } from "../../src/data/products.js";
import { ProductGroups, ProductList, StockNote } from "./lists.jsx";

afterEach(cleanup);
const items = () => within(screen.getByRole("list", { name: "Products" })).getAllByRole("listitem");

describe("StockNote", () => {
  it("renders nothing for plenty of stock", () => {
    const { container } = render(<StockNote stock={42} />);
    expect(container.innerHTML).toBe("");
  });
  it("warns about low stock and says sold out", () => {
    const { container, rerender } = render(<StockNote stock={3} />);
    expect(container.innerHTML).toBe('<p class="note">Hurry, only 3 left</p>');
    rerender(<StockNote stock={0} />);
    expect(container.innerHTML).toBe('<p class="note note--out">Sold out</p>');
  });
});

describe("ProductList", () => {
  it("shows every product with its price and note", () => {
    render(<ProductList products={PRODUCTS} />);
    expect(items()).toHaveLength(6);
    expect(items()[3].textContent).toBe("Arc LED desk lamp 650 EGPHurry, only 8 left");
    expect(within(items()[3]).getByText("Arc LED desk lamp").tagName).toBe("STRONG");
  });
  it("shows the empty text, with a default", () => {
    render(<ProductList products={[]} />);
    expect(screen.getByText("No products match.")).toBeTruthy();
    cleanup();
    render(<ProductList products={[]} emptyText="Nothing under 300 EGP." />);
    expect(screen.getByText("Nothing under 300 EGP.")).toBeTruthy();
  });
  it("uses the product id as the key: the same <li> follows its product when the order changes", () => {
    const errors = vi.spyOn(console, "error").mockImplementation(() => {});
    const { rerender } = render(<ProductList products={PRODUCTS} />);
    const lampBefore = screen.getByText("Arc LED desk lamp").closest("li");
    rerender(<ProductList products={[...PRODUCTS].reverse()} />);
    const lampAfter = screen.getByText("Arc LED desk lamp").closest("li");
    expect(lampAfter).toBe(lampBefore); // with index keys React would reuse a different <li>
    expect(errors).not.toHaveBeenCalled(); // no "each child should have a unique key" warning
    errors.mockRestore();
  });
});

describe("ProductGroups", () => {
  it("groups by category with a dt and its dds, no wrappers", () => {
    const { container } = render(<ProductGroups products={PRODUCTS} />);
    const dl = container.querySelector("dl");
    expect(dl.getAttribute("aria-label")).toBe("By category");
    expect([...dl.children].map((el) => `${el.tagName}:${el.textContent}`)).toEqual([
      "DT:Keyboards and mice", "DD:Glide M2 wireless mouse", "DD:KX-80 mechanical keyboard",
      "DT:Accessories", "DD:7-in-1 USB-C hub", "DD:Arc LED desk lamp",
      "DT:Audio", "DD:Calm H5 noise-cancelling headphones",
      "DT:Bags", "DD:Commuter laptop backpack",
    ]);
  });
  it("works for one category", () => {
    render(<ProductGroups products={PRODUCTS.filter((p) => p.category === "Bags")} />);
    expect(screen.getAllByRole("term")).toHaveLength(1);
    expect(screen.getAllByRole("definition")).toHaveLength(1);
  });
});
