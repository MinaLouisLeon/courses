---
track: React Track
course: JavaScript Fundamentals
courseShort: JS
courseNo: "05"
session: 1
title: Introduction to JavaScript
subtitle: What JavaScript does, how it runs, variables, data types and operators
glyph: "JS"
version: "1.0"
objectives:
  - Explain what JavaScript does in a web page, where it runs (browser and Node.js), and how to load it with `defer`
  - Use the console and Node.js to run and inspect code
  - Declare variables with `const` and `let`, and explain why `var` is no longer used
  - Work with the eight data types, template literals, strings and numbers, and format prices with `Intl.NumberFormat`
  - Use arithmetic, assignment, comparison and logical operators, including `===`, `??`, `?.` and the conditional operator
prerequisites:
  - "HTML5 and CSS Essentials (ShopLite milestone 2)"
  - "Node.js 22 or newer and VS Code; a modern browser with DevTools"
materials:
  - "`slides.pptx`: presentation deck"
  - "`code/examples/`: where JS runs, variables, data types, strings and numbers, operators, type conversion, a receipt, legacy `var`"
  - "`code/tasks/` and `code/solutions/`: variables, fix the cart, predict the output (checked with `node --test`)"
  - "`code/assignments/homework-one/`: an order summary script"
outline:
  - Understanding JavaScript and its role in web development
  - "Basic syntax: variables, data types, operators"
  - Variables, data types, operators
  - Operators (arithmetic, comparison, logical)
flow:
  - "What JavaScript is, where it runs, how a page loads it"
  - "Syntax: statements, comments, the console, values and expressions"
  - "Variables: const, let, and the old var"
  - "Data types, strings, numbers and formatting"
  - "Tasks: variables; predict the output"
  - "Operators: arithmetic, comparison, logical, ??, ?., ternary"
  - "Task: fix the cart; quiz and homework one"
titleNotes: |
  Open ShopLite and click "Add to cart". Nothing happens: the cart always shows the same two items, search doesn't
  search, and the UX audit from the last course listed these as top problems. HTML gives structure, CSS gives style,
  JavaScript gives behaviour. By the end of this course ShopLite will work.
agendaNotes: |
  Four sessions: language basics, control flow and functions, arrays and objects, then the DOM and events. Every task
  comes with an automatic check (`node --test`), so students know when they're done.
---

# Introduction to JavaScript

HTML describes the content, CSS describes how it looks, and **JavaScript describes what it does**: respond to clicks,
check a form, update the cart, load products, remember the user's choices. It is the only programming language that
runs natively in every web browser, and with Node.js it also runs on servers, in build tools and on the command line.
React, the main goal of this track, is a JavaScript library: everything students learn in this course is used every
day in React.

This session covers the foundations: where JavaScript runs, how to write and run it, and the building blocks of every
program: values, variables, types and operators.

::: tip
Set up before the session: Node.js 22 or newer (`node -v`), VS Code with its built-in terminal, and Chrome or Edge
DevTools. Students will run most examples with `node file.js` and the rest in the browser console. Encourage typing
over copying: the errors they make are the lesson.
:::

::: ar
الـ HTML يصف المحتوى، والـ CSS يصف الشكل، والـ JavaScript يصف السلوك: الاستجابة للنقرات، والتحقق من النماذج، وتحديث السلة.
هي اللغة الوحيدة التي تعمل في كل المتصفحات، ومع Node.js تعمل أيضاً على السيرفر، و React نفسها مكتبة JavaScript.
تأكد قبل السيشن أن عند الطلاب Node.js إصدار 22 أو أحدث، و VS Code، و DevTools، وشجعهم على كتابة الكود بأيديهم بدل النسخ.
:::

```slide
type: section
title: JavaScript and the Web
subtitle: What it does, where it runs, and how a page loads it
```

## Understanding JavaScript and its role in web development

### The three layers of a web page

| Layer | Language | Answers | ShopLite example |
|---|---|---|---|
| Structure | HTML | *What is it?* | A product card with a name, a price and a button |
| Presentation | CSS | *How does it look?* | The card's layout, colours and hover effect |
| Behaviour | JavaScript | *What does it do?* | Clicking the button adds the product to the cart and updates the count |

Keep the layers separate: JavaScript in `.js` files, styles in `.css` files. JavaScript changes the page by changing
the HTML and CSS through the **DOM** (Session 4).

```slide
type: diagram
title: Three layers of a page
steps:
  - caption: "**HTML**: structure and content."
    nodes:
      - { id: h, label: "HTML · what it is", x: 0, y: 2.6, w: 12.0, h: 1.0, style: mist }
    edges: []
  - caption: "**CSS**: how it looks."
    nodes:
      - { id: h, label: "HTML · what it is", x: 0, y: 2.6, w: 12.0, h: 1.0, style: mist }
      - { id: c, label: "CSS · how it looks", x: 0, y: 1.4, w: 12.0, h: 1.0, style: teal }
    edges: []
  - caption: "**JavaScript**: what it does. It changes HTML and CSS through the DOM."
    nodes:
      - { id: h, label: "HTML · what it is", x: 0, y: 2.6, w: 12.0, h: 1.0, style: mist }
      - { id: c, label: "CSS · how it looks", x: 0, y: 1.4, w: 12.0, h: 1.0, style: teal }
      - { id: j, label: "JavaScript · what it does", x: 0, y: 0.2, w: 12.0, h: 1.0, style: accent }
    edges: []
notes: |
  Click "Add to cart" on ShopLite milestone 2: nothing happens because there's no behaviour layer yet.
```

### A very short history

- **1995**: Brendan Eich creates JavaScript at Netscape in about ten days. The name was marketing: it has nothing to
  do with Java.
- **1997**: it is standardised as **ECMAScript** (by Ecma International). "JavaScript" is the language; "ECMAScript" is
  the specification. Browsers implement the specification.
- **2009**: **Node.js** runs JavaScript outside the browser, on servers.
- **2015**: **ES2015 (ES6)**, the biggest update: `let` and `const`, arrow functions, classes, modules, template
  literals, promises. Modern JavaScript starts here.
- **Since 2016**: a new edition **every year**, with smaller additions. The latest is **ES2026**, approved in June 2026:
  seven new standard-library features, such as `Math.sumPrecise` and `Array.fromAsync`. Big proposals such as the new
  `Temporal` date API come in later editions.

