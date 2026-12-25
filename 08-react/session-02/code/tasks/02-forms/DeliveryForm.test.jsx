import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DeliveryForm, validate } from "./DeliveryForm.jsx";

afterEach(cleanup);
const good = { name: "Layla Hassan", phone: "010 1234 5678", city: "Alexandria", address: "12 Fouad St, Raml Station", leaveAtDoor: false };

describe("validate", () => {
  it("accepts good values", () => {
    expect(validate(good)).toEqual({});
    expect(validate({ ...good, phone: "01512345678" })).toEqual({});
  });
  it("reports each problem", () => {
    expect(validate({ name: "  ", phone: "0123", city: "", address: "short", leaveAtDoor: false })).toEqual({
      name: "Enter your name",
      phone: "Enter an Egyptian mobile number, like 010 1234 5678",
      city: "Choose a city",
      address: "Enter your full address",
    });
    expect(validate({ ...good, phone: "01312345678" }).phone).toBeDefined(); // 013 isn't a mobile prefix
  });
});

describe("DeliveryForm", () => {
  it("controls its fields", async () => {
    const user = userEvent.setup();
    render(<DeliveryForm onSubmit={() => {}} />);
    await user.type(screen.getByLabelText("Full name"), "Omar");
    await user.selectOptions(screen.getByLabelText("City"), "Giza");
    await user.click(screen.getByLabelText("Leave at the door"));
    expect(screen.getByLabelText("Full name").value).toBe("Omar");
    expect(screen.getByLabelText("City").value).toBe("Giza");
    expect(screen.getByLabelText("Leave at the door").checked).toBe(true);
  });
  it("shows a field's error only after leaving it", async () => {
    const user = userEvent.setup();
    render(<DeliveryForm onSubmit={() => {}} />);
    const phone = screen.getByLabelText("Mobile number");
    await user.type(phone, "0100");
    expect(screen.queryByText(/Egyptian mobile/)).toBeNull();
    await user.tab();
    const message = screen.getByText("Enter an Egyptian mobile number, like 010 1234 5678");
    expect(phone.getAttribute("aria-invalid")).toBe("true");
    expect(phone.getAttribute("aria-describedby")).toBe(message.id);
    expect(message.id).toBe("phone-error");
    expect(screen.queryByText("Enter your name")).toBeNull(); // name wasn't touched
  });
  it("shows every error on submit and doesn't call onSubmit", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<DeliveryForm onSubmit={onSubmit} />);
    await user.click(screen.getByRole("button", { name: "Save delivery details" }));
    expect(screen.getByText("Enter your name")).toBeTruthy();
    expect(screen.getByText("Choose a city", { selector: "p" })).toBeTruthy();
    expect(screen.getByText("Enter your full address")).toBeTruthy();
    expect(onSubmit).not.toHaveBeenCalled();
  });
  it("submits cleaned values and thanks the customer", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<DeliveryForm onSubmit={onSubmit} />);
    await user.type(screen.getByLabelText("Full name"), "  Layla Hassan ");
    await user.type(screen.getByLabelText("Mobile number"), "010 1234 5678");
    await user.selectOptions(screen.getByLabelText("City"), "Alexandria");
    await user.type(screen.getByLabelText("Address"), "12 Fouad St, Raml Station");
    await user.click(screen.getByRole("button", { name: "Save delivery details" }));
    expect(onSubmit).toHaveBeenCalledWith({ name: "Layla Hassan", phone: "01012345678", city: "Alexandria", address: "12 Fouad St, Raml Station", leaveAtDoor: false });
    expect(screen.getByRole("status").textContent).toBe("Thanks, Layla Hassan! We'll deliver to Alexandria.");
    expect(screen.getByLabelText("Mobile number").getAttribute("aria-invalid")).toBeNull();
  });
});
