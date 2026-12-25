---
track: React Track
course: JavaScript Fundamentals
courseShort: JS
courseNo: "05"
session: 4
title: DOM Manipulation and Events
subtitle: Reading and changing the page, and responding to the user
glyph: "JS"
version: "1.0"
objectives:
  - Explain what the DOM is, how the browser builds it from HTML, and how to move around the tree
  - Select elements with `getElementById`, `querySelector` and `querySelectorAll`, and know what each returns
  - Change content safely with `textContent`, and explain when `innerHTML` is acceptable and why it can cause XSS
  - Change attributes, classes, `dataset`, styles and form state
  - Create, insert, move and remove elements, using `createElement` and `<template>`
  - Handle click, mouse, keyboard, input, change, focus and submit events with `addEventListener`
  - Explain bubbling, use event delegation, and remove listeners
  - Connect the earlier sessions' functions to the page to build ShopLite milestone 3
prerequisites:
  - "Sessions 1–3: values, control flow, functions, arrays, objects and JSON"
  - "ShopLite milestone 2 and a modern browser with DevTools"
materials:
  - "`slides.pptx`: presentation deck"
  - "`code/examples/`: the DOM tree, selecting, changing content, creating elements, events, listeners, legacy patterns"
  - "`code/tasks/` and `code/solutions/`: select and change, build a list, events (each page checks itself in the browser)"
  - "`code/lab-shoplite/`: the in-class lab (ShopLite milestone 3)"
  - "`code/assignments/homework-four/`: favourites with localStorage"
outline:
  - Introduction to the DOM
  - "Selecting elements (getElementById, querySelector, querySelectorAll)"
  - "Modifying content (innerHTML, textContent)"
  - Creating elements
  - "Event handling (click, mouseover, keydown, etc.)"
  - Event listeners
flow:
  - "The DOM: the tree, nodes, DevTools"
  - "Selecting elements"
  - "Changing content, attributes, classes and styles"
  - "Task: select and change"
  - "Creating, inserting and removing elements; templates"
  - "Task: build a list"
  - "Events: click, mouse, keyboard, input, change, submit"
  - "Listeners: bubbling, delegation, removing, custom events"
  - "Task: events"
  - "Lab: ShopLite milestone 3; quiz and homework four"
titleNotes: |
  This is the session where JavaScript meets the page. Everything from the last three sessions (functions, the cart
  array, JSON) has been running in the terminal. Today it drives ShopLite: the header count, Add to cart, live search
  and the checkout summary. Show the finished milestone 3 first (shoplite/, npm start) so students see the goal.
agendaNotes: |
  Two halves. First the DOM: find elements, change them, build new ones. Then events: respond to clicks, typing and
  forms. The lab at the end wires the earlier tasks' functions into ShopLite.
---

# DOM Manipulation and Events

When the browser loads a page, it turns the HTML into a tree of objects called the **DOM** (Document Object Model).
JavaScript can read that tree, change it, add to it and remove from it, and the page on screen updates straight away.
It can also listen for **events** (a click, a key press, a form being sent) and run code in response.

These two ideas are all a front-end needs to become interactive. React does exactly the same job for you: it builds
and updates the DOM from your components and attaches the event listeners. Knowing the DOM underneath is what makes
React's behaviour make sense, and what you'll fall back on when you need something React doesn't do.

::: tip
Keep DevTools open all session. The **Elements** panel *is* the DOM: students can watch elements appear and attributes
change as their code runs. Click an element there, then type `$0` in the console to get it as a JavaScript object.
:::

::: ar
عندما يحمّل المتصفح الصفحة يحوّل الـ HTML إلى شجرة من الـ objects اسمها الـ DOM، والـ JavaScript تقدر تقرأها وتغيّرها وتضيف إليها وتحذف منها، والصفحة تتحدث فوراً.
وتقدر أيضاً تستمع للـ events مثل النقر والكتابة وإرسال النموذج وتنفّذ كوداً عند حدوثها.
React تقوم بنفس الشغل نيابة عنك، لذلك فهم الـ DOM يجعل سلوك React مفهوماً.
خلي الـ DevTools مفتوحة طوال السيشن: لوحة Elements هي الـ DOM نفسه.
:::

```slide
type: section
title: The DOM
subtitle: The page as a tree of objects
```

## Introduction to the DOM

### From HTML to a tree

The browser reads the HTML once and builds the DOM: a **tree** where every element is an object (a **node**) with
properties and methods. The HTML file never changes; the DOM is the live, in-memory version of the page.

```html
<article class="card" id="lamp">
  <h2>Arc LED desk lamp</h2>
  <p class="price">650 EGP</p>
  <button type="button">Add to cart</button>
</article>
```

- `document` is the root object: the entry point to everything (`document.title`, `document.body`).
- Each tag becomes an **element node**; the text inside becomes a **text node**. Whitespace between tags also becomes
  text nodes, which is why `childNodes` contains more than you expect.
- Elements have a **parent**, **children** and **siblings**.

```slide
type: diagram
title: The DOM tree
steps:
  - caption: "**document** is the root; **html** contains **head** and **body**."
    nodes:
      - { id: d, label: "document", x: 5.0, y: 0, w: 2.2, h: 0.8, style: accent }
      - { id: h, label: "html", x: 5.0, y: 1.2, w: 2.2, h: 0.8, style: mist }
      - { id: he, label: "head", x: 2.2, y: 2.4, w: 2.2, h: 0.8, style: mist }
      - { id: b, label: "body", x: 7.8, y: 2.4, w: 2.2, h: 0.8, style: mist }
    edges:
      - [d, h]
      - [h, he]
      - [h, b]
  - caption: "Every element is a node with a **parent**, **children** and **siblings**."
    nodes:
      - { id: d, label: "document", x: 5.0, y: 0, w: 2.2, h: 0.8, style: accent }
      - { id: h, label: "html", x: 5.0, y: 1.2, w: 2.2, h: 0.8, style: mist }
      - { id: he, label: "head", x: 2.2, y: 2.4, w: 2.2, h: 0.8, style: mist }
      - { id: b, label: "body", x: 7.8, y: 2.4, w: 2.2, h: 0.8, style: mist }
      - { id: a, label: "article#lamp", x: 7.8, y: 3.6, w: 2.2, h: 0.8, style: teal }
      - { id: t, label: "h2 · p · button", x: 10.3, y: 3.6, w: 2.0, h: 0.8, style: teal }
    edges:
      - [d, h]
      - [h, he]
      - [h, b]
      - [b, a]
      - [a, t]
notes: |
  Open examples/01-the-dom and compare the Elements panel with View Source. Then change the heading in the console:
  the page changes, View Source doesn't.
```

### Moving around the tree

| Property | Gives |
|---|---|
| `parentElement` | The parent element |
| `children` | Child **elements** (an HTMLCollection) |
| `firstElementChild`, `lastElementChild` | The first or last child element |
| `nextElementSibling`, `previousElementSibling` | The element after or before |
| `closest(selector)` | The nearest ancestor (or itself) matching a selector |
| `childNodes`, `firstChild` | Every node, including text and comments (rarely what you want) |

`closest` is the one you'll use most: from a clicked button, `button.closest("tr")` finds its table row.

### The DOM, the browser and Node.js

The DOM belongs to the **browser**: `document` and `window` don't exist in Node.js. That's why Sessions 1–3 ran in the
terminal and today's code runs in a page. The logic (the cart, product queries) stays in pure functions that work in
both; only the code that touches the page needs a browser.

Scripts that use the DOM must run **after** the elements exist: use `defer` or `type="module"` (Session 1), both of
which wait for the HTML to be parsed.

