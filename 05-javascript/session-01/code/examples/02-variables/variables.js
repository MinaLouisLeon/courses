// Variables: named boxes for values.  Run:  node variables.js

// const: the name always points to the same value. Use it by default.
const shopName = "ShopLite";
const deliveryFee = 60;

// let: the value will change later.
let cartCount = 0;
cartCount = cartCount + 1;
cartCount += 1;

console.log(shopName, "cart has", cartCount, "items; delivery", deliveryFee, "EGP");

// Reassigning a const is an error:
try {
  // eslint-disable-next-line no-const-assign
  deliveryFee = 75;
} catch (error) {
  console.log("Error:", error.message);   // Assignment to constant variable.
}

// const doesn't freeze objects: you can still change what's inside
const product = { name: "Glide M2", price: 350 };
product.price = 320;                       // allowed: same object, new price
console.log(product);

// Block scope: let and const exist only inside their { }
if (cartCount > 0) {
  const message = "Thanks for shopping!";
  console.log(message);
}
// console.log(message);  // ReferenceError: message is not defined

// Naming: camelCase, descriptive, no reserved words, can't start with a digit
const isLoggedIn = false;
const maxItemsPerOrder = 5;
console.log({ isLoggedIn, maxItemsPerOrder });
