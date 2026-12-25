import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { App } from "./App";

afterEach(cleanup);

const row = (name: string) => screen.getByRole("row", { name: new RegExp(name) });

describe("ShopLite cart", () => {
  it("shows the lines and the total, skipping a product that's no longer sold", () => {
    render(<App />);
    expect(screen.getAllByRole("row")).toHaveLength(3);          // header + 2 lines
    expect(screen.getByTestId("total").textContent).toBe("1,650 EGP");
  });
  it("+ adds one (numbers, not strings)", () => {
    render(<App />);
    fireEvent.click(within(row("Arc LED desk lamp")).getByRole("button", { name: "One more" }));
    expect(within(row("Arc LED desk lamp")).getByTestId("qty").textContent).toBe("3");
    expect(screen.getByTestId("total").textContent).toBe("2,300 EGP");
  });
  it("Remove removes the line", () => {
    render(<App />);
    fireEvent.click(within(row("Glide M2")).getByRole("button", { name: "Remove" }));
    expect(screen.queryByRole("row", { name: /Glide M2/ })).toBeNull();
    expect(screen.getByTestId("total").textContent).toBe("1,300 EGP");
  });
  it("a valid coupon shows a confirmation and the discount", () => {
    render(<App />);
    fireEvent.change(screen.getByLabelText("Coupon code"), { target: { value: "welcome10" } });
    fireEvent.click(screen.getByRole("button", { name: "Apply" }));
    expect(screen.getByRole("status").textContent).toBe("Coupon applied: 10% off.");
    expect(screen.getByTestId("total").textContent).toBe("1,485 EGP");
  });
});
