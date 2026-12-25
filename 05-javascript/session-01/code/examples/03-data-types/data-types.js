// The eight data types.  Run:  node data-types.js

// Seven primitives (simple, immutable values)
const name = "Glide M2 wireless mouse"; // string
const price = 350;                      // number (integers and decimals)
const inStock = true;                   // boolean
let discount;                           // undefined: declared, no value yet
const coupon = null;                    // null: "intentionally empty"
const views = 12345678901234567890n;    // bigint: whole numbers of any size
const id = Symbol("id");                // symbol: a unique key (advanced)

// And one structural type: object (includes arrays, functions, dates…)
const product = { name, price, inStock };
const tags = ["wireless", "quiet"];

console.log(typeof name, typeof price, typeof inStock, typeof discount);
console.log(typeof coupon);        // "object": a famous bug from 1995, kept for compatibility
console.log(typeof views, typeof id, typeof product, typeof tags);
console.log(Array.isArray(tags));  // the right way to check for an array

// Template literals: backticks, ${…} for expressions, real line breaks
console.log(`${name} costs ${price} EGP${inStock ? "" : " (out of stock)"}.`);

// Numbers are 64-bit floating point
console.log(0.1 + 0.2);                 // 0.30000000000000004
console.log((0.1 + 0.2).toFixed(2));    // "0.30": format when you display
console.log(10 / 0, -10 / 0);           // Infinity -Infinity
console.log(Number("abc"));             // NaN ("not a number")
console.log(Number.isNaN(Number("abc")));
console.log(Number.MAX_SAFE_INTEGER);   // 9007199254740991: beyond this, use bigint

// Money tip: count in piastres (whole numbers) to avoid rounding errors
const priceInPiastres = 35050;          // 350.50 EGP
console.log(priceInPiastres / 100);
