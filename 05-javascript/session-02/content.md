---
track: React Track
course: JavaScript Fundamentals
courseShort: JS
courseNo: "05"
session: 2
title: Control Flow and Functions
subtitle: Making decisions, repeating work, and organising code into functions
glyph: "JS"
version: "1.0"
objectives:
  - Make decisions with `if`, `else if`, `else`, guard clauses and the conditional operator
  - Choose between `if` chains, `switch` and an object lookup, and use `break`, `default` and grouped cases correctly
  - Repeat work with `for`, `while`, `do...while` and `for...of`, and control loops with `break` and `continue`
  - Write functions as declarations, expressions and arrow functions, and explain hoisting and return values
  - Use parameters, arguments, default and rest parameters, spread and an options object
  - Explain global, function and block scope, shadowing, the scope chain and closures, and prefer pure functions
prerequisites:
  - "Session 1: variables, data types and operators"
  - "Node.js 22 or newer and VS Code"
materials:
  - "`slides.pptx`: presentation deck"
  - "`code/examples/`: if/else, switch, loops, functions, parameters, scope and closures, a modules preview, legacy patterns"
  - "`code/tasks/` and `code/solutions/`: delivery rules, the phone field bug, function practice (checked with `node --test`)"
  - "`code/assignments/homework-two/`: checkout helpers with unit tests"
outline:
  - "Conditional statements (if, else, else if)"
  - Switch statement
  - "Loops (for, while, do-while)"
  - "Functions (declaration, expression, arrow functions)"
  - "Scope (global, local)"
  - Arguments and parameters
flow:
  - "Conditionals: if, else if, else, guard clauses, the conditional operator"
  - "switch, grouped cases, and the object-lookup alternative"
  - "Task: delivery rules"
  - "Loops: for, while, do...while, for...of, break and continue"
  - "Functions: declarations, expressions, arrow functions, return"
  - "Parameters and arguments: defaults, rest, spread, options objects"
  - "Task: the phone field"
  - "Scope: global, function, block, closures; modules preview"
  - "Task: function practice; quiz and homework two"
titleNotes: |
  Last session's homework had to use the conditional operator for every decision, and the code got hard to read.
  Today students get proper decisions, loops and functions. Every task tests a function with `node --test`, and the
  functions they write are the ones ShopLite milestone 3 will use in Session 4.
agendaNotes: |
  Three blocks: decisions (if and switch), repetition (loops), and organisation (functions, parameters, scope). The
  phone task fixes a real bug from the UX audit in Course 4.
---

# Control Flow and Functions

So far, programs run from top to bottom, one line after the other. Real programs need to **choose** (free delivery or
not?), **repeat** (add up every item in the cart) and **organise** (one `deliveryFee` function used by the product
page, the cart and the checkout). This session covers the three tools for that: conditionals, loops and functions.
Functions are the most important topic in the course: a React component *is* a function.

::: tip
Every task in this session is a set of functions with unit tests. Show students how to read a failing test: the test
name, the input, what the function returned (`actual`) and what was expected. A red test is information, not a
failure.
:::

::: ar
البرامج حتى الآن تُنفّذ سطراً بعد سطر. البرامج الحقيقية تحتاج أن تختار (توصيل مجاني أم لا)، وأن تكرر (جمع كل منتجات السلة)، وأن تنظّم الكود (دالة واحدة لرسوم التوصيل تُستخدم في كل الصفحات).
الـ functions أهم موضوع في الكورس: الـ component في React هو function.
علّم الطلاب قراءة الـ test الفاشل: الاسم، والمُدخل، والقيمة الفعلية، والقيمة المتوقعة.
:::

```slide
type: section
title: Making Decisions
subtitle: if, else if, else and the conditional operator
```

## Conditional statements (if, else, else if)

Control flow is the order in which statements run. By default it's top to bottom; a **conditional** runs a block only
when a condition is true.

### `if`

```js
if (subtotal >= 1000) {
  console.log("Free delivery!");
}
```

The condition goes in parentheses; the block in braces runs when the condition is **truthy** (Session 1: everything
except `false`, `0`, `-0`, `0n`, `""`, `null`, `undefined` and `NaN`).

### `else` and `else if`

```js
let deliveryFee;
if (subtotal >= 1000) {
  deliveryFee = 0;
} else if (governorate === "Cairo" || governorate === "Alexandria" || governorate === "Giza") {
  deliveryFee = 60;
} else {
  deliveryFee = 85;
}
```

- The conditions are checked **in order**, and only the **first** true block runs; the rest are skipped.
- `else` has no condition: it catches everything else. It's optional.
- Order matters: put the most specific case first. If the `60` check came first, a Cairo order of 2,000 EGP would pay
  delivery.

```slide
type: code
title: if, else if, else
lang: js
file: if-else.js
steps:
  - caption: "**if**: the block runs only when the condition is true."
    code: |
      if (subtotal >= 1000) {
        deliveryFee = 0;
      }
  - caption: "**else if**: checked only when the conditions above were false."
    highlight: "3-4"
    code: |
      if (subtotal >= 1000) {
        deliveryFee = 0;
      } else if (NEAR.includes(governorate)) {
        deliveryFee = 60;
      }
  - caption: "**else**: everything else. Only **one** block ever runs."
    highlight: "5-6"
    code: |
      if (subtotal >= 1000) {
        deliveryFee = 0;
      } else if (NEAR.includes(governorate)) {
        deliveryFee = 60;
      } else {
        deliveryFee = 85;
      }
notes: |
  NEAR is ["Cairo", "Alexandria", "Giza"]; includes() is covered in Session 3, but students can read it. Ask: what
  happens to a 2,000 EGP Cairo order if the 60 check comes first?
```

```slide
type: diagram
title: How an if chain is checked
steps:
  - caption: "The first condition is checked."
    nodes:
      - { id: a, label: "subtotal ≥ 1000 ?", x: 0, y: 1.6, w: 3.0, h: 1.2, style: accent }
      - { id: r1, label: "fee = 0", x: 0, y: 3.4, w: 3.0, h: 0.9, style: teal }
    edges:
      - [a, r1, "yes"]
  - caption: "Only if it's false is the next one checked."
    nodes:
      - { id: a, label: "subtotal ≥ 1000 ?", x: 0, y: 1.6, w: 3.0, h: 1.2, style: accent }
      - { id: r1, label: "fee = 0", x: 0, y: 3.4, w: 3.0, h: 0.9, style: teal }
      - { id: b, label: "near governorate ?", x: 4.6, y: 1.6, w: 3.0, h: 1.2, style: accent }
      - { id: r2, label: "fee = 60", x: 4.6, y: 3.4, w: 3.0, h: 0.9, style: teal }
    edges:
      - [a, r1, "yes"]
      - [a, b, "no"]
      - [b, r2, "yes"]
  - caption: "**else** catches whatever is left. Exactly one result."
    nodes:
      - { id: a, label: "subtotal ≥ 1000 ?", x: 0, y: 1.6, w: 3.0, h: 1.2, style: accent }
      - { id: r1, label: "fee = 0", x: 0, y: 3.4, w: 3.0, h: 0.9, style: teal }
      - { id: b, label: "near governorate ?", x: 4.6, y: 1.6, w: 3.0, h: 1.2, style: accent }
      - { id: r2, label: "fee = 60", x: 4.6, y: 3.4, w: 3.0, h: 0.9, style: teal }
      - { id: r3, label: "fee = 85", x: 9.2, y: 1.75, w: 3.0, h: 0.9, style: mist }
    edges:
      - [a, r1, "yes"]
      - [a, b, "no"]
      - [b, r2, "yes"]
      - [b, r3, "no"]
notes: |
  Walk three orders through the chart: 2,000 EGP to Aswan, 850 to Giza, 850 to Gharbia.
```

