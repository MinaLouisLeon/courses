// Conditional statements.  Run:  node if-else.js

const subtotal = 850;
const governorate = "Gharbia";

// if / else if / else: the first true condition wins, the rest are skipped
let deliveryFee;
if (subtotal >= 1000) {
  deliveryFee = 0;
} else if (governorate === "Cairo" || governorate === "Alexandria" || governorate === "Giza") {
  deliveryFee = 60;
} else {
  deliveryFee = 85;
}
console.log(`Delivery to ${governorate}: ${deliveryFee} EGP`);

// Conditions can be any expression; truthy/falsy rules apply
const couponCode = "";
if (couponCode) {
  console.log("Applying coupon", couponCode);
} else {
  console.log("No coupon entered");
}

// Guard clauses: handle the special cases first and stop early
const stock = 0;
if (stock === 0) {
  console.log("Out of stock: show 'Notify me' instead of 'Add to cart'");
} else if (stock < 5) {
  console.log(`Only ${stock} left`);
}

// A short if/else that produces a value: the conditional operator
const label = stock > 0 ? "In stock" : "Out of stock";
console.log(label);

// Always use braces, even for one line: adding a second line later is safer
if (subtotal > 500) {
  console.log("Free gift wrap");
}
