// Working with strings and numbers.  Run:  node strings-numbers.js

const title = "  Glide M2 Wireless Mouse  ";
console.log(title.length);                    // 27: spaces count
const clean = title.trim();
console.log(clean.toUpperCase(), "|", clean.toLowerCase());
console.log(clean.includes("Wireless"));      // true
console.log(clean.startsWith("Glide"), clean.endsWith("Mouse"));
console.log(clean.slice(0, 8));               // "Glide M2"
console.log(clean.at(-1));                    // "e": the last character
console.log(clean.replaceAll(" ", "-").toLowerCase()); // "glide-m2-wireless-mouse": a URL slug
console.log("010 1234 5678".replaceAll(" ", ""));      // remove spaces from a phone number
console.log("7".padStart(3, "0"));            // "007"
console.log("a,b,c".split(","));              // [ 'a', 'b', 'c' ]

// Strings are immutable: methods return a new string
const original = "shoplite";
const upper = original.toUpperCase();
console.log(original, upper);

// Numbers
console.log(Math.round(4.5), Math.floor(4.9), Math.ceil(4.1));
console.log(Math.max(350, 1450, 900), Math.min(350, 1450, 900));
console.log(Math.round(Math.random() * 100));  // a random whole number 0–100
console.log((1450.5).toFixed(1));
console.log(parseInt("12 items"), parseFloat("4.75 kg"), Number("12 items"));

// Formatting for people: Intl.NumberFormat knows currencies and languages
const egp = new Intl.NumberFormat("en-EG", { style: "currency", currency: "EGP" });
console.log(egp.format(1450));
const egpArabic = new Intl.NumberFormat("ar-EG", { style: "currency", currency: "EGP" });
console.log(egpArabic.format(1450));
