// Integration tests: the real components, store, router and API client together. Only the network is fake (MSW).
import { describe, expect, it } from "@jest/globals";
import { screen, within } from "@testing-library/react";
import { http, HttpResponse } from "msw";
import { server } from "../../src/mocks/server.ts";
import { renderApp } from "./test-utils.tsx";

describe("shopping at ShopLite", () => {
  it("loads the products from the API", async () => {
    renderApp();
    expect(screen.getByRole("status")).toHaveTextContent("Loading products…");
    expect(await screen.findByRole("heading", { name: "Shop" })).toBeInTheDocument();
    expect(screen.getAllByRole("article")).toHaveLength(6);
  });

  it("adds to the cart and shows it in the header and on the cart page", async () => {
    const { user } = renderApp();
    const lamp = await screen.findByRole("article", { name: "Arc LED desk lamp" });
    await user.click(within(lamp).getByRole("button", { name: /Increase/ }));
    await user.click(within(lamp).getByRole("button", { name: "Add to cart" }));
    expect(screen.getByText("Added 2 × Arc LED desk lamp to your cart.")).toHaveAttribute("role", "status");
    await user.click(screen.getByRole("link", { name: "Cart (2)" }));
    expect(screen.getByRole("heading", { name: "Your cart" })).toBeInTheDocument();
    expect(within(screen.getByRole("list", { name: "Cart" })).getByRole("listitem")).toHaveTextContent("Arc LED desk lamp × 2 · 1,300 EGP");
    expect(screen.getByLabelText("Totals")).toHaveTextContent("Subtotal1,300 EGPShippingFreeTotal1,300 EGP");
  });

  it("applies a coupon checked by the server", async () => {
    const { user } = renderApp();
    const mouse = await screen.findByRole("article", { name: "Glide M2 wireless mouse" });
    await user.click(within(mouse).getByRole("button", { name: "Add to cart" }));
    await user.click(screen.getByRole("link", { name: "Cart (1)" }));
    await user.type(screen.getByLabelText("Coupon code"), "save10");
    await user.click(screen.getByRole("button", { name: "Apply" }));
    expect(await screen.findByText("SAVE10 applied: 10% off.")).toBeInTheDocument();
    expect(screen.getByLabelText("Totals")).toHaveTextContent("Subtotal350 EGPDiscount−35 EGPShipping60 EGPTotal375 EGP");
  });

  it("shows an error when the API is down, and recovers", async () => {
    server.use(http.get("*/api/products", () => HttpResponse.json(null, { status: 500 }), { once: true }));
    const { user } = renderApp();
    expect(await screen.findByRole("alert")).toHaveTextContent("We couldn't load the products.");
    await user.click(screen.getByRole("button", { name: "Try again" }));
    expect(await screen.findByRole("heading", { name: "Shop" })).toBeInTheDocument();
  });
});