```slide
type: diagram
title: From Netscape to ES2026
steps:
  - caption: "**1995**: JavaScript in Netscape. **1997**: standardised as ECMAScript."
    nodes:
      - { id: a, label: "1995 · JavaScript", x: 0, y: 1.2, w: 2.2, h: 1.0, style: mist }
      - { id: b, label: "1997 · ECMAScript", x: 2.5, y: 1.2, w: 2.2, h: 1.0, style: mist }
    edges:
      - [a, b]
  - caption: "**2009**: Node.js. **2015**: ES2015, the start of modern JavaScript."
    nodes:
      - { id: a, label: "1995 · JavaScript", x: 0, y: 1.2, w: 2.2, h: 1.0, style: mist }
      - { id: b, label: "1997 · ECMAScript", x: 2.5, y: 1.2, w: 2.2, h: 1.0, style: mist }
      - { id: c, label: "2009 · Node.js", x: 5.0, y: 1.2, w: 2.2, h: 1.0, style: teal }
      - { id: d, label: "2015 · ES2015 (ES6)", x: 7.5, y: 1.2, w: 2.2, h: 1.0, style: accent }
    edges:
      - [a, b]
      - [b, c]
      - [c, d]
  - caption: "Since 2016: **one edition a year**. ES2026 was approved in June 2026."
    nodes:
      - { id: a, label: "1995 · JavaScript", x: 0, y: 1.2, w: 2.2, h: 1.0, style: mist }
      - { id: b, label: "1997 · ECMAScript", x: 2.5, y: 1.2, w: 2.2, h: 1.0, style: mist }
      - { id: c, label: "2009 · Node.js", x: 5.0, y: 1.2, w: 2.2, h: 1.0, style: teal }
      - { id: d, label: "2015 · ES2015 (ES6)", x: 7.5, y: 1.2, w: 2.2, h: 1.0, style: accent }
      - { id: e, label: "2026 · ES2026", x: 10.0, y: 1.2, w: 2.2, h: 1.0, style: ink }
    edges:
      - [a, b]
      - [b, c]
      - [c, d]
      - [d, e]
notes: |
  ES2026 added seven standard-library features (for example Math.sumPrecise, Array.fromAsync, Error.isError). Temporal,
  the new date API, didn't make the June 2026 cut.
```

### What JavaScript is

- **High-level**: you don't manage memory; the engine collects unused values automatically (garbage collection).
- **Dynamically typed**: a variable can hold any type, and types are checked while the program runs. (TypeScript, the
  next course, adds types that are checked before it runs.)
- **Multi-paradigm**: you can write it in an imperative, functional or object-oriented style.
- **Single-threaded with an event loop**: one piece of code runs at a time, and waiting (for a click, a network
  response, a timer) doesn't block the page.
- **Interpreted and JIT-compiled**: engines such as V8 (Chrome, Edge, Node.js), SpiderMonkey (Firefox) and
  JavaScriptCore (Safari) compile hot code to machine code while it runs, so it's fast.

```slide
type: cards
title: What kind of language is it?
cards:
  - title: High-level
    text: "Memory is managed for you (garbage collection)."
    icon: "↑"
  - title: Dynamic
    text: "Types are checked while it runs. TypeScript adds checks before."
    icon: "~"
  - title: Multi-paradigm
    text: "Imperative, functional or object-oriented."
    icon: "◇"
  - title: Event loop
    text: "One thing at a time; waiting never blocks the page."
    icon: "↻"
    color: teal
notes: |
  Engines: V8 (Chrome, Edge, Node.js), SpiderMonkey (Firefox), JavaScriptCore (Safari). They JIT-compile hot code.
```

### Where JavaScript runs

| Environment | Gives you | Used for |
|---|---|---|
| **Browser** | `window`, `document` (the DOM), `localStorage`, `fetch`, events | Everything interactive on a page: ShopLite's cart, search and forms |
| **Node.js** | `process`, files, network, servers | Back ends (Course 09), build tools (Vite), scripts, tests |
| **Other** | Native APIs | Mobile apps (React Native), desktop apps (Electron), edge functions |

The **language** is the same everywhere; the **environment** adds different tools. `console.log` works in both; there's
no `document` in Node.js. Example `01-where-js-runs` shows both: `index.html` with `script.js` in the browser, and
`hello.js` with `node hello.js`.

```slide
type: cards
title: Where JavaScript runs
cards:
  - title: Browser
    text: "DOM, events, storage, fetch: every interactive page."
    icon: "◧"
    color: accent
  - title: Node.js
    text: "Servers, build tools, scripts, tests."
    icon: "⬢"
    color: teal
  - title: Beyond
    text: "Mobile (React Native), desktop (Electron), edge."
    icon: "↗"
notes: |
  Same language, different environment. In Node: no document, no window. In the browser: no file system.
```

### Loading JavaScript in a page

```html
<head>
  <script src="js/main.js" defer></script>          <!-- classic script, runs after the HTML is parsed -->
  <script type="module" src="js/app.js"></script>    <!-- an ES module: deferred automatically -->
</head>
```

- `defer`: the browser downloads the file while it keeps reading the HTML, then runs the script once the page is
  parsed. The elements exist when your code looks for them, and the page isn't blocked.
- `type="module"`: an **ES module**. Modules are deferred automatically, run in strict mode, have their own scope, and
  can `import` and `export` code. ShopLite uses modules from Session 4.
- `async`: runs as soon as it's downloaded, in any order. Good for independent scripts such as analytics, not for code
  that needs the page.
- Avoid inline `onclick="…"` attributes and large `<script>` blocks inside HTML: keep behaviour in `.js` files.

```slide
type: compare
title: Loading scripts
left:
  label: Old
  color: danger
  title: Blocking script
  items:
    - "`<script src>` at the top, no attribute"
    - "HTML parsing **stops** until it runs"
    - "Elements don't exist yet → errors"
right:
  label: Modern
  color: teal
  title: defer or module
  items:
    - "`<script src defer>` in the `<head>`"
    - "Downloads in parallel, runs **after parsing**"
    - "`type=\"module\"` is deferred automatically"
notes: |
  The old workaround was to put scripts at the end of <body>. defer in the <head> is better: the download starts earlier.
```

::: deprecated Blocking scripts and `document.write` → `defer` and ES modules
#### What it is
For years, scripts went in the `<head>` with no attribute, or were added with `document.write`, which writes HTML into
the page while it's being parsed:

```html
<head>
  <script src="js/jquery.js"></script>
  <script src="js/app.js"></script>
  <script>document.write('<script src="ads.js"><\/script>');</script>
</head>
```

#### Why it's deprecated
A plain `<script>` stops the HTML parser until the file is downloaded and run, so the page appears late, and code that
looks for elements fails because they don't exist yet. `document.write` is worse: it can wipe the page if it runs
after loading, Chrome blocks it on slow connections for third-party scripts, and the HTML standard warns strongly
against it.

#### What replaced it
`defer` (or the older workaround: scripts at the end of `<body>`), and ES modules, which are deferred by default and
can import other modules. Insert content with DOM methods (Session 4), never `document.write`.

```html
<head>
  <script type="module" src="js/app.js"></script>
