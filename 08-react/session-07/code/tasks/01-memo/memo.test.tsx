import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { renderCounts, rendersOf, resetRenderCounts } from "../../src/perf/renderCount.ts";
import { filterStats } from "./filterProducts.ts";
import { ProductBrowser } from "./ProductBrowser.tsx";

beforeEach(() => {
  render(<ProductBrowser />);
  resetRenderCounts();
  filterStats.calls = 0;
});
afterEach(cleanup);

const names = () => within(screen.getByRole("list", { name: "Products" })).getAllByRole("heading").map((h) => h.textContent);
const type = (label: string, value: string) => fireEvent.change(screen.getByLabelText(label), { target: { value } });
const add = (name: string) => fireEvent.click(screen.getByRole("button", { name: `Add ${name}` }));

describe("ProductBrowser", () => {
  it("still filters by name and category", () => {
    type("Category", "Accessories");
    expect(names()).toEqual(["7-in-1 USB-C hub", "Arc LED desk lamp"]);
    type("Search", "u");
    expect(names()).toEqual(["7-in-1 USB-C hub"]);
  });

  it("doesn't re-filter when unrelated state changes", () => {
    type("Note to the seller", "Please gift-wrap it");
    add("Arc LED desk lamp");
    expect(filterStats.calls).toBe(0);
  });

  it("filters once per change of the search", () => {
    type("Search", "k");
    type("Search", "ke");
    expect(filterStats.calls).toBe(2);
  });

  it("doesn't re-render any card when typing a note", () => {
    type("Note to the seller", "Please gift-wrap it");
    expect(rendersOf("card:")).toBe(0);
  });

  it("re-renders only the card that was added to the cart", () => {
    add("Arc LED desk lamp");
    add("Arc LED desk lamp");
    expect(screen.getByText("2 in cart")).toBeTruthy();
    expect(screen.getByText("650 EGP · 2 in cart")).toBeTruthy();
    expect(renderCounts).toEqual({ "card:lamp": 2 });
  });
});
