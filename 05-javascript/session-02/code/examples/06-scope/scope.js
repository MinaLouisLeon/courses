// Scope: where a name can be used.  Run:  node scope.js

// Global (module) scope: visible everywhere in this file
const shopName = "ShopLite";

function showHeader() {
  // Function (local) scope: only inside this function
  const greeting = "Welcome";
  console.log(`${greeting} to ${shopName}`);   // can read the outer variable
}
showHeader();
// console.log(greeting);   // ReferenceError: greeting is not defined

// Block scope: let and const inside { } stay inside
const isMember = true;
if (isMember) {
  const discount = 10;
  console.log("Inside the block:", discount);
}
// console.log(discount);   // ReferenceError

// Shadowing: an inner variable with the same name hides the outer one
const total = 100;
function calc() {
  const total = 999;        // a different variable
  return total;
}
console.log(calc(), total);  // 999 100

// The scope chain: look locally, then outwards, up to the global scope
const vat = 0.14;
function priceWithVat(price) {
  function round(n) { return Math.round(n); }   // nested function
  return round(price * (1 + vat));               // vat found two levels up
}
console.log(priceWithVat(350));

// Closures: a function remembers the variables around it, even after the outer function returned
function makeCounter() {
  let count = 0;                      // private: nothing else can touch it
  return () => {
    count += 1;
    return count;
  };
}
const nextOrderNumber = makeCounter();
console.log(nextOrderNumber(), nextOrderNumber(), nextOrderNumber());   // 1 2 3

// Avoid changing global variables from inside functions: pass values in, return results out
let cartTotal = 0;
function addBad(price) { cartTotal += price; }          // hidden side effect
function addGood(total, price) { return total + price; } // pure: same input → same output
addBad(350);
console.log(cartTotal, addGood(0, 350));