```slide
type: cards
title: Where the DOM fits
cards:
  - title: HTML
    text: "Text in a file. Read once by the browser."
    icon: "<>"
  - title: DOM
    text: "The live tree of objects. JavaScript changes it."
    icon: "⌘"
    color: teal
  - title: Screen
    text: "What you see. Updates when the DOM changes."
    icon: "▭"
  - title: React
    text: "Builds and updates the DOM from your components."
    icon: "R"
notes: |
  Ask what happens to DOM changes on reload: they're gone, because the browser rebuilds the DOM from the HTML file.
  That's why ShopLite saves the cart in localStorage.
```

::: ar
الـ DOM شجرة من الـ objects يبنيها المتصفح من الـ HTML، وكل tag يصبح element node والنص يصبح text node، وملف الـ HTML نفسه لا يتغير.
document هو الجذر، ولكل element أب وأبناء وإخوة، و closest تجد أقرب أب يطابق selector وهي الأكثر استخداماً.
الـ DOM موجود في المتصفح فقط وليس في Node.js، لذلك نفصل الـ logic في pure functions ونترك كود الصفحة للمتصفح.
السكربت لازم يشتغل بعد وجود العناصر: استخدم defer أو type="module".
:::

```slide
type: section
title: Selecting Elements
subtitle: Finding the nodes you want to change
```

## Selecting elements (getElementById, querySelector, querySelectorAll)

Before you can change an element, you need a reference to it.

### `getElementById`

```js
const list = document.getElementById("products");   // no # here
```

Returns the one element with that `id`, or `null` if there isn't one. It's the fastest lookup, and ids are unique, so
it's a good choice for the main parts of a page.

### `querySelector` and `querySelectorAll`

Both take **any CSS selector**, the same ones you wrote in the CSS course:

```js
document.querySelector(".price");                 // the FIRST match, or null
document.querySelector('[data-id="hub"]');
document.querySelector("#card .buy");

const items = document.querySelectorAll("#products .product");   // ALL matches: a NodeList
items.length;
items.forEach((item) => console.log(item.dataset.id));
const prices = [...document.querySelectorAll(".price")].map((p) => Number(p.textContent));
```

- `querySelectorAll` returns a **NodeList**: it has `length`, `forEach` and works with `for...of`, but it isn't an
  array. Spread it (`[...list]`) or use `Array.from(list)` for `map`, `filter` and `reduce`.
- It's **static**: a snapshot. Elements added later aren't in it.
- If nothing matches, you get an **empty** NodeList (never `null`).

```slide
type: code
title: Selecting elements
lang: js
file: script.js
steps:
  - caption: "**getElementById**: one element by id, or null."
    code: |
      const list = document.getElementById("products");
  - caption: "**querySelector**: the first match for any CSS selector, or null."
    highlight: "3-4"
    code: |
      const list = document.getElementById("products");

      const firstPrice = document.querySelector(".price");
      const hub = document.querySelector('[data-id="hub"]');
  - caption: "**querySelectorAll**: every match, as a NodeList. Spread it for array methods."
    highlight: "6-8"
    code: |
      const list = document.getElementById("products");

      const firstPrice = document.querySelector(".price");
      const hub = document.querySelector('[data-id="hub"]');

      const items = list.querySelectorAll(".product");
      items.forEach((item) => console.log(item.dataset.id));
      const prices = [...items].map((i) => i.dataset.price);
notes: |
  Run examples/02-selecting. Point out list.querySelectorAll: searching inside an element instead of the whole document
  is faster and avoids matching things elsewhere on the page.
```

### Searching inside an element

Every element has `querySelector` and `querySelectorAll` too, which search only inside it:

```js
const card = document.getElementById("card");
card.querySelector(".buy");          // the button in THIS card, not the first one on the page
```

### Other useful selection tools

| Code | Gives |
|---|---|
| `form.elements.email` | A form control by its `name` |
| `element.matches(".price")` | `true` if the element matches the selector |
| `element.closest("li")` | The nearest ancestor that matches |
| `getElementsByClassName`, `getElementsByTagName` | **Live** HTMLCollections that update as the DOM changes |

The older `getElementsBy…` methods still work, but their live collections surprise people (a loop that removes items
skips some), so `querySelectorAll` is the default.

### Always handle "not found"

```js
const banner = document.querySelector(".promo");
banner.hidden = true;        // TypeError if there's no .promo on this page

document.querySelector(".promo")?.remove();   // optional chaining: does nothing if it's missing
```

The most common DOM error is `Cannot read properties of null`: the selector is misspelt, the element is on a different
page, or the script ran before the element existed.

```slide
type: compare
title: querySelector vs querySelectorAll
left:
  label: One
  color: accent
  title: querySelector(sel)
  items:
    - "The **first** match"
    - "**null** when nothing matches"
    - "Check it, or use `?.`"
right:
  label: All
  color: teal
  title: querySelectorAll(sel)
  items:
    - "**Every** match, as a NodeList"
    - "**Empty** NodeList when nothing matches"
    - "forEach works; spread for map and filter"
notes: |
  Typical bug: querySelectorAll(".price").textContent = ... does nothing useful, because a NodeList has no textContent.
  Loop over it.
```

::: ar
getElementById تجيب عنصراً واحداً بالـ id أو null، و querySelector تجيب أول عنصر يطابق أي CSS selector أو null.
querySelectorAll تجيب كل العناصر في NodeList ثابتة، فيها forEach، ولو أردت map أو filter استخدم [...list].
يمكن البحث داخل عنصر معيّن بـ element.querySelector بدل الصفحة كلها.
أشهر خطأ: Cannot read properties of null، ومعناه أن الـ selector غلط أو أن السكربت اشتغل قبل وجود العنصر.
:::

```slide
type: section
title: Changing the Page
subtitle: Content, attributes, classes and styles
```

## Modifying content (innerHTML, textContent)

### `textContent`: text, safely

```js
const name = document.getElementById("name");
name.textContent;                         // read the text
name.textContent = "Arc LED desk lamp";   // replace everything inside with text
```

`textContent` treats the value as **plain text**: `<` and `>` appear on screen as characters and are never turned into
elements. Use it for anything that came from data: product names, user input, server responses.

### `innerHTML`: parse a string as HTML

```js
document.getElementById("price").innerHTML = "<ins>600 EGP</ins> <del>650 EGP</del>";
```

`innerHTML` parses the string and builds elements from it. That's convenient for markup **you** wrote, and dangerous for
anything else.

### Why `innerHTML` with data is dangerous: XSS

If any part of the string comes from a user or a server, an attacker can put HTML in it, and the browser will run it:

```js
const review = '<img src="x" onerror="sendCookiesTo(\'evil.example\')"> Great lamp!';
element.innerHTML = review;        // ✗ the image fails to load, and onerror runs the attacker's code
element.textContent = review;      // ✓ shown as text, nothing runs
```

This is **cross-site scripting (XSS)**, one of the most common web vulnerabilities. The rule: **data goes in with
`textContent`** (or by setting properties on elements you created); `innerHTML` only ever gets fixed strings written
in your code. React follows the same rule: it escapes every value automatically, and the only way to insert raw HTML
is a prop deliberately named `dangerouslySetInnerHTML`.

```slide
type: compare
title: textContent vs innerHTML
left:
  label: Safe
  color: teal
  title: textContent
  items:
    - "The value is **plain text**"
    - "`<b>` shows as the characters <b>"
    - "Use for names, reviews, any data"
right:
  label: Careful
  color: danger
  title: innerHTML
  items:
    - "The value is **parsed as HTML**"
    - "Data in it can run code (**XSS**)"
    - "Only for fixed markup you wrote"
notes: |
  Show examples/03-modifying: swap the commented line in and reload. The alert runs. Then explain what a real attacker
  would do instead of alert: read cookies, change the page, steal form input.
```

