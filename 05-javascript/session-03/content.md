---
track: React Track
course: JavaScript Fundamentals
courseShort: JS
courseNo: "05"
session: 3
title: Arrays and Objects
subtitle: Lists, records and JSON, the data every web app is made of
glyph: "JS"
version: "1.0"
objectives:
  - Create arrays, read items by index and with `at`, and search them with `includes`, `indexOf` and `find`
  - Change arrays with `push`, `pop`, `shift`, `unshift` and `splice`, copy parts with `slice`, and use the ES2023 copying methods
  - Transform data with `map`, `filter`, `reduce`, `some`, `every` and sorting, without changing the original
  - Build objects with literals, read and update properties, write methods, and use shorthand, destructuring and spread
  - Explain how `this` is decided, why it gets lost, and how arrow functions help
  - Convert between objects and JSON with `stringify` and `parse`, handle invalid JSON, and copy data with `structuredClone`
prerequisites:
  - "Session 2: control flow and functions"
  - "Node.js 22 or newer"
materials:
  - "`slides.pptx`: presentation deck"
  - "`code/examples/`: arrays, manipulation, iterating `products.json`, objects, `this`, JSON and copies, legacy patterns"
  - "`code/tasks/` and `code/solutions/`: a pure cart, product queries, saving the cart as JSON (checked with `node --test`)"
  - "`code/assignments/homework-three/`: an order report"
outline:
  - "Arrays: creation, access, manipulation (push, pop, shift, unshift, splice, slice)"
  - "Objects: properties, methods, object literals, this keyword"
  - JSON
flow:
  - "Arrays: creating, reading, searching"
  - "Changing arrays: push, pop, shift, unshift, splice; copying with slice and ES2023 methods"
  - "Array methods: map, filter, find, reduce, sort"
  - "Task: a pure cart"
  - "Objects: literals, properties, methods, destructuring, spread"
  - "The this keyword"
  - "Task: product queries"
  - "JSON, invalid data, copies"
  - "Task: save the cart; quiz and homework three"
titleNotes: |
  Open shoplite/data/products.json: six objects in an array. A cart is an array of { id, qty } objects. An order is an
  object with an array of items. Every screen in a web app is a view of arrays and objects, and React re-renders the
  page whenever they change. Today's three tasks become ShopLite's cart, search and storage in Session 4.
agendaNotes: |
  Arrays first (the list), then objects (the record), then JSON (how both travel and get saved). A theme runs through
  the whole session: change data by making a new copy, not by editing it in place, because React relies on that.
---

# Arrays and Objects

Programs work with **collections** (six products, three items in the cart) and **records** (one product, with a name, a
price and a stock count). JavaScript's two building blocks for these are **arrays** (ordered lists) and **objects**
(named properties). Combined, they describe almost any data: ShopLite's catalogue is an array of objects, and an order
is an object holding an array of objects.

**JSON** is the text format used to send that data between a server and the browser, and to save it in
`localStorage`. React apps spend most of their time turning arrays of objects into UI.

