// Type conversion and why === matters.  Run:  node conversion.js

// Explicit conversion: say what you mean
console.log(Number("42"), Number(""), Number(" 7 "), Number("7a"));  // 42 0 7 NaN
console.log(String(42), (42).toString(), `${42}`);
console.log(Boolean(1), Boolean(0), !!"text");

// Form fields always give you strings
const qtyFromInput = "2";
console.log(qtyFromInput + 1);           // "21"  (string joining)
console.log(Number(qtyFromInput) + 1);   // 3

// Loose equality (==) converts types first, with surprising rules
console.log(0 == "", 0 == "0", "" == "0");   // true true false  (not even consistent)
console.log(null == undefined, null == 0);   // true false
console.log([] == false);                    // true

// Strict equality (===) never converts: predictable
console.log(0 === "", null === undefined);   // false false

// NaN is not equal to anything, even itself
console.log(NaN === NaN, Number.isNaN(NaN)); // false true