```slide
type: code
title: Data goes in with textContent
lang: js
file: script.js
steps:
  - caption: "A review typed by a user, with HTML hidden in it."
    code: |
      const review = '<img src=x onerror="steal()"> Great!';
  - caption: "**innerHTML** builds an img, the image fails, and **onerror runs**."
    highlight: "3"
    code: |
      const review = '<img src=x onerror="steal()"> Great!';

      box.innerHTML = review;     // ✗ XSS
  - caption: "**textContent** shows it as text. Nothing runs."
    highlight: "4"
    code: |
      const review = '<img src=x onerror="steal()"> Great!';

      box.innerHTML = review;     // ✗ XSS
      box.textContent = review;   // ✓ safe
notes: |
  innerText also exists: it respects CSS (skips hidden text) and is slower. Use textContent unless you specifically need
  the rendered text.
```

### Attributes and properties

Standard attributes are available as **properties**:

```js
photo.alt = "Arc LED desk lamp, black";
link.href = "product-lamp.html";
input.value = "2";
button.disabled = true;
section.hidden = true;            // hides it (like display: none)
```

For any attribute, including ones without a property (like ARIA), use the attribute methods:

```js
button.setAttribute("aria-pressed", "true");
button.getAttribute("aria-pressed");      // "true" (always a string)
button.removeAttribute("aria-pressed");
button.hasAttribute("disabled");
```

### `data-*` attributes and `dataset`

Custom data belongs in `data-*` attributes; `dataset` reads and writes them, converting `data-product-id` to
`dataset.productId`:

```js
card.dataset.productId = "lamp";        // <article data-product-id="lamp">
const id = button.dataset.id;           // from <button data-id="mouse">
```

ShopLite stores product ids on buttons and rows this way, so one listener can tell which product was clicked.

### Classes

```js
card.classList.add("highlight");
card.classList.remove("sale");
card.classList.toggle("open");          // add if missing, remove if present
card.classList.toggle("sale", price < 1000);   // force on or off with a condition
card.classList.contains("sale");
```

`classList` changes one class without touching the others; assigning `className` replaces them all.

### Styles

```js
photo.style.borderRadius = "12px";            // camelCase property names
card.style.setProperty("--accent", "#ff6b3d"); // custom properties
```

Inline styles are for values only JavaScript knows (a position, a progress width). For everything else, **toggle a
class** and keep the styling in CSS, where it belongs, and where dark mode and media queries can still change it.

```slide
type: cards
title: Changing an element
cards:
  - title: Properties
    text: "img.alt, a.href, input.value, button.disabled, el.hidden"
    icon: "•"
  - title: Attributes
    text: "setAttribute(\"aria-pressed\", \"true\"): for ARIA and custom ones"
    icon: "@"
  - title: dataset
    text: "data-product-id ↔ el.dataset.productId"
    icon: "#"
    color: teal
  - title: classList
    text: "add, remove, toggle. Keep styling in CSS."
    icon: "."
notes: |
  Run examples/03-modifying and watch the Elements panel highlight each change.
```

::: ar
textContent تضع النص كنص عادي وهي آمنة لأي بيانات، أما innerHTML فتحلل النص كـ HTML وأي بيانات من المستخدم أو السيرفر داخلها قد تشغّل كوداً، وهذا اسمه XSS.
القاعدة: البيانات تدخل بـ textContent، و innerHTML فقط للنصوص الثابتة التي كتبتها أنت، و React تحمي من ذلك تلقائياً.
الـ attributes القياسية لها properties مثل alt و href و disabled و hidden، وللباقي مثل ARIA استخدم setAttribute.
dataset للبيانات الخاصة في data-*، و classList لإضافة وحذف الـ classes، واترك التنسيق في الـ CSS.
:::

```slide
type: lab
label: Task
title: "Task: select and change"
goal: Seven small changes to a product card.
tasks:
  - "Open `tasks/01-select-and-change/index.html` and `script.js`"
  - "Change the heading and the product name"
  - "Set the image alt; mark prices under 1,000 with the class sale"
  - "Set data-viewed with dataset"
  - "Sold out: change the text, disable the button"
  - "Add a <p class=\"count\"> with createElement"
starter: code/tasks/01-select-and-change/
done:
  - "The Checks panel shows 8 of 8"
  - "No innerHTML used"
notes: |
  The check.js file runs after script.js and prints results at the bottom of the page. Solution in
  code/solutions/01-select-and-change/.
```

::: task Task: Select and change
Open `code/tasks/01-select-and-change/index.html` in a browser and `script.js` in VS Code. Follow the seven comments:
change the heading and product name, set the image's `alt`, add the class `sale` to prices below 1,000, set
`data-viewed` with `dataset`, mark the product as sold out (text and a disabled button), and add a `<p class="count">`.
Reload until the Checks panel shows 8 of 8.
:::

::: solution
```js
document.getElementById("page-title").textContent = "Today's deal";
document.querySelector("#card .name").textContent += " (Arabic/English)";
document.querySelector("#card .photo").alt = "KX-80 mechanical keyboard";

const prices = document.querySelectorAll(".price");
prices.forEach((price) => {
  if (Number(price.dataset.price) < 1000) price.classList.add("sale");
});

const card = document.getElementById("card");
card.dataset.viewed = "yes";
card.querySelector(".stock").textContent = "Out of stock";
const buy = card.querySelector(".buy");
buy.disabled = true;
buy.textContent = "Sold out";

const count = document.createElement("p");
count.className = "count";
count.textContent = `${prices.length} prices`;
card.append(count);
```
:::

```slide
type: section
title: Creating Elements
subtitle: Building the page from data
```

## Creating elements

Most dynamic pages are built from data: an array of products becomes a list of cards, the cart becomes table rows.

### `createElement` and `append`

```js
const li = document.createElement("li");
li.textContent = "Glide M2 mouse: 350 EGP";
li.dataset.id = "mouse";
list.append(li);
```

A new element exists only in memory until you insert it. Set its content and attributes first, then insert it once.

### Where to insert

| Method | Puts the new node |
|---|---|
| `parent.append(...nodes)` | At the end, inside |
| `parent.prepend(...nodes)` | At the start, inside |
| `el.before(...nodes)` / `el.after(...nodes)` | Just before or after `el`, as siblings |
| `el.replaceWith(node)` | In place of `el` |
| `parent.replaceChildren(...nodes)` | Instead of all the current children (no arguments = empty it) |

All of them accept several nodes and plain strings (which become text nodes). Appending an element that's already in
the page **moves** it.

### Removing

```js
element.remove();
list.replaceChildren();          // remove every child
```

```slide
type: code
title: Building a list from data
lang: js
file: script.js
steps:
  - caption: "**createElement**, fill it with textContent, **append**."
    code: |
      const li = document.createElement("li");
      li.textContent = "Glide M2 mouse: 350 EGP";
      list.append(li);
  - caption: "From an array: **map** to elements, insert them all at once."
    highlight: "5-10"
    code: |
      const li = document.createElement("li");
      li.textContent = "Glide M2 mouse: 350 EGP";
      list.append(li);

      const items = products.map((p) => {
        const li = document.createElement("li");
        li.textContent = `${p.name}: ${p.price} EGP`;
        return li;
      });
      list.replaceChildren(...items);
notes: |
  replaceChildren is the key: calling render twice gives the same list, never duplicates. This is the "re-render
  from data" idea React is built on.
```

### `<template>`: write the markup in HTML

For anything bigger than one element, building it line by line gets long. A `<template>` holds markup the browser
doesn't display; JavaScript clones it and fills it in:

```html
<template id="row">
  <li><span class="name"></span> · <span class="price"></span></li>
</template>
```

