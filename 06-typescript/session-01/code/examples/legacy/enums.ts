// The old way (for the "Deprecated → Modern" box): enums. Node can't run this file directly,
// because enums aren't plain type annotations: tsc has to turn them into real JavaScript objects.
// Build and run:  npx tsc -p examples/legacy && node examples/legacy/dist/enums.js

enum OrderStatus {
  Pending,      // 0
  Shipped,      // 1
  Delivered,    // 2
}

enum Currency {
  EGP = "EGP",
  USD = "USD",
}

const status: OrderStatus = OrderStatus.Shipped;
console.log(status, OrderStatus[status]);   // 1 "Shipped": numeric enums map both ways
console.log(Currency.EGP);

// The modern replacement: a union of string literals (or an "as const" object)
type Status = "pending" | "shipped" | "delivered";
const current: Status = "shipped";
console.log(current);
