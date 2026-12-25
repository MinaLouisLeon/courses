// The acceptance criteria of docs/requirements/checkout.md, one test (or more) each, named with the criterion's ID.
// npm run trace checks that every criterion has a passing test. Runs in Vitest and in Jest (describe, it, expect are globals).
import { addItem, removeItem, restoreItem, setQty } from "./cart.ts";
import { checkoutSummary, couponDiscount, findCoupon, STARTER_COUPONS } from "./checkout.ts";
import { deliveryDays, deliveryFee } from "./delivery.ts";
import { isValidMobile } from "./phone.ts";
import { emptyForm, validateCheckout, type CheckoutForm } from "../features/checkout/validation.ts";

/** The seeded coupon for a code, as the API would answer it (coupons are in the database since the capstone). */
const starter = (code: string) => findCoupon(STARTER_COUPONS, code);

const form: CheckoutForm = {
  ...emptyForm,
  fullName: "Salma Adel",
  mobile: "010 1234 5678",
  governorate: "Gharbia",
  city: "Tanta",
  street: "5 El Bahr Street",
  terms: true,
};

describe("US-1 Build my cart", () => {
  it("[CHK-01] stops a line at 5 units", () => {
    expect(addItem([{ id: "mouse", qty: 4 }], "mouse", 3)).toEqual([{ id: "mouse", qty: 5 }]);
  });

  it("[CHK-02] removes a line set to 0", () => {
    expect(setQty([{ id: "mouse", qty: 1 }, { id: "keyboard", qty: 1 }], "mouse", 0)).toEqual([{ id: "keyboard", qty: 1 }]);
  });

  it("[CHK-03] puts a removed line back in its place with Undo", () => {
    const cart = [{ id: "mouse", qty: 1 }, { id: "keyboard", qty: 2 }, { id: "lamp", qty: 1 }];
    const removed = cart[1]!;
    expect(restoreItem(removeItem(cart, "keyboard"), removed, 1)).toEqual(cart);
  });
});

describe("US-2 Use a coupon", () => {
  it("[CHK-04] takes 10% with WELCOME10, rounded, in any letter case and with spaces", () => {
    expect(couponDiscount(starter(" welcome10 "), 1055)).toBe(106);
  });

  it("[CHK-05] takes 200 EGP with SAVE200 from 1,000 EGP only", () => {
    expect(couponDiscount(starter("SAVE200"), 999)).toBe(0);
    expect(couponDiscount(starter("SAVE200"), 1000)).toBe(200);
  });

  it("[CHK-06] makes delivery free with FREESHIP", () => {
    expect(checkoutSummary({ subtotal: 500, governorate: "Aswan", coupon: starter("FREESHIP") })).toMatchObject({ discount: 0, delivery: 0, total: 500 });
  });

  it("[CHK-07] doesn't send an order with a coupon the API hasn't accepted", () => {
    // The API's "This coupon doesn't exist." is tested in api/test/coupons.test.ts and coupon.test.tsx
    expect(validateCheckout({ ...form, coupon: "HALFPRICE" }, true, null)).toEqual({ coupon: "Select Apply to use this coupon, or clear the field." });
    expect(validateCheckout({ ...form, coupon: " welcome10 " }, true, starter("WELCOME10"))).toEqual({});
  });
});

describe("US-3 Know the delivery cost", () => {
  it.each(["Cairo", "Giza", "Alexandria"] as const)("[CHK-08] delivers to %s for 60 EGP in 1–2 business days", (governorate) => {
    expect(deliveryFee(governorate, 999)).toBe(60);
    expect(deliveryDays(governorate)).toBe("1–2");
  });

  it("[CHK-08] delivers to the other governorates for 85 EGP in 3–5 business days", () => {
    expect(deliveryFee("Gharbia", 999)).toBe(85);
    expect(deliveryDays("Gharbia")).toBe("3–5");
  });

  it("[CHK-09] makes delivery free from 1,000 EGP after the discount", () => {
    expect(checkoutSummary({ subtotal: 1050, governorate: "Giza", coupon: starter("WELCOME10") })).toMatchObject({ discount: 105, delivery: 60, total: 1005 });
    expect(checkoutSummary({ subtotal: 1000, governorate: "Aswan" })).toMatchObject({ delivery: 0, total: 1000 });
  });

  it("[CHK-10] shows no fee before a governorate is chosen", () => {
    expect(checkoutSummary({ subtotal: 500, governorate: null })).toMatchObject({ delivery: 0, total: 500 });
  });
});

describe("US-4 Pay on delivery", () => {
  it("[CHK-11] allows cash on delivery up to and including 5,000 EGP", () => {
    expect(checkoutSummary({ subtotal: 5000, governorate: "Cairo" }).cashOnDelivery).toBe(true);
    expect(checkoutSummary({ subtotal: 5001, governorate: "Cairo" }).cashOnDelivery).toBe(false);
    expect(validateCheckout({ ...form, payment: "cod" }, false).payment).toBe("Cash on delivery is for orders up to 5,000 EGP. Please pay by card.");
  });
});

describe("US-5 Place my order", () => {
  it.each(["010 1234 5678", "+20 10 1234 5678", "0020 11-1234-5678", "015 1234 5678"])("[CHK-12] accepts the mobile %s", (mobile) => {
    expect(isValidMobile(mobile)).toBe(true);
  });

  it.each(["013 1234 5678", "010 1234 567"])("[CHK-12] refuses the mobile %s", (mobile) => {
    expect(isValidMobile(mobile)).toBe(false);
  });
});
