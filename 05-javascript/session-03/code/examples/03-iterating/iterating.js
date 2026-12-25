// Going through arrays.  Run:  node iterating.js
import { readFileSync } from "node:fs";

const products = JSON.parse(readFileSync(new URL("./products.json", import.meta.url), "utf8"));

// for...of
for (const product of products) {
  console.log(`${product.name}: ${product.price} EGP`);
}

// forEach: a callback for every item (item, index). No return value
products.forEach((product, index) => console.log(index + 1, product.id));

// map: transform every item → a new array of the same length
const names = products.map((p) => p.name);
console.log(names);

// filter: keep the items where the callback returns true
const inStock = products.filter((p) => p.stock > 0);
console.log(inStock.length, "in stock");

// find / findIndex: the first match (or undefined / -1)
console.log(products.find((p) => p.id === "lamp").name);
console.log(products.findIndex((p) => p.id === "nope"));

// some / every: true or false
console.log(products.some((p) => p.stock === 0), products.every((p) => p.price > 100));

// reduce: combine everything into one value
const stockValue = products.reduce((total, p) => total + p.price * p.stock, 0);
console.log("Stock value:", stockValue.toLocaleString("en-US"), "EGP");

// Chaining: filter → map → join
console.log(
  products
    .filter((p) => p.was !== null)
    .map((p) => `${p.name} (was ${p.was})`)
    .join("; "),
);

// sort changes the array; compare numbers with a function (a - b)
const cheapestFirst = products.toSorted((a, b) => a.price - b.price).map((p) => p.price);
console.log(cheapestFirst);
console.log([10, 9, 100].toSorted());          // [ 10, 100, 9 ]: default sort compares strings!

// Strings: localeCompare
console.log(products.toSorted((a, b) => a.name.localeCompare(b.name)).map((p) => p.id));

// Group by a key (ES2024)
const byCategory = Object.groupBy(products, (p) => p.category);
console.log(Object.keys(byCategory));
