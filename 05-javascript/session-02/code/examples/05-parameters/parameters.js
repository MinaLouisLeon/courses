// Parameters and arguments.  Run:  node parameters.js

// Parameters are the names in the definition; arguments are the values you pass
function orderLine(name, price, qty) {
  return `${qty} × ${name} = ${price * qty} EGP`;
}
console.log(orderLine("Glide M2", 350, 2));     // three arguments

// Missing arguments are undefined
console.log(orderLine("Glide M2", 350));        // qty is undefined → NaN

// Default parameters
function orderLineSafe(name, price, qty = 1) {
  return `${qty} × ${name} = ${price * qty} EGP`;
}
console.log(orderLineSafe("Glide M2", 350));

// Defaults can use earlier parameters
function deliveryDate(days = 2, from = new Date("2026-11-26")) {
  const date = new Date(from);
  date.setDate(date.getDate() + days);
  return date.toDateString();
}
console.log(deliveryDate(), deliveryDate(5));

// Rest parameters: any number of arguments, collected into an array
function sum(...amounts) {
  let total = 0;
  for (const a of amounts) total += a;
  return total;
}
console.log(sum(350, 650), sum(350, 650, 900, 1450), sum());

// Spread: the opposite, an array becomes separate arguments
const prices = [350, 1450, 900];
console.log(Math.max(...prices));

// One object parameter = named arguments: order doesn't matter, easy to add options
function shippingLabel({ name, governorate, express = false }) {
  return `${name}, ${governorate}${express ? " (EXPRESS)" : ""}`;
}
console.log(shippingLabel({ governorate: "Alexandria", name: "Layla Hassan" }));
console.log(shippingLabel({ name: "Omar Fathy", governorate: "Gharbia", express: true }));

// Primitives are passed by value: the function gets a copy
function addOne(n) { n += 1; return n; }
const count = 5;
addOne(count);
console.log(count);                 // still 5

// Objects are passed by reference: the function can change them (avoid surprises)
function markPaid(order) { order.paid = true; }
const order = { id: "SL-7", paid: false };
markPaid(order);
console.log(order);                 // { id: 'SL-7', paid: true }
