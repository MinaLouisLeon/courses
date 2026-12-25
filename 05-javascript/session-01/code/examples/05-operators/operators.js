// Operators.  Run:  node operators.js

// Arithmetic
console.log(7 + 2, 7 - 2, 7 * 2, 7 / 2, 7 % 2, 2 ** 3);   // 9 5 14 3.5 1 8
let quantity = 1;
quantity++;            // 2
quantity += 3;         // 5
quantity -= 1;         // 4
console.log(quantity);

// + also joins strings. Mixing types converts numbers to strings!
console.log("Total: " + 350 + 60);   // "Total: 35060"  (left to right)
console.log("Total: " + (350 + 60)); // "Total: 410"

// Comparison: always use === and !== (strict: no type conversion)
console.log(5 === 5, 5 === "5", 5 !== "5");   // true false true
console.log(1450 > 900, 350 <= 350);          // true true
console.log("apple" < "banana");              // true: strings compare by character codes

// Logical
const inStock = true;
const quantityOk = quantity <= 5;
console.log(inStock && quantityOk);   // AND: both true
console.log(inStock || quantityOk);   // OR: at least one true
console.log(!inStock);                // NOT

// && and || return one of their operands (short-circuit)
const userName = "";
console.log(userName || "Guest");     // "Guest": "" is falsy
const savedQty = 0;
console.log(savedQty || 1);           // 1  (wrong! 0 is a valid quantity)
console.log(savedQty ?? 1);           // 0  (?? only replaces null and undefined)

// Falsy values: false, 0, -0, 0n, "", null, undefined, NaN. Everything else is truthy.
console.log(Boolean(""), Boolean("0"), Boolean([]), Boolean(0));

// Optional chaining: stop instead of crashing when something is missing
const order = { customer: { name: "Layla" } };
console.log(order.customer?.address?.city);   // undefined, no error

// Conditional (ternary) operator
const subtotal = 1200;
const delivery = subtotal >= 1000 ? 0 : 60;
console.log(`Delivery: ${delivery === 0 ? "free" : delivery + " EGP"}`);

// Logical assignment
const settings = { theme: null };
settings.theme ??= "light";
console.log(settings);

// Precedence: * before +, use parentheses to be clear
console.log(2 + 3 * 4, (2 + 3) * 4);   // 14 20
