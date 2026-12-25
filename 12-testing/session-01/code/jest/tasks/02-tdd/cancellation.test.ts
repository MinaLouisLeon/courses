// Task 02: one test per acceptance criterion, at least. Keep the [CAN-…] IDs in the test names.
// The rules are in README.md (and solutions/01-spec/FEATURE.md once you've done Task 01).
import { describe, it } from "@jest/globals";
// import { expect } from "@jest/globals";
// import { cancelOrder } from "./cancellation.ts";
// import type { Order } from "./types.ts";

describe("cancelOrder", () => {
  it.todo("[CAN-01] cancels a pending order free of charge");
  it.todo("[CAN-02] keeps a 25 EGP handling fee for a packed order");
  it.todo("[CAN-03] is free within 30 minutes of ordering, even when packed (and 30 minutes exactly is still free)");
  it.todo("[CAN-04] refuses shipped and delivered orders with too-late");
  it.todo("[CAN-05] refuses an order that's already cancelled");
  it.todo("[CAN-06] refunds a card payment minus the fee");
  it.todo("[CAN-07] refunds within 3 business days, skipping Friday and Saturday");
  it.todo("[CAN-08] charges and refunds nothing for cash on delivery");
  it.todo("[CAN-09] releases the coupon so it can be used again");
  it.todo("[CAN-10] puts every item back in stock");
});
