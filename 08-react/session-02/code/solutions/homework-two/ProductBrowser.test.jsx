import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PRODUCTS } from "../../src/data/products.js";
import { Filters, ProductBrowser } from "./ProductBrowser.jsx";

afterEach(cleanup);
const names = () => within(screen.getByRole("list", { name: "Products" })).getAllByRole("listitem").map((li) => li.firstChild.textContent.trim());

describe("Filters", () => {
  it("is controlled and reports a new object on every change", async () => {
    const user = userEvent.setup();
    const filters = { query: "", category: "", inStockOnly: false };
    const onChange = vi.fn();
    render(<Filters filters={filters} categories={["Audio", "Bags"]} onChange={onChange} />);
    await user.selectOptions(screen.getByLabelText("Category"), "Bags");
    expect(onChange).toHaveBeenLastCalledWith({ query: "", category: "Bags", inStockOnly: false });
    expect(onChange.mock.lastCall[0]).not.toBe(filters);
    expect(screen.getByLabelText("Category").value).toBe(""); // controlled: the parent didn't update the prop
    await user.click(screen.getByLabelText("In stock only"));
    expect(onChange).toHaveBeenLastCalledWith({ query: "", category: "", inStockOnly: true });
    expect(screen.getByRole("search", { name: "Filter products" })).toBeTruthy();
  });
});

describe("ProductBrowser", () => {
  it("lists every product, then filters by text, category and stock", async () => {
    const user = userEvent.setup();
    render(<ProductBrowser products={PRODUCTS} />);
    expect(names()).toHaveLength(6);
    await user.type(screen.getByLabelText("Search"), "LAMP");
    expect(names()).toEqual(["Arc LED desk lamp"]);
    await user.clear(screen.getByLabelText("Search"));
    await user.selectOptions(screen.getByLabelText("Category"), "Audio");
    expect(names()).toEqual(["Calm H5 noise-cancelling headphones"]);
    await user.click(screen.getByLabelText("In stock only"));
    expect(screen.getByText("No products match your filters.")).toBeTruthy();
  });
  it("opens a quick view in a portal", async () => {
    const user = userEvent.setup();
    const { container } = render(<ProductBrowser products={PRODUCTS} />);
    await user.click(screen.getByRole("button", { name: "Quick view KX-80 mechanical keyboard" }));
    const dialog = screen.getByRole("dialog", { name: "KX-80 mechanical keyboard" });
    expect(container.contains(dialog)).toBe(false);
    expect(dialog.textContent).toContain("1,450 EGP");
    expect(dialog.textContent).toContain("Quiet switches, aluminium frame, USB-C.");
  });
  it("closes the quick view and returns the focus to its button", async () => {
    const user = userEvent.setup();
    render(<ProductBrowser products={PRODUCTS} />);
    const open = screen.getByRole("button", { name: "Quick view Commuter laptop backpack" });
    await user.click(open);
    await user.click(screen.getByRole("button", { name: "Close" }));
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(document.activeElement).toBe(open);
  });
  it("keeps the filters while the quick view is open and closed", async () => {
    const user = userEvent.setup();
    render(<ProductBrowser products={PRODUCTS} />);
    await user.selectOptions(screen.getByLabelText("Category"), "Accessories");
    await user.click(screen.getByRole("button", { name: "Quick view 7-in-1 USB-C hub" }));
    await user.click(screen.getByRole("button", { name: "Close" }));
    expect(names()).toEqual(["7-in-1 USB-C hub", "Arc LED desk lamp"]);
  });
});