::: tip
Work from `code/examples/03-iterating/products.json` (a copy of ShopLite's real catalogue) all session. Students
recognise the products, and every method can be shown on real data: "which products are in stock?", "what's the total
stock value?".
:::

::: ar
البيانات في أي برنامج إما قوائم (arrays) أو سجلات (objects)، ومع بعض يصفان أي بيانات: كتالوج ShopLite عبارة عن array من الـ objects.
الـ JSON هو صيغة النص لنقل البيانات بين السيرفر والمتصفح وحفظها في localStorage، و React تقضي معظم وقتها في تحويل arrays من الـ objects إلى واجهة.
اشتغل طوال السيشن على ملف products.json الحقيقي لأن الطلاب يعرفون المنتجات.
:::

```slide
type: section
title: Arrays
subtitle: Ordered lists of values
```

## Arrays: creation, access, manipulation (push, pop, shift, unshift, splice, slice)

### Creating arrays

```js
const prices = [350, 1450, 900, 650];          // an array literal
const names = ["Glide M2", "KX-80", "Hub"];
const empty = [];
```

An array is an **ordered list**. It can hold any types, even mixed, but keep one kind of item per array: an array of
numbers, an array of product objects. Other ways to create one:

| Code | Result |
|---|---|
| `Array.from("EGP")` | `["E", "G", "P"]` (from anything iterable) |
| `Array.from({ length: 3 }, (_, i) => i + 1)` | `[1, 2, 3]` |
| `new Array(3).fill(0)` | `[0, 0, 0]` |
| `Array.of(7)` | `[7]` (`new Array(7)` would make 7 empty slots: avoid it) |
| `"Cairo,Giza".split(",")` | `["Cairo", "Giza"]` |

### Reading items

- Indexes start at **0**: `prices[0]` is the first item, `prices[prices.length - 1]` the last.
- `length` is the number of items.
- A missing index gives `undefined`, not an error.
- `at()` (ES2022) accepts negative numbers that count from the end: `prices.at(-1)` is the last item.
- Arrays are objects: `typeof prices` is `"object"`. Use `Array.isArray(value)` to check.

```slide
type: code
title: Creating and reading arrays
lang: js
file: arrays.js
steps:
  - caption: "An array literal: an **ordered** list. Indexes start at 0."
    code: |
      const prices = [350, 1450, 900, 650];

      prices[0];        // 350
      prices.length;    // 4
  - caption: "A missing index is **undefined**. `at(-1)` counts from the end."
    highlight: "5-6"
    code: |
      const prices = [350, 1450, 900, 650];

      prices[0];        // 350
      prices.length;    // 4
      prices[10];       // undefined
      prices.at(-1);    // 650
  - caption: "Change by index; check with **Array.isArray**."
    highlight: "7-8"
    code: |
      const prices = [350, 1450, 900, 650];

      prices[0];        // 350
      prices.length;    // 4
      prices[10];       // undefined
      prices.at(-1);    // 650
      prices[1] = 1400; // const array, but its items can change
      Array.isArray(prices);  // true (typeof says "object")
notes: |
  Run examples/01-arrays/arrays.js. Recall Session 1: const stops reassignment, not changes to the contents.
```

### Searching

| Method | Returns |
|---|---|
| `includes(value)` | `true` or `false` |
| `indexOf(value)` | The first index, or `-1` |
| `find(callback)` | The first item where the callback returns true, or `undefined` |
| `findIndex(callback)` | Its index, or `-1` |
| `findLast`, `findLastIndex` (ES2023) | The same, searching from the end |

`includes` and `indexOf` compare with `===`, so they work for numbers and strings. For objects, use `find` with a
condition: `products.find((p) => p.id === "lamp")`.

### Destructuring

Unpack items into variables by position:

```js
const [first, second, ...others] = names;
const [, secondOnly] = names;            // skip an item
```

React's `useState` returns an array that is always destructured: `const [count, setCount] = useState(0);`.

```slide
type: diagram
title: Changing the ends of an array
steps:
  - caption: "**push** adds to the end; **pop** removes from the end."
    nodes:
      - { id: a, label: "mouse", x: 3.0, y: 1.7, w: 2.0, h: 1.0, style: mist }
      - { id: b, label: "lamp", x: 5.2, y: 1.7, w: 2.0, h: 1.0, style: mist }
      - { id: c, label: "hub", x: 7.4, y: 1.7, w: 2.0, h: 1.0, style: accent }
      - { id: p, label: "push · pop", x: 10.2, y: 1.7, w: 2.0, h: 1.0, style: teal }
    edges:
      - [p, c]
  - caption: "**unshift** adds to the start; **shift** removes from the start. Every index moves."
    nodes:
      - { id: s, label: "unshift · shift", x: 0, y: 1.7, w: 2.2, h: 1.0, style: teal }
      - { id: k, label: "keyboard", x: 3.0, y: 1.7, w: 2.0, h: 1.0, style: accent }
      - { id: a, label: "mouse", x: 5.2, y: 1.7, w: 2.0, h: 1.0, style: mist }
      - { id: b, label: "lamp", x: 7.4, y: 1.7, w: 2.0, h: 1.0, style: mist }
    edges:
      - [s, k]
notes: |
  push/pop are fast. shift/unshift renumber every item, which matters only for very long arrays. All four change the
  array in place and return something: push and unshift the new length, pop and shift the removed item.
```

### Changing arrays in place

These methods **change (mutate) the original array**:

| Method | Does | Returns |
|---|---|---|
| `push(...items)` | Adds to the end | The new length |
| `pop()` | Removes the last item | The removed item |
| `unshift(...items)` | Adds to the start | The new length |
| `shift()` | Removes the first item | The removed item |
| `splice(start, deleteCount, ...items)` | Removes and/or inserts anywhere | An array of the removed items |
| `sort(compare)`, `reverse()`, `fill()` | Reorder or fill | The same array |

`splice` does everything:

```js
const items = ["mouse", "keyboard", "hub", "lamp"];
items.splice(1, 2);                  // remove 2 from index 1 → returns ["keyboard", "hub"]
items.splice(1, 0, "backpack");      // insert at 1, remove nothing
items.splice(-1, 1, "headphones");   // replace the last item
```

### `slice`: copy a part

`slice(start, end)` returns a **new array** with the items from `start` up to, but **not including**, `end`. The
original is unchanged. Negative numbers count from the end; `slice()` with no arguments copies the whole array.

```js
const all = ["mouse", "keyboard", "hub", "lamp", "backpack"];
all.slice(1, 3);     // ["keyboard", "hub"]
all.slice(-2);       // ["lamp", "backpack"]
```

```slide
type: compare
title: splice vs slice
left:
  label: Changes it
  color: danger
  title: splice(start, count, ...add)
  items:
    - "Removes and/or inserts **in place**"
    - "Returns the **removed** items"
    - "The original array is different afterwards"
right:
  label: Copies
  color: teal
  title: slice(start, end)
  items:
    - "Copies a part into a **new** array"
    - "`end` is **not** included"
    - "The original is untouched"
notes: |
  The names are one letter apart and the classic mix-up. Memory aid: sPLICE is surgery on the array; sLICE is a slice
  of bread, the loaf stays.
```

```slide
type: code
title: push, pop, shift, unshift, splice, slice
lang: js
file: manipulation.js
steps:
  - caption: "**push / pop** work on the end."
    code: |
      const cart = ["mouse", "lamp"];
      cart.push("hub");        // ["mouse", "lamp", "hub"]
      cart.pop();              // returns "hub"
  - caption: "**unshift / shift** work on the start."
    highlight: "4-5"
    code: |
      const cart = ["mouse", "lamp"];
      cart.push("hub");        // ["mouse", "lamp", "hub"]
      cart.pop();              // returns "hub"
      cart.unshift("keyboard"); // ["keyboard", "mouse", "lamp"]
      cart.shift();             // returns "keyboard"
  - caption: "**splice** edits in place; **slice** copies a part."
    highlight: "7-8"
    code: |
      const cart = ["mouse", "lamp"];
      cart.push("hub");        // ["mouse", "lamp", "hub"]
      cart.pop();              // returns "hub"
      cart.unshift("keyboard"); // ["keyboard", "mouse", "lamp"]
      cart.shift();             // returns "keyboard"

      cart.splice(1, 0, "hub"); // ["mouse", "hub", "lamp"]
      cart.slice(0, 2);         // copy: ["mouse", "hub"]
notes: |
  Run examples/02-manipulation/manipulation.js and ask students to predict each line before you run it.
```

### Copy instead of change: why it matters

Changing an array in place is fine for a local variable. It causes bugs when the array is **shared**: the cart is used
by the header count, the cart page and the checkout, and one function quietly editing it surprises the others. React
goes further: it only notices a change when it gets a **new** array, so changing state in place means the screen doesn't
update.

Ways to make a new array instead:

```js
const more = [...prices, 650];                 // add (spread)
const without = prices.filter((p) => p !== 900); // remove
const updated = prices.map((p) => (p === 900 ? 950 : p)); // replace

// ES2023: copying versions of the mutating methods
prices.toSorted((a, b) => a - b);   // sort
prices.toReversed();                // reverse
prices.toSpliced(1, 1);             // splice
prices.with(0, 950);                // set one index
```

```slide
type: cards
title: ES2023 copying methods
cards:
  - title: toSorted
    text: "A sorted copy. The original keeps its order."
    icon: "↓"
  - title: toReversed
    text: "A reversed copy."
    icon: "⇄"
  - title: toSpliced
    text: "A copy with items removed or inserted."
    icon: "−"
    color: teal
  - title: with(i, v)
    text: "A copy with one index replaced."
    icon: "="
notes: |
  Supported in every current browser and Node 20+. Together with spread, map and filter they cover every "change"
  without mutation, which is exactly what React state needs.
```

### The array methods: transform without loops

These take a **callback** (Session 2) that is called for every item, and none of them changes the original:

| Method | Callback returns | Result |
|---|---|---|
| `forEach(fn)` | Nothing | `undefined` (just runs code for each item) |
| `map(fn)` | The new item | A new array, **same length** |
| `filter(fn)` | `true` to keep | A new array with the kept items |
| `find(fn)` | `true` for a match | The first matching item |
| `some(fn)` / `every(fn)` | `true` / `false` | One boolean |
| `reduce(fn, start)` | The running total | One value |

```js
const names = products.map((p) => p.name);
const inStock = products.filter((p) => p.stock > 0);
const lamp = products.find((p) => p.id === "lamp");
const anySoldOut = products.some((p) => p.stock === 0);
const stockValue = products.reduce((total, p) => total + p.price * p.stock, 0);
```

They **chain**, because each returns a new array:

```js
products
  .filter((p) => p.was !== null)
  .map((p) => `${p.name} (was ${p.was})`)
  .join("; ");
```

In React, `map` turns an array of products into an array of product cards, and `filter` powers search.

```slide
type: diagram
title: map, filter, reduce
steps:
  - caption: "**map**: transform each item. Same number out as in."
    nodes:
      - { id: i, label: "6 products", x: 0, y: 1.8, w: 2.8, h: 1.0, style: mist }
      - { id: m, label: "map(p => p.name)", x: 4.6, y: 1.8, w: 3.0, h: 1.0, style: accent }
      - { id: o, label: "6 names", x: 9.4, y: 1.8, w: 2.8, h: 1.0, style: teal }
    edges:
      - [i, m]
      - [m, o]
  - caption: "**filter**: keep the items where the callback is true."
    nodes:
      - { id: i, label: "6 products", x: 0, y: 1.8, w: 2.8, h: 1.0, style: mist }
      - { id: m, label: "filter(p => p.stock > 0)", x: 4.6, y: 1.8, w: 3.0, h: 1.0, style: accent }
      - { id: o, label: "5 in stock", x: 9.4, y: 1.8, w: 2.8, h: 1.0, style: teal }
    edges:
      - [i, m]
      - [m, o]
  - caption: "**reduce**: combine all the items into one value."
    nodes:
      - { id: i, label: "6 products", x: 0, y: 1.8, w: 2.8, h: 1.0, style: mist }
      - { id: m, label: "reduce((t, p) => t + …, 0)", x: 4.6, y: 1.8, w: 3.0, h: 1.0, style: accent }
      - { id: o, label: "92,850 EGP", x: 9.4, y: 1.8, w: 2.8, h: 1.0, style: teal }
    edges:
      - [i, m]
      - [m, o]
notes: |
  Run examples/03-iterating/iterating.js. Write the reduce out by hand first: total starts at 0, then adds
  price × stock for each product.
```

### `reduce` step by step

```js
const total = [350, 650, 900].reduce((sum, price) => sum + price, 0);
```

| Call | `sum` | `price` | Returns |
|---|---|---|---|
| 1 | 0 (the start value) | 350 | 350 |
| 2 | 350 | 650 | 1000 |
| 3 | 1000 | 900 | 1900 |

Always pass the start value (`0`, `[]`, `{}`): without it, `reduce` on an empty array throws a `TypeError`.

### Sorting

`sort` and `toSorted` without a compare function convert items to **strings**: `[10, 9, 100].toSorted()` gives
`[10, 100, 9]`. Always pass a compare function. It returns a negative number if `a` comes first, positive if `b` comes
first, and `0` if they're equal:

```js
products.toSorted((a, b) => a.price - b.price);           // cheapest first
products.toSorted((a, b) => b.price - a.price);           // most expensive first
products.toSorted((a, b) => a.name.localeCompare(b.name)); // A–Z, correct for every language
```

### More useful tools

- `join(", ")` and `split(",")` convert between arrays and strings.
- `flat()` flattens nested arrays; `flatMap(fn)` maps then flattens.
- `[...new Set(array)]` removes duplicates.
- `Object.groupBy(products, (p) => p.category)` (ES2024) groups items into an object of arrays.

```slide
type: bullets
title: Sorting correctly
items:
  - "Default sort compares as **strings**: 10, 100, 9"
  - "Numbers: `(a, b) => a.price - b.price`"
  - "Descending: `b.price - a.price`"
  - "Text: `a.name.localeCompare(b.name)`"
  - "Use **toSorted** to keep the original order"
visual:
  code: |
    [10, 9, 100].toSorted();
    // [10, 100, 9]  ✗

    [10, 9, 100].toSorted((a, b) => a - b);
    // [9, 10, 100]  ✓
  lang: js
  file: iterating.js
notes: |
  Ask why the default gives 100 before 9: "1" comes before "9" as text, like words in a dictionary.
```

::: deprecated Mutating sorts and `slice().sort()` → `toSorted`, `toReversed`, `toSpliced`, `with`
#### What it is
`sort`, `reverse` and `splice` change the array they're called on. To sort without changing the original, code made a
copy first:

```js
var sorted = prices.slice().sort(function (a, b) { return a - b; });
var reversed = prices.reverse();      // also reverses prices!
```

#### Why it's deprecated
Forgetting the `slice()` silently changes shared data: the product list on the page reorders itself, or React state is
changed in place and the screen doesn't update. The copy-then-sort pattern works, but it's easy to forget and harder
to read.

#### What replaced it
ES2023 added copying versions: `toSorted`, `toReversed`, `toSpliced` and `with(index, value)`. They return a new array
and leave the original alone. They're supported in every current browser and Node.js 20+.

```js
const sorted = prices.toSorted((a, b) => a - b);
```

#### When you'll still see it
Everywhere in code written before 2023 (`[...arr].sort()` is a common variant), and when you really do want to sort a
local array in place, `sort` is still correct.
:::

::: ar
الـ array قائمة مرتبة، والـ index يبدأ من صفر، و at(-1) يعطي آخر عنصر، والـ index غير الموجود يعطي undefined.
push و pop يعملان على آخر الـ array، و unshift و shift على أولها، و splice تحذف وتضيف في أي مكان، وكلها تغيّر الـ array الأصلية.
الـ slice تنسخ جزءاً في array جديدة بدون تغيير الأصلية، والنهاية غير مشمولة.
map و filter و find و reduce تأخذ callback ولا تغيّر الأصل، و map تعطي نفس عدد العناصر.
الـ sort بدون compare function يقارن كنصوص، فاستخدم (a, b) => a - b، واستخدم toSorted للحفاظ على الأصل.
React لا تلاحظ التغيير إلا لو حصلت على array جديدة، لذلك انسخ ولا تعدّل في المكان.
:::

```slide
type: lab
label: Task
title: "Task: a pure cart"
goal: ShopLite's cart logic as functions that never change their input.
tasks:
  - "Open `tasks/01-cart/cart.js`"
  - "addItem: find, then map or spread"
  - "removeItem: filter; setQty: map (0 removes)"
  - "cartCount and cartSubtotal: reduce"
  - "cartLines: map to { id, qty, price, total }"
  - "`node --test` until all 9 tests pass"
starter: code/tasks/01-cart/
done:
  - "No push, splice or ++ on the input"
  - "All tests pass with frozen inputs"
notes: |
  The tests freeze the cart with Object.freeze, so any mutation throws "Cannot add property" or "Cannot assign to read
  only property". Solution in code/solutions/01-cart/. ShopLite's js/cart.js in Session 4 is this file.
```

::: task Task: A pure cart
Open `code/tasks/01-cart/cart.js`. A cart is an array of `{ id, qty }` lines. Write `addItem`, `removeItem`, `setQty`,
`cartCount`, `cartSubtotal` and `cartLines` so that each returns a **new** value and never changes the cart passed in
(the tests freeze it). Run `node --test` until the nine tests pass.
:::

::: solution
```js
export function addItem(cart, id, qty = 1) {
  const existing = cart.find((line) => line.id === id);
  if (existing) {
    return cart.map((line) => (line.id === id ? { ...line, qty: line.qty + qty } : line));
  }
  return [...cart, { id, qty }];
}

export const removeItem = (cart, id) => cart.filter((line) => line.id !== id);

export function setQty(cart, id, qty) {
  if (qty <= 0) return removeItem(cart, id);
  return cart.map((line) => (line.id === id ? { ...line, qty } : line));
}

export const cartCount = (cart) => cart.reduce((count, line) => count + line.qty, 0);

export const cartSubtotal = (cart, prices) =>
  cart.reduce((sum, line) => sum + prices[line.id] * line.qty, 0);

export const cartLines = (cart, prices) =>
  cart.map((line) => ({ ...line, price: prices[line.id], total: prices[line.id] * line.qty }));
```
:::

```slide
type: section
title: Objects
subtitle: Named properties, methods and this
```

## Objects: properties, methods, object literals, this keyword

### Object literals

An object groups related values under **names** (keys):

```js
const product = {
  id: "lamp",
  name: "Arc LED desk lamp",
  price: 650,
  inStock: true,
  specs: { Weight: "1.1 kg", Warranty: "1 year" },   // a nested object
  tags: ["desk", "led"],                              // an array as a value
};
```

Keys are strings (quotes are optional for valid names: `"Warranty period": "1 year"` needs them). Values can be anything,
including other objects, arrays and functions.

### Reading and writing properties

| Code | Does |
|---|---|
| `product.name` | Dot notation: the usual way |
| `product["price"]` | Bracket notation: for keys with spaces, or keys in a variable (`product[key]`) |
| `product.colour` | A missing property is `undefined` |
| `product.supplier?.name` | Optional chaining: `undefined` instead of a crash |
| `product.colour = "black"` | Adds or changes a property |
| `delete product.inStock` | Removes a property |
| `"colour" in product`, `Object.hasOwn(product, "colour")` | Checks whether it exists |

```slide
type: code
title: Object literals and properties
lang: js
file: objects.js
steps:
  - caption: "An object literal: **key: value** pairs, any value type."
    code: |
      const product = {
        id: "lamp",
        price: 650,
        specs: { Warranty: "1 year" },
      };
  - caption: "Read with a **dot**, or **brackets** when the key is in a variable."
    highlight: "7-9"
    code: |
      const product = {
        id: "lamp",
        price: 650,
        specs: { Warranty: "1 year" },
      };

      product.price;            // 650
      const key = "id";
      product[key];             // "lamp"
  - caption: "**Add**, **change** and **delete** properties; `?.` for missing ones."
    highlight: "10-13"
    code: |
      const product = {
        id: "lamp",
        price: 650,
        specs: { Warranty: "1 year" },
      };

      product.price;            // 650
      const key = "id";
      product[key];             // "lamp"
      product.colour = "black"; // add
      product.price = 600;      // change
      delete product.specs;     // remove
      product.supplier?.name;   // undefined, no crash
notes: |
  Run examples/04-objects/objects.js. Point out that const doesn't stop any of these changes.
```

### Methods

A **method** is a function stored as a property. Use the method shorthand:

```js
const cart = {
  items: [],
  add(id) {
    this.items.push(id);
    return this.items.length;
  },
};
cart.add("mouse");     // 1
```

Built-in methods work the same way: `"text".toUpperCase()`, `prices.push(1)`, `Math.max(1, 2)`.

### Shorthand, computed keys, destructuring and spread

```js
const name = "Glide M2", price = 350, field = "stock";

const mouse = { name, price, [field]: 42 };     // shorthand properties and a computed key
const { name: productName, rating = "none" } = mouse;   // destructuring: rename and default
const updated = { ...mouse, price: 320 };       // spread: a copy with one change
```

- **Shorthand**: `{ name }` means `{ name: name }`.
- **Computed key**: `[field]` uses the variable's value as the key.
- **Destructuring** pulls properties into variables by name (Session 2 used it in parameters: `({ name, governorate })`).
- **Spread** copies properties into a new object; later properties win. This is how React state is updated.

### Looping over an object

```js
for (const [key, value] of Object.entries(product.specs)) {
  console.log(`${key}: ${value}`);
}
Object.keys(product);      // ["id", "name", ...]
Object.values(product);    // ["lamp", "Arc LED desk lamp", ...]
Object.fromEntries([["mouse", 350], ["lamp", 650]]);   // { mouse: 350, lamp: 650 }
```

`Object.entries` and `Object.fromEntries` turn an object into an array and back, so every array method works on objects
too.

```slide
type: cards
title: Modern object syntax
cards:
  - title: Shorthand
    text: "{ name, price } means { name: name, price: price }."
    icon: "≡"
  - title: Destructuring
    text: "const { name, price = 0 } = product;"
    icon: "⇲"
    color: teal
  - title: Spread
    text: "{ ...product, price: 320 }: a copy with one change."
    icon: "…"
  - title: entries
    text: "Object.entries(obj) → [key, value] pairs for for...of."
    icon: "[]"
notes: |
  All four appear in every React file: props are destructured, state is updated with spread, and entries are used to
  render lists from objects.
```

### Objects are references

```js
{ a: 1 } === { a: 1 };   // false: two different objects
const same = mouse;
same.price = 0;          // mouse.price is now 0 too: one object, two names
```

Variables hold a **reference** to an object, not a copy. Comparing objects compares references, and assigning one
doesn't copy it. Copy with spread (`{ ...obj }`, one level deep) or `structuredClone(obj)` (every level).

`Object.freeze(obj)` stops changes to the object's own properties (one level). In strict code (modules, classes), a
change to a frozen object throws a `TypeError`; the tasks use this to check your functions don't mutate.

### The `this` keyword

Inside a method, `this` is **the object the method was called on**: the object before the dot.

```js
const order = {
  id: "SL-101",
  items: [{ price: 350, qty: 2 }, { price: 650, qty: 1 }],
  total() {
    let sum = 0;
    for (const item of this.items) sum += item.price * item.qty;
    return sum;
  },
  describe() {
    return `${this.id}: ${this.total()} EGP`;
  },
};
order.describe();   // "SL-101: 1350 EGP"
```

The key rule: **`this` is decided by how a function is called, not where it is written.**

| Call | `this` is |
|---|---|
| `order.describe()` | `order` |
| `const d = order.describe; d();` | `undefined` in strict code (modules, classes): "lost `this`" |
| `order.describe.bind(order)` | Always `order` (a new function with `this` fixed) |
| An arrow function | Not its own: it uses the `this` of the code around it |
| A DOM event listener with `function` | The element (Session 4) |

```slide
type: code
title: The this keyword
lang: js
file: this.js
steps:
  - caption: "In a method, **this** is the object before the dot."
    code: |
      const order = {
        id: "SL-101",
        describe() {
          return `Order ${this.id}`;
        },
      };
      order.describe();          // "Order SL-101"
  - caption: "Call it without the object and **this** is lost."
    highlight: "8-9"
    code: |
      const order = {
        id: "SL-101",
        describe() {
          return `Order ${this.id}`;
        },
      };
      order.describe();          // "Order SL-101"
      const d = order.describe;
      d();                       // TypeError: this is undefined
  - caption: "**bind** makes a copy with this fixed to the object."
    highlight: "10-11"
    code: |
      const order = {
        id: "SL-101",
        describe() {
          return `Order ${this.id}`;
        },
      };
      order.describe();          // "Order SL-101"
      const d = order.describe;
      d();                       // TypeError: this is undefined
      const fixed = order.describe.bind(order);
      fixed();                   // "Order SL-101"
notes: |
  Run examples/05-this/this.js. Losing this happens whenever a method is passed as a callback: setTimeout(order.describe)
  or addEventListener("click", order.describe).
```

### Arrow functions and `this`

Arrow functions don't have their own `this`. That's exactly what you want for a **callback inside a method**:

```js
const timerOrder = {
  id: "SL-102",
  labels() {
    return [1, 2].map((n) => `${this.id}-${n}`);    // ✓ the arrow uses labels()'s this
  },
};
```

And exactly what you don't want for the **method itself**:

```js
const wrong = {
  id: "SL-103",
  getId: () => this.id,      // ✗ the arrow uses the module's this (undefined)
};
```

Rule of thumb: method shorthand for methods; arrow functions for callbacks inside them. React function components
don't use `this` at all; older class components did (Course 9 shows both).

```slide
type: compare
title: Arrow functions and this
left:
  label: Good
  color: teal
  title: Arrow as a callback
  items:
    - "`arr.map((n) => this.id + n)` in a method"
    - "The arrow reuses the method's **this**"
    - "No `self = this` or `bind` needed"
right:
  label: Bug
  color: danger
  title: Arrow as a method
  items:
    - "`getId: () => this.id`"
    - "No own **this**: it's the module's (undefined)"
    - "Use method shorthand: `getId() { ... }`"
notes: |
  Show the broken() method in this.js: a normal function as a callback gets undefined, the arrow version works.
```

::: deprecated `var self = this` and `.bind(this)` in callbacks → arrow functions
#### What it is
Before arrow functions, a normal callback inside a method had its own `this` (usually `undefined` or `window`), so code
saved `this` in a variable, or bound the callback:

```js
var order = {
  id: "SL-1",
  lines: function () {
    var self = this;
    return [1, 2].map(function (n) { return self.id + "-" + n; });
  },
  lines2: function () {
    return [1, 2].map(function (n) { return this.id + "-" + n; }.bind(this));
  },
};
```

#### Why it's deprecated
It's boilerplate that exists only to work around how `this` behaves in normal functions, and forgetting it causes a
silent bug (`undefined-1`) or a crash. Names like `self`, `that` and `_this` all mean the same thing, which makes old
code harder to read.

#### What replaced it
Arrow functions (ES2015), which use the surrounding `this`. `bind` is still useful when you pass a method somewhere as a
callback (`setTimeout(order.describe.bind(order), 1000)`), but an arrow often reads better there too:
`setTimeout(() => order.describe(), 1000)`.

```js
lines() {
  return [1, 2].map((n) => `${this.id}-${n}`);
}
```

#### When you'll still see it
jQuery-era code, older libraries, and React class components, which bound their handlers in the constructor
(`this.handleClick = this.handleClick.bind(this)`). Function components with hooks removed the need.
:::

::: ar
الـ object يجمع قيم مرتبطة تحت أسماء (keys)، وتقرأ بالنقطة أو بالأقواس [] لو الاسم في متغير، والخاصية غير الموجودة تعطي undefined.
الـ method هي function محفوظة كخاصية، و this داخلها هي الـ object الموجود قبل النقطة عند الاستدعاء.
القاعدة: this تتحدد بطريقة الاستدعاء وليس بمكان الكتابة، لذلك تضيع لو مررت الـ method كـ callback، و bind تثبّتها.
الـ arrow function ليس لها this خاصة، فهي ممتازة كـ callback داخل method وخطأ كـ method نفسها.
الـ shorthand والـ destructuring والـ spread و Object.entries موجودة في كل ملف React.
الـ objects تُخزن كمرجع: المقارنة تقارن المرجع، والإسناد لا ينسخ.
:::

```slide
type: lab
label: Task
title: "Task: product queries"
goal: Search, filter and sort ShopLite's real catalogue.
tasks:
  - "Open `tasks/02-product-queries/products.js`"
  - "inStock and byCategory (\"All\" returns everything)"
  - "search: trimmed, case-insensitive, name or short"
  - "sortProducts with toSorted; onSale with % off"
  - "categories with new Set; priceLookup with fromEntries"
  - "`node --test` until all 7 tests pass"
starter: code/tasks/02-product-queries/
done:
  - "The input array is never sorted in place"
  - "All tests pass"
notes: |
  The products array is frozen, so sort() throws: students must use toSorted. Solution in
  code/solutions/02-product-queries/. ShopLite's search box, category filter and sort menu use these in Session 4.
```

::: task Task: Product queries
Open `code/tasks/02-product-queries/products.js`, which reads ShopLite's real `products.json`. Write `inStock`,
`byCategory`, `search` (trimmed, case-insensitive, matching the name or the short description), `sortProducts`
(`"price-asc"`, `"price-desc"`, `"name"`), `onSale` (`{ id, percentOff }`), `categories` (unique, in order) and
`priceLookup` (`{ mouse: 350, ... }`). Run `node --test` until the seven tests pass.
:::

::: solution
```js
export const inStock = (products) => products.filter((p) => p.stock > 0);

export const byCategory = (products, category) =>
  category === "All" ? products : products.filter((p) => p.category === category);

export function search(products, query) {
  const q = query.trim().toLowerCase();
  if (q === "") return products;
  return products.filter((p) => p.name.toLowerCase().includes(q) || p.short.toLowerCase().includes(q));
}

export function sortProducts(products, order) {
  switch (order) {
    case "price-asc":  return products.toSorted((a, b) => a.price - b.price);
    case "price-desc": return products.toSorted((a, b) => b.price - a.price);
    case "name":       return products.toSorted((a, b) => a.name.localeCompare(b.name));
    default:           return products;
  }
}

export const onSale = (products) =>
  products
    .filter((p) => p.was !== null && p.was > p.price)
    .map((p) => ({ id: p.id, percentOff: Math.round(((p.was - p.price) / p.was) * 100) }));

export const categories = (products) => [...new Set(products.map((p) => p.category))];

export const priceLookup = (products) => Object.fromEntries(products.map((p) => [p.id, p.price]));
```
:::

```slide
type: section
title: JSON
subtitle: Data as text, for servers and storage
```

## JSON

**JSON** (JavaScript Object Notation) is a **text format** for data. It looks like JavaScript object and array literals,
and it's the standard way to send data between a server and a browser (APIs, Course 7), to store settings and catalogues
(`products.json`, `package.json`), and to save data in `localStorage`.

### JSON's rules

JSON is stricter than JavaScript:

| JSON allows | JSON does not allow |
|---|---|
| Objects, arrays, strings, numbers, `true`, `false`, `null` | `undefined`, functions, `NaN`, `Infinity`, dates, comments |
| Strings in **double quotes** only | Single quotes, backticks |
| Keys in double quotes | Unquoted keys |
| | A trailing comma after the last item |

```json
{
  "id": "mouse",
  "price": 350,
  "was": null,
  "tags": ["wireless", "quiet"]
}
```

### `JSON.stringify` and `JSON.parse`

```js
const text = JSON.stringify(cart);            // object → text
const pretty = JSON.stringify(cart, null, 2); // indented with 2 spaces
const back = JSON.parse(text);                // text → object
```

- `stringify` drops properties whose value is `undefined` or a function, turns `NaN` into `null` and dates into ISO
  strings. After `parse`, a date is just a string.
- `parse` **throws a `SyntaxError`** on invalid text. Data from outside the program (a server, storage, a file, a user)
  can always be invalid, so wrap `parse` in `try/catch`.

```slide
type: code
title: stringify and parse
lang: js
file: json.js
steps:
  - caption: "**stringify**: object → text. Add `null, 2` to indent it."
    code: |
      const cart = [{ id: "mouse", qty: 2 }];
      const text = JSON.stringify(cart);
      // '[{"id":"mouse","qty":2}]'
  - caption: "**parse**: text → a brand-new object."
    highlight: "4-5"
    code: |
      const cart = [{ id: "mouse", qty: 2 }];
      const text = JSON.stringify(cart);
      // '[{"id":"mouse","qty":2}]'
      const back = JSON.parse(text);
      back[0].qty;     // 2
  - caption: "Invalid text **throws**: always catch it for outside data."
    highlight: "7-11"
    code: |
      const cart = [{ id: "mouse", qty: 2 }];
      const text = JSON.stringify(cart);
      // '[{"id":"mouse","qty":2}]'
      const back = JSON.parse(text);
      back[0].qty;     // 2

      try {
        JSON.parse("{qty: 2}");    // unquoted key
      } catch (error) {
        console.log(error.name);   // SyntaxError
      }
notes: |
  Run examples/06-json/json.js and look at the five test inputs: only the first is valid JSON.
```

### `try...catch`

```js
try {
  data = JSON.parse(text);   // code that might throw
} catch (error) {
  data = [];                 // runs only if it threw
}
```

If anything inside `try` throws, the rest of `try` is skipped and `catch` runs with the error object (`error.name`,
`error.message`). If you don't need the error, write `catch { ... }` with no variable. Course 7 covers errors in depth.

### Saving data in the browser

`localStorage` stores **strings only**, so objects go in as JSON and come back with `parse`:

```js
localStorage.setItem("cart", JSON.stringify(cart));
const saved = JSON.parse(localStorage.getItem("cart") ?? "[]");
```

A user can clear or edit storage, and an older version of your site may have saved a different shape, so check what you
load: that's Task 03.

### Loading JSON

- In **Node.js**: read the file and parse it: `JSON.parse(readFileSync("products.json", "utf8"))`.
- In the **browser**: `fetch("data/products.json")` and then `response.json()`. Fetch is asynchronous (it waits for the
  network); Session 4 uses it with `await`, and Course 7 explains promises and `async/await` properly.

```slide
type: bullets
title: JSON in practice
items:
  - "Double quotes, no trailing commas, no comments"
  - "No undefined, functions or dates (dates become strings)"
  - "**parse** throws on bad text: use try/catch"
  - "localStorage stores strings: stringify to save, parse to load"
  - "Browser: fetch(url) then response.json()"
visual:
  code: |
    function loadCart() {
      try {
        const t = localStorage
          .getItem("cart");
        return JSON.parse(t ?? "[]");
      } catch {
        return [];
      }
    }
  lang: js
  file: storage.js
notes: |
  Open DevTools → Application → Local Storage on any site and show the JSON strings stored there.
```

### Copying objects: shallow vs deep

| Copy | Nested objects | Use |
|---|---|---|
| `{ ...obj }`, `[...arr]` | **Shared** (shallow: one level) | Updating the top level |
| `structuredClone(obj)` | **Copied** (deep: every level) | A full independent copy; keeps dates, `Map`, `Set` |

```js
const original = { id: "SL-1", items: [{ id: "mouse", qty: 1 }] };
const shallow = { ...original };
shallow.items[0].qty = 9;          // original.items[0].qty is 9 too!

const deep = structuredClone(original);
deep.items[0].qty = 5;             // original is unchanged
```

In React you rarely need a deep copy: you copy only the levels you change
(`{ ...order, items: order.items.map(...) }`), which is what Task 01 does.

```slide
type: compare
title: Shallow vs deep copies
left:
  label: Shallow
  color: accent
  title: "{ ...obj } and [...arr]"
  items:
    - "Copies the **top level** only"
    - "Nested objects are still **shared**"
    - "Fast; the usual tool in React"
right:
  label: Deep
  color: teal
  title: structuredClone(obj)
  items:
    - "Copies **every level**"
    - "Keeps dates, Map and Set"
    - "Can't copy functions or DOM nodes"
notes: |
  Show the last two lines of json.js: the shallow copy changes the original's nested qty to 9.
```

::: deprecated `JSON.parse(JSON.stringify(obj))` deep copies → `structuredClone`
#### What it is
For years the shortest way to deep-copy an object was to turn it into JSON text and back:

```js
var copy = JSON.parse(JSON.stringify(original));
```

#### Why it's deprecated
It only works for data that survives JSON: dates become strings, `undefined` properties disappear, `NaN` and `Infinity`
become `null`, `Map`, `Set` and class instances become plain objects or `{}`, and an object that refers to itself
throws. It's also slower for large objects.

#### What replaced it
`structuredClone(value)`, built into every current browser and Node.js 17+. It copies dates, `Map`, `Set`, typed arrays
and circular references correctly. It still can't copy functions or DOM nodes (it throws), which is a sensible limit
for data.

```js
const copy = structuredClone(original);
```

#### When you'll still see it
In older code and answers online, and when you actually want JSON's behaviour (for example, checking what an object will
look like after being saved). Libraries such as Lodash (`_.cloneDeep`) were the other common option.
:::

