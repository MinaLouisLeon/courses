import type { Expect, Equal } from "../../expect.ts";
import type { CouponCode, OrderSummary, PaymentMethod } from "./checkout.ts";
import { calc, deliveryFee, discount, orderSummary } from "./checkout.ts";
import type { Governorate } from "./types.ts";

export type Checks = [
  Expect<Equal<PaymentMethod, "card" | "cod" | "wallet">>,
  Expect<Equal<CouponCode, "WELCOME10" | "CAIRO15">>,
  Expect<Equal<keyof OrderSummary, "subtotal" | "discount" | "delivery" | "paymentFee" | "total">>,
  Expect<Equal<typeof deliveryFee, (amount: number, governorate: Governorate) => number>>,
  Expect<Equal<Parameters<typeof discount>[1], CouponCode | null>>,
  Expect<Equal<ReturnType<typeof orderSummary>, OrderSummary>>,
];

// @ts-expect-error calc no longer accepts any: "Paris" isn't a governorate
calc([], [], "Paris", null, "cod");
// @ts-expect-error nor an unknown payment method
calc([], [], "Cairo", null, "cheque");
