// The checkout form's rules, pure so they're easy to test. The pretend API (and milestone 7's real one)
// checks the same things again: the browser's checks are for the customer, the server's are for the shop.
import { normalizeCode } from "../../lib/checkout.ts";
import { isGovernorate } from "../../lib/delivery.ts";
import { isValidMobile } from "../../lib/phone.ts";
import type { CartLine, Coupon, OrderRequest, PaymentMethod } from "../../lib/types.ts";

export interface CheckoutForm {
  fullName: string;
  mobile: string;
  email: string;
  governorate: string;
  city: string;
  street: string;
  payment: PaymentMethod | "";
  coupon: string;
  /** Agreed to the delivery and returns policy. */
  terms: boolean;
}

export type CheckoutErrors = Partial<Record<keyof CheckoutForm, string>>;

export const emptyForm: CheckoutForm = { fullName: "", mobile: "", email: "", governorate: "", city: "", street: "", payment: "cod", coupon: "", terms: false };

/** The fields in the order they appear, so focus can go to the first one with a problem. */
export const FIELD_ORDER: readonly (keyof CheckoutForm)[] = ["fullName", "mobile", "email", "governorate", "city", "street", "payment", "coupon", "terms"];

/** applied: the coupon the API confirmed when the customer selected Apply (coupons.md), or null. */
export function validateCheckout(form: CheckoutForm, cashOnDelivery: boolean, applied: Coupon | null = null): CheckoutErrors {
  const errors: CheckoutErrors = {};
  if (form.fullName.trim().length < 3) errors.fullName = "Enter your full name.";
  if (!isValidMobile(form.mobile)) errors.mobile = "Enter an Egyptian mobile number, for example 010 1234 5678.";
  if (form.email.trim() !== "" && !/^\S+@\S+\.\S+$/.test(form.email.trim())) errors.email = "Enter a valid email address, or leave it empty.";
  if (!isGovernorate(form.governorate)) errors.governorate = "Choose a governorate.";
  if (form.city.trim() === "") errors.city = "Enter your city or area.";
  if (form.street.trim() === "") errors.street = "Enter your street and building.";
  if (form.payment === "") errors.payment = "Choose how you'll pay.";
  else if (form.payment === "cod" && !cashOnDelivery) errors.payment = "Cash on delivery is for orders up to 5,000 EGP. Please pay by card.";
  // Only the API knows whether a code works; a code typed but not applied would surprise the customer at the door
  const typed = normalizeCode(form.coupon);
  if (typed !== "" && applied?.code !== typed) errors.coupon = "Select Apply to use this coupon, or clear the field.";
  if (!form.terms) errors.terms = "Please agree to the policy to place your order.";
  return errors;
}

/** The request body for POST /api/orders. Call it only after validateCheckout found no errors. */
export function toOrderRequest(form: CheckoutForm, lines: readonly CartLine[]): OrderRequest {
  if (!isGovernorate(form.governorate) || form.payment === "") throw new Error("Validate the form first");
  return {
    lines,
    customer: { fullName: form.fullName.trim(), mobile: form.mobile.trim(), email: form.email.trim() || null },
    address: { governorate: form.governorate, city: form.city.trim(), street: form.street.trim() },
    payment: form.payment,
    coupon: normalizeCode(form.coupon),
  };
}
