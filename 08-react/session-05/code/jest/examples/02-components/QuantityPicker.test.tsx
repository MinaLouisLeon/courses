// A first component test: render, find by role, interact like a user, check the result.
import { describe, expect, it, jest } from "@jest/globals";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QuantityPicker } from "../../src/components/QuantityPicker.tsx";

describe("QuantityPicker", () => {
  it("shows the value", () => {
    render(<QuantityPicker value={3} max={5} onChange={() => {}} />);
    expect(screen.getByRole("status", { name: "quantity" })).toHaveTextContent("3"); // <output> has the role "status"
  });

  it("asks the parent for the next value", async () => {
    const user = userEvent.setup();
    const onChange = jest.fn(); // a mock function records every call
    render(<QuantityPicker value={3} max={5} onChange={onChange} />);
    await user.click(screen.getByRole("button", { name: "Increase quantity" }));
    expect(onChange).toHaveBeenCalledWith(4);
    await user.click(screen.getByRole("button", { name: "Decrease quantity" }));
    expect(onChange).toHaveBeenLastCalledWith(2);
    expect(onChange).toHaveBeenCalledTimes(2);
  });

  it("disables the buttons at the limits", () => {
    const { rerender } = render(<QuantityPicker value={1} max={5} onChange={() => {}} />);
    expect(screen.getByRole("button", { name: "Decrease quantity" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Increase quantity" })).toBeEnabled();
    rerender(<QuantityPicker value={5} max={5} onChange={() => {}} />); // new props, same component
    expect(screen.getByRole("button", { name: "Increase quantity" })).toBeDisabled();
  });
});