::: ar
الـ JSON صيغة نص للبيانات تشبه الـ objects والـ arrays، وهي الطريقة القياسية لنقل البيانات بين السيرفر والمتصفح وحفظها في localStorage.
قواعدها أشد: علامات تنصيص مزدوجة فقط، ولا فاصلة زائدة، ولا تعليقات، ولا undefined أو functions أو تواريخ.
JSON.stringify تحوّل الـ object لنص، و JSON.parse تحوّل النص لـ object جديد وترمي SyntaxError لو النص غير صالح، فاستخدم try/catch مع أي بيانات من الخارج.
الـ localStorage تخزن نصوص فقط، لذلك نحفظ بـ stringify ونقرأ بـ parse ونتحقق من البيانات.
الـ spread ينسخ مستوى واحد فقط، و structuredClone تنسخ كل المستويات وتحافظ على التواريخ.
:::

```slide
type: lab
label: Task
title: "Task: save and load the cart"
goal: A loadCart that never crashes, whatever is in storage.
tasks:
  - "Open `tasks/03-json/storage.js`"
  - "saveCart: JSON.stringify"
  - "loadCart: null, \"\" or bad JSON → []"
  - "Not an array → []"
  - "Keep lines with a string id and a whole qty > 0"
  - "Return only { id, qty }; `node --test`"
starter: code/tasks/03-json/
done:
  - "JSON.parse is inside try/catch"
  - "All 5 tests pass"
notes: |
  Number.isInteger catches "3" (a string) and 1.5. Solution in code/solutions/03-json/. ShopLite's js/storage.js in
  Session 4 is this file plus localStorage.
```

