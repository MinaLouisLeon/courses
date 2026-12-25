import { act, cleanup, fireEvent, render, renderHook, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { PRODUCTS } from "../../src/data/products.ts";
import { filterProducts, ProductFilters, useProductFilters, type Filters } from "./ProductFilters.tsx";

afterEach(cleanup);

const names = () => within(screen.getByRole("list", { name: "Results" })).queryAllByRole("listitem").map((li) => li.textContent?.split(" · ")[0]);
const ALL: Filters = { query: "", category: "", inStockOnly: false, sort: "featured" };

// 1. Characterization tests: what the component does today. They pass before AND after the refactoring.
describe("ProductFilters (behaviour must not change)", () => {
  it("shows every product at first, in the featured order", () => {
    render(<ProductFilters />);
    expect(screen.getByText("6 products")).toBeTruthy();
    expect(names()).toEqual(PRODUCTS.map((p) => p.name));
  });

  it("combines the search, the category and the stock filter", () => {
    render(<ProductFilters />);
    fireEvent.change(screen.getByLabelText("Category"), { target: { value: "Keyboards and mice" } });
    fireEvent.change(screen.getByLabelText("Search"), { target: { value: " K " } });
    expect(names()).toEqual(["KX-80 mechanical keyboard"]);
    fireEvent.change(screen.getByLabelText("Search"), { target: { value: "" } });
    fireEvent.change(screen.getByLabelText("Category"), { target: { value: "" } });
    fireEvent.click(screen.getByLabelText("In stock only"));
    expect(names()).not.toContain("Calm H5 noise-cancelling headphones");
    expect(screen.getByText("5 products")).toBeTruthy();
  });

  it("sorts by price both ways, and Reset puts everything back", () => {
    render(<ProductFilters />);
    fireEvent.change(screen.getByLabelText("Sort"), { target: { value: "price-asc" } });
    expect(names()[0]).toBe("Glide M2 wireless mouse");
    fireEvent.change(screen.getByLabelText("Sort"), { target: { value: "price-desc" } });
    expect(names()[0]).toBe("Calm H5 noise-cancelling headphones");
    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
    expect(names()).toEqual(PRODUCTS.map((p) => p.name));
    expect((screen.getByLabelText("Sort") as HTMLSelectElement).value).toBe("featured");
  });
});

// 2. The new structure: a pure function and a hook, each testable alone.
describe("filterProducts", () => {
  it("filters by name (trimmed, any case), category and stock", () => {
    expect(filterProducts(PRODUCTS, { ...ALL, query: "  LAMP " }).map((p) => p.id)).toEqual(["lamp"]);
    expect(filterProducts(PRODUCTS, { ...ALL, category: "Accessories" }).map((p) => p.id)).toEqual(["hub", "lamp"]);
    expect(filterProducts(PRODUCTS, { ...ALL, inStockOnly: true })).toHaveLength(5);
  });

  it("sorts without changing the array it was given", () => {
    const input = Object.freeze([...PRODUCTS]) as typeof PRODUCTS;
    expect(filterProducts(input, { ...ALL, sort: "price-desc" }).map((p) => p.price)).toEqual([2300, 1450, 1100, 900, 650, 350]);
    expect(filterProducts(input, ALL)).toEqual(PRODUCTS);
  });
});

describe("useProductFilters", () => {
  it("owns the filters, updates one at a time, and resets", () => {
    const { result } = renderHook(() => useProductFilters(PRODUCTS));
    expect(result.current!.filters).toEqual(ALL);
    act(() => result.current!.setFilter("category", "Bags"));
    expect(result.current!.results.map((p) => p.id)).toEqual(["backpack"]);
    act(() => result.current!.setFilter("query", "x"));
    expect(result.current!.filters).toEqual({ ...ALL, category: "Bags", query: "x" });
    act(() => result.current!.reset());
    expect(result.current!.results).toHaveLength(6);
  });

  it("keeps the same results array while the filters don't change", () => {
    const { result, rerender } = renderHook(() => useProductFilters(PRODUCTS));
    const first = result.current!.results;
    rerender();
    expect(result.current!.results).toBe(first);
  });
});
