import { screen, waitFor } from "@testing-library/react";
import type { UserEvent } from "@testing-library/user-event";
import { renderApp, withCart } from "../../../test/renderApp.tsx";
import { db } from "../../mocks/db.ts";

async function fillIn(user: UserEvent) {
  await user.type(await screen.findByLabelText("Full name"), "Salma Adel");
  await user.type(screen.getByLabelText("Mobile number"), "010 1234 5678");
  await user.selectOptions(screen.getByLabelText("Governorate"), "Gharbia");
  await user.type(screen.getByLabelText("City or area"), "Tanta");
  await user.type(screen.getByLabelText("Street and building"), "5 El Bahr Street");
  await user.click(screen.getByLabelText(/I agree/));
}

describe("checkout", () => {
  it("shows the problems and moves focus to the first one", async () => {
    const { user } = renderApp("/checkout", withCart([{ id: "mouse", qty: 1 }]));
    await user.click(await screen.findByRole("button", { name: /Place order/ }));
    expect(screen.getByText("Please fix 6 problems below.")).toBeInTheDocument();
    expect(screen.getByLabelText("Full name")).toHaveFocus();
    expect(screen.getByLabelText("Full name")).toHaveAccessibleDescription("Enter your full name.");
    // Fixing a field clears its message, and focus stays where the customer is typing
    await user.type(screen.getByLabelText("Full name"), "Salma Adel");
    expect(screen.getByLabelText("Full name")).toHaveValue("Salma Adel");
    expect(screen.getByLabelText("Full name")).toHaveFocus();
    expect(screen.getByText("Please fix 5 problems below.")).toBeInTheDocument();
  });

  it("updates the summary as the customer types", async () => {
    const { user } = renderApp("/checkout", withCart([{ id: "mouse", qty: 2 }]));
    await user.selectOptions(await screen.findByLabelText("Governorate"), "Cairo");
    expect(screen.getByTestId("total")).toHaveTextContent("760 EGP");
    await user.type(screen.getByLabelText("Coupon (optional)"), "welcome10");
    await user.click(screen.getByRole("button", { name: "Apply" }));
    expect(await screen.findByText("WELCOME10 applied: 10% off.")).toBeInTheDocument();
    expect(screen.getByTestId("total")).toHaveTextContent("690 EGP");
  });

  it("places the order, empties the cart and shows the thank-you page", async () => {
    const { user, store, router } = renderApp("/checkout", withCart([{ id: "mouse", qty: 2 }]));
    await fillIn(user);
    await user.click(screen.getByRole("button", { name: "Place order · 785 EGP" }));
    expect(await screen.findByRole("heading", { name: "Thank you, Salma!" })).toBeInTheDocument();
    expect(screen.getByText(/SL-1001/)).toBeInTheDocument();
    expect(router.state.location.pathname).toBe("/orders/SL-1001");
    expect(store.getState().cart.lines).toEqual([]);
    expect(db.orders.get("SL-1001")?.summary.total).toBe(785);
  });

  it("shows the server's message when stock ran out meanwhile", async () => {
    const { user, store } = renderApp("/checkout", withCart([{ id: "lamp", qty: 2 }]));
    await screen.findByLabelText("Full name");
    db.products.find((p) => p.id === "lamp")!.stock = 1; // someone else bought one
    await fillIn(user);
    await user.click(screen.getByRole("button", { name: /Place order/ }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Only 1 Arc LED desk lamp left.");
    await waitFor(() => expect(store.getState().cart.lines).toHaveLength(1)); // the cart is kept
  });

  it("offers products when the cart is empty", async () => {
    renderApp("/checkout");
    expect(await screen.findByText(/Your cart is empty/)).toBeInTheDocument();
  });
});
