// The old way: var.  Run:  node var.legacy.js   (shown for the "Deprecated → Modern" box)

// 1. var is function-scoped, not block-scoped: it leaks out of { }
if (true) {
  var message = "I escaped the if block";
}
console.log(message);

// 2. Hoisting: the declaration moves to the top, the value doesn't
console.log(total); // undefined, not an error
var total = 410;

// 3. You can declare the same name twice, by accident
var price = 350;
var price = 1450;
console.log(price);

// 4. The classic loop bug: every callback sees the final value of i
for (var i = 1; i <= 3; i++) {
  setTimeout(function () { console.log("var loop:", i); }, 0);   // 4, 4, 4
}
for (let j = 1; j <= 3; j++) {
  setTimeout(() => console.log("let loop:", j), 0);              // 1, 2, 3
}