```js
const template = document.getElementById("row");
const li = template.content.firstElementChild.cloneNode(true);   // a deep copy
li.querySelector(".name").textContent = product.name;
li.querySelector(".price").textContent = formatEGP(product.price);
list.append(li);
```

The markup stays in HTML (where designers can find it), and the data still goes in with `textContent`. ShopLite's
product grid uses a template for its cards.

### `insertAdjacentHTML`

```js
note.insertAdjacentHTML("beforeend", " <small>(updated today)</small>");
```

Fast and handy for fixed snippets; the same XSS rule as `innerHTML` applies, so never with data.

### Render from data

Rather than adding and removing individual elements as things change, keep the **data** (the cart array) as the source
of truth and write one `render()` function that rebuilds the part of the page from it:

```js
function render() {
  const lines = cartLines(readCart(), products);
  tbody.replaceChildren(...lines.map(row));
}
```

Every change becomes: update the data, save it, call `render()`. It's simpler and much harder to get out of step,
and it's exactly the model React automates.

```slide
type: diagram
title: Render from data
steps:
  - caption: "The **data** (the cart array) is the source of truth."
    nodes:
      - { id: d, label: "data · cart array", x: 0, y: 1.8, w: 3.2, h: 1.0, style: accent }
    edges: []
  - caption: "**render()** turns the data into elements."
    nodes:
      - { id: d, label: "data · cart array", x: 0, y: 1.8, w: 3.2, h: 1.0, style: accent }
      - { id: r, label: "render()", x: 4.6, y: 1.8, w: 3.0, h: 1.0, style: teal }
      - { id: p, label: "DOM · table rows", x: 9.0, y: 1.8, w: 3.2, h: 1.0, style: mist }
    edges:
      - [d, r]
      - [r, p]
  - caption: "An **event** changes the data, then render runs again. React automates this loop."
    nodes:
      - { id: d, label: "data · cart array", x: 0, y: 1.8, w: 3.2, h: 1.0, style: accent }
      - { id: r, label: "render()", x: 4.6, y: 1.8, w: 3.0, h: 1.0, style: teal }
      - { id: p, label: "DOM · table rows", x: 9.0, y: 1.8, w: 3.2, h: 1.0, style: mist }
      - { id: e, label: "event · Remove clicked", x: 4.6, y: 3.5, w: 3.0, h: 0.9, style: mist }
    edges:
      - [d, r]
      - [r, p]
      - [p, e]
      - [e, d]
notes: |
  Point at shoplite/js/pages/cart.js: render() rebuilds the table from readCart(); every listener just changes the cart
  and calls render().
```

::: deprecated jQuery → the native DOM API
#### What it is
jQuery (2006) was the standard way to work with the DOM for a decade. It smoothed over big differences between browsers
and offered a short syntax:

```js
$(".price").addClass("sale");
$("#buy").on("click", addToCart);
$("#list").append("<li>" + name + "</li>");    // also an XSS risk
$.ajax({ url: "data/products.json", success: render });
```

#### Why it's deprecated
The browser differences it hid are gone, and the native API now does everything it did, with similar brevity:
`querySelectorAll`, `classList`, `addEventListener`, `closest`, `append`, `fetch`. Loading jQuery adds a dependency and
download for no benefit, and frameworks like React manage the DOM themselves. GitHub, for example, removed jQuery from
its front end in 2018.

#### What replaced it
The native DOM API:

```js
document.querySelectorAll(".price").forEach((p) => p.classList.add("sale"));
document.querySelector("#buy").addEventListener("click", addToCart);
list.append(Object.assign(document.createElement("li"), { textContent: name }));
const products = await (await fetch("data/products.json")).json();
```

#### When you'll still see it
On many older sites, in WordPress themes and plugins, and in Bootstrap versions before 5. It still works (jQuery 4 was
released in 2026), and it's worth recognising, but don't start a new project with it.
:::

::: ar
createElement تنشئ عنصراً في الذاكرة، وتملأه بـ textContent ثم تضيفه مرة واحدة بـ append أو prepend أو before أو after، و replaceChildren تستبدل كل الأبناء.
الـ template تحفظ الـ markup في الـ HTML، ونعمل لها clone ونملأها بالبيانات بـ textContent.
الأسلوب الأفضل: البيانات هي المصدر، ودالة render واحدة تبني الجزء من الصفحة منها، وكل تغيير = تعديل البيانات ثم render، وهذا ما تفعله React تلقائياً.
jQuery كانت أساسية لعشر سنوات، لكن الـ DOM API الحديث يفعل كل ما كانت تفعله، فلا تبدأ بها مشروعاً جديداً.
:::

```slide
type: lab
label: Task
title: "Task: build a list"
goal: Render ShopLite's products from data, safely, and filter them.
tasks:
  - "Open `tasks/02-build-a-list/`"
  - "render(products): clone the <template> for each product"
  - "Name and price with textContent; a Sold out badge or remove it"
  - "replaceChildren, so calling render twice doesn't duplicate"
  - "Two buttons: under 1,000 EGP, and all"
starter: code/tasks/02-build-a-list/
done:
  - "8 of 8 checks"
  - "The HTML in one name shows as text"
notes: |
  The last product's name contains an <img> with onerror: with innerHTML an alert pops up and a check fails. A memorable
  way to learn the XSS rule. Solution in code/solutions/02-build-a-list/.
```

::: task Task: Build a list
Open `code/tasks/02-build-a-list/`. Write `render(products)`: clone the `<template id="row">` for each product, fill
the name and price with `textContent`, show a "Sold out" badge when stock is 0 (otherwise remove it), set `data-id`, and
put the rows in `#list` with `replaceChildren`. Update `#summary`. Then make the two buttons show products under
1,000 EGP and all products. Reload until the Checks panel shows 8 of 8.
:::

::: solution
```js
const list = document.getElementById("list");
const template = document.getElementById("row");

function render(products) {
  const rows = products.map((product) => {
    const li = template.content.firstElementChild.cloneNode(true);
    li.dataset.id = product.id;
    li.querySelector(".name").textContent = product.name;
    li.querySelector(".price").textContent = `${product.price.toLocaleString("en-US")} EGP`;
    const badge = li.querySelector(".badge");
    if (product.stock === 0) badge.textContent = "Sold out";
    else badge.remove();
    return li;
  });
  list.replaceChildren(...rows);
  document.getElementById("summary").textContent = `Showing ${products.length} products`;
}

render(PRODUCTS);
document.getElementById("cheap").addEventListener("click", () => render(PRODUCTS.filter((p) => p.price < 1000)));
document.getElementById("all").addEventListener("click", () => render(PRODUCTS));
```
:::

```slide
type: section
title: Events
subtitle: Responding to the user
```

## Event handling (click, mouseover, keydown, etc.)

An **event** is something that happens on the page: a click, a key press, typing in a field, a form being sent, the
page finishing loading. You register a function (a **listener** or **handler**) that the browser calls when it happens:

```js
button.addEventListener("click", (event) => {
  console.log("clicked", event.target);
});
```

The listener receives an **event object** describing what happened: `event.type`, `event.target` (the element it
happened on) and details for that kind of event (`event.key` for keys, `event.clientX` for the mouse).

### The events you'll use most

