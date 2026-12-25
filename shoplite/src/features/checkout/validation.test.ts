import { findCoupon, STARTER_COUPONS } from "../../lib/checkout.ts";
import { emptyForm, toOrderRequest, validateCheckout, type CheckoutForm } from "./validation.ts";

const good: CheckoutForm = {
  ...emptyForm,
  fullName: "Salma Adel",
  mobile: "+20 10 1234 5678",
  governorate: "Gharbia",
  city: "Tanta",
  street: "5 El Bahr Street",
  terms: true,
};

describe("checkout validation", () => {
  it("accepts a complete form (email and coupon are optional)", () => {
    expect(validateCheckout(good, true)).toEqual({});
    // A coupon counts once the API has confirmed it (Apply): here, the seeded WELCOME10
    expect(validateCheckout({ ...good, email: "salma@example.com", coupon: " welcome10 " }, true, findCoupon(STARTER_COUPONS, "WELCOME10"))).toEqual({});
  });

  it("[CHK-13] explains every problem", () => {
    const errors = validateCheckout({ ...emptyForm, mobile: "0101234", email: "salma@", coupon: "HALFPRICE", payment: "" }, true);
    expect(Object.keys(errors)).toEqual(["fullName", "mobile", "email", "governorate", "city", "street", "payment", "coupon", "terms"]);
  });

  it("refuses cash on delivery above the limit", () => {
    expect(validateCheckout({ ...good, payment: "cod" }, false).payment).toMatch(/up to 5,000 EGP/);
    expect(validateCheckout({ ...good, payment: "card" }, false)).toEqual({});
  });

  it("builds the request body for the API", () => {
    const lines = [{ id: "mouse", qty: 1 }];
    expect(toOrderRequest({ ...good, email: "  " }, lines)).toEqual({
      lines,
      customer: { fullName: "Salma Adel", mobile: "+20 10 1234 5678", email: null },
      address: { governorate: "Gharbia", city: "Tanta", street: "5 El Bahr Street" },
      payment: "cod",
      coupon: "",
    });
    expect(() => toOrderRequest(emptyForm, lines)).toThrow();
  });
});