</head>
```

#### When students will still meet it
Old tutorials, old WordPress themes, copy-pasted ad and analytics snippets. If a snippet uses `document.write`, look
for the vendor's current `async` version.
:::

::: ar
الصفحة ثلاث طبقات: HTML للبنية، و CSS للشكل، و JavaScript للسلوك، و JavaScript تغيّر الصفحة من خلال الـ DOM.
لمحة تاريخية: JavaScript سنة 1995، والمعيار اسمه ECMAScript، وأهم تحديث ES2015، ومن 2016 إصدار جديد كل سنة وآخرها ES2026.
اللغة نفسها في كل مكان، والبيئة هي التي تختلف: المتصفح فيه document و window، و Node.js فيه الملفات والسيرفر.
حمّل الـ script بـ defer في الـ head أو بـ type="module"، ولا تستخدم document.write ولا الـ script الذي يوقف تحميل الصفحة (مربع الـ Deprecated).
:::

```slide
type: section
title: Basic Syntax
subtitle: Statements, comments, the console, values and expressions
```

## Basic syntax: variables, data types, operators

### Statements, expressions and values

A **program** is a list of **statements**: instructions run one after another, top to bottom. An **expression** is
any piece of code that produces a **value**: `350`, `"ShopLite"`, `350 * 2`, `price > 1000`.

```js
const price = 350;              // a statement: declare a variable
const total = price * 2 + 60;   // price * 2 + 60 is an expression; its value is 760
console.log(total);             // a statement that calls a function
```

Syntax rules:

- JavaScript is **case-sensitive**: `price`, `Price` and `PRICE` are three different names.
- End statements with a **semicolon**. JavaScript can insert most semicolons automatically (ASI), but relying on it
  occasionally causes bugs; most style guides (and Prettier, the formatter in Course 10) add them.
- **Whitespace** and line breaks are mostly ignored: indent for people, not for the computer.
- Code blocks are wrapped in **braces** `{ }`.
- Strings use double quotes `"…"`, single quotes `'…'` or backticks `` `…` `` (template literals). Pick one style for
  quotes and keep it; this course uses double quotes, and backticks when inserting values.
- **Comments**: `// to the end of the line` and `/* across several lines */`. Comment *why*, not *what*.
- Names (identifiers) can contain letters, digits, `_` and `$`, can't start with a digit, and can't be reserved words
  (`let`, `class`, `return`…).

```slide
type: code
title: Statements, expressions, comments
lang: js
file: receipt.js
steps:
  - caption: "A **statement** per line; each ends with a semicolon."
    code: |
      const price = 350;
      const quantity = 2;
  - caption: "An **expression** produces a value: `price * quantity + 60` is 760."
    highlight: "3"
    code: |
      const price = 350;
      const quantity = 2;
      const total = price * quantity + 60;
  - caption: "**Comments** explain *why*. `console.log` prints the value."
    highlight: "3-4"
    code: |
      const price = 350;
      const quantity = 2;
      const total = price * quantity + 60; // 60 = flat delivery fee
      console.log(total);                  // 760
notes: |
  Type it live in the console, then in a file run with node. Show that Price and price are different names.
```

### The console: your best friend

`console.log()` prints values; it's how you see what your program is doing. Others: `console.info`, `console.warn`,
`console.error`, `console.table` (arrays and objects as a table), `console.group`. In the browser, open DevTools
(F12) → **Console**; you can also type expressions there and see their value immediately. In Node.js, output goes to the
terminal.

```js
console.log("Total:", 760);             // several values, separated by spaces
console.table([{ name: "Mouse", price: 350 }, { name: "Lamp", price: 650 }]);
```

Errors are messages, not failures: read the **type** (`ReferenceError`, `TypeError`, `SyntaxError`), the **message**
and the **file and line**. Most beginner bugs are typos in names.

```slide
type: demo
title: "Demo: three ways to run JavaScript"
steps:
  - "Browser console: `2 + 3`, `\"ShopLite\".length`, `document.title`"
  - "Open `01-where-js-runs/index.html`: read the console, click the button"
  - "Terminal: `node hello.js`"
  - "Node REPL: type `node`, try `Math.max(3, 9, 4)`, then `.exit`"
  - "Make a typo on purpose and read the error"
terminal: |
  $ node hello.js
  Hello from Node.js v26.13.0
  2 + 3 = 5
notes: |
  Then try document.title in Node: ReferenceError, because Node has no document. Same language, different environment.
```

```slide
type: code
title: Reading an error
lang: text
file: terminal
steps:
  - caption: "The **type** of error and the **message**."
    code: |
      ReferenceError: totl is not defined
  - caption: "The **file and line**: open it and look there first."
    highlight: "2"
    code: |
      ReferenceError: totl is not defined
          at file:///shoplite/receipt.js:12:13
  - caption: "**SyntaxError**: the code can't even be read. **TypeError**: wrong kind of value."
    highlight: "3-4"
    code: |
      ReferenceError: totl is not defined
          at file:///shoplite/receipt.js:12:13
      SyntaxError: Unexpected token ')'
      TypeError: Cannot read properties of undefined (reading 'name')
notes: |
  Most beginner errors are typos in names (ReferenceError) and reading a property of something undefined (TypeError).
```

```slide
type: bullets
title: The console
items:
  - "**console.log** prints values, separated by spaces"
  - "**warn** and **error** stand out; **info** too"
  - "**console.table** shows arrays of objects as a table"
  - "Type expressions in DevTools and see the value"
  - "In Node.js, output goes to the terminal"
visual:
  code: |
    console.log("Total:", 760);
    console.warn("Low stock");
    console.table([
      { name: "Mouse", price: 350 },
      { name: "Lamp",  price: 650 },
    ]);
  lang: js
  file: console
notes: |
  Show console.table live in the browser: students love it.
```

### A first look at variables, types and operators

Every program in this course combines three things:

- **Variables** store values under a name: `const price = 350;`
- **Data types** say what kind of value it is: a number (`350`), a string (`"Glide M2"`), a boolean (`true`)…
- **Operators** combine values into new ones: `price * 2`, `price > 1000`, `inStock && quantity > 0`.

```js
const name = "Glide M2 wireless mouse";   // variable + string
const price = 350;                        // variable + number
const inStock = true;                     // variable + boolean
const total = price * 2;                  // operator: multiply
console.log(`${name}: ${total} EGP`);     // "Glide M2 wireless mouse: 700 EGP"
```

The next two sections go through each of these in detail.
```slide
type: statement
text: "Variables store values. Types say what kind. Operators combine them."
sub: "Every program in this course, React included, is built from these three."
notes: |
  Point at the receipt example: code/examples/07-receipt/receipt.js. It uses nothing but variables, types and operators.