| Event | Fires when | Notes |
|---|---|---|
| `click` | A button or link is activated | Also fires for **Enter** and **Space** on a button: keyboard users get it free |
| `dblclick` | Double click | Rarely a good idea: undiscoverable, and no keyboard equivalent |
| `mouseover` / `mouseout` | The pointer enters or leaves (bubbles) | Fires again for every child element |
| `mouseenter` / `mouseleave` | The pointer enters or leaves (doesn't bubble) | Simpler for one element |
| `keydown` / `keyup` | A key is pressed or released | Read `event.key` |
| `input` | A field's value changes, while typing | Live search, character counters |
| `change` | A value is committed | Selects, checkboxes, leaving a text field |
| `focus` / `blur` | An element gets or loses focus | `focusin` / `focusout` bubble |
| `submit` | A form is sent (button or Enter) | Listen on the **form**, not the button |
| `DOMContentLoaded`, `load` | HTML parsed; everything loaded | Not needed with `defer` or modules |
| `resize`, `scroll` | On `window` | Can fire many times per second |

```slide
type: cards
title: Everyday events
cards:
  - title: click
    text: "Buttons and links. Also fired by Enter and Space."
    icon: "›"
  - title: input · change
    text: "Live typing vs a committed value."
    icon: "✎"
    color: teal
  - title: keydown
    text: "event.key: \"Enter\", \"Escape\", \"ArrowUp\", \"a\"."
    icon: "K"
  - title: submit
    text: "On the form. preventDefault to handle it in JS."
    icon: "↵"
notes: |
  Run examples/05-events with the console open and try each control. Ask what fires when you press Enter in the
  quantity field: keydown, then submit.
```

### Keyboard events and `event.key`

```js
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
  if (event.key === "/" && !event.target.matches("input, textarea")) {
    event.preventDefault();
    searchInput.focus();
  }
});
```

`event.key` is the character or the key's name: `"a"`, `"A"`, `"Enter"`, `"Escape"`, `"ArrowDown"`, `" "` (space).
`event.code` is the physical key (`"KeyA"`), the same whatever the keyboard layout, which matters for games, not for
text. Modifier keys are `event.shiftKey`, `event.ctrlKey`, `event.altKey` and `event.metaKey`.

### Mouse events and hover

```js
info.addEventListener("mouseenter", () => (tip.hidden = false));
info.addEventListener("mouseleave", () => (tip.hidden = true));
```

Hover doesn't exist on touch screens or for keyboard users. Whatever appears on hover must also appear on **focus**,
and nothing essential should depend on hover alone. Often CSS `:hover` and `:focus-visible` do the job with no
JavaScript at all.

### Default actions and `preventDefault`

Many events have a built-in **default action**: a link navigates, a form submits and reloads the page, a key types a
character. `event.preventDefault()` stops it, so your code can take over:

```js
form.addEventListener("submit", (event) => {
  event.preventDefault();                     // no page reload
  const data = Object.fromEntries(new FormData(form));
  addToCart(data.id, Number(data.qty));
});
```

Keep the form working without JavaScript where you can (a real `action`), and enhance it with JavaScript: that's
**progressive enhancement**, and it's how ShopLite's Add to cart form works.

### Form events and validation

```js
mobile.addEventListener("input", () => {
  mobile.setCustomValidity(isValidMobile(mobile.value) ? "" : "Enter an Egyptian mobile number");
});
```

`setCustomValidity` plugs your own rule into the browser's validation: the field becomes invalid (so `:user-invalid`
styles it), and the form won't submit while the message isn't empty. `form.checkValidity()` and
`form.reportValidity()` check the whole form.

```slide
type: code
title: Handling a form in JavaScript
lang: js
file: product.js
steps:
  - caption: "Listen for **submit** on the form (button click and Enter both send it)."
    code: |
      const form = document.querySelector("form.buy");
      form.addEventListener("submit", (event) => {
      });
  - caption: "**preventDefault** stops the page from reloading."
    highlight: "3"
    code: |
      const form = document.querySelector("form.buy");
      form.addEventListener("submit", (event) => {
        event.preventDefault();
      });
  - caption: "Read the values, update the data, give **feedback**."
    highlight: "4-7"
    code: |
      const form = document.querySelector("form.buy");
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        const qty = Number(form.elements.qty.value);
        const cart = addItem(readCart(), form.elements.add.value, qty);
        writeCart(cart);
        message.textContent = `Added ${qty} to your cart.`;
      });
notes: |
  This is shoplite/js/pages/product.js, simplified. Without JavaScript the form still sends a GET to cart.html, so the
  button never does nothing.
```

### Accessible feedback

When JavaScript changes something the user didn't directly look at, tell screen reader users too. An element with
`role="status"` (or `aria-live="polite"`) is announced when its text changes:

```html
<p class="notice" role="status"></p>
```

```js
notice.textContent = "Added 2 × Arc LED desk lamp to your cart.";
```

Also keep **focus** where the user expects it: if a re-render replaces the button they just pressed, focus is lost and a
keyboard user is thrown back to the top of the page. Move focus to the new element (`newButton.focus()`).

::: deprecated `keyCode`, `which` and the `keypress` event → `keydown` with `event.key`
#### What it is
Older code identified keys by number, and often listened to `keypress`:

```js
input.onkeypress = function (event) {
  var code = event.keyCode || event.which;
  if (code === 13) submitSearch();     // 13 = Enter
};
```

#### Why it's deprecated
`keyCode` and `which` are deprecated in the UI Events specification: the numbers are hard to read, inconsistent between
browsers and keyboard layouts, and wrong for many non-English keyboards. `keypress` is deprecated too: it doesn't fire
for keys like Escape or the arrows, and behaves differently across browsers.

#### What replaced it
`keydown` (or `keyup`) with `event.key`, which gives a readable string such as `"Enter"`, `"Escape"` or `"a"`, and
`event.code` for the physical key position.

```js
input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") submitSearch();
});
```

#### When you'll still see it
In older code, tutorials and libraries, and in Stack Overflow answers from before about 2017. Browsers still support
`keyCode` for compatibility, but new code shouldn't use it.
:::

::: ar
الـ event شيء يحدث في الصفحة مثل النقر والكتابة وإرسال النموذج، و addEventListener تسجّل دالة يستدعيها المتصفح عند حدوثه، مع event object فيه target والتفاصيل.
click تشتغل أيضاً بـ Enter و Space على الزر، و input أثناء الكتابة و change عند تأكيد القيمة، و keydown مع event.key.
الـ hover غير موجود على الموبايل ولا للكيبورد، فأي شيء يظهر بالـ hover لازم يظهر بالـ focus أيضاً.
preventDefault توقف السلوك الافتراضي مثل إعادة تحميل الصفحة عند submit، و setCustomValidity تضيف قواعد تحقق خاصة.
role="status" يُعلن التغييرات لقارئ الشاشة، وحافظ على الـ focus بعد إعادة البناء.
keyCode و keypress قديمة، واستخدم keydown مع event.key.
:::

```slide
type: section
title: Event Listeners
subtitle: Bubbling, delegation and cleaning up
```

## Event listeners

### `addEventListener` in full

```js
element.addEventListener(type, listener, options);
```

- You can add **many** listeners for the same event; they run in the order they were added.
- Options: `{ once: true }` (remove after the first call), `{ passive: true }` (promises not to call `preventDefault`,
  for smooth scrolling), `{ capture: true }`, and `{ signal }` (see below).
- Inside a normal `function` listener, `this` is the element (`event.currentTarget`); arrow functions use the
  surrounding `this` (Session 3). Using `event.currentTarget` avoids the question entirely.

### Bubbling

When you click a button, the event doesn't only happen on the button. It travels:

1. **Capture**: from `window` down through the ancestors to the target.
2. **Target**: on the element that was clicked.
3. **Bubble**: back **up** through every ancestor to `window`.

Listeners run in the bubble phase by default, so a click on a button inside a card inside a list also reaches the card
and the list. `event.target` is the element where it started; `event.currentTarget` is the element whose listener is
running now.

