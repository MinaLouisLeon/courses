// Type-level checks: these lines only compile when your types are right.
import type { Expect, Equal } from "../../expect.ts";
import { deliveryFee, formatEGP, subtotal, couponLabel, NEAR, FREE_FROM, SHOP_NAME } from "./annotate.ts";
import type { Governorate, Line } from "./annotate.ts";

export type Checks = [
  Expect<Equal<typeof SHOP_NAME, string>>,
  Expect<Equal<typeof FREE_FROM, number>>,
  Expect<Equal<typeof NEAR, readonly Governorate[]>>,
  Expect<Equal<typeof deliveryFee, (governorate: Governorate, subtotal: number) => number>>,
  Expect<Equal<typeof formatEGP, (amount: number) => string>>,
  Expect<Equal<Line, { name: string; price: number; qty: number }>>,
  Expect<Equal<typeof subtotal, (lines: Line[]) => number>>,
  Expect<Equal<typeof couponLabel, (coupon: string | undefined) => string>>,
];

// Each of these calls must be a type error
// @ts-expect-error "Tanta" is a city, not a Governorate
deliveryFee("Tanta", 850);
// @ts-expect-error the subtotal must be a number
deliveryFee("Cairo", "850");
// @ts-expect-error qty is missing
subtotal([{ name: "Mouse", price: 350 }]);