::: task Task: Save and load the cart
Open `code/tasks/03-json/storage.js`. Write `saveCart(cart)`, which returns JSON text, and a defensive `loadCart(text)`:
missing or invalid text, or anything that isn't an array, gives `[]`; lines without a non-empty string `id` and a
whole-number `qty` above 0 are dropped; only `{ id, qty }` is kept. Run `node --test` until the five tests pass.
:::

::: solution
```js
export const saveCart = (cart) => JSON.stringify(cart);

const isValidLine = (line) =>
  line !== null &&
  typeof line === "object" &&
  typeof line.id === "string" &&
  line.id !== "" &&
  Number.isInteger(line.qty) &&
  line.qty > 0;

export function loadCart(text) {
  if (!text) return [];
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    return [];
  }
  if (!Array.isArray(data)) return [];
  return data.filter(isValidLine).map(({ id, qty }) => ({ id, qty }));
}
```
:::

## Homework Three

Students write an order report for ShopLite's admin in `code/assignments/homework-three/report.js`, from `orders.json`
(five orders) and the real `products.json`. Six unit tests check six functions:

- `orderTotal(order, prices)`: the items total of one order.
- `activeOrders(orders)`: everything except cancelled orders.
- `revenue(orders, prices)`: the total of delivered orders.
- `bestSellers(orders)`: `[{ id, units }]`, most units first, ties by id.
- `ordersByCustomer(orders)`: active orders per customer, as an object.
- `report(orders, products)`: a JSON summary with the order counts, revenue, the best seller's name and the names of
  out-of-stock products that were ordered.