```slide
type: diagram
title: Event bubbling
steps:
  - caption: "The user clicks the **button**: that's event.target."
    nodes:
      - { id: b, label: "button · target", x: 4.6, y: 3.4, w: 3.0, h: 0.9, style: accent }
    edges: []
  - caption: "The event **bubbles up** through each ancestor's listeners."
    nodes:
      - { id: b, label: "button · target", x: 4.6, y: 3.4, w: 3.0, h: 0.9, style: accent }
      - { id: l, label: "li", x: 4.6, y: 2.1, w: 3.0, h: 0.9, style: mist }
      - { id: u, label: "ul#swatches · one listener here", x: 3.6, y: 0.8, w: 5.0, h: 0.9, style: teal }
    edges:
      - [b, l]
      - [l, u]
  - caption: "So **one** listener on the list can handle every button: **event delegation**."
    nodes:
      - { id: b, label: "button · target", x: 4.6, y: 3.4, w: 3.0, h: 0.9, style: accent }
      - { id: l, label: "li", x: 4.6, y: 2.1, w: 3.0, h: 0.9, style: mist }
      - { id: u, label: "ul#swatches · one listener here", x: 3.6, y: 0.8, w: 5.0, h: 0.9, style: teal }
      - { id: c, label: "event.target.closest(\"button\")", x: 9.2, y: 0.8, w: 3.0, h: 0.9, style: mist }
    edges:
      - [b, l]
      - [l, u]
      - [u, c]
notes: |
  Click the inner button in examples/06-listeners and read the log: capture on outer first, then btn, inner, outer.
```

### Event delegation

Instead of adding a listener to every button (and again to each new one), add **one** listener to their common parent
and work out which child was clicked:

```js
swatches.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-colour]");
  if (!button) return;               // the click wasn't on a colour button
  choose(button.dataset.colour);
});
```

- It works for elements added **later**, so it suits lists that are re-rendered (ShopLite's cart table).
- One listener instead of hundreds.
- Use `closest()`, not `event.target` directly: the click may land on an icon or a `<span>` inside the button.

### Stopping events

- `event.stopPropagation()` stops the event from bubbling further. Use it rarely: other code (analytics, a menu that
  closes on outside clicks) may rely on it.
- `event.preventDefault()` stops the default action. It's a different thing, and the one you'll use most.

```slide
type: code
title: Event delegation
lang: js
file: cart.js
steps:
  - caption: "**One** listener on the parent instead of one per button."
    code: |
      box.addEventListener("click", (event) => {
      });
  - caption: "**closest** finds the button, even if an inner span was clicked."
    highlight: "2-3"
    code: |
      box.addEventListener("click", (event) => {
        const button = event.target.closest("[data-remove]");
        if (!button) return;
      });
  - caption: "**data-*** says which item. Change the data, then **render**."
    highlight: "4-6"
    code: |
      box.addEventListener("click", (event) => {
        const button = event.target.closest("[data-remove]");
        if (!button) return;
        const id = button.dataset.remove;
        writeCart(removeItem(readCart(), id));
        render();
      });
notes: |
  This is shoplite/js/pages/cart.js. The table is rebuilt on every change, so listeners on the old buttons would be
  thrown away. The listener on the box stays.
```

### Removing listeners

```js
function onKey(event) { /* ... */ }
document.addEventListener("keydown", onKey);
document.removeEventListener("keydown", onKey);     // must be the SAME function

const controller = new AbortController();
window.addEventListener("resize", onResize, { signal: controller.signal });
window.addEventListener("scroll", onScroll, { signal: controller.signal });
controller.abort();                                 // removes both
```

An anonymous arrow function can't be removed with `removeEventListener`, because you have no reference to it.
`AbortController` removes a whole group at once. This matters when a part of the page is opened and closed many times
(a dialog, a menu): forgotten listeners keep running and pile up. React's `useEffect` cleanup (Course 9) exists for
exactly this.

### Custom events

You can create and dispatch your own events, so separate parts of a page can react to each other without knowing about
each other:

```js
document.dispatchEvent(new CustomEvent("cart:change", { detail: { cart } }));
document.addEventListener("cart:change", (event) => showCount(event.detail.cart));
```

ShopLite's `writeCart()` dispatches `cart:change`, and the header listens for it. For changes in **other tabs**, the
browser fires a `storage` event on `window` whenever another tab changes `localStorage`.

```slide
type: bullets
title: Listener toolkit
items:
  - "Many listeners per event; options: once, passive, capture, signal"
  - "**Bubbling**: target first, then every ancestor"
  - "**Delegation**: one listener on the parent + closest()"
  - "preventDefault stops the default; stopPropagation stops bubbling"
  - "Remove with the same function, or AbortController"
  - "CustomEvent for your own events; storage for other tabs"
visual:
  code: |
    const ac = new AbortController();
    el.addEventListener("click", fn,
      { signal: ac.signal });
    window.addEventListener("resize", fn2,
      { signal: ac.signal });
    ac.abort(); // removes both
  lang: js
  file: listeners.js
notes: |
  Show the custom event at the bottom of examples/06-listeners, then the same pattern in shoplite/js/app.js.
```

::: deprecated Inline handlers (`onclick="…"`) and `on…` properties → `addEventListener`
#### What it is
Handlers written in HTML attributes, or assigned to an element's `on…` property:

```html
<button onclick="addToCart('lamp')">Add to cart</button>
```

```js
button.onclick = function () { addToCart("lamp"); };
input.onkeypress = handleKey;
```

#### Why it's deprecated
Inline attributes mix HTML and JavaScript, need **global** functions (they can't see module code), are blocked by a
strict Content Security Policy (a key XSS defence), and are hard to find and test. The `on…` properties allow only
**one** handler per event: a second assignment silently replaces the first, so two scripts fight over the same element.

#### What replaced it
`addEventListener`, which allows many listeners, options (`once`, `passive`, `signal`), capture, and removal, and keeps
JavaScript in `.js` files where modules and linters can see it.

```js
button.addEventListener("click", () => addToCart("lamp"));
```

#### When you'll still see it
In older sites, quick demos and tutorials. React's `onClick={handleClick}` *looks* similar but isn't an inline
attribute: React attaches real listeners for you (using delegation on the root element), and the function is a normal
JavaScript value, not a string.
:::

::: ar
addEventListener تسمح بأكثر من listener لنفس الحدث، ولها options مثل once و passive و signal.
الـ bubbling: الحدث يبدأ عند العنصر الذي نُقر (target) ثم يصعد عبر كل الآباء، و currentTarget هو العنصر الذي يعمل الـ listener الخاص به الآن.
الـ event delegation: listener واحد على الأب مع closest لمعرفة الزر المنقور، ويعمل حتى مع العناصر التي تُضاف لاحقاً.
لإزالة listener لازم نفس الدالة، أو استخدم AbortController لإزالة مجموعة مرة واحدة، وهذا ما يفعله cleanup في useEffect.
CustomEvent لأحداثك الخاصة مثل cart:change، و storage event للتغييرات من التبويبات الأخرى.
الـ onclick داخل الـ HTML قديم، واستخدم addEventListener.
:::

```slide
type: lab
label: Task
title: "Task: events"
goal: Make a product widget work with the mouse and the keyboard.
tasks:
  - "Open `tasks/03-events/`"
  - "Quantity: + and − buttons, typing, the + and - keys (1–5)"
  - "Favourite toggle with aria-pressed"
  - "Tooltip on mouseenter AND focus"
  - "Colours: one delegated listener"
  - "Form: preventDefault and a status message"
starter: code/tasks/03-events/
done:
  - "14 of 14 checks"
  - "Everything works with the keyboard"
notes: |
  Check 5c adds a new colour button after your code has run: only a delegated listener passes it. Solution in
  code/solutions/03-events/.
```

::: task Task: Events
Open `code/tasks/03-events/`. Add listeners so that the quantity stepper works with the buttons, typing and the `+` and
`-` keys (staying between 1 and 5 and updating the total), the favourite button toggles `aria-pressed`, the tooltip
appears on hover **and** focus, the colour buttons work through **one** delegated listener, and the form shows a
message without reloading. Reload until the Checks panel shows 14 of 14.
:::

::: solution
```js
const PRICE = 350;
const qty = document.getElementById("qty");

function setQty(value) {
  const n = Math.min(5, Math.max(1, Math.trunc(Number(value)) || 1));
  qty.value = n;
  document.getElementById("line-total").textContent = `${(PRICE * n).toLocaleString("en-US")} EGP`;
}
document.getElementById("plus").addEventListener("click", () => setQty(Number(qty.value) + 1));
document.getElementById("minus").addEventListener("click", () => setQty(Number(qty.value) - 1));
qty.addEventListener("input", () => setQty(qty.value));
qty.addEventListener("keydown", (event) => {
  if (event.key === "+" || event.key === "-") {
    event.preventDefault();
    setQty(Number(qty.value) + (event.key === "+" ? 1 : -1));
  }
});

const fav = document.getElementById("fav");
fav.addEventListener("click", () => {
  const pressed = fav.getAttribute("aria-pressed") === "true";
  fav.setAttribute("aria-pressed", String(!pressed));
  fav.textContent = pressed ? "♡ Add to favourites" : "♥ In favourites";
});

const info = document.getElementById("info");
const tip = document.getElementById("tip");
for (const type of ["mouseenter", "focus"]) info.addEventListener(type, () => (tip.hidden = false));
for (const type of ["mouseleave", "blur"]) info.addEventListener(type, () => (tip.hidden = true));

const colours = document.getElementById("colours");
colours.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-colour]");
  if (!button) return;
  for (const b of colours.querySelectorAll("button")) b.setAttribute("aria-pressed", String(b === button));
  document.getElementById("chosen").textContent = button.dataset.colour;
});

document.getElementById("notify").addEventListener("submit", (event) => {
  event.preventDefault();
  document.getElementById("message").textContent = `We'll email you at ${event.target.elements.email.value}.`;
  event.target.reset();
});
```
:::

```slide
type: section
title: ShopLite Milestone 3
subtitle: Everything together in the course project
```

## Lab: ShopLite milestone 3

The lab brings the whole course together. Students make their own ShopLite work, using the functions they wrote in
Sessions 2 and 3 as **ES modules**, and the DOM and events from today. The full brief, starter and rubric are in
`05-javascript/project/`; the reference build is `shoplite/` (milestone 3).

### How the code is organised

| Folder | Contains | Runs in |
|---|---|---|
| `js/lib/` | Pure functions: money, delivery, phone, cart, products, storage, checkout | Browser and Node.js (unit tested) |
| `js/app.js` | The cart count in the header, on every page | Browser |
| `js/pages/` | One module per page: products, product, cart, checkout, thank-you | Browser |

Every page loads `<script type="module" src="js/app.js">` plus its own page module. Modules `import` what they need,
and nothing is global.

### Two new tools for the lab

**`fetch`** loads `data/products.json` in the browser. It waits for the network, so it's used with `await` (allowed at
the top level of a module):

```js
const response = await fetch("data/products.json");
if (!response.ok) throw new Error(`HTTP ${response.status}`);
const products = await response.json();
```

Wrap it in `try/catch` and keep the page usable if it fails (ShopLite keeps the product cards that are already in the
HTML). Course 7 explains promises and `async/await` properly.

**`localStorage`** keeps the cart between pages and visits (Session 3's `saveCart`/`loadCart`). Wrap it in `try/catch`
too: it can be blocked or full.

Both need the site to be served over `http://` (`npm start`), not opened from `file://`.

