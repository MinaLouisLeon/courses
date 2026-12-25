import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PRODUCTS } from "../../src/data/products.js";
import { CartSummary, MiniShop, QtyStepper, QuantityPicker } from "./state.jsx";

afterEach(cleanup);
const product = (id) => PRODUCTS.find((p) => p.id === id);

describe("QuantityPicker (own state)", () => {
  it("starts at 1 and goes up and down", async () => {
    const user = userEvent.setup();
    render(<QuantityPicker max={3} />);
    const out = document.querySelector("output");
    expect(out.textContent).toBe("1");
    await user.click(screen.getByRole("button", { name: "Increase quantity" }));
    await user.click(screen.getByRole("button", { name: "Increase quantity" }));
    expect(out.textContent).toBe("3");
    await user.click(screen.getByRole("button", { name: "Decrease quantity" }));
    expect(out.textContent).toBe("2");
  });
  it("disables the buttons at 1 and at max (default 10)", async () => {
    const user = userEvent.setup();
    render(<QuantityPicker max={2} />);
    expect(screen.getByRole("button", { name: "Decrease quantity" }).disabled).toBe(true);
    await user.click(screen.getByRole("button", { name: "Increase quantity" }));
    expect(screen.getByRole("button", { name: "Increase quantity" }).disabled).toBe(true);
    cleanup();
    render(<QuantityPicker />);
    for (let i = 0; i < 12; i++) await user.click(screen.getByRole("button", { name: "Increase quantity" }));
    expect(document.querySelector("output").textContent).toBe("10");
  });
});

describe("QtyStepper (controlled)", () => {
  it("shows the value and asks the parent to change it", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<QtyStepper value={4} max={5} label="lamps" onChange={onChange} />);
    expect(document.querySelector("output").textContent).toBe("4");
    await user.click(screen.getByRole("button", { name: "Increase lamps" }));
    expect(onChange).toHaveBeenCalledWith(5);
    expect(document.querySelector("output").textContent).toBe("4"); // it didn't change itself: the parent decides
    await user.click(screen.getByRole("button", { name: "Decrease lamps" }));
    expect(onChange).toHaveBeenLastCalledWith(3);
  });
});

describe("CartSummary", () => {
  it("counts quantities and totals the prices", () => {
    render(<CartSummary items={[{ product: product("lamp"), qty: 2 }, { product: product("mouse"), qty: 1 }]} />);
    const section = screen.getByRole("region", { name: "Cart summary" });
    expect(section.textContent).toContain("3 items · 1,650 EGP");
    expect(section.textContent).toContain("Free delivery");
  });
  it("says how much more is needed, and handles one item and an empty cart", () => {
    render(<CartSummary items={[{ product: product("mouse"), qty: 1 }]} />);
    expect(screen.getByText("1 item · 350 EGP")).toBeTruthy();
    expect(screen.getByText("Add 650 EGP more for free delivery")).toBeTruthy();
    cleanup();
    render(<CartSummary items={[]} />);
    expect(screen.getByRole("region", { name: "Cart summary" }).textContent).toBe("0 items · 0 EGP");
  });
});

describe("MiniShop (lifting state up)", () => {
  it("keeps the quantities and the summary in step", async () => {
    const user = userEvent.setup();
    render(<MiniShop products={[product("lamp"), product("mouse"), product("headphones")]} />);
    expect(screen.getByText("0 items · 0 EGP")).toBeTruthy();
    await user.click(screen.getByRole("button", { name: "Increase Arc LED desk lamp" }));
    await user.click(screen.getByRole("button", { name: "Increase Arc LED desk lamp" }));
    await user.click(screen.getByRole("button", { name: "Increase Glide M2 wireless mouse" }));
    expect(screen.getByText("3 items · 1,650 EGP")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Increase Calm H5 noise-cancelling headphones" }).disabled).toBe(true);
    await user.click(screen.getByRole("button", { name: "Decrease Arc LED desk lamp" }));
    expect(screen.getByText("2 items · 1,000 EGP")).toBeTruthy();
  });
});
