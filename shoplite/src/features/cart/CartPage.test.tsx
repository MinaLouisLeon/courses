import { screen, within } from "@testing-library/react";
import { renderApp, withCart } from "../../../test/renderApp.tsx";

describe("cart page", () => {
  it("lists the lines with totals", async () => {
    renderApp("/cart", withCart([{ id: "mouse", qty: 2 }, { id: "lamp", qty: 1 }]));
    const table = await screen.findByRole("table", { name: "Products in your cart" });
    expect(within(table).getAllByRole("row")).toHaveLength(3);
    expect(screen.getByTestId("subtotal")).toHaveTextContent("1,350 EGP");
    expect(screen.getByText("Free")).toBeInTheDocument();
  });

  it("changes a quantity", async () => {
    const { user } = renderApp("/cart", withCart([{ id: "mouse", qty: 1 }]));
    await user.selectOptions(await screen.findByLabelText("Quantity of Glide M2 wireless mouse"), "2");
    expect(screen.getByTestId("subtotal")).toHaveTextContent("700 EGP");
    expect(screen.getByText("Add 300 EGP more for free delivery.")).toBeInTheDocument();
  });

  it("removes a line and brings it back with Undo", async () => {
    const { user, store } = renderApp("/cart", withCart([{ id: "mouse", qty: 1 }, { id: "hub", qty: 1 }]));
    await user.click(await screen.findByRole("button", { name: "Remove Glide M2 wireless mouse" }));
    expect(screen.getByText("Removed Glide M2 wireless mouse.")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /Undo/ }));
    expect(store.getState().cart.lines.map((l) => l.id)).toEqual(["mouse", "hub"]);
  });

  it("has an empty state", async () => {
    renderApp("/cart");
    expect(await screen.findByText("Your cart is empty.")).toBeInTheDocument();
  });
});