```slide
type: diagram
title: ShopLite milestone 3
steps:
  - caption: "**js/lib**: the pure functions from Sessions 2 and 3, unit tested."
    nodes:
      - { id: lib, label: "js/lib · pure logic", x: 0, y: 1.8, w: 3.6, h: 1.1, style: accent }
    edges: []
  - caption: "**Page modules** import them and connect them to the DOM and events."
    nodes:
      - { id: lib, label: "js/lib · pure logic", x: 0, y: 1.8, w: 3.6, h: 1.1, style: accent }
      - { id: pg, label: "js/pages · DOM and events", x: 4.8, y: 1.8, w: 3.8, h: 1.1, style: teal }
    edges:
      - [lib, pg]
  - caption: "**Data** comes from products.json (fetch) and the cart (localStorage)."
    nodes:
      - { id: lib, label: "js/lib · pure logic", x: 0, y: 1.8, w: 3.6, h: 1.1, style: accent }
      - { id: pg, label: "js/pages · DOM and events", x: 4.8, y: 1.8, w: 3.8, h: 1.1, style: teal }
      - { id: j, label: "products.json (fetch)", x: 9.8, y: 0.9, w: 2.5, h: 1.0, style: mist }
      - { id: s, label: "localStorage (cart)", x: 9.8, y: 2.8, w: 2.5, h: 1.0, style: mist }
    edges:
      - [lib, pg]
      - [j, pg]
      - [s, pg]
notes: |
  Open shoplite/ with npm start and walk through the UX audit list from Course 4: each fix is now in a page module.
```

### Lab steps

