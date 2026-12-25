// Solution: Task 02
const keyboardPrice = Number("1450");            // 1. convert the string; 2. no var
const keyboardQty = 1;
const hubPrice = 900;
const hubQty = 2;

const subtotal = keyboardPrice * keyboardQty + hubPrice * hubQty;   // 3. + → *
console.log("Subtotal: " + subtotal + " EGP");

const freeDelivery = subtotal >= 3250;           // 4. "from 3,250" includes 3,250
const delivery = freeDelivery ? 0 : 60;
console.log("Delivery: " + delivery);

const savedCoupon = 0;
const couponPercent = savedCoupon ?? 5;          // 5. ?? keeps 0
console.log("Coupon: " + couponPercent + "%");

const total = subtotal - subtotal * couponPercent / 100 + delivery;
console.log("Total: " + total + " EGP");         // (also: print the total, not string-joined numbers)
console.log("Big order: " + (total === 3250));   // and === instead of ==
