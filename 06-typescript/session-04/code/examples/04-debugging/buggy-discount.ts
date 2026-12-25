// A bug to find with the debugger:  node examples/04-debugging/buggy-discount.ts
// It type-checks, but the total is wrong. Set a breakpoint in applyCoupon (or uncomment "debugger"), press F5 in
// VS Code ("Debug current .ts file"), and step through. Session 4's guide walks through it.

type Coupon = { code: string; percent: number };   // percent: 10 means 10%

const COUPONS: Coupon[] = [
  { code: "WELCOME10", percent: 10 },
  { code: "CAIRO15", percent: 15 },
];

function applyCoupon(subtotal: number, code: string): number {
  const coupon = COUPONS.find((c) => c.code === code.toUpperCase());
  if (!coupon) return subtotal;
  // debugger;
  const discount = subtotal * coupon.percent;
  return subtotal - discount;
}

const subtotal = 1300;
console.log(`Subtotal ${subtotal} EGP, with WELCOME10: ${applyCoupon(subtotal, "welcome10")} EGP (expected 1170)`);
