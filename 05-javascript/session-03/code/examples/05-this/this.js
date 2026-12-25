// The this keyword.  Run:  node this.js

// In a method called as object.method(), this is the object before the dot
const order = {
  id: "SL-101",
  items: [{ price: 350, qty: 2 }, { price: 650, qty: 1 }],
  total() {
    let sum = 0;
    for (const item of this.items) sum += item.price * item.qty;
    return sum;
  },
  describe() {
    return `${this.id}: ${this.total()} EGP`;
  },
};
console.log(order.describe());

// this depends on HOW the function is called, not where it is written
const describe = order.describe;
try {
  describe();                       // called without an object: this is undefined (modules are strict)
} catch (error) {
  console.log("Lost this:", error.message);
}

// Fix 1: bind creates a copy with this fixed
const bound = order.describe.bind(order);
console.log(bound());

// Arrow functions don't have their own this: they use the this of the code around them
const timerOrder = {
  id: "SL-102",
  start() {
    // the arrow function sees start's this
    return [1, 2].map((n) => `${this.id}-${n}`);
  },
  broken() {
    return [1, 2].map(function (n) {
      return `${this?.id}-${n}`;    // a normal function: this is undefined here
    });
  },
};
console.log(timerOrder.start(), timerOrder.broken());

// So: use method shorthand for methods (they need this), arrow functions for callbacks inside them.
// Don't use an arrow function AS a method:
const wrong = {
  id: "SL-103",
  getId: () => this?.id,            // this is the module's this (undefined)
};
console.log(wrong.getId());

// React function components don't use this at all; old class components did (Course 9 shows both)