### Conditions: comparisons and logic

Any expression can be a condition. Combine conditions with the logical operators from Session 1:

```js
if (stock > 0 && !isHidden) { /* show the product */ }
if (payment === "card" || total > 5000) { /* card only */ }
if (couponCode) { /* a non-empty string is truthy */ }
```

Be explicit when `0` or `""` are valid values: `if (stock)` is false for a stock of `0`, which may be exactly what
you want, or a bug. `if (stock !== undefined)` says what you mean.

### Guard clauses: handle special cases first

Deeply nested `if`s are hard to read. A **guard clause** checks the special case at the top and leaves early (with
`return` in a function, `continue` in a loop):

```js
// Nested
function stockLabel(stock) {
  if (stock !== undefined) {
    if (stock > 0) {
      if (stock < 5) {
        return `Only ${stock} left`;
      } else {
        return "In stock";
      }
    } else {
      return "Out of stock";
    }
  } else {
    return "Unknown";
  }
}

// Guard clauses: flat, one rule per line
function stockLabel(stock) {
  if (stock === undefined) return "Unknown";
  if (stock === 0) return "Out of stock";
  if (stock < 5) return `Only ${stock} left`;
  return "In stock";
}
```

```slide
type: compare
title: Nested ifs vs guard clauses
left:
  label: Hard to read
  color: danger
  title: Nested
  items:
    - "Three levels of braces"
    - "The else is far from its if"
    - "The main case is buried inside"
right:
  label: Easy to read
  color: teal
  title: Guard clauses
  items:
    - "Special cases first, each with return"
    - "One rule per line, no else needed"
    - "The normal case is the last line"
notes: |
  Show both versions of stockLabel from the guide. Guard clauses are everywhere in React components: "if loading,
  return the spinner; if error, return the message; otherwise return the list".
```

### The conditional operator for values

When an `if/else` only chooses between two **values**, the conditional (ternary) operator from Session 1 is shorter:

```js
const label = stock > 0 ? "In stock" : "Out of stock";
```

Use it for values, not for actions, and don't nest it more than once. In React it's used constantly inside JSX,
where `if` statements aren't allowed.

### Always use braces

```js
if (subtotal > 500)
  console.log("Free gift wrap");
  giftWrap = true;          // looks like it's inside the if, but it always runs
```

Without braces, only the next statement belongs to the `if`. Prettier and ESLint (`curly`) help, but the habit is
simple: always write the braces. A one-line `if (x) return y;` guard clause is the common exception.

::: ar
الـ if تنفّذ الـ block فقط لو الشرط truthy، و else if تُفحص بالترتيب، وأول شرط صحيح فقط هو الذي يُنفّذ، و else تلتقط ما تبقى.
الترتيب مهم: ضع الحالة الأكثر تحديداً أولاً.
استخدم guard clauses: افحص الحالات الخاصة في البداية واخرج بـ return بدل الـ if المتداخلة، وهو أسلوب منتشر جداً في React.
استخدم الـ ternary لاختيار قيمة فقط، واكتب الأقواس { } دائماً.
:::

```slide
type: section
title: switch
subtitle: One value, many exact matches
```

## Switch statement

`switch` compares **one value** against a list of `case`s:

```js
switch (status) {
  case "pending":
    message = "We received your order.";
    break;
  case "shipped":
    message = "Your order is with the courier.";
    break;
  default:
    message = "Unknown status";
}
```

- The value is compared with each `case` using **`===`** (strict): `case 1` does not match `"1"`.
- When a case matches, the code runs **until a `break`** (or `return`). Without `break`, it carries on into the next
  case: this is called **fall-through**.
- `default` runs when nothing matched. It's optional, but almost always a good idea.

```slide
type: code
title: switch
lang: js
file: switch.js
steps:
  - caption: "One value, compared with `===` to each **case**."
    code: |
      switch (status) {
        case "pending":
          console.log("We received your order.");
          break;
      }
  - caption: "**break** stops it. Without it, the next case runs too."
    highlight: "5-7"
    code: |
      switch (status) {
        case "pending":
          console.log("We received your order.");
          break;
        case "shipped":
          console.log("Your order is with the courier.");
          break;
      }
  - caption: "**default** catches every other value."
    highlight: "8-9"
    code: |
      switch (status) {
        case "pending":
          console.log("We received your order.");
          break;
        case "shipped":
          console.log("Your order is with the courier.");
          break;
        default:
          console.log("Unknown status:", status);
      }
notes: |
  Delete the first break live and run it with status "pending": both messages print. That's fall-through.
```

### Grouped cases: deliberate fall-through

Several cases can share one block:

```js
switch (day) {
  case "Friday":
  case "Saturday":
    console.log("Weekend: deliveries resume on Sunday.");
    break;
  default:
    console.log("Delivery today if ordered before 2 pm.");
}
```

### `switch` with `return`

Inside a function, `return` leaves the function, so no `break` is needed:

```js
function statusMessage(status) {
  switch (status) {
    case "pending":   return "We received your order.";
    case "shipped":   return "Your order is with the courier.";
    case "delivered": return "Delivered. Enjoy!";
    default:          return "Unknown status";
  }
}
```

### `if` chain, `switch`, or an object?

| Use | When |
|---|---|
| `if / else if` | Ranges and different conditions (`subtotal >= 1000`, `stock < 5 && !preorder`) |
| `switch` | One value against several exact values, especially when each case runs several statements |
| An object lookup | Value → value with no logic: `const messages = { pending: "Received", shipped: "On the way" }; messages[status] ?? "Unknown"` (objects are Session 3) |

`switch (true)` with conditions in each case works, but an `if` chain is clearer: don't use it.

```slide
type: cards
title: if, switch or a lookup?
cards:
  - title: if / else if
    text: "Ranges and mixed conditions: subtotal ≥ 1000, stock < 5."
    icon: "?"
  - title: switch
    text: "One value, many exact matches, several statements per case."
    icon: "⇉"
    color: teal
  - title: Object lookup
    text: "Value → value, no logic. messages[status] ?? \"Unknown\"."
    icon: "{}"
notes: |
  React reducers (Course 10) traditionally use switch on action.type, so students will see a lot of switch later.
```

