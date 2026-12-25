import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { AppRoutes } from "./AppRoutes.tsx";

afterEach(cleanup);

// MemoryRouter keeps the history in memory: perfect for tests (no browser address bar)
const renderAt = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  );
const heading = () => screen.getByRole("heading", { level: 1 }).textContent;

describe("AppRoutes", () => {
  it("shows the right page for each path", () => {
    renderAt("/");
    expect(heading()).toBe("ShopLite");
    cleanup();
    renderAt("/products");
    expect(heading()).toBe("All products");
    cleanup();
    renderAt("/cart");
    expect(heading()).toBe("Your cart");
  });
  it("shows NotFoundPage for anything else", () => {
    renderAt("/sofas/blue");
    expect(heading()).toBe("Page not found");
    expect(screen.getByText("Nothing at /sofas/blue.")).toBeTruthy();
  });
  it("puts every page inside the layout's <main>, with the navigation in a header", () => {
    renderAt("/cart");
    const main = screen.getByRole("main");
    expect(within(main).getByRole("heading", { level: 1 }).textContent).toBe("Your cart");
    const nav = screen.getByRole("navigation", { name: "Main" });
    expect(nav.closest("header")).not.toBeNull();
    expect(within(nav).getAllByRole("link").map((a) => a.textContent)).toEqual(["Home", "Products", "Cart"]);
  });
});

describe("Layout navigation", () => {
  it("marks only the current page (Home only on /)", () => {
    renderAt("/cart");
    expect(screen.getByRole("link", { name: "Cart" }).getAttribute("aria-current")).toBe("page");
    expect(screen.getByRole("link", { name: "Home" }).getAttribute("aria-current")).toBeNull();
    cleanup();
    renderAt("/");
    expect(screen.getByRole("link", { name: "Home" }).getAttribute("aria-current")).toBe("page");
  });
  it("navigates without reloading: the layout stays, the page changes", async () => {
    const user = userEvent.setup();
    renderAt("/");
    const header = screen.getByRole("banner");
    await user.click(screen.getByRole("link", { name: "Products" }));
    expect(heading()).toBe("All products");
    expect(screen.getByRole("banner")).toBe(header); // the same header element: only the Outlet changed
    expect(screen.getByRole("link", { name: "Products" }).getAttribute("href")).toBe("/products");
  });
});
