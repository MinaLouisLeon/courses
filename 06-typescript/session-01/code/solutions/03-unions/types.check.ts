import { statusLabel, describePayment } from "./unions.ts";

// @ts-expect-error "lost" is not an OrderStatus
statusLabel("lost");
// @ts-expect-error a card payment needs last4
describePayment({ kind: "card" });
// @ts-expect-error "Fawry" is not one of the wallet providers
describePayment({ kind: "wallet", provider: "Fawry", phone: "0" });