::: ar
الـ switch تقارن قيمة واحدة بعدة cases باستخدام === (لذلك "1" لا تساوي 1).
بدون break يكمل التنفيذ إلى الـ case التالي (fall-through)، ويمكن استغلال ذلك عمداً لتجميع عدة cases في block واحد.
default تُنفّذ لو لم يتطابق أي case، وداخل الـ function يمكن استخدام return بدل break.
استخدم if للمدى والشروط المختلفة، و switch للقيم الثابتة، و object lookup للتحويل البسيط من قيمة لقيمة.
:::

```slide
type: lab
label: Task
title: "Task: delivery rules"
goal: Write ShopLite's delivery fee, delivery days and status messages.
tasks:
  - "Open `tasks/01-delivery/delivery.js`"
  - "deliveryFee: 0 from 1000; 60 near; 85 elsewhere"
  - "deliveryDays: \"1–2\" or \"3–5\""
  - "statusMessage: use a switch with a default"
  - "`node --test` until all 5 tests pass"
starter: code/tasks/01-delivery/
done:
  - "The free-delivery check comes first"
  - "switch has a default"
notes: |
  Solution in code/solutions/01-delivery/. The days use an en dash (–), and the test fails with a hyphen: a good
  lesson in reading the diff in the failure message.
```

::: task Task: Delivery rules
Open `code/tasks/01-delivery/delivery.js`. Write `deliveryFee(governorate, subtotal)` (0 from 1,000 EGP; otherwise 60
for Cairo, Alexandria and Giza, 85 elsewhere), `deliveryDays(governorate)` (`"1–2"` near, `"3–5"` elsewhere) and
`statusMessage(status)` with a `switch`. Run `node --test` until the five tests pass.
:::

::: solution
```js
const NEAR = ["Cairo", "Alexandria", "Giza"];

export function deliveryFee(governorate, subtotal) {
  if (subtotal >= 1000) {
    return 0;
  } else if (NEAR.includes(governorate)) {
    return 60;
  } else {
    return 85;
  }
}

export function deliveryDays(governorate) {
  return NEAR.includes(governorate) ? "1–2" : "3–5";
}

export function statusMessage(status) {
  switch (status) {
    case "pending":   return "We received your order.";
    case "packed":    return "Your order is packed.";
    case "shipped":   return "Your order is with the courier.";
    case "delivered": return "Delivered. Enjoy!";
    default:          return "Unknown status";
  }
}
```
:::

```slide
type: section
title: Loops
subtitle: Repeating work without repeating code
```

## Loops (for, while, do-while)

A loop runs the same block again and again while a condition is true. Each run is called an **iteration**.

### `for`: when you know how many times

```js
for (let i = 1; i <= 3; i++) {
  console.log("Order number", i);
}
```

The three parts in the parentheses:

1. **Initialisation**, run once at the start: `let i = 1`.
2. **Condition**, checked before every iteration: the loop stops when it's false.
3. **Update**, run after every iteration: `i++` (add 1). It can be anything: `i += 2`, `i--`.

Use `let` for the counter: it's a new variable for each iteration, and it doesn't exist after the loop.

```slide
type: code
title: The for loop
lang: js
file: loops.js
steps:
  - caption: "**Start** once: `let i = 1`."
    highlight: "1"
    code: |
      for (let i = 1; i <= 3; i++) {
        console.log("Order number", i);
      }
  - caption: "**Condition** before each round: stop when it's false."
    highlight: "1"
    code: |
      for (let i = 1; i <= 3; i++) {
        console.log("Order number", i);
      }
      // i = 1 → true, 2 → true, 3 → true, 4 → false: stop
  - caption: "**Update** after each round. Count down or step by 2 just as easily."
    highlight: "5-7"
    code: |
      for (let i = 1; i <= 3; i++) {
        console.log("Order number", i);
      }

      for (let i = 10; i > 0; i -= 2) {
        console.log("Countdown", i);   // 10 8 6 4 2
      }
notes: |
  Trace the first loop on the board with a table: i, condition, output. Then ask students to predict the countdown.
```

### `while`: when you don't know how many times

```js
let balance = 1000;
let months = 0;
while (balance > 0) {
  balance -= 350;
  months++;
}
console.log(`Paid off in ${months} months`);   // 3
```

The condition is checked **before** each iteration. If it's false at the start, the block never runs.

### `do...while`: at least once

```js
let attempts = 0;
let code;
do {
  attempts++;
  code = askForCode();          // ask at least once
} while (code !== "1234");
```

The block runs first, then the condition is checked. Use it when the first run must always happen: asking for input,
retrying a request. It's the least common of the three.

```slide
type: compare
title: while vs do...while
left:
  label: Check first
  color: teal
  title: while
  items:
    - "Condition checked **before** each round"
    - "May run **zero** times"
    - "\"Keep paying while there's a balance\""
right:
  label: Run first
  color: accent
  title: do...while
  items:
    - "Block runs, **then** the condition"
    - "Always runs **at least once**"
    - "\"Ask for the code until it's right\""
notes: |
  Run both with a balance of 0: while prints 0 months, a do...while version would wrongly count one payment.
```

### `for...of`: every item

To go through every item of an array (or every character of a string), `for...of` is the clearest loop. There's no
counter to get wrong:

```js
const prices = [350, 1450, 900];
let total = 0;
for (const price of prices) {
  total += price;
}
```

Use `const` for the item: it's a new variable for each iteration. Session 3 uses `for...of` with arrays of objects,
and introduces array methods (`map`, `filter`, `reduce`) that replace many loops.

### `break` and `continue`

- `break` stops the loop completely.
- `continue` skips the rest of this iteration and moves to the next.

```js
for (const price of [350, 0, 900, 99999, 650]) {
  if (price === 0) continue;       // skip free samples
  if (price > 10000) break;        // stop at a suspicious price
  console.log(price);              // 350, 900
}
```

### Nested loops

A loop inside a loop runs the inner loop completely for every iteration of the outer one: 2 quantities × 2 prices
= 4 lines. Nested loops get slow fast with big data (1,000 × 1,000 = a million iterations), so keep them for small
lists.

### Infinite loops

If the condition never becomes false, the loop never ends: the terminal hangs, or the browser tab freezes. Check that
something inside the loop moves it towards the end (`i++`, `balance -= 350`). Stop a runaway Node script with
**Ctrl+C**; close a frozen tab from the browser's task manager.

```slide
type: bullets
title: Which loop?
items:
  - "**for**: a known number of times, or you need the index"
  - "**while**: repeat until something changes"
  - "**do...while**: the first run must always happen"
  - "**for...of**: every item of an array or string"
  - "**break** stops the loop; **continue** skips one round"
  - "Make sure the condition can become false"
visual:
  code: |
    for (const price of prices) {
      if (price === 0) continue;
      if (price > 10000) break;
      total += price;
    }
  lang: js
  file: loops.js
notes: |
  Run examples/03-loops/loops.js. Then write an infinite loop on purpose (while (true) {}) and stop it with Ctrl+C.
```

::: deprecated `for...in` over arrays → `for...of`
#### What it is
`for...in` loops over the **property names (keys)** of an object. It was often used on arrays, because older
JavaScript had no simple way to loop over values:

