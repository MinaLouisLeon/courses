// Task 02: this script has 5 bugs. Find and fix them, then run:  node fix-the-cart.js
// Hint: read the console output line by line and compare it with the expected output in README.md.

var keyboardPrice = "1450";       // bug: a price from a form field is a string
const keyboardQty = 1;
const hubPrice = 900;
const hubQty = 2;

const subtotal = keyboardPrice * keyboardQty + hubPrice + hubQty;
console.log("Subtotal: " + subtotal + " EGP");

const freeDelivery = subtotal > 3250;            // free delivery from 3,250 EGP (inclusive)
const delivery = freeDelivery ? 0 : 60;
console.log("Delivery: " + delivery);

const savedCoupon = 0;                           // 0 means "no coupon %" but it's a real value
const couponPercent = savedCoupon || 5;          // should stay 0
console.log("Coupon: " + couponPercent + "%");

const total = subtotal - subtotal * couponPercent / 100 + delivery;
console.log("Total: " + subtotal + delivery + " EGP");
console.log("Big order: " + (total == "3250"));
