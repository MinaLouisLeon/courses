// The app as a whole: navigation, the 404 page, the theme menu, the wishlist, the contact form.
import { screen, waitFor, within } from "@testing-library/react";
import { renderApp } from "../../test/renderApp.tsx";
import { THEME_KEY } from "../lib/storage.ts";

describe("ShopLite", () => {
  it("marks the current page in the navbar and moves focus to the new page", async () => {
    const { user } = renderApp("/");
    const nav = screen.getByRole("navigation", { name: "Main" });
    expect(within(nav).getByRole("link", { name: "Home" })).toHaveAttribute("aria-current", "page");
    await user.click(within(nav).getByRole("link", { name: "About" }));
    expect(await screen.findByRole("heading", { level: 1, name: "About ShopLite" })).toBeInTheDocument();
    expect(within(nav).getByRole("link", { name: "About" })).toHaveAttribute("aria-current", "page");
    expect(within(nav).getByRole("link", { name: "Home" })).not.toHaveAttribute("aria-current");
    expect(screen.getByRole("main")).toHaveFocus();
  });

  it("searches from the navbar", async () => {
    const { user, router } = renderApp("/about");
    await user.type(screen.getByRole("searchbox", { name: "Search products" }), "lamp{Enter}");
    expect(await screen.findByText(/1 product for “lamp”/)).toBeInTheDocument();
    expect(router.state.location.search).toBe("?q=lamp");
  });

  it("has a 404 page", async () => {
    renderApp("/nowhere");
    expect(await screen.findByRole("heading", { name: "We can't find that page" })).toBeInTheDocument();
  });

  it("saves the colour mode and applies it", async () => {
    const { user } = renderApp("/");
    await user.click(screen.getByRole("button", { name: "Theme" }));
    await user.click(screen.getByRole("button", { name: "Dark" }));
    expect(document.documentElement.dataset.bsTheme).toBe("dark");
    expect(localStorage.getItem(THEME_KEY)).toBe("dark");
    expect(screen.getByRole("button", { name: "Theme" })).toHaveFocus();
    await user.click(screen.getByRole("button", { name: "Theme" }));
    expect(screen.getByRole("button", { name: "Dark" })).toHaveAttribute("aria-pressed", "true");
    await user.keyboard("{Escape}");
    expect(screen.getByRole("button", { name: "Theme" })).toHaveAttribute("aria-expanded", "false");
  });

  it("saves products for later and moves them to the cart", async () => {
    const { user, store } = renderApp("/");
    await user.click(await screen.findByRole("button", { name: "Save Arc LED desk lamp for later" }));
    expect(screen.getByRole("link", { name: "Saved for later, 1" })).toBeInTheDocument();
    await user.click(screen.getByRole("link", { name: "Saved for later, 1" }));
    await user.click(await screen.findByRole("button", { name: "Move to cart" }));
    expect(store.getState().cart.lines).toEqual([{ id: "lamp", qty: 1 }]);
    expect(screen.getByText(/Nothing saved yet/)).toBeInTheDocument();
  });

  it("sends a contact message", async () => {
    const { user } = renderApp("/contact");
    await user.click(screen.getByRole("button", { name: "Send message" }));
    expect(screen.getByLabelText("Name")).toHaveFocus();
    await user.type(screen.getByLabelText("Name"), "Hana");
    await user.type(screen.getByLabelText("Email"), "hana@example.com");
    await user.type(screen.getByLabelText("Message"), "Do you sell laptop stands?");
    await user.click(screen.getByRole("button", { name: "Send message" }));
    await waitFor(() => expect(screen.getByText(/We'll reply within one working day/)).toBeInTheDocument());
  });
});
