// JSON.  Run:  node json.js
import { readFileSync } from "node:fs";

// JSON is TEXT that looks like a JavaScript literal, with stricter rules:
// double quotes only, no trailing commas, no comments, no undefined, functions or dates
const cart = [
  { id: "mouse", qty: 2 },
  { id: "lamp", qty: 1 },
];

// Object → JSON text
const text = JSON.stringify(cart);
console.log(text, typeof text);
console.log(JSON.stringify(cart, null, 2));        // pretty-printed, 2 spaces

// JSON text → object
const back = JSON.parse(text);
console.log(back[0].qty, Array.isArray(back));

// What survives?
const tricky = { when: new Date("2026-11-26"), note: undefined, fn() {}, price: NaN };
console.log(JSON.stringify(tricky));               // dates become strings; undefined and functions vanish; NaN → null

// Invalid JSON throws: always wrap parse of outside data in try/catch
for (const input of ['{"qty": 2}', "{qty: 2}", "{'qty': 2}", '{"qty": 2,}', ""]) {
  try {
    console.log("OK  ", JSON.parse(input));
  } catch (error) {
    console.log("FAIL", JSON.stringify(input), error.name);
  }
}

// Reading a JSON file in Node (the browser uses fetch: Session 4 and Course 7)
const products = JSON.parse(readFileSync(new URL("../03-iterating/products.json", import.meta.url), "utf8"));
console.log(products.length, "products loaded");

// localStorage only stores strings, so JSON is how the cart is saved in the browser (Session 4):
//   localStorage.setItem("cart", JSON.stringify(cart));
//   const saved = JSON.parse(localStorage.getItem("cart") ?? "[]");

// A real deep copy: structuredClone (keeps dates, Maps, Sets; no functions)
const original = { id: "SL-1", items: [{ id: "mouse", qty: 1 }], placed: new Date("2026-11-26") };
const copy = structuredClone(original);
copy.items[0].qty = 5;
console.log(original.items[0].qty, copy.items[0].qty, copy.placed instanceof Date);

// A spread copy is SHALLOW: nested objects are still shared
const shallow = { ...original };
shallow.items[0].qty = 9;
console.log(original.items[0].qty);                // 9
