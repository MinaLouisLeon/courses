import type { Expect, Equal } from "../../expect.ts";
import { PaymentMethod, Card, Wallet, Inventory, CashOnDelivery } from "./classes.ts";

const inv = new Inventory({ mouse: 1 });
const wallet = new Wallet("InstaPay", "0");

export type Checks = [
  Expect<Equal<typeof inv.totalUnits, number>>,
  Expect<Equal<ReturnType<typeof inv.lowStock>, string[]>>,
  Expect<Equal<typeof wallet.provider, "Vodafone Cash" | "InstaPay">>,
  Expect<Equal<ReturnType<CashOnDelivery["canPay"]>, boolean>>,
];

// @ts-expect-error PaymentMethod is abstract
new PaymentMethod();
// @ts-expect-error stock is private
inv.stock;
// @ts-expect-error totalUnits is a getter with no setter
inv.totalUnits = 5;
// @ts-expect-error provider is readonly
wallet.provider = "Vodafone Cash";
// @ts-expect-error "Fawry" isn't a wallet provider
new Wallet("Fawry", "0");
// @ts-expect-error a card needs its last 4 digits
new Card();
