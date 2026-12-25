import { screen, within } from "@testing-library/react";
import { renderApp } from "../../../test/renderApp.tsx";

describe("product page", () => {
  it("adds to the cart: the count updates and a toast confirms it", async () => {
    const { user, store } = renderApp("/products/lamp");
    expect(await screen.findByRole("heading", { level: 1, name: "Arc LED desk lamp" })).toBeInTheDocument();
    await user.selectOptions(screen.getByLabelText("Quantity"), "2");
    await user.click(screen.getByRole("button", { name: /Add to cart/ }));
    expect(store.getState().cart.lines).toEqual([{ id: "lamp", qty: 2 }]);
    expect(screen.getAllByRole("link", { name: "Cart, 2 items" })).toHaveLength(2); // phone and desktop buttons
    const toast = screen.getByText(/Added 2 × Arc LED desk lamp/).closest<HTMLElement>('[role="status"]')!;
    expect(within(toast).getByRole("link", { name: "View cart" })).toHaveAttribute("href", "/cart");
  });

  it("never offers more than the stock or 5 per order", async () => {
    renderApp("/products/lamp", { cart: { lines: [{ id: "lamp", qty: 3 }], lastRemoved: null } });
    const qty = await screen.findByLabelText("Quantity");
    expect(within(qty).getAllByRole("option").map((o) => o.textContent)).toEqual(["1", "2"]);
  });

  it("estimates delivery for a governorate", async () => {
    const { user } = renderApp("/products/mouse");
    await user.selectOptions(await screen.findByLabelText("Delivery estimate"), "Gharbia");
    expect(screen.getByText("3–5 days to Gharbia, 85 EGP.")).toBeInTheDocument();
  });

  it("opens the delivery policy in a dialog and closes it", async () => {
    const { user } = renderApp("/products/mouse");
    await user.click(await screen.findByRole("button", { name: "Delivery and returns" }));
    const dialog = screen.getByRole("dialog", { name: "Delivery and returns" });
    expect(dialog).toHaveTextContent("14 days");
    const [, footerClose] = within(dialog).getAllByRole("button", { name: "Close" }); // the × and the footer button
    await user.click(footerClose!);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("says when a product doesn't exist", async () => {
    renderApp("/products/sofa");
    expect(await screen.findByRole("heading", { name: "We can't find that product" })).toBeInTheDocument();
  });
});