```


::: ar
البرنامج مجموعة من الـ statements تُنفذ بالترتيب، والـ expression أي كود ينتج قيمة.
قواعد الكتابة: اللغة حساسة لحالة الحروف، والـ semicolon في آخر كل جملة، والأقواس { } للكتل، والتعليقات بـ // و /* */، وعلّق على السبب لا على الكود نفسه.
الـ console أهم أداة: console.log و console.table، واقرأ رسائل الخطأ (النوع والرسالة ورقم السطر)، فأغلب أخطاء المبتدئين أخطاء كتابة في الأسماء.
اعرض ثلاث طرق للتشغيل: كونسول المتصفح، و node file.js، و الـ REPL.
:::

```slide
type: section
title: Variables and Data Types
subtitle: const, let, the eight types, strings, numbers and formatting
```

## Variables, data types, operators

### Declaring variables

A **variable** is a name that refers to a value. Declare it once, then use the name.

```js
const shopName = "ShopLite";   // const: the name always refers to this value
let cartCount = 0;             // let: the value will change
cartCount = cartCount + 1;     // reassign (no keyword the second time)
cartCount += 1;                // same thing, shorter
```

| Keyword | Can reassign? | Scope | Use |
|---|---|---|---|
| `const` | No | Block `{ }` | **The default.** Most values never need to be reassigned |
| `let` | Yes | Block `{ }` | Counters, totals that change, values set later |
| `var` | Yes | Function | **Don't use** (see the box below) |

Two important details:

- `const` means the **name** can't point to a different value. It doesn't freeze an object: `const product = {…}` still
  lets you change `product.price`. (Changing the inside of an object is called **mutation**.)
- `let` and `const` are **block-scoped**: a variable declared inside `{ }` (an `if`, a loop) doesn't exist outside it.
  Using a variable before its declaration line is an error (the "temporal dead zone"), which catches bugs early.

**Naming**: use `camelCase` (`deliveryFee`, `isLoggedIn`), descriptive names (`subtotal`, not `x`), booleans that read
as questions (`isOpen`, `hasCoupon`, `canPayCash`), and UPPER_SNAKE_CASE only for true constants written in the code
(`MAX_ITEMS_PER_ORDER = 5`).

```slide
type: code
title: const and let
lang: js
file: variables.js
steps:
  - caption: "**const** by default: the name always refers to the same value."
    code: |
      const shopName = "ShopLite";
      const deliveryFee = 60;
  - caption: "**let** when the value changes. No keyword when you reassign."
    highlight: "3-5"
    code: |
      const shopName = "ShopLite";
      const deliveryFee = 60;
      let cartCount = 0;
      cartCount = cartCount + 1;
      cartCount += 1;            // 2
  - caption: "**const doesn't freeze objects**: same object, changed inside."
    highlight: "6-7"
    code: |
      const shopName = "ShopLite";
      const deliveryFee = 60;
      let cartCount = 0;
      cartCount += 2;
      // deliveryFee = 75;       // TypeError: Assignment to constant variable
      const product = { name: "Glide M2", price: 350 };
      product.price = 320;       // allowed
notes: |
  Run code/examples/02-variables/variables.js. Rule of thumb: start with const; change to let only when the code needs it.
```

::: deprecated `var` → `let` and `const`
#### What it is
Before ES2015, `var` was the only way to declare a variable:

```js
var price = 350;
if (true) {
  var message = "Thanks!";
}
console.log(message);   // "Thanks!" — it leaked out of the block
```

#### Why it's deprecated
`var` is **function-scoped**, not block-scoped, so it leaks out of `if` blocks and loops. It is **hoisted** with the
value `undefined`, so using it before the declaration silently gives `undefined` instead of an error. You can
**redeclare** the same name by accident. And in loops with callbacks, every callback shares one variable: the classic
bug that prints `4, 4, 4` (see `code/examples/legacy/var.legacy.js`). At the top level of a script, `var` also creates
a property on `window`.

#### What replaced it
`let` and `const` (ES2015): block-scoped, an error if used before declaration, no redeclaration, a fresh variable per
loop iteration. Use `const` by default and `let` when the value must change. ESLint's `no-var` and `prefer-const`
rules enforce this (the course's `eslint.config.js` turns them on).

```js
const price = 350;
if (price > 0) {
  const message = "Thanks!";
  console.log(message);
}
// console.log(message);  // ReferenceError: message is not defined — the bug is caught
```

#### When students will still meet it
Old tutorials and Stack Overflow answers, legacy codebases, minified libraries, and code written for Internet Explorer.
Reading `var` is a useful skill; writing it isn't.
:::

```slide
type: compare
title: var vs let and const
left:
  label: Deprecated
  color: danger
  title: var
  items:
    - "Function-scoped: **leaks** out of blocks"
    - "Hoisted as `undefined`: silent bugs"
    - "Can be redeclared by accident"
    - "Loop callbacks print 4, 4, 4"
right:
  label: Modern
  color: teal
  title: let and const
  items:
    - "**Block**-scoped"
    - "Error if used before declaration"
    - "No redeclaration"
    - "A fresh variable per loop: 1, 2, 3"
notes: |
  Run node var.legacy.js in code/examples/legacy/ and look at the four problems.
```

```slide
type: bullets
title: Naming variables
items:
  - "**camelCase**: deliveryFee, cartCount"
  - "Descriptive: subtotal, not x"
  - "Booleans as questions: isOpen, hasCoupon, canPayCash"
  - "UPPER_SNAKE_CASE for fixed values: MAX_ITEMS_PER_ORDER"
  - "Letters, digits, _ and $; not starting with a digit; no reserved words"
visual:
  code: |
    const MAX_ITEMS_PER_ORDER = 5;
    let cartCount = 0;
    const isLoggedIn = false;
    const canPayCash = total <= 5000;
    // const 2fast = 1;   // SyntaxError
    // let class = "A";   // reserved word
  lang: js
  file: names.js
notes: |
  Good names are the cheapest documentation there is. Arabic or accented names are technically allowed, but use
  English for code that a team shares.
```

### The eight data types

JavaScript has **seven primitive types** (simple values that can't be changed) and **objects**:

| Type | Example | Notes |
|---|---|---|
| `string` | `"Glide M2"`, `'EGP'`, `` `Total: ${t}` `` | Text. Immutable: methods return a new string |
| `number` | `350`, `4.75`, `-1`, `NaN`, `Infinity` | One type for integers and decimals (64-bit floating point) |
| `boolean` | `true`, `false` | Yes/no |
| `undefined` | `let x;` | "No value yet". The default for missing things |
| `null` | `const coupon = null;` | "Intentionally empty", set by the programmer |
| `bigint` | `12345678901234567890n` | Whole numbers beyond `Number.MAX_SAFE_INTEGER` |
| `symbol` | `Symbol("id")` | Unique keys (advanced) |
| `object` | `{ name: "Mouse" }`, `[1, 2]`, functions, dates | Collections and everything else (Session 3) |

`typeof` tells you the type as a string: `typeof 350` is `"number"`. Two quirks: `typeof null` is `"object"` (a bug
from 1995 kept for compatibility), and arrays are objects, so use `Array.isArray(value)` to check for an array.

JavaScript is **dynamically typed**: the type belongs to the value, not to the variable. `let x = 1; x = "one";` is
allowed. That's flexible, and a common source of bugs; TypeScript (next course) adds type checking.

```slide
type: cards
title: Seven primitives and objects
cards:
  - title: string
    text: "Text: \"Glide M2\", 'EGP'."
    icon: "\"\""
  - title: number
    text: "350, 4.75, NaN, Infinity."
    icon: "#"
  - title: boolean
    text: "true or false."
    icon: "?"
  - title: "undefined · null"
    text: "No value yet · empty on purpose."
    icon: "∅"
  - title: object
    text: "Objects, arrays, functions."
    icon: "{ }"
    color: teal
