import type { Expect, Equal } from "../../expect.ts";
import { orderTotal, isActive, withDelivery, couponCode } from "./find-the-bugs.ts";
import type { Order } from "./types.ts";

export type Checks = [
  Expect<Equal<typeof orderTotal, (order: Order) => number>>,
  Expect<Equal<typeof isActive, (order: Order) => boolean>>,
  Expect<Equal<typeof withDelivery, (order: Order) => number>>,
  Expect<Equal<typeof couponCode, (order: Order) => string>>,
];
