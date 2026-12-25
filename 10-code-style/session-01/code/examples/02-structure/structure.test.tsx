// Each piece of a well-structured feature can be tested on its own.
import { act, render, renderHook, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as Tabs from "./Tabs.tsx";
import { useDisclosure } from "./useDisclosure.ts";
import { ProductList } from "./products/ProductList.tsx";
import { ProductSearch } from "./products/ProductSearch.tsx";
import { PRODUCTS } from "./products/products.ts";
import { useProductSearch } from "./products/useProductSearch.ts";

describe("a compound component (Tabs)", () => {
  function Details() {
    return (
      <Tabs.Root defaultValue="specs">
        <Tabs.List label="Product details">
          <Tabs.Tab value="specs">Specifications</Tabs.Tab>
          <Tabs.Tab value="reviews">Reviews</Tabs.Tab>
          <Tabs.Tab value="delivery">Delivery</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="specs">12 W, USB charging</Tabs.Panel>
        <Tabs.Panel value="reviews">4.5 out of 5</Tabs.Panel>
        <Tabs.Panel value="delivery">1 to 5 days</Tabs.Panel>
      </Tabs.Root>
    );
  }

  it("shows one panel, labelled by its tab", async () => {
    const user = userEvent.setup();
    render(<Details />);
    expect(screen.getByRole("tabpanel", { name: "Specifications" })).toHaveTextContent("12 W");
    await user.click(screen.getByRole("tab", { name: "Reviews" }));
    expect(screen.getByRole("tab", { name: "Reviews" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tabpanel", { name: "Reviews" })).toHaveTextContent("4.5 out of 5");
  });

  it("moves with the arrow keys, wrapping around", async () => {
    const user = userEvent.setup();
    render(<Details />);
    await user.tab();
    expect(screen.getByRole("tab", { name: "Specifications" })).toHaveFocus();
    await user.keyboard("{ArrowLeft}");
    expect(screen.getByRole("tab", { name: "Delivery" })).toHaveFocus();
    expect(screen.getByRole("tabpanel")).toHaveTextContent("1 to 5 days");
  });

  it("explains a misuse", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => render(<Tabs.Tab value="x">X</Tabs.Tab>)).toThrow(
      "<Tabs.Tab> must be inside <Tabs.Root>",
    );
  });
});

describe("a custom hook (useDisclosure)", () => {
  it("opens, closes and toggles, with stable functions", () => {
    const { result, rerender } = renderHook(() => useDisclosure());
    const { toggle } = result.current;
    act(() => result.current.open());
    expect(result.current.isOpen).toBe(true);
    act(() => result.current.toggle());
    expect(result.current.isOpen).toBe(false);
    rerender();
    expect(result.current.toggle).toBe(toggle);
  });
});

describe("a feature split into data, logic and markup", () => {
  it("the logic, without any markup", () => {
    const { result } = renderHook(() => useProductSearch(PRODUCTS));
    act(() => result.current.setSort("price-desc"));
    expect(result.current.results[0]!.id).toBe("headphones");
    act(() => result.current.setQuery("  USB "));
    expect(result.current.results.map((p) => p.id)).toEqual(["hub"]);
  });

  it("the markup, without any logic", () => {
    render(<ProductList products={[]} />);
    expect(screen.getByText("No products match.")).toBeInTheDocument();
  });

  it("the whole feature", async () => {
    const user = userEvent.setup();
    render(<ProductSearch />);
    await user.type(screen.getByRole("searchbox", { name: "Search" }), "lamp");
    const list = screen.getByRole("list", { name: "Products" });
    expect(within(list).getAllByRole("listitem")).toHaveLength(1);
    expect(list).toHaveTextContent("Arc LED desk lamp");
  });
});
