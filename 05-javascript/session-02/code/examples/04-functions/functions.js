// Three ways to write a function.  Run:  node functions.js

// 1. Function declaration: hoisted, so you can call it before the line it's written on
console.log(formatEGP(1450));
function formatEGP(amount) {
  return `${amount.toLocaleString("en-EG")} EGP`;
}

// 2. Function expression: a function stored in a variable (not hoisted)
const deliveryFee = function (subtotal) {
  return subtotal >= 1000 ? 0 : 60;
};
console.log(deliveryFee(850), deliveryFee(1200));

// 3. Arrow function: shorter; a single expression is returned automatically
const addVat = (price) => Math.round(price * 1.14);   // round money: 100 * 1.14 is 113.99999999999999
const total = (subtotal, fee) => subtotal + fee;
const greet = () => "Welcome to ShopLite";
console.log(addVat(100), total(850, 60), greet());

// Arrow with a body: braces need an explicit return
const lineTotal = (price, qty) => {
  const sum = price * qty;
  return sum;
};
console.log(lineTotal(350, 2));

// A function without return gives undefined
function logOrder(id) {
  console.log("Order", id);
}
console.log(logOrder("SL-1"));    // prints "Order SL-1", then undefined

// return stops the function immediately
function canPayCash(total) {
  if (total > 5000) return false;
  return true;
}
console.log(canPayCash(4900), canPayCash(5100));

// Functions are values: pass them to other functions (callbacks)
function applyToAll(prices, change) {
  const result = [];
  for (const price of prices) result.push(change(price));
  return result;
}
console.log(applyToAll([100, 200], addVat));
console.log(applyToAll([100, 200], (p) => p - 10));
