// Task 03 solution.
import { describe, expect, it } from "@jest/globals";
import { screen, waitFor, within } from "@testing-library/react";
import { http, HttpResponse } from "msw";
import { server } from "../../src/mocks/server.ts";
import { renderApp } from "../../examples/04-integration/test-utils.tsx";

const articles = () => screen.getAllByRole("article").map((a) => within(a).getByRole("heading").textContent);

describe("ShopLite", () => {
  it("searching filters the products (any case), and says when nothing matches", async () => {
    const { user } = renderApp();
    const search = await screen.findByRole("searchbox", { name: "Search products" });
    await user.type(search, "usb"); // lower case: the names say "USB"
    await waitFor(() => expect(articles()).toEqual(["7-in-1 USB-C hub"])); // waitFor retries until the debounce has run
    await user.clear(search);
    await user.type(search, "Sofa");
    expect(await screen.findByText("No products match “Sofa”.")).toBeInTheDocument();
  });

  it("adding the same product twice adds up the quantities in the header and on the cart page", async () => {
    const { user } = renderApp();
    const hub = await screen.findByRole("article", { name: "7-in-1 USB-C hub" });
    await user.click(within(hub).getByRole("button", { name: "Add to cart" }));
    await user.click(within(hub).getByRole("button", { name: /Increase/ }));
    await user.click(within(hub).getByRole("button", { name: "Add to cart" }));
    await user.click(screen.getByRole("link", { name: "Cart (3)" }));
    const lines = within(screen.getByRole("list", { name: "Cart" })).getAllByRole("listitem");
    expect(lines).toHaveLength(1);
    expect(lines[0]).toHaveTextContent("7-in-1 USB-C hub × 3 · 2,700 EGP");
  });

  it("removing a line from the cart updates the header", async () => {
    const { user } = renderApp();
    await user.click(within(await screen.findByRole("article", { name: "Glide M2 wireless mouse" })).getByRole("button", { name: "Add to cart" }));
    await user.click(within(screen.getByRole("article", { name: "Arc LED desk lamp" })).getByRole("button", { name: "Add to cart" }));
    await user.click(screen.getByRole("link", { name: "Cart (2)" }));
    await user.click(screen.getByRole("button", { name: "Remove Glide M2 wireless mouse" }));
    expect(screen.getByRole("link", { name: "Cart (1)" })).toBeInTheDocument();
    const lines = within(screen.getByRole("list", { name: "Cart" })).getAllByRole("listitem");
    expect(lines).toHaveLength(1);
    expect(lines[0]).toHaveTextContent("Arc LED desk lamp"); // the RIGHT line is left, not just one line
  });

  it("shows an error message when the products can't be loaded", async () => {
    server.use(http.get("*/api/products", () => HttpResponse.json({ message: "down" }, { status: 503 })));
    renderApp();
    expect(await screen.findByRole("alert")).toHaveTextContent("We couldn't load the products.");
  });
});
