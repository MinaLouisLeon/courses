// Task 01, part 2 solution.
import { describe, expect, it, jest } from "@jest/globals";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QuantityPicker } from "../../src/components/QuantityPicker.tsx";

describe("QuantityPicker", () => {
  it("shows the value it's given", () => {
    render(<QuantityPicker value={4} max={8} onChange={() => {}} />);
    expect(screen.getByRole("status", { name: "quantity" })).toHaveTextContent("4");
  });
  it("calls onChange with value + 1 and value - 1", async () => {
    const user = userEvent.setup();
    const onChange = jest.fn();
    render(<QuantityPicker value={4} max={8} onChange={onChange} />);
    await user.click(screen.getByRole("button", { name: "Increase quantity" }));
    await user.click(screen.getByRole("button", { name: "Decrease quantity" }));
    expect(onChange.mock.calls).toEqual([[5], [3]]);
  });
  it("disables Decrease at min and Increase at max", () => {
    const { rerender } = render(<QuantityPicker value={2} min={2} max={8} onChange={() => {}} />);
    expect(screen.getByRole("button", { name: "Decrease quantity" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Increase quantity" })).toBeEnabled();
    rerender(<QuantityPicker value={8} max={8} onChange={() => {}} />);
    expect(screen.getByRole("button", { name: "Increase quantity" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Decrease quantity" })).toBeEnabled();
  });
});