1. Copy your `js/lib/` modules in (or use the starter's), and run `npm test`.
2. `js/app.js`: show the cart count on every page; listen for `cart:change` and `storage`.
3. `js/pages/product.js`: Add to cart with `preventDefault`, a `role="status"` message, and the delivery estimate.
4. `js/pages/products.js`: `fetch` the catalogue, render cards from a `<template>`, and filter live on `input`.
5. `js/pages/cart.js`: render the table from the cart, delegate the quantity and Remove events, add Undo.
6. `js/pages/checkout.js`: phone check with `setCustomValidity`, the order summary, the delivery fee and coupons.

Steps 1–3 are done together in class; the rest is the course project.

```slide
type: lab
label: Lab
title: "Lab: ShopLite milestone 3"
goal: Make your own ShopLite work with the functions you already wrote.
tasks:
  - "Copy js/lib from your Session 2 and 3 solutions; `npm test`"
  - "app.js: the header cart count on every page"
  - "product.js: Add to cart with a status message"
  - "products.js: fetch, template, live filters"
  - "cart.js and checkout.js: project work"
starter: 05-javascript/project/starter/
done:
  - "Add to cart updates the header with no reload"
  - "npm test passes; no console errors"
notes: |
  Serve with npm start: fetch and modules don't work from file://. Most common error in class: forgetting
  type="module" on the script tag, so import gives "Cannot use import statement outside a module".
```

::: ar
اللاب يجمع الكورس كله: الطلاب يشغّلون ShopLite الخاص بهم باستخدام الـ functions التي كتبوها في السيشن الثانية والثالثة كـ ES modules، مع الـ DOM والـ events.
js/lib فيها الـ pure functions المختبرة، و js/app.js لعدّاد السلة في كل الصفحات، و js/pages فيها module لكل صفحة.
fetch تجيب ملف products.json مع await داخل try/catch، و localStorage تحفظ السلة، وكلاهما يحتاج تشغيل الموقع بـ npm start وليس من file://.
الخطوات 1 إلى 3 في الكلاس، والباقي مشروع الكورس.
:::

## Homework Four

Students build a **favourites** feature for ShopLite's product list in `code/assignments/homework-four/`. The page and
the `<template>` are given; the product data is in `script.js`:

- Render the products from the template; a ♡ button on each toggles it as a favourite (`aria-pressed`, ♥/♡).
- Show the count, announce changes in a `role="status"` element, and keep keyboard focus on the button after
  re-rendering.
- Save favourites in `localStorage` as JSON (defensively), and load them on start.
- "Show favourites only" filters the list, with an empty message when there are none.
- One delegated click listener, `textContent` for data, no inline handlers. Bonus: sync between tabs with the `storage`
  event.

The Checks panel in the page verifies the behaviour; the rubric (15 points) is in the README.

```slide
type: lab
label: Homework
title: "Homework four: favourites"
goal: Save products for later, with localStorage.
tasks:
  - "Render the products from the <template>"
  - "The heart toggles aria-pressed; count and status message"
  - "Keep focus on the button after re-rendering"
  - "Save and load from localStorage (try/catch)"
  - "\"Favourites only\" filter with an empty message"
starter: code/assignments/homework-four/
done:
  - "10 of 10 checks"
  - "One delegated listener"
notes: |
  Rubric in the README. The checks click the buttons and clear the storage afterwards, so students should reload to see
  their real saved favourites.
```

::: ar
الواجب: ميزة المفضلة لقائمة منتجات ShopLite: زر ♡ لكل منتج مع aria-pressed، وعدّاد، ورسالة role="status"، والحفاظ على الـ focus.
الحفظ في localStorage كـ JSON مع try/catch، وفلتر "المفضلة فقط"، و listener واحد بالـ delegation. التقييم من 15 درجة في الـ README.
:::

::: mistakes
- Running a script before the elements exist (no `defer` or `type="module"`), then getting `null`.
- Misspelling a selector, or forgetting the `#` or `.` in `querySelector` (but adding `#` in `getElementById`).
- Treating a NodeList as one element (`querySelectorAll(".price").textContent = …`), or expecting `map` on it.
- Putting user or server data into `innerHTML`.
- Adding listeners inside `render()`, so they pile up on every render; or adding them to elements that get replaced.
- Writing `addEventListener("click", handler())`: that calls `handler` now and passes its result.
- Using `event.target` when a child element was clicked; use `closest()` or `event.currentTarget`.
- Forgetting `preventDefault()` on a form `submit`, so the page reloads and the change disappears.
- Listening for `click` on the submit button instead of `submit` on the form (Enter is missed).
- Hover-only features that keyboard and touch users can't reach.
- Re-rendering and losing keyboard focus.
- Using `keyCode`, `keypress` or inline `onclick`.
- Opening module pages from `file://`, where `fetch` and imports fail.
:::

::: discussion
1. Why does ShopLite keep its logic in pure modules in `js/lib/` and its DOM code in `js/pages/`? What would be harder
   if they were mixed?
2. When is rebuilding a whole list with `render()` a bad idea? (Think of a list of 10,000 rows, or a text field inside a
   row.)
3. Which ShopLite features still work with JavaScript turned off? Which don't, and is that acceptable?
4. React's `onClick={…}` looks like an inline handler. What's actually different?
5. Where in ShopLite does focus management matter most, and why?
6. What could go wrong if two tabs change the cart at the same time?
:::

::: quiz
1. What is the DOM, and how is it different from the HTML file?
2. What do `getElementById`, `querySelector` and `querySelectorAll` return when nothing matches?
3. What can you do with a NodeList, and how do you get an array from it?
4. What is the difference between `textContent` and `innerHTML`?
5. What is XSS, and how do you avoid it when showing data?
6. How do you read `data-product-id` in JavaScript?
7. Why is `classList` better than assigning `className`?
8. Name four ways to insert an element relative to another.
9. What is a `<template>` element for?
10. What is the difference between the `input` and `change` events?
11. Which property tells you which key was pressed, and what replaced `keyCode`?
12. What does `preventDefault()` do on a form's `submit` event?
13. What is event bubbling?
14. What is event delegation, and name two advantages.
15. What's the difference between `event.target` and `event.currentTarget`?
16. How do you remove an event listener?
17. Why are inline `onclick` attributes discouraged?
18. Why must ShopLite be opened through `npm start` rather than by double-clicking a file?
:::

::: answers
1. The DOM is the live tree of objects the browser builds from the HTML; JavaScript changes the DOM, while the HTML file never changes.
2. `null`, `null`, and an empty NodeList.
3. Read `length`, use `forEach` and `for...of`; `[...list]` or `Array.from(list)` gives an array for `map`, `filter` and `reduce`.
4. `textContent` sets plain text; `innerHTML` parses the string as HTML and builds elements.
5. Cross-site scripting: an attacker's HTML or script, inserted through data, runs in your page. Put data in with `textContent` (or element properties), never `innerHTML`.
6. `element.dataset.productId`.
7. It adds, removes or toggles one class without touching the others; `className` replaces the whole list.
8. Any four of `append`, `prepend`, `before`, `after`, `replaceWith`, `replaceChildren`, `insertAdjacentHTML`.
9. It holds markup the browser doesn't display, which JavaScript clones (`content.cloneNode(true)`) and fills in.
10. `input` fires on every change while typing; `change` fires when the value is committed (a select, a checkbox, or leaving a text field).
11. `event.key` (and `event.code` for the physical key); they replaced `keyCode` and `which`.
12. It stops the browser's default action: sending the form and loading a new page.
13. After an event fires on the target, it travels up through every ancestor, triggering their listeners too.
14. One listener on a parent handles events from its children, found with `closest()`. It works for elements added later and needs fewer listeners.
15. `target` is the element where the event started; `currentTarget` is the element whose listener is running.
16. `removeEventListener` with the same type and the same function, or an `AbortController` signal and `abort()`.
17. They mix HTML and JavaScript, need global functions, are blocked by strict CSP, and (as `on…` properties) allow only one handler.
18. `fetch` and ES module imports are blocked for `file://` pages; they need an `http://` server.
:::

```slide
type: quiz
question: "list.innerHTML = `<li>${review}</li>`;  review came from a customer. What's the risk?"
options:
  - "None: template literals escape HTML"
  - "XSS: HTML or script in the review would run"
  - "The list will be empty"
  - "A SyntaxError"
answer: 1
explain: "innerHTML parses the whole string. Build the li and set li.textContent = review instead."
```

```slide
type: quiz
question: "button.addEventListener(\"click\", addToCart(\"lamp\"));  What happens?"
options:
  - "Adds the lamp on every click"
  - "Adds the lamp once, immediately; clicks do nothing"
  - "Adds the lamp on the first click only"
  - "Nothing until the page reloads"
answer: 1
explain: "addToCart(\"lamp\") runs now and its result is passed as the listener. Write () => addToCart(\"lamp\")."
```

```slide
type: quiz
question: "A list is re-rendered after every change. Where should the click listener for its Remove buttons go?"
options:
  - "On each button, inside render()"
  - "On the list's parent, using closest()"
  - "On window, with stopPropagation"
  - "In an onclick attribute"
answer: 1
explain: "The parent survives re-renders. One delegated listener handles every button, including new ones."
```

```slide
type: quiz
question: "Which event should a live search box listen to?"
options:
  - "change"
  - "keypress"
  - "input"
  - "submit"
answer: 2
explain: "input fires on every change while typing (including paste). change waits until the field loses focus; keypress is deprecated."
```

```slide
type: recap
items:
  - "The DOM: a live tree of objects built from the HTML"
  - "getElementById, querySelector (one or null), querySelectorAll (NodeList)"
  - "textContent for data; innerHTML only for your own markup (XSS)"
  - "createElement, template, append, replaceChildren; render from data"
  - "addEventListener: click, input, change, keydown (event.key), submit"
  - "Bubbling, delegation with closest(), removing listeners"
notes: |
  The course project finishes ShopLite milestone 3. Next course: TypeScript, where the same cart and product functions
  get types (milestone 4).
```
