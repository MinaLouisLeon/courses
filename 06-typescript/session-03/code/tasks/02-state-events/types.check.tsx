import type { ComponentProps } from "react";
import type { Expect, Equal } from "../../expect.ts";
import { cartReducer, QtyStepper } from "./CartWidgets.tsx";
import type { CartAction } from "./CartWidgets.tsx";
import type { CartLine } from "./types.ts";

export type Checks = [
  Expect<Equal<typeof cartReducer, (state: CartLine[], action: CartAction) => CartLine[]>>,
  Expect<Equal<Extract<CartAction, { type: "setQty" }>, { type: "setQty"; id: string; qty: number }>>,
  Expect<Equal<ComponentProps<typeof QtyStepper>["max"], number | undefined>>,
];

// @ts-expect-error "add" needs an id
cartReducer([], { type: "add" });
// @ts-expect-error there is no "empty" action
cartReducer([], { type: "empty" });