notes: |
  Plus bigint and symbol, rarely used in front-end code. Run code/examples/03-data-types/data-types.js.
```

```slide
type: code
title: typeof and its quirks
lang: js
file: data-types.js
steps:
  - caption: "**typeof** returns the type as a string."
    code: |
      typeof "Glide M2"   // "string"
      typeof 350          // "number"
      typeof true         // "boolean"
      typeof undefined    // "undefined"
  - caption: "Quirk: **typeof null** is \"object\", a bug kept since 1995."
    highlight: "5"
    code: |
      typeof "Glide M2"   // "string"
      typeof 350          // "number"
      typeof true         // "boolean"
      typeof undefined    // "undefined"
      typeof null         // "object"
  - caption: "Arrays are objects: use **Array.isArray**."
    highlight: "6-7"
    code: |
      typeof "Glide M2"   // "string"
      typeof 350          // "number"
      typeof true         // "boolean"
      typeof undefined    // "undefined"
      typeof null         // "object"
      typeof ["a", "b"]   // "object"
      Array.isArray(["a", "b"]) // true
notes: |
  undefined is the default ("nothing yet"); null is set on purpose ("empty"). Both are falsy.
```

### Strings and template literals

```js
const name = "Glide M2 wireless mouse";
const price = 350;
const line = `${name} costs ${price} EGP`;   // template literal: ${…} inserts any expression
const multiLine = `Line one
Line two`;                                     // real line breaks are kept
```

Useful string tools (all return new strings; the original never changes): `length`, `toUpperCase()`, `toLowerCase()`,
`trim()`, `includes()`, `startsWith()`, `endsWith()`, `slice(start, end)`, `at(-1)` (the last character),
`replaceAll()`, `split()`, `padStart()` / `padEnd()`, `repeat()`. Example: removing spaces from a phone number:
`"010 1234 5678".replaceAll(" ", "")` gives `"01012345678"`.

```slide
type: code
title: String methods return new strings
lang: js
file: strings-numbers.js
steps:
  - caption: "Clean and check text."
    code: |
      const title = "  Glide M2 Wireless Mouse  ";
      const clean = title.trim();
      clean.includes("Wireless");      // true
  - caption: "Cut, pick and transform."
    highlight: "4-5"
    code: |
      const title = "  Glide M2 Wireless Mouse  ";
      const clean = title.trim();
      clean.includes("Wireless");      // true
      clean.slice(0, 8);               // "Glide M2"
      clean.at(-1);                    // "e"
  - caption: "A real ShopLite need: **remove the spaces** from a phone number."
    highlight: "6-7"
    code: |
      const title = "  Glide M2 Wireless Mouse  ";
      const clean = title.trim();
      clean.includes("Wireless");      // true
      clean.slice(0, 8);               // "Glide M2"
      const phone = "010 1234 5678";
      phone.replaceAll(" ", "");       // "01012345678"
notes: |
  The ShopLite checkout rejects spaces in phone numbers: a severity-3 problem from the UX audit. This one line is
  half of the fix.
```

### Numbers

- `+ - * / % **`, and `Math`: `Math.round`, `Math.floor`, `Math.ceil`, `Math.max`, `Math.min`, `Math.random`.
- **Floating point**: `0.1 + 0.2` is `0.30000000000000004`. This isn't a JavaScript bug; most languages store decimals
  this way. For money, calculate in whole units (piastres, or whole pounds) and format only when you display.
- `NaN` ("not a number") is the result of failed maths: `Number("abc")`. Check with `Number.isNaN()`.
- `Number("42")`, `parseInt("12 items")`, `parseFloat("4.75 kg")` convert strings to numbers (they behave differently:
  `Number` needs the whole string to be a number).
- **Formatting for people**: `Intl.NumberFormat` knows currencies, separators and languages:

```js
const egp = new Intl.NumberFormat("en-EG", { style: "currency", currency: "EGP" });
egp.format(1450);                     // "EGP 1,450.00"
new Intl.NumberFormat("ar-EG", { style: "currency", currency: "EGP" }).format(1450);  // "‏١٬٤٥٠٫٠٠ ج.م.‏"
```

```slide
type: code
title: Template literals and number formatting
lang: js
file: strings-numbers.js
steps:
  - caption: "**Template literals**: backticks and `${…}` for any expression."
    code: |
      const name = "Glide M2";
      const price = 350;
      console.log(`${name} costs ${price} EGP`);
  - caption: "**Floating point**: format when you display, not before."
    highlight: "4-5"
    code: |
      const name = "Glide M2";
      const price = 350;
      console.log(`${name} costs ${price} EGP`);
      console.log(0.1 + 0.2);            // 0.30000000000000004
      console.log((0.1 + 0.2).toFixed(2)); // "0.30"
  - caption: "**Intl.NumberFormat**: currency, separators and language."
    highlight: "6-7"
    code: |
      const name = "Glide M2";
      const price = 350;
      console.log(`${name} costs ${price} EGP`);
      console.log((0.1 + 0.2).toFixed(2));
      const egp = new Intl.NumberFormat("en-EG", { style: "currency", currency: "EGP" });
      console.log(egp.format(1450));      // "EGP 1,450.00"
notes: |
  Change the locale to "ar-EG" in code/examples/04-strings-and-numbers/ and compare.
```

```slide
type: lab
label: Task
title: "Task: variables and types"
goal: Declare ShopLite values and print one sentence.
tasks:
  - "Open `tasks/01-variables/variables.js`"
  - "const for values that never change; let for stock"
  - "Subtract 3 from stock with -="
  - "Print the sentence with a template literal"
  - "Print four typeof results"
  - "`node --test` until it passes"
starter: code/tasks/01-variables/
done:
  - "No var; let only for stock"
  - "node --test passes"
notes: |
  Solution in code/solutions/01-variables/. Most common slip: price written as "2300" (a string).
