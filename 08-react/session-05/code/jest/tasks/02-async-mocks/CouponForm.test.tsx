// Task 02, part 1: test CouponForm with the API module MOCKED (no network).
import { beforeEach, describe, expect, it, jest } from "@jest/globals";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { checkCoupon } from "../../src/api/client.ts";
import { ApiError } from "../../src/api/errors.ts";
import { CouponForm } from "../../src/components/CouponForm.tsx";

// TODO: mock "../../src/api/client.ts" and get a typed mock of checkCoupon

describe("CouponForm", () => {
  beforeEach(() => {
    // TODO: reset the mock
  });
  it.todo("sends the code trimmed and in capitals, shows the discount and calls onApply");
  it.todo("disables the button while the check is running");
  it.todo("says the coupon isn't valid when the server answers 404");
});
void [expect, render, screen, userEvent, checkCoupon, ApiError, CouponForm, jest];
