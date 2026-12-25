import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { AppRoutes } from "./AppRoutes.tsx";

afterEach(cleanup);
const renderAt = (path: string) => render(<MemoryRouter initialEntries={[path]}><AppRoutes /></MemoryRouter>);
const h1 = () => screen.getByRole("heading", { level: 1 }).textContent;

describe("/products/:productId", () => {
  it("shows the product from the URL", () => {
    renderAt("/products/lamp");
    expect(h1()).toBe("Arc LED desk lamp");
    expect(document.querySelector("p.price")?.textContent).toBe("650 EGP");
    expect(screen.getByRole("link", { name: "Back to products" }).getAttribute("href")).toBe("/products");
  });
  it("says Product not found for an unknown id", () => {
    renderAt("/products/sofa");
    expect(h1()).toBe("Product not found");
    expect(screen.getByText("We don't sell “sofa”.")).toBeTruthy();
  });
  it("is reached by clicking a product in the list", async () => {
    const user = userEvent.setup();
    renderAt("/products");
    await user.click(screen.getByRole("link", { name: "Commuter laptop backpack" }));
    expect(h1()).toBe("Commuter laptop backpack");
  });
});

describe("/account (nested routes)", () => {
  it("shows the layout with the index route", () => {
    renderAt("/account");
    expect(h1()).toBe("My account");
    expect(screen.getByText("Choose a section above.")).toBeTruthy();
    expect(within(screen.getByRole("navigation", { name: "Account" })).getAllByRole("link")).toHaveLength(2);
  });
  it("keeps the layout and swaps the nested page", async () => {
    const user = userEvent.setup();
    renderAt("/account/orders");
    expect(h1()).toBe("My account");
    expect(screen.getByRole("list", { name: "Orders" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "Orders" }).getAttribute("aria-current")).toBe("page");
    await user.click(screen.getByRole("link", { name: "Profile" }));
    expect(h1()).toBe("My account");
    expect(screen.getByText("Name: Layla Hassan")).toBeTruthy();
    expect(screen.queryByRole("list", { name: "Orders" })).toBeNull();
  });
  it("shows one order from /account/orders/:orderId", async () => {
    const user = userEvent.setup();
    renderAt("/account/orders");
    await user.click(screen.getByRole("link", { name: "Order #104512" }));
    const order = screen.getByRole("region", { name: "Order 104512" });
    expect(within(order).getByRole("heading", { level: 2 }).textContent).toBe("Order #104512");
    expect(order.textContent).toContain("Delivered · 1,800 EGP");
    expect(h1()).toBe("My account");
    cleanup();
    renderAt("/account/orders/999");
    expect(screen.getByText("No order #999.")).toBeTruthy();
  });
});
