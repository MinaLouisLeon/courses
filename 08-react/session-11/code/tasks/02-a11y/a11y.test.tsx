import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { PRODUCTS } from "../../src/data/products.ts";
import { a11yViolations } from "../../src/test/axe.ts";
import { ProductCard } from "./ProductCard.tsx";

afterEach(cleanup);

const headphones = PRODUCTS.find((p) => p.id === "headphones")!;
const lamp = PRODUCTS.find((p) => p.id === "lamp")!;

function setup(product = headphones) {
  const onNotify = vi.fn();
  const user = userEvent.setup();
  const view = render(<ProductCard product={product} onNotify={onNotify} />);
  return { onNotify, user, ...view };
}

describe("ProductCard", () => {
  it("is an article named by its heading, with an image alt text", () => {
    setup(lamp);
    const card = screen.getByRole("article", { name: "Arc LED desk lamp" });
    expect(within(card).getByRole("heading", { name: "Arc LED desk lamp" })).toBeTruthy();
    expect(within(card).getByRole("img", { name: "Arc LED desk lamp" })).toBeTruthy();
  });

  it("has a real button, with a name that says which product", () => {
    setup();
    expect(screen.getByRole("button", { name: "Notify me when Calm H5 noise-cancelling headphones is back" })).toBeTruthy();
  });

  it("opens a labelled dialog from the keyboard, and focuses the email field", async () => {
    const { user } = setup();
    await user.tab();
    await user.keyboard("{Enter}");
    const dialog = screen.getByRole("dialog", { name: "Get an email when it's back" });
    expect(within(dialog).getByLabelText("Email")).toHaveFocus();
  });

  it("explains an invalid email next to the field", async () => {
    const { user, onNotify } = setup();
    await user.click(screen.getByRole("button", { name: /^Notify me/ }));
    await user.type(screen.getByLabelText("Email"), "layla{Enter}");
    const field = screen.getByLabelText("Email");
    expect(field).toHaveAttribute("aria-invalid", "true");
    expect(field).toHaveAccessibleDescription("Enter a valid email address.");
    expect(onNotify).not.toHaveBeenCalled();
  });

  it("sends with Enter, closes, and puts the focus back on the button", async () => {
    const { user, onNotify } = setup();
    await user.click(screen.getByRole("button", { name: /^Notify me/ }));
    await user.type(screen.getByLabelText("Email"), "layla@example.com{Enter}");
    expect(onNotify).toHaveBeenCalledWith("layla@example.com");
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(screen.getByRole("button", { name: /^Notify me/ })).toHaveFocus();
  });

  it("closes with Escape or the labelled close button", async () => {
    const { user } = setup();
    await user.click(screen.getByRole("button", { name: /^Notify me/ }));
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).toBeNull();
    await user.click(screen.getByRole("button", { name: /^Notify me/ }));
    await user.click(screen.getByRole("button", { name: "Close" }));
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("has no axe violations, closed and open", async () => {
    const { user, container } = setup();
    expect(await a11yViolations(container)).toEqual([]);
    await user.click(screen.getByRole("button", { name: /^Notify me/ }));
    expect(await a11yViolations(container)).toEqual([]);
  });
});
