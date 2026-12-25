// Task 02, part 1 solution.
import { beforeEach, describe, expect, it, jest } from "@jest/globals";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { checkCoupon } from "../../src/api/client.ts";
import { ApiError } from "../../src/api/errors.ts";
import { CouponForm } from "../../src/components/CouponForm.tsx";

jest.mock("../../src/api/client.ts");
const mockCheck = jest.mocked(checkCoupon);

describe("CouponForm", () => {
  beforeEach(() => {
    mockCheck.mockReset();
  });

  it("sends the code trimmed and in capitals, shows the discount and calls onApply", async () => {
    const user = userEvent.setup();
    const onApply = jest.fn();
    mockCheck.mockResolvedValue({ code: "EID20", percent: 20 });
    render(<CouponForm onApply={onApply} />);
    await user.type(screen.getByLabelText("Coupon code"), "  eid20 ");
    await user.click(screen.getByRole("button", { name: "Apply" }));
    expect(mockCheck).toHaveBeenCalledWith("EID20");
    expect(await screen.findByRole("status")).toHaveTextContent("EID20 applied: 20% off.");
    expect(onApply).toHaveBeenCalledWith(20, "EID20");
  });

  it("disables the button while the check is running", async () => {
    const user = userEvent.setup();
    let finish!: (value: { code: string; percent: number }) => void;
    mockCheck.mockReturnValue(new Promise((resolve) => { finish = resolve; }));
    render(<CouponForm onApply={() => {}} />);
    await user.type(screen.getByLabelText("Coupon code"), "SAVE10");
    await user.click(screen.getByRole("button", { name: "Apply" }));
    expect(screen.getByRole("button", { name: "Checking…" })).toBeDisabled();
    finish({ code: "SAVE10", percent: 10 });
    expect(await screen.findByRole("button", { name: "Apply" })).toBeEnabled();
  });

  it("says the coupon isn't valid when the server answers 404", async () => {
    const user = userEvent.setup();
    mockCheck.mockRejectedValue(new ApiError(404, "Unknown coupon"));
    render(<CouponForm onApply={() => {}} />);
    await user.type(screen.getByLabelText("Coupon code"), "free");
    await user.click(screen.getByRole("button", { name: "Apply" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("“FREE” isn't a valid coupon.");
  });
});