`node run.js` prints the report. The rubric (15 points) rewards array methods used where they fit, functions that reuse
each other, and never changing the inputs.

```slide
type: lab
label: Homework
title: "Homework three: an order report"
goal: Turn orders.json and products.json into a summary for the admin.
tasks:
  - "orderTotal, activeOrders, revenue"
  - "bestSellers: count units, sort, break ties by id"
  - "ordersByCustomer: an object of counts"
  - "report: JSON text with names, not ids"
  - "`node --test` (6 tests), then `node run.js`"
starter: code/assignments/homework-three/
done:
  - "All tests pass"
  - "Functions reuse each other"
notes: |
  Rubric in the README. The counting pattern counts[key] = (counts[key] ?? 0) + 1 is used twice; show it once on the
  board if many students are stuck.
```

::: ar
الواجب: تقرير طلبات لأدمن ShopLite من orders.json و products.json، بست functions وستة اختبارات.
استخدم map و filter و reduce، وخلي الـ functions تستخدم بعضها، ولا تغيّر المدخلات. التقييم من 15 درجة في الـ README.
:::

::: mistakes
- Off-by-one indexes: `arr[arr.length]` instead of `arr[arr.length - 1]` (or `arr.at(-1)`).
- Mixing up `splice` (changes the array) and `slice` (copies).
- Using `push` or `splice` on data that's shared, or on React state.
- Sorting numbers without a compare function.
- Using `sort` when the original order must be kept: use `toSorted`.
- `map` without `return` in a braced callback, giving an array of `undefined`.
- Using `map` just to loop (use `for...of` or `forEach`), or `forEach` when you need the result (use `map`).
- `reduce` without a start value.
- `includes` or `indexOf` to find an object: use `find` with a condition.
- Comparing objects or arrays with `===` and expecting their contents to be compared.
- Thinking `{ ...obj }` copies nested objects.
- Using an arrow function as a method and getting `undefined` for `this`.
- Passing a method as a callback and losing `this`.
- `JSON.parse` on outside data without `try/catch`.
- Writing JSON by hand with single quotes or a trailing comma.
:::

