// Testing a component the way a customer uses it: queries by role and name, user-event, mock callbacks.
import { describe, expect, it, jest } from "@jest/globals";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PRODUCTS } from "../../src/data/products.ts";
import { ProductCard } from "../../src/components/ProductCard.tsx";

const product = (id: string) => PRODUCTS.find((p) => p.id === id)!;

describe("ProductCard", () => {
  it("shows the name, the price and the old price", () => {
    render(<ProductCard product={product("keyboard")} onAdd={() => {}} />);
    const card = screen.getByRole("article", { name: "KX-80 mechanical keyboard" });
    expect(within(card).getByRole("heading", { level: 3 })).toHaveTextContent("KX-80 mechanical keyboard");
    expect(within(card).getByText("1,600 EGP").tagName).toBe("DEL");
    expect(card.querySelector("img")).toHaveAttribute("alt", ""); // decorative: the name is next to it
  });

  it("adds the chosen quantity", async () => {
    const user = userEvent.setup();
    const onAdd = jest.fn();
    render(<ProductCard product={product("lamp")} onAdd={onAdd} />);
    await user.click(screen.getByRole("button", { name: "Increase quantity of Arc LED desk lamp" }));
    await user.click(screen.getByRole("button", { name: "Add to cart" }));
    expect(onAdd).toHaveBeenCalledWith("lamp", 2);
  });

  it("can't add a sold-out product", () => {
    render(<ProductCard product={product("headphones")} onAdd={() => {}} />);
    expect(screen.getByText("Sold out")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Add to cart" })).not.toBeInTheDocument(); // queryBy: null, no throw
  });

  it("limits the quantity to the stock", async () => {
    const user = userEvent.setup();
    render(<ProductCard product={{ ...product("lamp"), stock: 2 }} onAdd={() => {}} />);
    const plus = screen.getByRole("button", { name: "Increase quantity of Arc LED desk lamp" });
    await user.click(plus);
    expect(plus).toBeDisabled();
  });
});
