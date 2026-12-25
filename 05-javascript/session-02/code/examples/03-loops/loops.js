// Loops.  Run:  node loops.js

// for: when you know how many times
for (let i = 1; i <= 3; i++) {
  console.log("Order number", i);
}

// Counting down, and steps of 2
for (let i = 10; i > 0; i -= 2) {
  console.log("Countdown", i);
}

// while: repeat while a condition is true (you don't know how many times)
let balance = 1000;
let months = 0;
while (balance > 0) {
  balance -= 350;   // pay 350 a month
  months++;
}
console.log(`Paid off in ${months} months`);

// do...while: runs at least once, then checks
let attempts = 0;
let code;
do {
  attempts++;
  code = attempts === 3 ? "1234" : "wrong";   // pretend the third attempt is right
} while (code !== "1234");
console.log(`Correct code after ${attempts} attempts`);

// for...of: every item of an array or every character of a string (Session 3 uses it a lot)
const prices = [350, 1450, 900];
let total = 0;
for (const price of prices) {
  total += price;
}
console.log("Total:", total);

// break: stop the loop. continue: skip to the next round
for (const price of [350, 0, 900, 99999, 650]) {
  if (price === 0) continue;          // skip free samples
  if (price > 10000) break;           // stop at a suspicious price
  console.log("Price:", price);
}

// Nested loops: a multiplication table of quantities × prices
for (const qty of [1, 2]) {
  for (const price of [350, 650]) {
    console.log(`${qty} × ${price} = ${qty * price}`);
  }
}

// Infinite loops freeze the page or the terminal: make sure the condition can become false.
// Ctrl+C stops a runaway script in the terminal.