```js
var prices = [350, 1450, 900];
for (var i in prices) {
  total += prices[i];
}
```

#### Why it's deprecated
For arrays, `for...in` gives the indexes as **strings** (`"0"`, `"1"`), so `i + 1` is `"01"`. It also includes any
extra properties added to the array or its prototype, and the order isn't guaranteed in every case. It's not removed
from the language: it's simply the wrong tool for arrays, and style guides and linters (`guard-for-in`) warn about it.

#### What replaced it
`for...of` (ES2015) for values, and array methods such as `forEach`, `map` and `reduce` (Session 3). When you need the
index too, use `for (const [i, price] of prices.entries())` or a classic `for` loop. For objects, use
`Object.keys`, `Object.values` or `Object.entries` with `for...of` (Session 3).

```js
for (const price of prices) {
  total += price;
}
```

#### When you'll still see it
In older code and tutorials, and occasionally for plain objects, where `for...in` still works. In new code, use
`for...of` with `Object.entries(obj)`.
:::

::: ar
الـ for تُستخدم عندما تعرف عدد المرات، وفيها ثلاثة أجزاء: البداية، والشرط، والتحديث.
الـ while تفحص الشرط قبل كل دورة وقد لا تُنفّذ أبداً، و do...while تُنفّذ مرة واحدة على الأقل.
الـ for...of أوضح طريقة للمرور على كل عناصر الـ array. break توقف الـ loop و continue تتخطى دورة واحدة.
تأكد أن الشرط سيصبح false في وقت ما لتجنب الـ infinite loop، و Ctrl+C توقف السكربت.
لا تستخدم for...in مع الـ arrays، فهي تعطي الـ index كنص.
:::

```slide
type: section
title: Functions
subtitle: Name a piece of work, then reuse it
```

## Functions (declaration, expression, arrow functions)

A **function** is a named, reusable block of code. You **define** it once and **call** it as many times as you need,
with different inputs:

```js
function formatEGP(amount) {
  return `${amount.toLocaleString("en-EG")} EGP`;
}

formatEGP(350);     // "350 EGP"
formatEGP(1450);    // "1,450 EGP"
```

Why functions matter:

