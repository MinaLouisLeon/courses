import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { AuthProvider } from "./auth.tsx";
import { AppRoutes } from "./AppRoutes.tsx";

afterEach(cleanup);
const renderAt = (entries: string[], user: string | null = null, index?: number) =>
  render(
    <AuthProvider initialUser={user}>
      <MemoryRouter initialEntries={entries} initialIndex={index}>
        <AppRoutes />
      </MemoryRouter>
    </AuthProvider>,
  );
const url = () => screen.getByRole("status", { name: "Current URL" }).textContent;
const h1 = () => screen.getByRole("heading", { level: 1 }).textContent;
const products = () => within(screen.getByRole("list", { name: "Products" })).getAllByRole("listitem").map((li) => li.textContent);

describe("RequireAuth and LoginPage", () => {
  it("lets signed-in users through", () => {
    renderAt(["/account"], "Omar");
    expect(h1()).toBe("My account");
    expect(screen.getByText("Hello, Omar.")).toBeTruthy();
  });
  it("sends signed-out users to /login, then back to /account after signing in", async () => {
    const user = userEvent.setup();
    renderAt(["/account"]);
    expect(url()).toBe("/login");
    expect(screen.getByRole("form", { name: "Sign in" })).toBeTruthy();
    await user.type(screen.getByLabelText("Your name"), "Layla");
    await user.click(screen.getByRole("button", { name: "Sign in" }));
    expect(url()).toBe("/account");
    expect(screen.getByText("Hello, Layla.")).toBeTruthy();
  });
  it("remembers the full address, query string included", async () => {
    const user = userEvent.setup();
    renderAt(["/checkout?step=2"]);
    await user.type(screen.getByLabelText("Your name"), "Layla");
    await user.click(screen.getByRole("button", { name: "Sign in" }));
    expect(url()).toBe("/checkout?step=2");
    expect(h1()).toBe("Checkout");
  });
  it("goes to /account when the login page was opened directly", async () => {
    const user = userEvent.setup();
    renderAt(["/login"]);
    await user.type(screen.getByLabelText("Your name"), "Mina");
    await user.click(screen.getByRole("button", { name: "Sign in" }));
    expect(url()).toBe("/account");
  });
});

describe("ProductsPage (search parameters)", () => {
  it("reads the filters from the URL", () => {
    renderAt(["/products?category=Audio"]);
    expect(products()).toEqual(["Calm H5 noise-cancelling headphones"]);
    expect((screen.getByLabelText("Category") as HTMLSelectElement).value).toBe("Audio");
    cleanup();
    renderAt(["/products?sort=price-asc"]);
    expect(products()[0]).toBe("Glide M2 wireless mouse");
  });
  it("writes changes to the URL, keeping the other parameter, and removes defaults", async () => {
    const user = userEvent.setup();
    renderAt(["/products?category=Accessories"]);
    await user.selectOptions(screen.getByLabelText("Sort"), "price-desc");
    expect(url()).toBe("/products?category=Accessories&sort=price-desc");
    expect(products()).toEqual(["7-in-1 USB-C hub", "Arc LED desk lamp"]);
    await user.selectOptions(screen.getByLabelText("Category"), "");
    expect(url()).toBe("/products?sort=price-desc");
    await user.selectOptions(screen.getByLabelText("Sort"), "featured");
    expect(url()).toBe("/products");
  });
});

describe("BackButton", () => {
  it("goes one step back in the history", async () => {
    const user = userEvent.setup();
    renderAt(["/products", "/products/lamp"], null, 1);
    expect(h1()).toBe("Arc LED desk lamp");
    await user.click(screen.getByRole("button", { name: "← Back" }));
    expect(url()).toBe("/products");
    expect(h1()).toBe("All products");
  });
});
