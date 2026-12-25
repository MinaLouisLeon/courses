# Solution: predict the output

| # | Code | Output | Why |
|---|---|---|---|
| 1 | `console.log(typeof 42, typeof "42");` | `number string` | `typeof` gives the type as a string |
| 2 | `console.log("5" + 3, "5" - 3);` | `53 2` | `+` with a string joins; `-` only does maths, so "5" becomes 5 |
| 3 | `console.log(10 % 3, 2 ** 4);` | `1 16` | remainder, and the power operator |
| 4 | `console.log(0.1 + 0.2 === 0.3);` | `false` | floating-point numbers can't store 0.1 and 0.2 exactly |
| 5 | `console.log(3 === "3", 3 !== "3");` | `false true` | strict equality never converts types |
| 6 | `console.log("" \|\| "Guest", 0 ?? 1);` | `Guest 0` | `""` is falsy so `||` moves on; `??` only skips null and undefined |
| 7 | `console.log(true && "yes", false && "yes");` | `yes false` | `&&` returns the first falsy value or the last value |
| 8 | `console.log(typeof null, typeof undefined);` | `object undefined` | the historic `typeof null` bug |
| 9 | `console.log(Number("7 days"), parseInt("7 days"));` | `NaN 7` | `Number` needs the whole string to be numeric; `parseInt` reads digits until it stops |
| 10 | `console.log(2 + 3 * 2, (2 + 3) * 2);` | `8 10` | `*` before `+` unless you use parentheses |