```

::: task Task: Variables and types
Open `code/tasks/01-variables/variables.js` and complete the six TODOs: declare the shop name, product, price, stock and
sale flag with the right keyword, subtract 3 from the stock, print the sentence with a template literal, and print four
`typeof` results. Run `node --test` in the folder until it passes.
:::

::: solution
```js
const shopName = "ShopLite";
const productName = "Calm H5 headphones";
const price = 2300;
let stock = 8;
stock -= 3;
const onSale = false;
console.log(`${shopName}: ${productName} costs ${price} EGP (${stock} left)`);
let rating;
console.log(typeof price, typeof productName, typeof onSale, typeof rating);
```
:::

::: ar
الـ variable اسم يشير إلى قيمة: استخدم const افتراضياً، و let عندما تتغير القيمة فقط، ولا تستخدم var.
const لا تجمد الـ object: تقدر تغير product.price لكن لا تقدر تغير المتغير نفسه.
let و const محصورتان داخل الأقواس { }، والتسمية بأسلوب camelCase وأسماء واضحة.
مربع الـ Deprecated: var تتسرب خارج الكتلة، وتُرفع (hoisting) بقيمة undefined، وممكن تتكرر بالخطأ، ومشكلة الحلقة الشهيرة 4، 4، 4.
أنواع البيانات ثمانية: سبعة primitives (string و number و boolean و undefined و null و bigint و symbol) و object.
الـ template literal بالـ backticks و ${}، والأرقام فيها مشكلة الـ floating point، واستخدم Intl.NumberFormat لعرض الأسعار بالجنيه.
:::

```slide
type: section
title: Operators
subtitle: Arithmetic, comparison, logical, and a few modern shortcuts
```

## Operators (arithmetic, comparison, logical)

### Arithmetic and assignment

| Operator | Meaning | Example | Result |
|---|---|---|---|
| `+` | Add (or join strings) | `350 + 60` | `410` |
| `-` `*` `/` | Subtract, multiply, divide | `7 / 2` | `3.5` |
| `%` | Remainder | `7 % 2` | `1` (odd number) |
| `**` | Power | `2 ** 3` | `8` |
| `++` `--` | Add or subtract 1 | `qty++` | `qty` is now one more |
| `=` | Assign | `let qty = 1` | |
| `+=` `-=` `*=` `/=` | Update | `total += 60` | `total = total + 60` |

`+` has a trap: if either side is a string, it **joins** instead of adding, left to right. `"Total: " + 350 + 60` is
`"Total: 35060"`. Use parentheses, or a template literal: `` `Total: ${350 + 60}` ``.

**Precedence**: `*`, `/` and `%` happen before `+` and `-`: `2 + 3 * 4` is `14`. When in doubt, add parentheses: they
make your intent clear to the next reader.

### Comparison

| Operator | Meaning |
|---|---|
| `===` / `!==` | **Strictly** equal / not equal: same type and same value. **Always use these.** |
| `==` / `!=` | Loosely equal: converts types first, with confusing rules. Avoid. |
| `>` `<` `>=` `<=` | Greater, less, greater or equal, less or equal |

Comparisons produce booleans: `1450 > 900` is `true`. Strings compare character by character by code (`"apple" <
"banana"`), which is not the same as dictionary order for accents, capitals or Arabic; use
`a.localeCompare(b)` to sort text for people.

```slide
type: code
title: Arithmetic, and the + trap
lang: js
file: operators.js
steps:
  - caption: "Arithmetic works as expected; `%` is the remainder."
    code: |
      console.log(7 + 2, 7 * 2, 7 / 2, 7 % 2, 2 ** 3); // 9 14 3.5 1 8
  - caption: "**+ joins strings**, left to right."
    highlight: "2"
    code: |
      console.log(7 + 2, 7 * 2, 7 / 2, 7 % 2, 2 ** 3);
      console.log("Total: " + 350 + 60);   // "Total: 35060"
  - caption: "Fix it with parentheses or a **template literal**."
    highlight: "3-4"
    code: |
      console.log(7 + 2, 7 * 2, 7 / 2, 7 % 2, 2 ** 3);
      console.log("Total: " + 350 + 60);   // "Total: 35060"
      console.log("Total: " + (350 + 60)); // "Total: 410"
      console.log(`Total: ${350 + 60}`);   // "Total: 410"
notes: |
  Values from form fields are always strings, so this bug happens all the time: "2" + 1 is "21".
```

```slide
type: bullets
title: Comparison
items:
  - "**===** and **!==**: same type and same value"
  - "**> < >= <=** compare numbers (and strings by code)"
  - "Comparisons give **true** or **false**"
  - "Sort text for people with **localeCompare**"
visual:
  code: |
    1450 > 900          // true
    350 <= 350          // true
    5 === "5"           // false
    "apple" < "banana"  // true
    "é".localeCompare("f") // -1
  lang: js
  file: console
notes: |
  Character-code order is wrong for Arabic and accented letters; localeCompare uses the language's rules.
```

::: deprecated Loose equality `==` → strict equality `===`
#### What it is
`==` and `!=` compare values after converting their types with the "abstract equality" algorithm:

```js
0 == "";            // true
0 == "0";           // true
"" == "0";          // false  — not even consistent
null == undefined;  // true
[] == false;        // true
```

#### Why it's deprecated
The conversion rules are hard to remember and produce results like the ones above, so a comparison can be true for
the wrong reason. Bugs like "the quantity field is empty, but `qty == 0` is true, so we removed the item" are common.
It isn't removed from the language, but every modern style guide forbids it.

#### What replaced it
`===` and `!==` (in the language since 1999): no conversion, so different types are never equal. Convert explicitly
when you need to, so the intent is visible. ESLint's `eqeqeq` rule enforces it.

```js
const qtyFromInput = "0";
Number(qtyFromInput) === 0;   // true, and it's obvious why
```

#### When students will still meet it
Older code, and one accepted idiom: `value == null` checks for both `null` and `undefined`. Modern code writes
`value === null || value === undefined`, or uses `??` and `?.` instead.
:::

```slide
type: compare
title: == vs ===
left:
  label: Avoid
  color: danger
  title: Loose ==
  items:
    - "`0 == \"\"` is **true**"
    - "`\"\" == \"0\"` is **false**"
    - "Converts types with surprising rules"
right:
  label: Use
  color: teal
  title: Strict ===
  items:
    - "`0 === \"\"` is **false**"
    - "Same type and same value, or false"
    - "Convert explicitly: `Number(x) === 0`"
notes: |
  Run code/examples/06-type-conversion/conversion.js. The course's ESLint config turns on eqeqeq.
