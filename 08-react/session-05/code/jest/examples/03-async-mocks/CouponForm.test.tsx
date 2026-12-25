// Mocking a module: the component calls checkCoupon(), and the test decides what it returns.
import { beforeEach, describe, expect, it, jest } from "@jest/globals";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { checkCoupon } from "../../src/api/client.ts";
import { ApiError } from "../../src/api/errors.ts";
import { CouponForm } from "../../src/components/CouponForm.tsx";

// Replace every export of the module with a mock function. The call is hoisted above the imports.
jest.mock("../../src/api/client.ts");
const mockCheck = jest.mocked(checkCoupon);

describe("CouponForm", () => {
  beforeEach(() => {
    mockCheck.mockReset();
  });

  it("checks the code in capitals and reports the discount", async () => {
    const user = userEvent.setup();
    const onApply = jest.fn();
    mockCheck.mockResolvedValue({ code: "SAVE10", percent: 10 });
    render(<CouponForm onApply={onApply} />);
    await user.type(screen.getByLabelText("Coupon code"), " save10 ");
    await user.click(screen.getByRole("button", { name: "Apply" }));
    expect(mockCheck).toHaveBeenCalledWith("SAVE10");
    expect(await screen.findByRole("status")).toHaveTextContent("SAVE10 applied: 10% off."); // findBy waits
    expect(onApply).toHaveBeenCalledWith(10, "SAVE10");
  });

  it("disables the button while checking", async () => {
    const user = userEvent.setup();
    let finish!: (value: { code: string; percent: number }) => void;
    mockCheck.mockReturnValue(new Promise((resolve) => { finish = resolve; }));
    render(<CouponForm onApply={() => {}} />);
    await user.type(screen.getByLabelText("Coupon code"), "EID20");
    await user.click(screen.getByRole("button", { name: "Apply" }));
    expect(screen.getByRole("button", { name: "Checking…" })).toBeDisabled();
    finish({ code: "EID20", percent: 20 });
    expect(await screen.findByRole("button", { name: "Apply" })).toBeEnabled();
  });

  it("tells an unknown coupon from a server error", async () => {
    const user = userEvent.setup();
    mockCheck.mockRejectedValueOnce(new ApiError(404, "Unknown coupon")).mockRejectedValueOnce(new ApiError(500, "Boom"));
    render(<CouponForm onApply={() => {}} />);
    await user.type(screen.getByLabelText("Coupon code"), "FREE");
    await user.click(screen.getByRole("button", { name: "Apply" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("“FREE” isn't a valid coupon.");
    await user.click(screen.getByRole("button", { name: "Apply" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Couldn't check the coupon. Try again.");
  });

  it("doesn't call the server for an empty code", async () => {
    const user = userEvent.setup();
    render(<CouponForm onApply={() => {}} />);
    await user.click(screen.getByRole("button", { name: "Apply" }));
    expect(screen.getByRole("alert")).toHaveTextContent("Enter a coupon code.");
    expect(mockCheck).not.toHaveBeenCalled();
  });
});
