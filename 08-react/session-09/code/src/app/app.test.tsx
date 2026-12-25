import { screen, waitFor, within } from "@testing-library/react";
import { http, HttpResponse } from "msw";
import { describe, expect, it } from "vitest";
import { db } from "../mocks/db.ts";
import { server } from "../mocks/server.ts";
import { renderApp } from "../test/renderApp.tsx";

describe("ShopLite Admin", () => {
  it("sends signed-out users to the login page, then back where they were", async () => {
    const { user, router } = renderApp("/orders", { signedIn: false });
    await user.type(await screen.findByLabelText("Password"), "shoplite");
    await user.click(screen.getByRole("button", { name: "Sign in" }));
    expect(await screen.findByRole("heading", { name: "Orders" })).toBeInTheDocument();
    expect(router.state.location.pathname).toBe("/orders");
  });

  it("shows the server's message for a wrong password", async () => {
    const { user } = renderApp("/login", { signedIn: false });
    await user.type(await screen.findByLabelText("Password"), "wrong");
    await user.click(screen.getByRole("button", { name: "Sign in" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Wrong email or password.");
  });

  it("lists and searches products, keeping the search in the URL", async () => {
    const { user, router } = renderApp("/products");
    expect(await screen.findByText("6 products")).toBeInTheDocument();
    await user.type(screen.getByRole("searchbox", { name: "Search" }), "usb");
    await waitFor(() => expect(screen.getByText("1 products")).toBeInTheDocument());
    expect(router.state.location.search).toBe("?q=usb");
  });

  it("edits a product, and the list shows the change", async () => {
    const { user } = renderApp("/products/lamp");
    const price = await screen.findByLabelText("Price (EGP)");
    await user.clear(price);
    await user.type(price, "600");
    await user.click(screen.getByRole("button", { name: "Save changes" }));
    expect(await screen.findByText("Saved.")).toBeInTheDocument();
    expect(db.products.find((p) => p.id === "lamp")?.price).toBe(600);
    await user.click(screen.getByRole("link", { name: "← Products" }));
    const row = (await screen.findByRole("link", { name: "Arc LED desk lamp" })).closest("tr")!;
    await waitFor(() => expect(within(row).getByText("600 EGP")).toBeInTheDocument());
  });

  it("checks the form before sending anything", async () => {
    const { user } = renderApp("/products/lamp");
    const name = await screen.findByLabelText("Name");
    await user.clear(name);
    await user.click(screen.getByRole("button", { name: "Save changes" }));
    expect(screen.getByText("Enter a name of at least 3 characters.")).toBeInTheDocument();
    expect(name).toHaveAttribute("aria-invalid", "true");
  });

  it("shows an error with a retry when the API fails", async () => {
    server.use(http.get("*/api/products", () => HttpResponse.json({ message: "The server is down." }, { status: 503 }), { once: true }));
    const { user } = renderApp("/products");
    expect(await screen.findByRole("alert")).toHaveTextContent("The server is down.");
    await user.click(screen.getByRole("button", { name: "Try again" }));
    expect(await screen.findByText("6 products")).toBeInTheDocument();
  });

  it("shows a not-found page for unknown URLs", async () => {
    renderApp("/nowhere");
    expect(await screen.findByRole("heading", { name: "Page not found" })).toBeInTheDocument();
  });
});