```

### Logical operators

| Operator | Name | Returns |
|---|---|---|
| `a && b` | AND | `a` if it's falsy, otherwise `b` |
| `a \|\| b` | OR | `a` if it's truthy, otherwise `b` |
| `!a` | NOT | `true` if `a` is falsy |
| `a ?? b` | Nullish coalescing | `a` unless it's `null` or `undefined`, then `b` |

**Truthy and falsy.** In a logical context every value counts as true or false. The **falsy** values are: `false`, `0`,
`-0`, `0n`, `""` (empty string), `null`, `undefined` and `NaN`. Everything else is **truthy**, including `"0"`, `" "`,
`[]` and `{}`.

`&&` and `||` **short-circuit**: they stop as soon as the answer is known and return one of the operands, not
necessarily a boolean. That's why `||` is often used for defaults (`name || "Guest"`), and why it's wrong when `0` or
`""` are valid values: `savedQty || 1` turns a saved quantity of 0 into 1. Use `??` for defaults: it only replaces
`null` and `undefined`.

```slide
type: cards
title: Logical operators
cards:
  - title: "&& AND"
    text: "First falsy value, or the last one."
    icon: "&"
  - title: "|| OR"
    text: "First truthy value, or the last one."
    icon: "|"
  - title: "! NOT"
    text: "true if the value is falsy."
    icon: "!"
  - title: "?? Nullish"
    text: "Right side only if left is null/undefined."
    icon: "??"
    color: teal
notes: |
  && and || short-circuit: the right side isn't evaluated if the answer is already known.
```

### Modern shortcuts

- **Optional chaining** `?.`: `order.customer?.address?.city` gives `undefined` instead of crashing if `customer` or
  `address` is missing.
- **Conditional (ternary) operator** `condition ? a : b`: a short if/else that produces a value:
  `const delivery = subtotal >= 1000 ? 0 : 60;`. Don't nest them deeply.
- **Logical assignment**: `a ??= b` (assign if `a` is null/undefined), `a ||= b`, `a &&= b`.
```slide
type: code
title: The conditional operator
lang: js
file: operators.js
steps:
  - caption: "**condition ? valueIfTrue : valueIfFalse**"
    code: |
      const subtotal = 1200;
      const delivery = subtotal >= 1000 ? 0 : 60;
  - caption: "Great inside template literals."
    highlight: "3"
    code: |
      const subtotal = 1200;
      const delivery = subtotal >= 1000 ? 0 : 60;
      console.log(`Delivery: ${delivery === 0 ? "free" : delivery + " EGP"}`);
  - caption: "**Precedence**: * before +. Parentheses make intent clear."
    highlight: "4"
    code: |
      const subtotal = 1200;
      const delivery = subtotal >= 1000 ? 0 : 60;
      console.log(`Delivery: ${delivery === 0 ? "free" : delivery + " EGP"}`);
      console.log(2 + 3 * 4, (2 + 3) * 4);   // 14 20
notes: |
  Don't nest ternaries more than once: an if/else (Session 2) is easier to read.
```


```slide
type: code
title: Defaults with || and ??
lang: js
file: operators.js
steps:
  - caption: "**||** returns the first truthy value: good for a missing name."
    code: |
      const userName = "";
      console.log(userName || "Guest");   // "Guest"
  - caption: "But 0 is **falsy**: || turns a valid 0 into the default."
    highlight: "3-4"
    code: |
      const userName = "";
      console.log(userName || "Guest");   // "Guest"
      const savedQty = 0;
      console.log(savedQty || 1);         // 1  ✗
  - caption: "**??** only replaces null and undefined. **?.** stops instead of crashing."
    highlight: "5-7"
    code: |
      const userName = "";
      console.log(userName || "Guest");   // "Guest"
      const savedQty = 0;
      console.log(savedQty ?? 1);         // 0  ✓
      const order = { customer: { name: "Layla" } };
      console.log(order.customer?.address?.city); // undefined, no error
notes: |
  The falsy list is short; learn it: false, 0, -0, 0n, "", null, undefined, NaN.
```

```slide
type: bullets
title: Truthy and falsy
items:
  - "**Falsy**: false, 0, -0, 0n, \"\", null, undefined, NaN"
  - "**Everything else is truthy**, even \"0\", [] and {}"
  - "**&&** and **||** return an operand, not always a boolean"
  - "Use **??** when 0 or \"\" are valid values"
visual:
  code: |
    Boolean("")     // false
    Boolean("0")    // true
    Boolean([])     // true
    Boolean(0)      // false
    "" || "Guest"   // "Guest"
    0 ?? 1          // 0
  lang: js
  file: console
notes: |
  A quick quiz: ask the class to shout truthy or falsy for "", " ", "false", 0, "0", [], null.
```

```slide
type: lab
label: Task
title: "Task: predict the output"
goal: Ten lines. Predict first, then run.
tasks:
  - "Write your prediction for each line on paper"
  - "Run `node predict.js`"
  - "For each wrong guess, write why in one sentence"
  - "Compare with a partner"
starter: code/tasks/03-predict-the-output/
done:
  - "Every surprise explained"
notes: |
  Answers in code/solutions/03-predict-the-output/README.md. The surprises are always "5" + 3, 0.1 + 0.2, || vs ??, and
  typeof null.
```

::: task Task: Predict the output
Open `code/tasks/03-predict-the-output/README.md`. Without running anything, predict what each of the ten lines prints.
Then run `node predict.js` and write one sentence for each wrong prediction explaining why.
:::

::: solution
`number string` · `53 2` · `1 16` · `false` · `false true` · `Guest 0` · `yes false` · `object undefined` · `NaN 7` ·
`8 10`. The full table with explanations is in `code/solutions/03-predict-the-output/README.md`.
:::

```slide
type: lab
label: Task
title: "Task: fix the cart"
goal: Five bugs in a receipt. Find them, fix them, make the test pass.
tasks:
  - "Run `node fix-the-cart.js` and read the output"
  - "Compare it with the expected output in the README"
  - "Fix: string price, + vs *, > vs >=, || vs ??, string joining"
  - "Replace var and =="
  - "`node --test` until it passes"
starter: code/tasks/02-fix-the-cart/
done:
  - "Output matches; no var, no =="
notes: |
  Solution in code/solutions/02-fix-the-cart/. Encourage students to add console.log lines to find each bug instead of
  guessing.
