import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { PRODUCTS } from "../../src/data/products.js";
import { Price, ProductCard, StockBadge } from "./components.jsx";

afterEach(cleanup);
const product = (id) => PRODUCTS.find((p) => p.id === id);

describe("Price", () => {
  it("shows a formatted price", () => {
    const { container } = render(<Price price={1450} />);
    const p = container.querySelector("p.price");
    expect(p.textContent).toBe("1,450 EGP");
    expect(container.querySelector("del")).toBeNull();
  });
  it("shows the old price and the saving for a sale", () => {
    const { container } = render(<Price price={650} was={750} />);
    expect(container.querySelector("p.price del").textContent).toBe("750 EGP");
    expect(container.querySelector("p.price .badge.badge--sale").textContent).toBe("Save 13%");
  });
  it("ignores a `was` that isn't higher", () => {
    const { container } = render(<Price price={650} was={650} />);
    expect(container.querySelector("del")).toBeNull();
    expect(container.querySelector(".badge")).toBeNull();
  });
});

describe("StockBadge", () => {
  it("has three states", () => {
    const { container, rerender } = render(<StockBadge stock={0} />);
    expect(container.innerHTML).toBe('<span class="badge badge--out">Sold out</span>');
    rerender(<StockBadge stock={3} />);
    expect(container.innerHTML).toBe('<span class="badge badge--low">Only 3 left</span>');
    rerender(<StockBadge stock={10} />);
    expect(container.textContent).toBe("Only 10 left");
    rerender(<StockBadge stock={42} />);
    expect(container.innerHTML).toBe('<span class="badge">In stock</span>');
  });
});

describe("ProductCard", () => {
  it("shows the product inside an article", () => {
    const { container } = render(<ProductCard product={product("keyboard")} />);
    const article = container.querySelector("article.card");
    expect(article).not.toBeNull();
    expect(screen.getByRole("heading", { level: 3 }).textContent).toBe("KX-80 mechanical keyboard");
    expect(article.querySelector("p.price").textContent).toBe("1,450 EGP 1,600 EGP Save 9%");
    expect(screen.getByText("Quiet switches, aluminium frame, USB-C.")).toBeTruthy();
  });
  it("has a decorative image with its size", () => {
    const { container } = render(<ProductCard product={product("mouse")} />);
    const img = container.querySelector("img");
    expect(img.getAttribute("src")).toBe("/images/products/mouse-400.jpg");
    expect(img.getAttribute("alt")).toBe("");
    expect([img.getAttribute("width"), img.getAttribute("height")]).toEqual(["400", "300"]);
  });
  it("uses StockBadge", () => {
    render(<ProductCard product={product("lamp")} />);
    expect(screen.getByText("Only 8 left").className).toBe("badge badge--low");
  });
  it("disables Add to cart when sold out", () => {
    render(<ProductCard product={product("headphones")} />);
    expect(screen.getByRole("button", { name: "Add to cart" }).disabled).toBe(true);
    cleanup();
    render(<ProductCard product={product("hub")} />);
    expect(screen.getByRole("button", { name: "Add to cart" }).disabled).toBe(false);
  });
});
