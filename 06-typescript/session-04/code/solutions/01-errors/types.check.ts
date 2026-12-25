import type { Expect, Equal } from "../../expect.ts";
import { describeError, loadCart, parseQuantity, toError, ValidationError } from "./errors.ts";

export type Checks = [
  Expect<Equal<typeof toError, (value: unknown) => Error>>,
  Expect<Equal<typeof parseQuantity, (text: string) => number>>,
  Expect<Equal<typeof describeError, (error: unknown) => string>>,
  Expect<Equal<typeof loadCart, (json: string | null) => unknown>>,
  Expect<Equal<ValidationError["field"], string>>,
];
