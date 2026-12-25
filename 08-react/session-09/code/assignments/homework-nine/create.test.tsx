import { screen, waitFor } from "@testing-library/react";
import { http, HttpResponse } from "msw";
import { describe, expect, it } from "vitest";
import { db, requests } from "../../src/mocks/db.ts";
import { server } from "../../src/mocks/server.ts";
import { renderApp as renderWholeApp, withPage } from "../../src/test/renderApp.tsx";
import { ProductCreatePage } from "./ProductCreatePage.tsx";

// The whole app, with YOUR page at /products/new
const renderApp = (path: string) => renderWholeApp(path, { routes: withPage("products/new", ProductCreatePage) });

async function fill(user: ReturnType<typeof renderWholeApp>["user"], values: { name?: string; category?: string; price?: string; stock?: string }) {
  if (values.name !== undefined) await user.type(await screen.findByLabelText("Name"), values.name);
  if (values.category) await user.selectOptions(screen.getByLabelText("Category"), values.category);
  if (values.price !== undefined) await user.type(screen.getByLabelText("Price (EGP)"), values.price);
  if (values.stock !== undefined) {
    await user.clear(screen.getByLabelText("Stock"));
    await user.type(screen.getByLabelText("Stock"), values.stock);
  }
}

describe("New product page", () => {
  it("is reached from the products page", async () => {
    const { user, router } = renderApp("/products");
    await user.click(await screen.findByRole("link", { name: "New product" }));
    expect(await screen.findByRole("heading", { name: "New product" })).toBeInTheDocument();
    expect(router.state.location.pathname).toBe("/products/new");
  });

  it("checks the fields before sending anything", async () => {
    const { user } = renderApp("/products/new");
    await user.click(await screen.findByRole("button", { name: "Create product" }));
    expect(screen.getByText("Enter a name of at least 3 characters.")).toBeInTheDocument();
    expect(screen.getByText("Choose a category.")).toBeInTheDocument();
    expect(screen.getByText("Enter a price in whole pounds, above 0.")).toBeInTheDocument();
    expect(requests["POST /products"]).toBeUndefined();
  });

  it("creates the product and opens its page", async () => {
    const { user, router } = renderApp("/products/new");
    await fill(user, { name: "Desk mat XL", category: "Accessories", price: "420", stock: "12" });
    await user.click(screen.getByRole("button", { name: "Create product" }));
    expect(await screen.findByRole("heading", { name: "Desk mat XL" })).toBeInTheDocument();
    expect(router.state.location.pathname).toBe("/products/desk-mat-xl");
    expect(db.products.at(-1)).toMatchObject({ id: "desk-mat-xl", price: 420, stock: 12, category: "Accessories" });
  });

  it("shows the server's field errors", async () => {
    const { user } = renderApp("/products/new");
    await fill(user, { name: "Arc LED desk lamp", category: "Accessories", price: "650", stock: "3" });
    await user.click(screen.getByRole("button", { name: "Create product" }));
    expect(await screen.findByText("A product with this name already exists.")).toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent("Please fix the highlighted fields.");
    expect(screen.getByLabelText("Name")).toHaveAttribute("aria-invalid", "true");
  });

  it("disables the button while saving", async () => {
    let finish!: () => void;
    server.use(http.post("*/api/products", () => new Promise<Response>((resolve) => {
      finish = () => resolve(HttpResponse.json({ id: "x", name: "Desk mat XL", category: "Accessories", price: 420, was: null, stock: 1, description: "" }, { status: 201 }));
    })));
    const { user } = renderApp("/products/new");
    await fill(user, { name: "Desk mat XL", category: "Accessories", price: "420", stock: "1" });
    await user.click(screen.getByRole("button", { name: "Create product" }));
    expect(await screen.findByRole("button", { name: "Saving…" })).toBeDisabled();
    finish();
    await waitFor(() => expect(screen.queryByRole("button", { name: "Saving…" })).toBeNull());
  });

  it("shows the new product in the list", async () => {
    const { user } = renderApp("/products/new");
    await fill(user, { name: "Desk mat XL", category: "Accessories", price: "420", stock: "12" });
    await user.click(screen.getByRole("button", { name: "Create product" }));
    await screen.findByRole("heading", { name: "Desk mat XL" }); // the new product's page
    await user.click(screen.getByRole("link", { name: "← Products" }));
    expect(await screen.findByRole("link", { name: "Desk mat XL" })).toBeInTheDocument();
  });
});