::: discussion
1. Why does React need a new array or object to notice a change? What would go wrong if it compared contents instead?
2. When is it fine to use `push` or `sort` in place?
3. `for...of`, `forEach` or `map`: how do you decide?
4. ShopLite stores the cart as `[{ id, qty }]`, not as full product objects. Why is that better? What would go wrong if
   prices were saved in the cart?
5. What should ShopLite do if the saved cart contains a product that no longer exists?
6. Why does JSON not allow comments, and where do you see JSON-like files that do (`tsconfig.json`, VS Code settings)?
:::

::: quiz
1. What does `prices[prices.length]` return, and how do you get the last item?
2. Which four methods add or remove at the ends of an array, and what does each return?
3. What are the three arguments of `splice`?
4. What's the difference between `splice` and `slice`?
5. Name the four ES2023 copying methods.
6. What does `map` return, and how is it different from `forEach`?
7. What does `[10, 9, 100].toSorted()` return, and why?
8. Why should you always give `reduce` a start value?
9. When do you use bracket notation instead of dot notation?
10. What do shorthand properties and destructuring do?
11. Does `{ ...order }` copy `order.items`? How do you copy everything?
12. What decides the value of `this`?
13. Why shouldn't you write a method as an arrow function?
14. Name three things JSON doesn't allow that JavaScript does.
15. What does `JSON.parse` do with invalid text, and how do you handle it?
16. Why does saving to `localStorage` need JSON?
:::