```

::: task Task: Fix the cart
`code/tasks/02-fix-the-cart/fix-the-cart.js` prints a wrong receipt. Find and fix the bugs (a string price, `+` instead
of `*`, `>` instead of `>=`, `||` instead of `??`, string joining in the total line, plus `var` and `==`) until
`node --test` passes.
:::

::: solution
```js
const keyboardPrice = Number("1450");
const subtotal = keyboardPrice * keyboardQty + hubPrice * hubQty;   // 3250
const freeDelivery = subtotal >= 3250;
const couponPercent = savedCoupon ?? 5;                              // 0
const total = subtotal - subtotal * couponPercent / 100 + delivery;
console.log("Total: " + total + " EGP");                             // Total: 3250 EGP
console.log("Big order: " + (total === 3250));                       // true
```
:::

::: ar
العمليات الحسابية: + و - و * و / و % (الباقي) و ** (الأس)، وانتبه أن + مع النص يدمج ولا يجمع: "Total: " + 350 + 60 تعطي "Total: 35060".
المقارنة: استخدم === و !== دائماً، لأن == تحوّل الأنواع بقواعد غريبة (مربع الـ Deprecated).
العمليات المنطقية: && و || و !، والقيم الـ falsy ثمانية فقط: false و 0 و -0 و 0n و "" و null و undefined و NaN.
للقيم الافتراضية استخدم ?? وليس || عندما يكون الصفر قيمة صحيحة، و ?. يمنع الخطأ عند غياب خاصية، والـ ternary للاختيار بين قيمتين.
ثلاثة تمارين: المتغيرات، وتوقع الناتج، وإصلاح السلة، وكلها تُفحص بـ node --test.
:::

```slide
type: section
title: Homework One
subtitle: An order summary
```

## Homework One

Students write `order-summary.js` (`code/assignments/homework-one/`): a script that calculates and prints the summary of
one ShopLite order for Omar, delivered to Gharbia: two Calm H5 headphones with gift wrap. Rules: gift wrap at 25 EGP per
item; free delivery from 3,000 EGP, otherwise 60 EGP for Cairo, Alexandria and Giza and 85 EGP elsewhere; delivery time
1–2 or 3–5 working days; cash on delivery only up to 5,000 EGP. Every input is a variable at the top and every result
is calculated. `node --test` checks the output; the README has a 10-point rubric.

```slide
type: lab
label: Homework
title: "Homework one: order summary"
goal: Calculate and print a ShopLite order summary from variables.
tasks:
  - "Inputs as variables at the top"
  - "Subtotal with optional gift wrap"
  - "Delivery fee and days by governorate"
  - "Free delivery from 3,000 EGP"
  - "Cash on delivery up to 5,000 EGP"
  - "Format with Intl.NumberFormat"
starter: code/assignments/homework-one/
done:
  - "node --test passes"
  - "Change the inputs: still correct"
notes: |
  Rubric in the README. Students can only use Session 1 tools: the conditional operator instead of if/else.
```

::: mistakes
- Using `var`, or `let` for values that never change.
- Writing numbers as strings (`"350"`), so `+` joins them.
- `"Total: " + a + b` instead of `` `Total: ${a + b}` ``.
- Using `==` instead of `===`.
- Using `||` for defaults when `0` or `""` are valid (`qty || 1`).
- Comparing with `NaN` (`x === NaN` is always false) instead of `Number.isNaN(x)`.
- Doing money maths on decimals and displaying `0.30000000000000004`.
- Expecting `const` to stop an object from changing.
- Ignoring error messages instead of reading the type, message and line number.
- Putting `<script>` in the `<head>` without `defer`, then getting `null` for elements.
:::

::: discussion
1. JavaScript is "dynamically typed". When is that helpful, and when is it dangerous?
2. Why do you think `typeof null` is still `"object"` after 30 years?
3. ShopLite stores prices as whole pounds. What would you do if a product cost 349.99 EGP?
4. Which is easier to read: `subtotal >= 1000 ? 0 : 60` or an if/else (Session 2)? When would you choose each?
5. Where in ShopLite could `?.` prevent a crash?
:::

::: quiz
1. What do HTML, CSS and JavaScript each do in a web page?
2. What is the difference between JavaScript and ECMAScript?
3. Name two environments where JavaScript runs, and one thing each provides that the other doesn't.
4. What does `defer` do on a `<script>` tag?
5. When do you use `const`, and when `let`? Why not `var`?
6. Can you change a property of an object declared with `const`? Why?
7. List the seven primitive types.
8. What does `typeof null` return, and how do you check for an array?
9. Why is `0.1 + 0.2` not equal to `0.3`, and what should you do about it for prices?
10. What is the difference between `==` and `===`?
11. List the falsy values.
12. What is the difference between `qty || 1` and `qty ?? 1` when `qty` is `0`?
13. What does `order.customer?.name` do if `customer` is missing?
14. What does `"Total: " + 350 + 60` print, and how do you fix it?
:::

::: answers
1. HTML gives the structure and content, CSS the presentation, JavaScript the behaviour.
2. ECMAScript is the standard (specification) published by Ecma International; JavaScript is the language that implements it.
3. The browser gives `document`/`window` (the DOM, events, storage); Node.js gives files, `process` and servers.
4. It downloads the script in parallel and runs it after the HTML has been parsed, in order, without blocking the page.
5. `const` by default; `let` when the variable must be reassigned. `var` is function-scoped, hoisted as `undefined` and can be redeclared, which causes bugs.
6. Yes: `const` stops the name from pointing to another value, but the object itself can still be changed (mutated).
7. string, number, boolean, undefined, null, bigint, symbol.
8. `"object"` (a historic bug); use `Array.isArray(value)`.
9. Decimals are stored as binary floating-point numbers, which can't represent 0.1 and 0.2 exactly. Calculate in whole units (piastres or pounds) and format only for display (`toFixed`, `Intl.NumberFormat`).
10. `==` converts types before comparing; `===` compares type and value with no conversion. Use `===`.
11. `false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, `NaN`.
12. `qty || 1` gives 1 (0 is falsy); `qty ?? 1` gives 0 (`??` only replaces null and undefined).
13. It returns `undefined` instead of throwing a TypeError.
14. `"Total: 35060"` (string joining, left to right). Use `"Total: " + (350 + 60)` or `` `Total: ${350 + 60}` ``.
:::

```slide
type: quiz
question: "What does this print?  console.log(\"5\" + 3, \"5\" - 3);"
options:
  - "8 2"
  - "53 2"
  - "53 53"
  - "An error"
answer: 1
explain: "+ with a string joins: \"53\". - only works on numbers, so \"5\" is converted: 2."
```

```slide
type: quiz
question: "A saved quantity is 0. Which line keeps the 0?"
options:
  - "const qty = saved || 1;"
  - "const qty = saved ?? 1;"
  - "const qty = saved && 1;"
  - "const qty = !saved;"
answer: 1
explain: "?? only replaces null and undefined. || replaces every falsy value, including 0."
```

```slide
type: quiz
question: "Which declaration is right for a cart count that changes every time the customer adds an item?"
options:
  - "var cartCount = 0;"
  - "const cartCount = 0;"
  - "let cartCount = 0;"
  - "cartCount = 0;"
answer: 2
explain: "let is for values that are reassigned. const can't be reassigned, var is outdated, and no keyword creates an accidental global (or an error in strict mode)."
```

```slide
type: recap
items:
  - "HTML structure, CSS style, JavaScript behaviour"
  - "Same language in the browser and Node.js; load with defer or modules"
  - "const by default, let when it changes, never var"
  - "Seven primitives and objects; typeof; template literals"
  - "Format money with Intl.NumberFormat; beware floating point"
  - "=== always; ?? for defaults; ?. to avoid crashes"
notes: |
  Next session: making decisions (if, switch), repeating (loops), and functions, which is where programs start to
  get organised.
```
