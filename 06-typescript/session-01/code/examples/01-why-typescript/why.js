// Plain JavaScript: this runs, and prints wrong answers without any warning.   Run:  node why.js
const cart = [
  { name: "Glide M2 mouse", price: 350, qty: 2 },
  { name: "Arc LED desk lamp", price: "650", qty: 1 },   // a price that came from a form as text
];

function subtotal(lines) {
  let sum = 0;
  for (const line of lines) sum += line.price * line.qty;
  return sum;
}

function label(line) {
  return line.name.toUppercase();       // typo: toUpperCase
}

console.log("Subtotal:", subtotal(cart));          // 1350: lucky, * converts "650" to a number
console.log("Total with delivery:", subtotal(cart) + "60");   // "135060": + joins strings
try {
  console.log(label(cart[0]));
} catch (error) {
  console.log("Crashed at run time:", error.message);
}
