// Creating and reading arrays.  Run:  node arrays.js

// An array literal: an ordered list. Any types, but keep one kind per array
const prices = [350, 1450, 900, 650];
const names = ["Glide M2", "KX-80", "Hub", "Arc"];
const empty = [];

// Index from 0; length is the count
console.log(prices[0], prices[3], prices.length);   // 350 650 4
console.log(prices[10]);                            // undefined: no error
console.log(prices[prices.length - 1]);             // the last item: 650
console.log(prices.at(-1), prices.at(-2));          // at() counts from the end: 650 900

// Change an item by index (the const array itself can still change)
prices[1] = 1400;
console.log(prices);

// Other ways to create arrays
console.log(Array.from("EGP"));                     // [ 'E', 'G', 'P' ]
console.log(Array.from({ length: 3 }, (_, i) => i + 1));   // [ 1, 2, 3 ]
console.log(Array.of(7));                           // [ 7 ]   (new Array(7) makes 7 empty slots)
console.log(new Array(3).fill(0));                  // [ 0, 0, 0 ]

// Arrays are objects: typeof doesn't help, Array.isArray does
console.log(typeof prices, Array.isArray(prices), Array.isArray("no"));

// Searching
console.log(names.includes("Hub"));                 // true
console.log(names.indexOf("Arc"), names.indexOf("Nope"));   // 3 -1

// Joining and splitting
console.log(names.join(", "));
console.log("Cairo,Giza,Alexandria".split(","));

// Nested arrays
const grid = [[1, 2], [3, 4]];
console.log(grid[1][0], grid.flat());               // 3 [ 1, 2, 3, 4 ]

// Destructuring: unpack by position
const [first, second, ...others] = names;
console.log(first, second, others);
console.log(empty.length === 0 ? "Your cart is empty" : "Items in cart");