- **No repetition (DRY: Don't Repeat Yourself)**: the delivery rule lives in one place. When the free-delivery limit
  changes, you change one line.
- **Names explain code**: `if (canPayCash(total))` reads like a sentence.
- **Testable**: a function with inputs and an output can be checked automatically, which is how every task in this
  session is marked.
- **React**: a component is a function that takes props and returns UI.

```slide
type: statement
text: "A function takes inputs, does one job, and returns an output."
sub: "Name it after the job: formatEGP, deliveryFee, canPayCash."
notes: |
  Point at last session's homework: the same delivery logic was written inline. Today it becomes deliveryFee().
```

### 1. Function declaration

```js
function deliveryFee(subtotal) {
  return subtotal >= 1000 ? 0 : 60;
}
```

Declarations are **hoisted**: the whole function is available before the line where it's written, so you can call
it at the top of the file and define it at the bottom. That's handy for putting the main code first and the helpers
after.

### 2. Function expression

```js
const deliveryFee = function (subtotal) {
  return subtotal >= 1000 ? 0 : 60;
};
```

A function is a **value**, so it can be stored in a variable. Function expressions are **not** hoisted: calling it
before this line throws a `ReferenceError` (the `const` isn't initialised yet).

### 3. Arrow function (ES2015)

```js
const deliveryFee = (subtotal) => subtotal >= 1000 ? 0 : 60;
const greet = () => "Welcome to ShopLite";
const lineTotal = (price, qty) => {
  const sum = price * qty;
  return sum;
};
```

- No `function` keyword; `=>` after the parameters.
- With a **single expression** after the arrow, the result is returned automatically (implicit return).
- With **braces**, it's a normal body and needs `return`.
- To return an object directly, wrap it in parentheses: `() => ({ total: 0 })`. Without them the braces are read as
  a body.
- Arrow functions don't have their own `this` (Session 3). That makes them ideal for callbacks, and for React
  components and event handlers.

```slide
type: code
title: Three ways to write a function
lang: js
file: functions.js
steps:
  - caption: "**Declaration**: hoisted, can be called before it's written."
    code: |
      function deliveryFee(subtotal) {
        return subtotal >= 1000 ? 0 : 60;
      }
  - caption: "**Expression**: a function stored in a variable. Not hoisted."
    highlight: "5-7"
    code: |
      function deliveryFee(subtotal) {
        return subtotal >= 1000 ? 0 : 60;
      }

      const deliveryFee2 = function (subtotal) {
        return subtotal >= 1000 ? 0 : 60;
      };
  - caption: "**Arrow**: one expression is returned automatically."
    highlight: "9"
    code: |
      function deliveryFee(subtotal) {
        return subtotal >= 1000 ? 0 : 60;
      }

      const deliveryFee2 = function (subtotal) {
        return subtotal >= 1000 ? 0 : 60;
      };

      const deliveryFee3 = (subtotal) => (subtotal >= 1000 ? 0 : 60);
notes: |
  All three return the same results. Team style in this track: declarations for named top-level functions, arrows for
  callbacks and short helpers. React components are usually declarations or arrows; both are fine.
```

```slide
type: compare
title: Arrow function bodies
left:
  label: Expression body
  color: teal
  title: Implicit return
  items:
    - "`(p) => p * 1.14`"
    - "The value after `=>` is returned"
    - "Object? Wrap it: `() => ({ total: 0 })`"
right:
  label: Block body
  color: accent
  title: Explicit return
  items:
    - "`(p) => { return p * 1.14; }`"
    - "Braces mean a body: write `return`"
    - "Forgot `return`? You get undefined"
notes: |
  The most common arrow bug: adding braces later and forgetting return. The function silently returns undefined.
```

### `return`

- `return value` sends a value back to the caller **and stops the function** immediately.
- A function without `return` (or with a bare `return;`) returns `undefined`.
- Returning is different from printing: `console.log` shows a value on screen; `return` gives it back so other code
  can use it. Tasks test what functions **return**.

```js
function canPayCash(total) {
  if (total > 5000) return false;   // stops here for big orders
  return true;
}
```

### Calling a function

Parentheses call it: `formatEGP(350)`. Without them, `formatEGP` is the function itself, a value you can pass around.
That's what makes **callbacks** possible: functions passed to other functions.

```js
function applyToAll(prices, change) {
  const result = [];
  for (const price of prices) result.push(change(price));
  return result;
}

applyToAll([100, 200], (p) => p - 10);     // [90, 190]
```

`addEventListener("click", handleClick)` in Session 4, `prices.map(...)` in Session 3, and `onClick={handleClick}` in
React all pass a function without calling it.

### Naming and size

- Name functions with a **verb** or a question: `formatEGP`, `calculateTotal`, `isValidMobile`, `canPayCash`.
- One function, one job. If the name needs "and" (`validateAndSaveAndEmail`), split it.
- Keep them short enough to read without scrolling.

```slide
type: bullets
title: return and callbacks
items:
  - "**return** sends a value back and stops the function"
  - "No return → the result is **undefined**"
  - "console.log shows; return gives the value back"
  - "`fn()` calls it; `fn` is the function itself"
  - "Passing a function = a **callback**"
visual:
  code: |
    const addVat = (p) =>
      Math.round(p * 1.14);

    addVat(100);   // 114
    // called ↑   passed ↓
    applyToAll([100], addVat);
  lang: js
  file: functions.js
notes: |
  Ask what applyToAll([100], addVat()) would do: addVat() is called with no argument and returns NaN, which is then
  passed instead of a function, and the call crashes with "change is not a function".
```

::: ar
الـ function كود له اسم تكتبه مرة وتستدعيه مرات كثيرة بمدخلات مختلفة، وهي أساس React لأن الـ component نفسه function.
الـ declaration يحصل لها hoisting فيمكن استدعاؤها قبل كتابتها، أما الـ expression فلا.
الـ arrow function أقصر، والتعبير الواحد بعد => يُرجَع تلقائياً، لكن مع الأقواس { } لازم تكتب return.
الـ return يرجّع قيمة ويوقف الـ function، وبدونها تكون النتيجة undefined. وهي تختلف عن console.log.
fn() تستدعي الـ function، أما fn وحدها فهي الـ function نفسها ويمكن تمريرها كـ callback.
:::

```slide
type: section
title: Arguments and Parameters
subtitle: How values get into a function
```

## Arguments and parameters

- **Parameters** are the names in the function definition: `function orderLine(name, price, qty)`.
- **Arguments** are the values passed when calling it: `orderLine("Glide M2", 350, 2)`.

Arguments are matched to parameters **by position**: the first argument goes to the first parameter.

### Missing and extra arguments

JavaScript doesn't check the count:

- A missing argument makes its parameter `undefined`: `orderLine("Glide M2", 350)` gives `undefined × Glide M2 =
  NaN EGP`.
- Extra arguments are ignored.

TypeScript (Course 6) catches both mistakes before the code runs.

### Default parameters

```js
function orderLine(name, price, qty = 1) {
  return `${qty} × ${name} = ${price * qty} EGP`;
}
orderLine("Glide M2", 350);       // "1 × Glide M2 = 350 EGP"
```

The default is used when the argument is **missing or `undefined`** (not when it's `0`, `""` or `null`). A default
can be any expression, even one using earlier parameters: `function deliveryDate(days = 2, from = new Date())`.

### Rest parameters

`...name` as the **last** parameter collects all the remaining arguments into a real array:

```js
function sum(...amounts) {
  let total = 0;
  for (const amount of amounts) total += amount;
  return total;
}
sum(350, 650);              // 1000
sum(350, 650, 900, 1450);   // 3350
sum();                      // 0
```

### Spread: the opposite

`...` in a **call** spreads an array out into separate arguments:

```js
const prices = [350, 1450, 900];
Math.max(...prices);        // 1450, the same as Math.max(350, 1450, 900)
```

Same three dots, opposite jobs: in a **definition** they collect (rest); in a **call** they spread.

```slide
type: code
title: Parameters and arguments
lang: js
file: parameters.js
steps:
  - caption: "**Parameters** in the definition; **arguments** in the call, matched by position."
    code: |
      function orderLine(name, price, qty) {
        return `${qty} × ${name} = ${price * qty} EGP`;
      }
      orderLine("Glide M2", 350, 2);   // "2 × Glide M2 = 700 EGP"
  - caption: "A **default** is used when the argument is missing or undefined."
    highlight: "1,4"
    code: |
      function orderLine(name, price, qty = 1) {
        return `${qty} × ${name} = ${price * qty} EGP`;
      }
      orderLine("Glide M2", 350);      // "1 × Glide M2 = 350 EGP"
  - caption: "**Rest** collects any number of arguments into an array; **spread** does the opposite."
    highlight: "6-9"
    code: |
      function orderLine(name, price, qty = 1) {
        return `${qty} × ${name} = ${price * qty} EGP`;
      }
      orderLine("Glide M2", 350);      // "1 × Glide M2 = 350 EGP"

      function sum(...amounts) { /* amounts is an array */ }
      sum(350, 650, 900);

      Math.max(...[350, 1450, 900]);   // 1450
notes: |
  Run examples/05-parameters/parameters.js and show the NaN line: a missing argument doesn't crash, it gives
  undefined, which then poisons the maths.
```

### An options object: named arguments

With more than three parameters, or several optional ones, positional arguments get confusing. Is
`createOrder("Layla", "Alexandria", true, false)` express? Gift-wrapped? Pass **one object** and destructure it in
the parameter list:

```js
function shippingLabel({ name, governorate, express = false }) {
  return `${name}, ${governorate}${express ? " (EXPRESS)" : ""}`;
}

shippingLabel({ governorate: "Alexandria", name: "Layla Hassan" });
shippingLabel({ name: "Omar Fathy", governorate: "Gharbia", express: true });
```

The order doesn't matter, every argument has a label, and adding a new option doesn't break old calls. Session 3
covers objects and destructuring in full; this is exactly how React components receive **props**:
`function ProductCard({ name, price }) { ... }`.

### Passing by value vs by reference

- **Primitives** (numbers, strings, booleans) are copied: changing the parameter inside the function doesn't change the
  caller's variable.
- **Objects and arrays** are passed as a reference to the same object: if the function changes a property, the caller
  sees the change.

```js
function markPaid(order) { order.paid = true; }   // changes the caller's object
const order = { id: "SL-7", paid: false };
markPaid(order);
order.paid;     // true
```

Changing your inputs is a **side effect** that surprises the caller. Prefer returning a new value (Session 3 shows how
with spread: `{ ...order, paid: true }`). React depends on this rule: state is never changed in place.

```slide
type: cards
title: Getting values in
cards:
  - title: Defaults
    text: "qty = 1 is used when the argument is missing or undefined."
    icon: "="
  - title: Rest
    text: "...amounts collects the rest into a real array."
    icon: "…"
    color: teal
  - title: Options object
    text: "One object = named, optional arguments. React props work this way."
    icon: "{}"
  - title: Don't mutate
    text: "Objects are shared. Return a new value instead of changing inputs."
    icon: "!"
    color: danger
notes: |
  The options-object pattern is the bridge to React props. Show function ProductCard({ name, price }) on the board.
```

::: deprecated The `arguments` object → rest and default parameters
#### What it is
Every non-arrow function has a built-in, array-like `arguments` object holding all the values passed in. Before
ES2015 it was the only way to accept any number of arguments, and defaults were written by hand:

```js
function sum() {
  var total = 0;
  for (var i = 0; i < arguments.length; i++) total += arguments[i];
  return total;
}

function orderLine(name, qty) {
  qty = qty || 1;          // bug: a quantity of 0 becomes 1
  return qty + " x " + name;
}
```

#### Why it's deprecated
`arguments` isn't a real array (no `map`, `filter` or `reduce` without converting it), the function signature hides
what it accepts, it doesn't exist in arrow functions, and in old non-strict code it was linked to the parameters in
confusing ways. Hand-written defaults with `||` replace valid values like `0` and `""`.

#### What replaced it
Rest parameters (`...amounts`, a real array) and default parameters (`qty = 1`, only for missing or `undefined`),
both ES2015. ESLint's `prefer-rest-params` rule flags `arguments`.

```js
const sum = (...amounts) => amounts.reduce((total, a) => total + a, 0);
function orderLine(name, qty = 1) { return `${qty} × ${name}`; }
```

#### When you'll still see it
Older libraries and pre-2015 tutorials, and occasionally in code that forwards every argument to another function
(today: `(...args) => fn(...args)`).
:::

::: ar
الـ parameters هي الأسماء في تعريف الـ function، والـ arguments هي القيم التي نمررها عند الاستدعاء، وتُربط بالترتيب.
لو نقص argument تصبح قيمته undefined، والزيادة تُتجاهل.
الـ default parameter يُستخدم عندما تكون القيمة ناقصة أو undefined فقط، والـ rest (...amounts) تجمع باقي القيم في array، والـ spread عكسها في الاستدعاء.
مع الخيارات الكثيرة استخدم object واحد كـ parameter، وهذه هي طريقة الـ props في React.
الـ objects تُمرر كمرجع، فلا تعدّل المدخلات داخل الـ function بل أرجع قيمة جديدة.
الـ arguments object قديم، واستبدلته الـ rest والـ default parameters.
:::

```slide
type: lab
label: Task
title: "Task: fix the phone field"
goal: Accept "010 1234 5678" and "+20 10 1234 5678" at checkout.
tasks:
  - "Open `tasks/02-phone/phone.js`"
  - "normalizePhone: remove spaces and dashes"
  - "Turn a leading +20 or 0020 into 0"
  - "isValidMobile: 11 digits, starts 010/011/012/015"
  - "Loop over the characters to check digits"
  - "`node --test` until all 4 tests pass"
starter: code/tasks/02-phone/
done:
  - "isValidMobile calls normalizePhone"
  - "All four tests pass"
notes: |
  This is the severity-3 issue from the Course 4 UX audit. ShopLite milestone 3 uses this logic in Session 4.
  Solution in code/solutions/02-phone/.
```

::: task Task: Fix the phone field
The UX audit in Course 4 found that ShopLite rejects phone numbers typed with spaces. Open `code/tasks/02-phone/phone.js`
and write `normalizePhone(input)` (remove spaces and dashes; turn a leading `+20` or `0020` into `0`) and
`isValidMobile(input)` (11 digits after normalising, starting with 010, 011, 012 or 015). Check the digits with a loop
over the characters. Run `node --test` until the four tests pass.
:::

::: solution
```js
export function normalizePhone(input) {
  let phone = input.replaceAll(" ", "").replaceAll("-", "");
  if (phone.startsWith("+20")) {
    phone = "0" + phone.slice(3);
  } else if (phone.startsWith("0020")) {
    phone = "0" + phone.slice(4);
  }
  return phone;
}

export function isValidMobile(input) {
  const phone = normalizePhone(input);
  if (phone.length !== 11) return false;
  for (const char of phone) {
    if (char < "0" || char > "9") return false;
  }
  const prefix = phone.slice(0, 3);
  return prefix === "010" || prefix === "011" || prefix === "012" || prefix === "015";
}
```
:::

```slide
type: section
title: Scope
subtitle: Where a name can be used
```

## Scope (global, local)

**Scope** decides where a variable can be seen. JavaScript has three levels:

| Scope | Created by | Visible |
|---|---|---|
| **Global** (module) | A variable declared outside every function and block | Everywhere in the file (in old scripts, everywhere on the page) |
| **Function** (local) | Any variable declared inside a function, including its parameters | Only inside that function |
| **Block** | `let` and `const` inside `{ }`: an `if`, a loop, or a bare block | Only inside those braces |

```js
const shopName = "ShopLite";          // global (module) scope

function showHeader() {
  const greeting = "Welcome";         // function scope
  console.log(`${greeting} to ${shopName}`);
}

if (isMember) {
  const discount = 10;                // block scope
}

console.log(greeting);   // ReferenceError: greeting is not defined
console.log(discount);   // ReferenceError: discount is not defined
```

### The scope chain

When code uses a name, JavaScript looks in the current scope first, then the scope around it, and so on out to the
global scope. Inner code can read outer variables; outer code can never see inner ones. If the name isn't found
anywhere, you get a `ReferenceError`.

```slide
type: diagram
title: The scope chain
steps:
  - caption: "Code inside a **block** uses a name. JavaScript looks there first."
    nodes:
      - { id: b, label: "if block · rounded", x: 0, y: 1.6, w: 3.4, h: 1.3, style: accent }
    edges: []
  - caption: "Not found? It looks **outwards**, in the function scope."
    nodes:
      - { id: b, label: "if block · rounded", x: 0, y: 1.6, w: 3.4, h: 1.3, style: accent }
      - { id: f, label: "priceWithVat() · price", x: 4.4, y: 1.6, w: 3.4, h: 1.3, style: teal }
    edges:
      - [b, f, "not here"]
  - caption: "Then the **global** (module) scope. Still not found: ReferenceError. Never inwards."
    nodes:
      - { id: b, label: "if block · rounded", x: 0, y: 1.6, w: 3.4, h: 1.3, style: accent }
      - { id: f, label: "priceWithVat() · price", x: 4.4, y: 1.6, w: 3.4, h: 1.3, style: teal }
      - { id: g, label: "Global · shopName, vat", x: 8.8, y: 1.6, w: 3.4, h: 1.3, style: mist }
    edges:
      - [b, f, "not here"]
      - [f, g, "not here"]
notes: |
  Trace "vat" from inside the if block: not in the block, not in the function, found in the global scope. Picture
  nested rooms with windows: you can look out, but nobody outside can look in.
```

### Shadowing

An inner variable with the same name as an outer one **hides** it inside that scope:

```js
const total = 100;
function calc() {
  const total = 999;    // a different variable
  return total;         // 999
}
calc();                 // 999
total;                  // still 100
```

It's legal but confusing. Use different names unless the inner one really is a separate thing.

### Closures

A function **remembers the variables of the scope it was created in**, even after that outer function has returned.
This is called a **closure**:

```js
function makeCounter() {
  let count = 0;                  // private
  return () => {
    count += 1;
    return count;
  };
}

const nextOrderNumber = makeCounter();
nextOrderNumber();   // 1
nextOrderNumber();   // 2
```

`count` can't be read or changed from outside: only through the returned function. Each call to `makeCounter()`
creates a new, separate `count`. Closures are everywhere: every callback that uses an outer variable is one, and
React's `useState` and event handlers rely on them (Course 9).

```slide
type: code
title: Closures
lang: js
file: scope.js
steps:
  - caption: "`count` lives in makeCounter's scope."
    code: |
      function makeCounter() {
        let count = 0;
      }
  - caption: "The returned arrow function **uses** count."
    highlight: "3-6"
    code: |
      function makeCounter() {
        let count = 0;
        return () => {
          count += 1;
          return count;
        };
      }
  - caption: "makeCounter has finished, but the function still **remembers** count."
    highlight: "9-11"
    code: |
      function makeCounter() {
        let count = 0;
        return () => {
          count += 1;
          return count;
        };
      }

      const next = makeCounter();
      next();   // 1
      next();   // 2
notes: |
  Create two counters, a and b, and show they don't share count. That's the Task 03 closure exercise.
```

### Keep functions pure

A **pure function** returns the same output for the same input and changes nothing outside itself:

```js
let cartTotal = 0;
function addBad(price) { cartTotal += price; }            // changes a global: a side effect
function addGood(total, price) { return total + price; }  // pure
```

Pure functions are easy to test (every task in this session is a pure function), easy to reuse and safe to call in any
order. React expects components to be pure. Code that does have to have side effects (saving to `localStorage`,
updating the page) should be kept in a few clearly named places.

### Modules: every file has its own scope

In an **ES module** (a file loaded with `type="module"`, or run by Node with `"type": "module"` in `package.json`),
top-level variables belong to that module only. Other files can use them only if they're **exported** and then
**imported**:

```js
// money.js
export function formatEGP(amount) { return `${amount.toLocaleString("en-EG")} EGP`; }

// main.js
import { formatEGP } from "./money.js";
```

Every task in this session already uses `export`, so that the test file can `import` the functions. Example
`07-modules` shows named and default exports. ShopLite milestone 3 is split into modules in Session 4, and every React
component file is a module.

```slide
type: compare
title: Scripts vs modules
left:
  label: Old
  color: danger
  title: Classic scripts
  items:
    - "Top-level `var` and functions become **globals**"
    - "Every script on the page shares them"
    - "Order of `<script>` tags matters"
right:
  label: Modern
  color: teal
  title: ES modules
  items:
    - "Each file has its **own** scope"
    - "Share with `export` and `import`"
    - "`type=\"module\"` is strict and deferred"
notes: |
  Run examples/07-modules: node main.js. Point out the "type": "module" in package.json.
```

::: deprecated IIFEs and global namespaces → block scope and ES modules
#### What it is
Before `let`, `const` and modules, the only private scope was a function. To avoid creating global variables that
could clash with other scripts, code was wrapped in an **IIFE** (Immediately Invoked Function Expression) and exposed
through one global object, a "namespace":

```js
var Shop = (function () {
  var count = 0;                   // private
  return {
    add: function () { count++; return count; },
  };
})();

Shop.add();
```

#### Why it's deprecated
Block scope (`let`/`const` inside `{ }`) gives private variables without a function, and ES modules give every file its
own scope with explicit `export` and `import`. IIFEs and namespaces are extra boilerplate, still rely on a global name,
and depend on the order of `<script>` tags.

#### What replaced it
ES modules (ES2015, supported by every browser and Node.js), with bundlers such as Vite for production. Inside a module,
a closure (`makeCounter`) still gives private state when you need it.

```js
// cart.js
let count = 0;                       // private to this module
export const add = () => ++count;
```

#### When you'll still see it
In older libraries and in bundled output (bundlers wrap modules in functions), in snippets pasted into the browser
console, and in jQuery-era plugins (Session 4).
:::

::: ar
الـ scope يحدد أين يمكن رؤية المتغير: global أو داخل function أو داخل block (let و const داخل { }).
البحث عن الأسماء يتجه للخارج فقط: الكود الداخلي يرى المتغيرات الخارجية والعكس غير صحيح، وإذا لم يوجد الاسم يظهر ReferenceError.
الـ shadowing معناه متغير داخلي بنفس الاسم يخفي الخارجي، والأفضل تجنبه.
الـ closure: الـ function تتذكر متغيرات المكان الذي أُنشئت فيه حتى بعد انتهاء الـ function الخارجية، و React تعتمد على ذلك.
اكتب pure functions لا تغيّر شيئاً خارجها، وكل module له scope خاص ويشارك الكود بـ export و import بدل الـ IIFE القديمة.
:::

```slide
type: lab
label: Task
title: "Task: function practice"
goal: Five functions, five tools from today.
tasks:
  - "lineTotal: a declaration with qty = 1"
  - "applyDiscount: an arrow function that rounds"
  - "cartSubtotal: a rest parameter"
  - "installments: a loop that builds an array"
  - "makeOrderNumbers: a closure"
  - "`node --test` until all 5 tests pass"
starter: code/tasks/03-functions-practice/
done:
  - "Each function uses the required tool"
  - "installments always adds up to the total"
notes: |
  installments is the hardest: 1000 / 3 gives 333 with 1 pound left over, so the first month gets 334. Hint: work out
  the remainder with total - base * months. Solution in code/solutions/03-functions-practice/.
```

::: task Task: Function practice
Open `code/tasks/03-functions-practice/functions-practice.js` and write five functions, each with a different tool:
`lineTotal` (a declaration with a default `qty = 1`), `applyDiscount` (an arrow function that rounds), `cartSubtotal`
(a rest parameter), `installments(total, months)` (a loop that builds an array of whole amounts adding up exactly to the
total, with the extra pounds in the first months) and `makeOrderNumbers(prefix)` (a closure). Run `node --test`.
:::

::: solution
```js
export function lineTotal(price, qty = 1) {
  return price * qty;
}

export const applyDiscount = (amount, percent) => Math.round(amount - (amount * percent) / 100);

export function cartSubtotal(...lineTotals) {
  let sum = 0;
  for (const value of lineTotals) sum += value;
  return sum;
}

export function installments(total, months) {
  const base = Math.floor(total / months);
  let extra = total - base * months;
  const result = [];
  for (let i = 0; i < months; i++) {
    if (extra > 0) {
      result.push(base + 1);
      extra--;
    } else {
      result.push(base);
    }
  }
  return result;
}

export function makeOrderNumbers(prefix) {
  let count = 0;
  return () => {
    count++;
    return `${prefix}${count}`;
  };
}
```
:::

## Homework Two

Students write ShopLite's checkout helpers in `code/assignments/homework-two/checkout.js`; seven unit tests check them.

- `couponDiscount(code, subtotal)`: `WELCOME10` gives 10%, `SAVE200` gives 200 EGP from 1,000 EGP, `FREESHIP` gives 0
  (it removes delivery instead). Codes aren't case-sensitive. Use a `switch`.
- `checkoutSummary({ subtotal, governorate, coupon })` returns `{ subtotal, discount, delivery, total, cashOnDelivery }`.
  Delivery is free with `FREESHIP` or when the subtotal **after the discount** is 1,000 or more; otherwise 60 near and
  85 elsewhere. Cash on delivery is allowed up to 5,000 EGP.
- `receiptLines(summary)` returns the receipt as an array of strings, with no discount line when the discount is 0.

The rubric (15 points) is in the README: tests, the right control-flow tool for each job, small functions with no
repeated rules, and no globals changed inside functions. ShopLite's checkout uses these functions in Session 4.

```slide
type: lab
label: Homework
title: "Homework two: checkout helpers"
goal: Coupons, an order summary and receipt lines, with unit tests.
tasks:
  - "couponDiscount: a switch, not case-sensitive"
  - "checkoutSummary: an options-object parameter"
  - "Free delivery uses the subtotal after the discount"
  - "receiptLines: skip the discount line when it's 0"
  - "`node --test`: 7 tests"
starter: code/assignments/homework-two/
done:
  - "All tests pass"
  - "The 1,000 EGP rule is written once"
notes: |
  Rubric in the README. The trap: free delivery must be checked after the discount. A 1,050 EGP order with WELCOME10
  becomes 945, so it pays delivery.
```

::: ar
الواجب: كتابة دوال الـ checkout لـ ShopLite: كوبونات الخصم بـ switch، وملخص الطلب بـ object كـ parameter، وسطور الإيصال.
الفخ المهم: التوصيل المجاني يُحسب على المبلغ بعد الخصم. وتوجد 7 اختبارات، والتقييم من 15 درجة في الـ README.
:::

::: mistakes
- Putting the general condition before the specific one, so the specific branch never runs.
- Forgetting `break` in a `switch`, so the next case runs too; or forgetting `default`.
- Expecting `switch` to match `"1"` with `case 1` (it uses `===`).
- Off-by-one loops: `i <= prices.length` instead of `i < prices.length`.
- A loop condition that never becomes false.
- Using `for...in` on an array and getting string indexes.
- Adding braces to an arrow function and forgetting `return`.
- Returning an object from an arrow function without parentheses: `() => { total: 0 }` returns `undefined`.
- Printing with `console.log` instead of returning, so the tests get `undefined`.
- Writing `fn()` when a callback (`fn`) is expected.
- Using `||` for defaults instead of default parameters, so `0` is replaced.
- Changing an object that was passed in, or a global variable, inside a function.
- Reading a variable outside the block or function where it was declared.
:::

::: discussion
1. When is a `switch` clearer than an `if` chain, and when is an object lookup clearer than both?
2. Guard clauses use several `return`s in one function. Some style guides once said "one return per function". Which
   do you find easier to read, and why?
3. Which ShopLite rules would you put into functions, and which file should each live in?
4. `for`, `for...of` or `while`: which would you use to retry a failed request up to three times?
5. Why do React and testing both prefer pure functions?
6. When would an options object be better than three positional parameters? When would it be overkill?
:::

::: quiz
1. In an `if / else if / else` chain, how many blocks can run?
2. Why does the order of `else if` conditions matter? Give a ShopLite example.
3. What is a guard clause, and why is it easier to read than nested `if`s?
4. How does `switch` compare values, and what happens if you leave out `break`?
5. When would you use an object lookup instead of a `switch`?
6. Name the three parts of a `for` loop header.
7. What's the difference between `while` and `do...while`?
8. What do `break` and `continue` do?
9. Why shouldn't you use `for...in` on an array?
10. What is hoisting, and which kind of function is hoisted?
11. When does an arrow function return a value without the `return` keyword?
12. What does a function return if it has no `return` statement?
13. What is the difference between a parameter and an argument?
14. When is a default parameter used? Is it used for `0`? For `null`?
15. What is the difference between rest and spread?
16. Name the three kinds of scope, and say which keyword creates block scope.
17. What is a closure? Give an example.
18. What is a pure function?
:::

::: answers
1. Exactly one (or none, if there's no `else` and no condition is true).
2. Conditions are checked in order and the first true one wins. If "near governorate → 60" comes before "subtotal ≥ 1000 → free", a 2,000 EGP Cairo order pays delivery.
3. A check for a special case at the top of a function (or loop) that returns (or continues) early. It keeps the code flat: one rule per line, and the normal case at the end.
4. With `===`. Without `break` (or `return`), execution falls through into the next case's code.
5. When each case only maps a value to another value with no logic, e.g. a status to a message.
6. Initialisation (once), condition (before each iteration) and update (after each iteration).
7. `while` checks the condition first and may run zero times; `do...while` runs the block once before checking.
8. `break` exits the loop completely; `continue` skips the rest of the current iteration and moves to the next.
9. It loops over keys as strings (`"0"`, `"1"`) and can include extra properties; use `for...of` or array methods.
10. Being usable before the line where it's written. Function declarations are fully hoisted; function expressions and arrow functions (stored in `const`/`let`) are not.
11. When the body is a single expression with no braces: `(p) => p * 2`.
12. `undefined`.
13. A parameter is the name in the definition; an argument is the value passed in the call.
14. When the argument is missing or `undefined`. Not for `0`, and not for `null`.
15. Rest (`...` in a parameter list) collects arguments into an array; spread (`...` in a call or array) expands an array into separate values.
16. Global (module), function (local) and block; `let` and `const` create block scope.
17. A function that remembers the variables of the scope it was created in, after that scope has finished, e.g. `makeCounter()` returning a function that keeps increasing a private `count`.
18. A function whose output depends only on its inputs and that changes nothing outside itself (no side effects).
:::

```slide
type: quiz
question: "What is fee for subtotal = 2000, governorate = \"Cairo\"?  if (NEAR.includes(governorate)) fee = 60; else if (subtotal >= 1000) fee = 0; else fee = 85;"
options:
  - "0"
  - "60"
  - "85"
  - "60, then 0"
answer: 1
explain: "Conditions are checked in order and only the first true block runs. Cairo matches first, so the free-delivery rule is never reached."
```

```slide
type: quiz
question: "What does this return?  const make = () => { total: 0 };  make();"
options:
  - "{ total: 0 }"
  - "0"
  - "undefined"
  - "A SyntaxError"
answer: 2
explain: "The braces are read as a function body with a label called total. Nothing is returned. Write () => ({ total: 0 })."
```

```slide
type: quiz
question: "function f(qty = 1) { return qty; }  Which call returns 1?"
options:
  - "f(0)"
  - "f(null)"
  - "f(undefined)"
  - "f(\"\")"
answer: 2
explain: "Defaults apply only when the argument is missing or undefined. 0, null and \"\" are real values and are kept."
```

```slide
type: quiz
question: "const a = makeCounter(); const b = makeCounter(); a(); a(); b();  What does b() return?"
options:
  - "1"
  - "2"
  - "3"
  - "undefined"
answer: 0
explain: "Each call to makeCounter creates a new count. a's closure and b's closure don't share it."
```

```slide
type: recap
items:
  - "if / else if / else: in order, first true wins; guard clauses keep it flat"
  - "switch: one value, ===, break, default; or an object lookup"
  - "for, while, do...while, for...of; break and continue"
  - "Declarations are hoisted; arrows return a single expression"
  - "Defaults, rest, spread and options objects; don't mutate inputs"
  - "Global, function and block scope; closures; pure functions; modules"
notes: |
  Next session: arrays and objects, the data ShopLite is made of: products, the cart, and JSON.
```