::: answers
1. `undefined` (the last index is `length - 1`). Use `prices[prices.length - 1]` or `prices.at(-1)`.
2. `push` (end, returns the new length), `pop` (end, returns the removed item), `unshift` (start, returns the new length), `shift` (start, returns the removed item).
3. The start index, how many items to delete, and the items to insert.
4. `splice` changes the array in place and returns the removed items; `slice` returns a copy of a part and leaves the original unchanged (the end index isn't included).
5. `toSorted`, `toReversed`, `toSpliced` and `with`.
6. A new array of the same length with each callback result. `forEach` returns `undefined` and is only for running code.
7. `[10, 100, 9]`: without a compare function, items are compared as strings.
8. Without it, the first item is used as the start, and an empty array throws a `TypeError`.
9. When the key is in a variable (`product[key]`) or isn't a valid name (has spaces or dashes).
10. Shorthand writes `{ name }` for `{ name: name }`; destructuring pulls properties into variables (`const { name } = product`).
11. No, `items` is shared (a shallow copy). Use `structuredClone(order)`, or copy the nested level too: `{ ...order, items: [...order.items] }`.
12. How the function is called: in `obj.method()`, `this` is `obj`. Arrow functions take `this` from the surrounding code.
13. Arrow functions don't have their own `this`, so `this` wouldn't be the object.
14. Any three of: comments, single quotes, trailing commas, unquoted keys, `undefined`, functions, `NaN`, dates.
15. It throws a `SyntaxError`; wrap it in `try/catch` and use a safe default.
16. `localStorage` stores only strings, so objects must be converted with `JSON.stringify` and read back with `JSON.parse`.
:::

```slide
type: quiz
question: "const items = [\"mouse\", \"keyboard\", \"hub\", \"lamp\"];  const r = items.splice(1, 2);  What are r and items?"
options:
  - "r = [\"keyboard\", \"hub\"]; items = [\"mouse\", \"lamp\"]"
  - "r = [\"keyboard\"]; items unchanged"
  - "r = [\"mouse\", \"lamp\"]; items unchanged"
  - "r = 2; items = [\"mouse\", \"lamp\"]"
answer: 0
explain: "splice removes 2 items from index 1 in place and returns the removed items."
```

```slide
type: quiz
question: "What does this give?  [350, 650].map((p) => { p * 2; });"
options:
  - "[700, 1300]"
  - "[350, 650]"
  - "[undefined, undefined]"
  - "1300"
answer: 2
explain: "With braces the callback needs return. Nothing is returned, so every item is undefined."
```

```slide
type: quiz
question: "const a = { items: [1] };  const b = { ...a };  b.items.push(2);  What is a.items?"
options:
  - "[1]"
  - "[1, 2]"
  - "[2]"
  - "undefined"
answer: 1
explain: "Spread is a shallow copy: a.items and b.items are the same array."
```

```slide
type: quiz
question: "Which is valid JSON?"
options:
  - "{ id: \"mouse\" }"
  - "{ 'id': 'mouse' }"
  - "{ \"id\": \"mouse\", }"
  - "{ \"id\": \"mouse\", \"was\": null }"
answer: 3
explain: "JSON needs double-quoted keys and strings and no trailing comma. null is allowed."
```

```slide
type: recap
items:
  - "Arrays: index from 0, at(-1), includes, find"
  - "push, pop, shift, unshift, splice change it; slice copies"
  - "map, filter, find, reduce; toSorted with a compare function"
  - "Objects: literals, dot and brackets, methods, destructuring, spread"
  - "this = the object before the dot; arrows don't have their own"
  - "JSON: stringify, parse in try/catch, structuredClone for deep copies"
notes: |
  Next session: the DOM and events. Everything from the last three sessions comes together to make ShopLite work.
```
