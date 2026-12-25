// Task 03: unions and narrowing. Write the bodies so  npm test  passes.

export type OrderStatus = "pending" | "packed" | "shipped" | "delivered" | "cancelled";

// 1. statusLabel: use a switch on status, with a "never" check in the default branch so that adding a status to
//    OrderStatus without handling it becomes a compile error.
//    pending → "Order received"  packed → "Packed"  shipped → "On its way"  delivered → "Delivered"  cancelled → "Cancelled"
export function statusLabel(status: OrderStatus): string {
  // TODO
}

// 2. parsePrice: an admin can type a price as a number (650) or as text ("650", "1,450", " 900 EGP ").
//    Return the number, or null if the text has no valid number. Use typeof to narrow.
export function parsePrice(input: number | string): number | null {
  // TODO
}

// 3. A discriminated union of payment methods
export type Payment =
  | { kind: "cash" }
  | { kind: "card"; last4: string }
  | { kind: "wallet"; provider: "Vodafone Cash" | "InstaPay"; phone: string };

// describePayment: cash → "Cash on delivery", card → "Card ending 4417", wallet → "InstaPay (010 1234 5678)"
export function describePayment(payment: Payment): string {
  // TODO
}

// 4. paymentFee: cash costs 10 EGP, card 0, wallet 1% of the total rounded up (Math.ceil)
export function paymentFee(payment: Payment, total: number): number {
  // TODO
}
