// Objects.  Run:  node objects.js

// An object literal: named properties (key: value)
const product = {
  id: "lamp",
  name: "Arc LED desk lamp",
  price: 650,
  inStock: true,
  specs: { Weight: "1.1 kg", Warranty: "1 year" },   // nested object
  tags: ["desk", "led"],                              // an array as a value
};

// Read: dot notation, or brackets for keys in variables or with spaces
console.log(product.name, product["price"]);
const key = "inStock";
console.log(product[key]);
console.log(product.specs.Warranty, product.tags[0]);
console.log(product.colour);                 // undefined: missing property
console.log(product.supplier?.name);         // undefined, no crash

// Add, change, delete
product.colour = "black";
product.price = 600;
delete product.inStock;
console.log(product);

// Check for a property
console.log("colour" in product, Object.hasOwn(product, "stock"));

// Methods: functions stored as properties
const cart = {
  items: [],
  add(id) {                     // method shorthand
    this.items.push(id);        // this = the object the method was called on
    return this.items.length;
  },
};
cart.add("mouse");
console.log(cart.add("lamp"), cart.items);

// Shorthand properties and computed keys
const name = "Glide M2";
const price = 350;
const field = "stock";
const mouse = { name, price, [field]: 42 };
console.log(mouse);

// Destructuring: unpack by name (with defaults and renaming)
const { name: productName, price: cost, rating = "no rating" } = mouse;
console.log(productName, cost, rating);

// Spread: copy and update without changing the original (the React way)
const updated = { ...mouse, price: 320 };
console.log(mouse.price, updated.price);

// Looping over an object
for (const [k, v] of Object.entries(product.specs)) {
  console.log(`${k}: ${v}`);
}
console.log(Object.keys(mouse), Object.values(mouse));

// Objects are compared by reference
// eslint-disable-next-line no-constant-binary-expression -- shown on purpose
console.log({ a: 1 } === { a: 1 });        // false: two different objects
const same = mouse;
same.price = 0;
console.log(mouse.price);                  // 0: same object

// const doesn't freeze; Object.freeze does (shallow)
const settings = Object.freeze({ currency: "EGP" });
try {
  settings.currency = "USD";               // modules are strict: changing a frozen object throws
} catch (error) {
  console.log(error.name, "- frozen objects can't be changed");
}
console.log(settings.currency);            // still EGP
