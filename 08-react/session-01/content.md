---
track: React Track
course: React
courseShort: RE
courseNo: "08"
session: 1
title: React Basics
subtitle: Components, JSX, props, state, lifecycle and rendering
glyph: "R"
version: "1.0"
objectives:
  - Explain what React is, how a declarative, component-based UI works, and what the virtual DOM and reconciliation do
  - Create a React project with Vite and find your way around it
  - Write JSX correctly and know what it compiles to
  - Build function components and class components, and compose them with props and children
  - Manage state with useState and with class state, lift state up, and derive values instead of storing them
  - Use the class lifecycle methods (and their hook equivalents) and write an error boundary
  - Render elements into the page with createRoot and explain render and commit
prerequisites:
  - "Course 05: JavaScript (functions, arrays, objects, modules, events)"
  - "Course 02 and 03: HTML and CSS"
  - "Node.js 22 or later and npm"
materials:
  - "`slides.pptx`: presentation deck"
  - "`code/`: one Vite + React project in JavaScript (`.jsx`). `npm run dev` opens the examples gallery; `npm run task <folder>` runs a task's tests"
  - "`code/examples/`: JSX, components, class components, props, state, lifecycle, rendering"
  - "`code/tasks/` and `code/solutions/`: JSX components; props and state; a countdown and an error boundary as classes"
  - "`code/assignments/homework-one/`: ShopLite's product page from small components"
outline:
  - Introduction to React and Its Core Concepts
  - JSX Syntax
  - "Components: Functional and Class Components"
  - Props and State Management
  - Lifecycle Methods
  - Rendering Elements
flow:
  - "What React is, and a new project with Vite"
  - "JSX and what it compiles to; task 01"
  - "Function and class components; props and state; task 02"
  - "Lifecycle methods and error boundaries; task 03"
  - "Rendering elements with createRoot"
  - "Quiz and homework one"
titleNotes: |
  ShopLite has been HTML, CSS, JavaScript, TypeScript and Bootstrap. From today it becomes a React app. This first
  session is the foundation everything else stands on: components, JSX, props, state and how React gets things on the
  screen. Sessions 1 and 2 are in JavaScript; from Session 3 the course switches to TypeScript.
agendaNotes: |
  Six outline topics, three tasks and a homework, each checked by tests.
---

# React Basics

**React** is a JavaScript library for building user interfaces out of **components**: small, reusable functions that
take data and return what the screen should look like. You describe the UI for a given state, and React works out how
to change the page when the state changes. This session covers the core ideas that every later session builds on:
JSX, function and class components, props, state, lifecycle methods and rendering.

::: ar
React مكتبة JavaScript لبناء واجهات المستخدم من components: دوال صغيرة قابلة لإعادة الاستخدام تأخذ بيانات وتُرجع شكل الشاشة. نصف الواجهة لحالة معيّنة، و React يحسب كيف يغيّر الصفحة عندما تتغير الحالة. هذه السيشن هي الأساس: JSX، والـ components بنوعيها، والـ props، والـ state، والـ lifecycle، والـ rendering.
:::

```slide
type: section
title: Introduction to React and Its Core Concepts
subtitle: Declarative UI, components, and a new project with Vite
```

## Introduction to React and Its Core Concepts

### Why React

In Course 05, ShopLite's JavaScript updated the page by hand: find an element, change its text, add a class, create
list items. That **imperative** style works for small pages, but every new feature adds more "if this changed, also
update that" code, and the page and the data drift apart.

React is **declarative**: you write what the UI should look like for the current data, and React makes the page match.
When the data changes, you don't touch the DOM; you change the data, and React re-renders.

```js
// Imperative (Course 05): describe the steps
countEl.textContent = cart.length;
if (cart.length === 0) emptyEl.hidden = false;
```

```jsx
// Declarative (React): describe the result
<p>{cart.length === 0 ? "Your cart is empty." : `${cart.length} items`}</p>
```

### The core concepts

| Concept | In one sentence |
|---|---|
| **Components** | Functions that return UI; the app is a tree of them (`App` → `Header`, `ProductList` → `ProductCard`…) |
| **JSX** | HTML-like syntax inside JavaScript that describes the UI |
| **Props** | Data passed from a parent component to a child, read-only |
| **State** | Data a component owns and changes; changing it re-renders the component |
| **One-way data flow** | Data goes down through props; events come back up through function props |
| **Virtual DOM and reconciliation** | React keeps a lightweight description of the UI, compares the new one with the previous one, and changes only what differs in the real DOM |

Rendering is a **pure calculation**: given the same props and state, a component returns the same JSX. Side effects
(timers, fetching, subscriptions) live outside rendering, in event handlers and effects.

### React today

React is maintained by Meta and the open-source community. **React 19** is the current major version: React 19.2
added `<Activity>` and `useEffectEvent`, and React 19.3 (September 2026) made `<ViewTransition>` and Fragment refs
stable. The **React Compiler** (1.0, October 2025) memoizes components automatically at build time. React runs in the
browser (`react-dom`), on phones (React Native, Session 11) and on the server (Next.js, Session 11).

### A new project with Vite

The recommended way to start a single-page React app is **Vite**:

```bash
npm create vite@latest shoplite-react -- --template react      # react-ts for TypeScript (Session 3)
cd shoplite-react
npm install
npm run dev                                                    # http://localhost:5173
```

The template gives you `index.html` (with `<div id="root">`), `src/main.jsx` (which creates the root and renders
`<App />`), `src/App.jsx`, a `vite.config.js` with `@vitejs/plugin-react`, and **oxlint** for linting (`--eslint`
gives you ESLint instead). The `react-compiler` templates add the React Compiler. Vite 8 bundles with Rolldown and
transforms with Oxc, so a dev server starts in well under a second. Full-stack frameworks such as Next.js (Session 11)
are the other recommended starting point when you need server rendering.

This session's code is one Vite project: `npm run dev` opens a gallery with a tab per topic, and `npm run task
<folder>` runs a task's tests with **Vitest** and **Testing Library** (Session 5 teaches testing; for now, read the
test file to see what's expected).

::: deprecated Create React App → Vite (or a framework)
#### What it is
**Create React App** (`npx create-react-app my-app`) was the official way to start a React project from 2016: one
command that set up webpack, Babel, a dev server and Jest behind `react-scripts`.

#### Why it's deprecated
It stopped being maintained, its webpack setup was slow, it couldn't be configured without "ejecting", and it had no
answer for routing, data fetching or server rendering. The React team officially deprecated it on 14 February 2025.

#### What replaced it
**Vite** for single-page apps (`npm create vite@latest`), or a full-stack framework such as **Next.js** or React
Router's framework mode. Both start faster, build faster and are actively maintained.

#### When you'll still see it
In most React projects started before 2023 (a `react-scripts` dependency in `package.json`) and in older tutorials.
Moving such a project to Vite is mostly changing the scripts, `index.html` and environment variable names.
:::

::: ar
JavaScript العادي في كورس 05 كان imperative: نبحث عن العنصر ونغيّر نصه بأيدينا. React طريقة declarative: نكتب شكل الواجهة للبيانات الحالية و React يجعل الصفحة مطابقة لها.
المفاهيم الأساسية: الـ components دوال تُرجع واجهة، و JSX لوصفها، والـ props بيانات من الأب إلى الابن للقراءة فقط، والـ state بيانات يملكها الـ component وتغييرها يعيد الرسم، والبيانات تنزل والأحداث تصعد، والـ virtual DOM يقارن ويغيّر ما اختلف فقط.
React 19 هو الإصدار الحالي، و React Compiler يعمل memoization تلقائياً. نبدأ المشروع بـ Vite، و Create React App قديم ومتوقف منذ فبراير 2025.
:::

```slide
type: cards
title: React's core ideas
cards:
  - title: "Components"
    text: "Functions that return UI, composed into a tree."
    icon: "≡"
  - title: "Declarative"
    text: "Describe the result for the data; React updates the page."
    icon: "✓"
    color: teal
  - title: "Props and state"
    text: "Data in from the parent; data the component owns."
    icon: "⇄"
  - title: "Reconciliation"
    text: "Compare the new UI with the last; change only what differs."
    icon: "◐"
    color: teal
notes: |
  Open ShopLite milestone 5's cart.ts next to the React cart later in the course: the React version has no code that
  finds elements or updates the count by hand.
```

```slide
type: compare
title: Imperative or declarative?
left:
  label: "Course 05"
  color: danger
  title: Change the DOM step by step
  items:
    - "countEl.textContent = cart.length"
    - "Every change needs update code"
    - "The page and the data drift apart"
right:
  label: "React"
  color: teal
  title: Describe the UI for the data
  items:
    - "<p>{cart.length} items</p>"
    - "Change the data; React re-renders"
    - "The page always matches the state"
notes: |
  Declarative doesn't mean slower: React batches the changes and touches only the DOM nodes that differ.
```

```slide
type: code
title: A new project with Vite
lang: bash
file: src/main.jsx
steps:
  - caption: "**Create** the project from the react template."
    code: |
      npm create vite@latest shoplite-react -- --template react
      cd shoplite-react
      npm install
      npm run dev
  - caption: "**index.html** has the root; **main.jsx** renders the app into it."
    lang: jsx
    code: |
      import { StrictMode } from "react";
      import { createRoot } from "react-dom/client";
      import { App } from "./App.jsx";

      createRoot(document.getElementById("root")).render(
        <StrictMode>
          <App />
        </StrictMode>,
      );
  - caption: "**App.jsx**: your first component."
    lang: jsx
    code: |
      export function App() {
        return <h1>ShopLite</h1>;
      }
notes: |
  Run the session's code: cd code, npm install, npm run dev. The gallery has a tab for each topic of the session.
```

```slide
type: section
title: JSX Syntax
subtitle: HTML-like markup inside JavaScript, and what it compiles to
```

## JSX Syntax

**JSX** lets you write markup inside JavaScript. It isn't HTML and it isn't a string: the build step (Vite, with Oxc)
turns every JSX tag into a function call that creates a **React element**, a plain object describing what to show.

```jsx
const element = <h1 className="title">Arc LED desk lamp</h1>;

// compiles to (the automatic runtime, React 17+):
import { jsx } from "react/jsx-runtime";
const element = jsx("h1", { className: "title", children: "Arc LED desk lamp" });

// which returns an object like:
// { type: "h1", props: { className: "title", children: "Arc LED desk lamp" }, key: null }
```

Older code used the **classic runtime**, `React.createElement("h1", { className: "title" }, "…")`, which is why old
files start with `import React from "react"`. With the automatic runtime that import isn't needed.

### The rules

1. **One root element.** A component returns one element; wrap siblings in a parent or a **fragment** `<>…</>`
   (`<Fragment key=…>` when it needs a key).
2. **Close every tag**: `<img />`, `<br />`, `<input />`.
3. **`className` instead of `class`, `htmlFor` instead of `for`**, because JSX attributes are JavaScript property
   names.
4. **camelCase attributes and events**: `onClick`, `tabIndex`, `maxLength`. Only `aria-*` and `data-*` keep their
   dashes.
5. **`{ }` holds any JavaScript expression**: variables, calls, ternaries, `&&`, `map()`. Not statements (`if`,
   `for`): compute those before the `return`.
6. **`style` takes an object** with camelCase properties: `style={{ fontWeight: 700 }}`.
7. **Attribute values** are strings in quotes or expressions in braces: `width={400}` passes a number.
8. **Text is escaped.** `{"<script>"}` shows the characters; React never turns a string into HTML, which protects
   against XSS (Course 05). `dangerouslySetInnerHTML` exists for trusted HTML and is named to discourage its use.
9. **Comments** go inside braces: `{/* a comment */}`.

```jsx
export function JsxBasics() {
  const onSale = lamp.was !== null;
  return (
    <article className="card">
      <img src={`/images/products/${lamp.id}-400.jpg`} alt="" width={400} height={300} />
      <h3>{lamp.name}</h3>
      <p className="price">
        {formatEGP(lamp.price)} {onSale && <del>{formatEGP(lamp.was)}</del>}
      </p>
      <label htmlFor="qty">Quantity</label> <input id="qty" type="number" defaultValue={1} min={1} />
    </article>
  );
}
```

`true`, `false`, `null` and `undefined` render nothing, which is what makes `{onSale && <del>…</del>}` work. Watch
out for numbers: `{count && <p>…</p>}` renders `0` when `count` is 0 (Session 2, conditional rendering).

::: ar
JSX كتابة شبيهة بـ HTML داخل JavaScript، لكنها ليست HTML ولا نصاً: أداة البناء تحوّل كل وسم إلى استدعاء دالة jsx() يُنشئ React element، وهو كائن عادي يصف ما يُعرض. الكود القديم كان يستخدم React.createElement.
القواعد: عنصر جذر واحد أو fragment، وإغلاق كل وسم، و className بدل class و htmlFor بدل for، وخصائص camelCase مثل onClick، والأقواس { } لأي تعبير JavaScript، و style يأخذ كائناً، والنصوص تُهرَّب تلقائياً فتحمي من XSS.
true و false و null لا تظهر، لكن الرقم 0 يظهر.
:::

```slide
type: code
title: JSX
lang: jsx
file: examples/01-jsx/JsxBasics.jsx
steps:
  - caption: "JSX compiles to **jsx()** calls that create **elements** (plain objects)."
    code: |
      const element = <h1 className="title">Arc LED desk lamp</h1>;

      // becomes
      const element = jsx("h1", { className: "title", children: "Arc LED desk lamp" });
  - caption: "**One root**, **closed tags**, **className** and **htmlFor**."
    code: |
      return (
        <article className="card">
          <img src={`/images/products/${lamp.id}-400.jpg`} alt="" width={400} height={300} />
          <label htmlFor="qty">Quantity</label> <input id="qty" type="number" />
        </article>
      );
  - caption: "**{ }** for expressions; **&&** for optional parts; **style** as an object."
    code: |
      <h3>{lamp.name}</h3>
      <p className="price">
        {formatEGP(lamp.price)} {onSale && <del>{formatEGP(lamp.was)}</del>}
      </p>
      <p style={{ color: "var(--teal)", fontWeight: 700 }}>{lamp.stock} in stock</p>
  - caption: "**Fragments** group siblings without an extra element."
    code: |
      return (
        <>
          <h2>Specifications</h2>
          <dl>…</dl>
        </>
      );
notes: |
  Tab 1 of the gallery shows the same card built with jsx() and with createElement(). Ask: why does
  {"<script>"} appear as text?
```

```slide
type: cards
title: The JSX rules
cards:
  - title: "One root"
    text: "Wrap siblings in a parent or <>…</>."
    icon: "○"
  - title: "Close every tag"
    text: "<img />, <br />, <input />"
    icon: "/"
    color: teal
  - title: "className, htmlFor"
    text: "Attributes are camelCase property names."
    icon: "A"
  - title: "{ expressions }"
    text: "Values, calls, ternaries, map(). Not if or for."
    icon: "{}"
    color: teal
notes: |
  Most first-week React errors are one of these four. The browser console and the editor both point at the line.
```

```slide
type: lab
label: Task
title: "Task 01: JSX and function components"
goal: Price, StockBadge and ProductCard.
tasks:
  - "Open `code/tasks/01-jsx-components/components.jsx`"
  - "Price: formatted price; on sale, the old price and Save N%"
  - "StockBadge: Sold out, Only N left, In stock"
  - "ProductCard: image, name, Price, StockBadge, description, button"
  - "Disable Add to cart when the stock is 0"
starter: code/tasks/01-jsx-components/
done:
  - "npm run task tasks/01-jsx-components: 8 tests pass"
notes: |
  The comments above each component give the exact markup the tests expect. Solution in
  code/solutions/01-jsx-components/.
```

::: task Task 01: JSX and function components
In `code/tasks/01-jsx-components/components.jsx`, write `Price` (the formatted price; when `was` is higher, a `<del>`
with the old price and a `Save N%` badge), `StockBadge` (Sold out at 0, "Only N left" up to 10, otherwise In stock) and
`ProductCard` (an `<article class="card">` with the image, the name in an `<h3>`, a `Price`, a `StockBadge`, the
description and an "Add to cart" button that's disabled when the product is sold out).
:::

::: solution
```jsx
export function Price({ price, was = null }) {
  const onSale = was !== null && was > price;
  return (
    <p className="price">
      {formatEGP(price)}
      {onSale && (
        <>
          {" "}<del>{formatEGP(was)}</del>{" "}
          <span className="badge badge--sale">Save {Math.round(((was - price) / was) * 100)}%</span>
        </>
      )}
    </p>
  );
}

export function StockBadge({ stock }) {
  if (stock === 0) return <span className="badge badge--out">Sold out</span>;
  if (stock <= 10) return <span className="badge badge--low">Only {stock} left</span>;
  return <span className="badge">In stock</span>;
}

export function ProductCard({ product }) {
  return (
    <article className="card">
      <img src={`/images/products/${product.id}-400.jpg`} alt="" width={400} height={300} />
      <h3>{product.name}</h3>
      <Price price={product.price} was={product.was} />
      <StockBadge stock={product.stock} />
      <p>{product.description}</p>
      <button type="button" disabled={product.stock === 0}>Add to cart</button>
    </article>
  );
}
```

`{" "}` adds a space that JSX would otherwise drop between elements on separate lines. The image is decorative
(`alt=""`) because the name is right next to it.
:::

```slide
type: section
title: "Components: Functional and Class Components"
subtitle: Two ways to write a component, and how to compose them
```

## Components: Functional and Class Components

### Function components

A **component** is a function whose name starts with a **capital letter** and that returns JSX (or `null` for
nothing). React calls it; you never call it yourself. Use it like a tag:

```jsx
export function StockBadge({ stock }) {
  if (stock === 0) return <span className="badge badge--out">Sold out</span>;
  if (stock <= 10) return <span className="badge badge--low">Only {stock} left</span>;
  return <span className="badge">In stock</span>;
}

<StockBadge stock={8} />
```

The capital letter matters: `<stockBadge />` would be treated as an unknown HTML tag. Components are **composed**:
`ProductCard` uses `Price` and `StockBadge`; `ProductList` uses `ProductCard`; `App` uses everything. Good components
are small and do one job, so they can be reused and tested on their own. Keep one component per concern, define
components at the top level of a module (never inside another component), and export them with named exports.

**`children`** is the content between the opening and closing tags. A component that renders `children` doesn't need
to know what's inside, which makes layout components such as panels, cards and modals reusable:

```jsx
export function Panel({ title, tone = "info", children }) {
  return (
    <section className={`panel panel--${tone}`} aria-label={title}>
      <h3>{title}</h3>
      {children}
    </section>
  );
}

<Panel title="Delivery">
  <p>60 EGP in Cairo, Alexandria and Giza. Free from 1,000 EGP.</p>
</Panel>
```

### Class components

Before hooks (React 16.8, 2019), components that needed state or lifecycle methods were **classes**. They extend
`React.Component`, read props from `this.props`, keep state in `this.state`, change it with `this.setState()`, and
return JSX from a `render()` method:

```jsx
import { Component } from "react";

export class ClassCounter extends Component {
  state = { count: 0 };

  increment = () => {
    this.setState((prev) => ({ count: prev.count + 1 }));
  };

  render() {
    return <button onClick={this.increment}>Clicked {this.state.count} times</button>;
  }
}
```

The `state = …` class field and the arrow-function method avoid two classic chores: a `constructor` with
`super(props)`, and `this.handleClick = this.handleClick.bind(this)` (without `bind`, `this` is `undefined` when
React calls the handler). The gallery's tab 3 shows the same counter written all three ways.

| | Function component | Class component |
|---|---|---|
| Props | Function parameter | `this.props` |
| State | `useState` | `this.state` + `this.setState` |
| Side effects | `useEffect` | Lifecycle methods |
| `this` | None | Everywhere, with binding pitfalls |
| Reusing logic | Custom hooks (Session 6) | HOCs and render props (Session 2) |
| Status | **The default for new code** | Still supported; needed for error boundaries |

**Write function components.** Learn classes because large codebases still contain them, and because **error
boundaries** (in Lifecycle Methods below) can only be classes.

::: ar
الـ component دالة اسمها يبدأ بحرف كبير وتُرجع JSX أو null، و React هو من يستدعيها ونستخدمها كوسم. نركّب الـ components معاً: ProductCard يستخدم Price و StockBadge. الـ children هو المحتوى بين وسم الفتح والإغلاق، ويجعل مكونات مثل Panel قابلة لإعادة الاستخدام.
قبل الـ hooks كانت الـ components التي تحتاج state أو lifecycle تُكتب كـ class ترث من Component، وتقرأ this.props وتستخدم this.state و this.setState ودالة render. نكتب اليوم function components، ونتعلم الـ classes لأنها موجودة في كود قديم كثير، ولأن الـ error boundary لا يُكتب إلا كـ class.
:::

```slide
type: code
title: Function and class components
lang: jsx
file: examples/03-class-components/ClassComponents.jsx
steps:
  - caption: "A **function component**: capital name, returns JSX."
    code: |
      export function StockBadge({ stock }) {
        if (stock === 0) return <span className="badge badge--out">Sold out</span>;
        if (stock <= 10) return <span className="badge badge--low">Only {stock} left</span>;
        return <span className="badge">In stock</span>;
      }
  - caption: "**Composition** and **children**."
    code: |
      export function Panel({ title, children }) {
        return (
          <section className="panel" aria-label={title}>
            <h3>{title}</h3>
            {children}
          </section>
        );
      }

      <Panel title="Delivery"><p>Free from 1,000 EGP.</p></Panel>
  - caption: "A **class component**: this.props, this.state, setState, render()."
    code: |
      export class ClassCounter extends Component {
        state = { count: 0 };

        increment = () => {
          this.setState((prev) => ({ count: prev.count + 1 }));
        };

        render() {
          return <button onClick={this.increment}>Clicked {this.state.count} times</button>;
        }
      }
  - caption: "The same counter **as a function** with useState."
    code: |
      export function FunctionCounter() {
        const [count, setCount] = useState(0);
        return <button onClick={() => setCount((c) => c + 1)}>Clicked {count} times</button>;
      }
notes: |
  Tab 3 shows the old constructor + bind style too. Ask what happens if you remove the bind (this is undefined).
```

```slide
type: compare
title: Function or class component?
left:
  label: "class … extends Component"
  color: mist
  title: Class components
  items:
    - "this.props, this.state, setState"
    - "Lifecycle methods for side effects"
    - "Still needed for error boundaries"
right:
  label: "function …()"
  color: teal
  title: Function components
  items:
    - "Props as a parameter, hooks for state"
    - "No this, less code, easier to test"
    - "The default for all new code"
notes: |
  React has no plans to remove class components. You'll read them for years; you'll rarely write new ones.
```

```slide
type: section
title: Props and State Management
subtitle: Data in from the parent, data the component owns
```

## Props and State Management

### Props

**Props** (properties) are how a parent passes data to a child. They arrive as one object, usually destructured in
the parameter list:

```jsx
function ProductRow({ product, highlight = false, onSelect, extra }) {
  return (
    <li style={{ fontWeight: highlight ? 700 : 400 }}>
      {product.name} {extra} <button onClick={() => onSelect(product)}>Select</button>
    </li>
  );
}

<ProductRow product={lamp} highlight onSelect={handleSelect} extra={<Badge label="Sale" />} />
```

- Any value can be a prop: strings, numbers, booleans (a bare `highlight` means `true`), objects, arrays, functions
  and even JSX.
- **Defaults** go in the destructuring: `tone = "info"`.
- **Props are read-only.** A component must never change its props; if a value needs to change, it's state
  (somewhere).
- **Function props** are how children talk to parents: the parent passes `onSelect`, the child calls it. Data flows
  down, events flow up.
- `{...rest}` collects the remaining props, and `<div {...rest}>` spreads them onto an element, which is useful for
  passing `aria-*` and other attributes through.

::: deprecated `defaultProps` and `propTypes` → default parameters and TypeScript
#### What it is
Components used to declare defaults and runtime type checks as static properties:

```jsx
ProductRow.defaultProps = { highlight: false };
ProductRow.propTypes = { product: PropTypes.object.isRequired, onSelect: PropTypes.func };
```

#### Why it's deprecated
React 19 **ignores `defaultProps` on function components** and **no longer checks `propTypes`** at all (the
`prop-types` package does nothing on its own). Default parameters do the same job natively, and TypeScript catches
type errors before the code runs instead of logging warnings at run time.

#### What replaced it
Default values in the destructuring (`{ highlight = false }`) and TypeScript types for props (Session 3 onwards).
`defaultProps` still works on class components.

#### When you'll still see it
In most React code written before 2023, and in component libraries that supported old React versions.
:::

### State with `useState`

**State** is data that belongs to a component and changes over time: a quantity, whether a menu is open, what's typed
in a field. `useState` returns the current value and a setter:

```jsx
import { useState } from "react";

export function QuantityPicker({ max = 10 }) {
  const [qty, setQty] = useState(1);
  return (
    <span className="qty">
      <button aria-label="Decrease quantity" disabled={qty <= 1} onClick={() => setQty(qty - 1)}>−</button>
      <output>{qty}</output>
      <button aria-label="Increase quantity" disabled={qty >= max} onClick={() => setQty(qty + 1)}>+</button>
    </span>
  );
}
```

Calling the setter **schedules a re-render**: React calls the component again, and this time `useState` returns the
new value. Things to know:

- **State is a snapshot.** Inside one event handler, `qty` is the value from the render that created the handler.
  Calling `setQty(qty + 1)` three times adds one, not three. When the next value depends on the previous one, use
  the **updater form**: `setQty((q) => q + 1)`.
- **Never mutate state.** `items.push(p)` changes the array without React knowing. Create a new value:
  `setItems([...items, p])`, `setUser({ ...user, name })`. React compares the old and new values with `Object.is`.
- **Hooks rules**: call `useState` (and every hook) at the top level of a component, never inside conditions, loops
  or nested functions, so React can match each call to its state on every render.
- **Each instance has its own state.** Two `<QuantityPicker />` elements keep separate quantities.
- **Initial value only once.** `useState(1)` uses `1` on the first render only; pass a function
  (`useState(() => expensive())`) when computing it is costly.

### Managing state

- **Derive, don't duplicate.** If a value can be computed from props or other state (a filtered list, a total, "is
  the cart empty"), compute it during rendering. Storing it as state creates two sources of truth that can disagree.
- **Lift state up.** When two components need the same state, move it to their **closest common parent** and pass it
  down as props, with function props to change it. The children become **controlled**: they show what the parent
  gives them and ask it to change.
- **Keep state as local as possible**, and lift it only as far as needed. Session 4 (Redux) and Session 8 (Context)
  handle state that many distant components share.

```jsx
export function MiniCart() {
  const [items, setItems] = useState([]);            // the parent owns the cart
  return (
    <>
      <AddList onAdd={(p) => setItems([...items, p])} />  {/* a child changes it through a function prop */}
      <CartTotal items={items} />                         {/* another child reads it */}
    </>
  );
}
```

In class components, state is one object in `this.state`, and `this.setState(partial)` **merges** the partial object
into it (useState replaces the value). It also batches updates, so the updater form
`this.setState((prev) => ({ count: prev.count + 1 }))` is needed in the same situations.

::: ar
الـ props بيانات يمرّرها الأب إلى الابن ككائن واحد، ويمكن أن تكون أي قيمة حتى دوال و JSX. القيم الافتراضية في الـ destructuring، والـ props للقراءة فقط، والدوال كـ props هي طريقة الابن لإبلاغ الأب: البيانات تنزل والأحداث تصعد. defaultProps و propTypes قديمة ولا يعمل بها React 19 مع الدوال.
الـ state بيانات يملكها الـ component وتتغير، و useState يُرجع القيمة ودالة لتغييرها، وتغييرها يعيد الرسم. الـ state لقطة ثابتة داخل الحدث، فنستخدم صيغة الـ updater عند الاعتماد على القيمة السابقة، ولا نعدّل الـ state مباشرة بل ننشئ قيمة جديدة، ونستدعي الـ hooks في أعلى الـ component فقط.
نحسب القيم المشتقة بدل تخزينها، ونرفع الـ state لأقرب أب مشترك عندما يحتاجه أكثر من component، ونبقيه محلياً قدر الإمكان.
:::

```slide
type: code
title: Props and state
lang: jsx
file: examples/05-state/StateExamples.jsx
steps:
  - caption: "**Props**: destructured, with **defaults**; function props send events up."
    code: |
      function ProductRow({ product, highlight = false, onSelect }) {
        return (
          <li style={{ fontWeight: highlight ? 700 : 400 }}>
            {product.name} <button onClick={() => onSelect(product)}>Select</button>
          </li>
        );
      }
  - caption: "**useState**: a value and a setter; the setter re-renders."
    code: |
      const [qty, setQty] = useState(1);

      <button disabled={qty <= 1} onClick={() => setQty(qty - 1)}>−</button>
      <output>{qty}</output>
  - caption: "State is a **snapshot**: use the **updater** when the next value depends on the last."
    code: |
      setCount(count + 1); setCount(count + 1); setCount(count + 1);       // +1
      setCount((c) => c + 1); setCount((c) => c + 1); setCount((c) => c + 1); // +3
  - caption: "**Derive** values; **lift** shared state to the parent; never mutate."
    code: |
      const visible = PRODUCTS.filter((p) => !category || p.category === category);

      const [items, setItems] = useState([]);
      <AddList onAdd={(p) => setItems([...items, p])} />
      <CartTotal items={items} />
notes: |
  Tab 5: click "+3 (wrong)" and "+3 (updater)". Then show the MiniCart: AddList and CartTotal never talk to each
  other; the parent owns the items.
```

```slide
type: diagram
title: Lifting state up
steps:
  - caption: "Two siblings need the **same** cart."
    nodes:
      - { id: a, label: "AddList", x: 1.4, y: 1.6, w: 3.4, h: 0.9, style: mist }
      - { id: t, label: "CartTotal", x: 7.6, y: 1.6, w: 3.4, h: 0.9, style: mist }
    edges: []
  - caption: "The **parent** owns the state, passes it **down**, and receives events **up**."
    nodes:
      - { id: p, label: "MiniCart: [items, setItems]", x: 3.8, y: 0.2, w: 4.8, h: 0.9, style: accent }
      - { id: a2, label: "AddList onAdd={…}", x: 0.8, y: 2.2, w: 4.2, h: 0.9, style: teal }
      - { id: t2, label: "CartTotal items={items}", x: 7.4, y: 2.2, w: 4.2, h: 0.9, style: teal }
    edges:
      - [p, a2]
      - [p, t2]
notes: |
  The rule of thumb: put state in the closest common parent of everything that reads or changes it.
```

```slide
type: lab
label: Task
title: "Task 02: props and state"
goal: Own state, controlled components and lifted state.
tasks:
  - "Open `code/tasks/02-props-state/state.jsx`"
  - "QuantityPicker: its own state, 1 to max"
  - "QtyStepper: the same picker, controlled by props"
  - "CartSummary: count, subtotal, free delivery from 1,000 EGP"
  - "MiniShop: owns the quantities, passes them down"
starter: code/tasks/02-props-state/
done:
  - "npm run task tasks/02-props-state: 7 tests pass"
notes: |
  One test checks that QtyStepper does not change its own display when clicked: a controlled component waits for the
  parent. Solution in code/solutions/02-props-state/.
```

::: task Task 02: Props and state
In `code/tasks/02-props-state/state.jsx`, write `QuantityPicker` (its own quantity from 1 to `max`, default 10),
`QtyStepper` (the same picker, but controlled: it shows `value` and calls `onChange`), `CartSummary` (count, subtotal,
and "Free delivery" or "Add … more for free delivery" from its `items` prop) and `MiniShop` (owns a quantity per
product, renders a `QtyStepper` for each and a `CartSummary` of everything with a quantity above 0).
:::

::: solution
```jsx
export function QtyStepper({ value, min = 1, max = 10, label = "quantity", onChange }) {
  return (
    <span className="qty">
      <button type="button" aria-label={`Decrease ${label}`} disabled={value <= min} onClick={() => onChange(value - 1)}>−</button>
      <output>{value}</output>
      <button type="button" aria-label={`Increase ${label}`} disabled={value >= max} onClick={() => onChange(value + 1)}>+</button>
    </span>
  );
}

export function CartSummary({ items }) {
  const count = items.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = items.reduce((sum, i) => sum + i.qty * i.product.price, 0);
  return (
    <section aria-label="Cart summary">
      <p>{count} {count === 1 ? "item" : "items"} · {formatEGP(subtotal)}</p>
      {count > 0 &&
        (subtotal >= 1000 ? <p>Free delivery</p> : <p>Add {formatEGP(1000 - subtotal)} more for free delivery</p>)}
    </section>
  );
}

export function MiniShop({ products }) {
  const [quantities, setQuantities] = useState(() => Object.fromEntries(products.map((p) => [p.id, 0])));
  const items = products.filter((p) => quantities[p.id] > 0).map((p) => ({ product: p, qty: quantities[p.id] }));
  return (
    <>
      <ul>
        {products.map((p) => (
          <li key={p.id}>
            {p.name}{" "}
            <QtyStepper value={quantities[p.id]} min={0} max={p.stock} label={p.name}
              onChange={(qty) => setQuantities({ ...quantities, [p.id]: qty })} />
          </li>
        ))}
      </ul>
      <CartSummary items={items} />
    </>
  );
}
```

`QuantityPicker` is the gallery's tab 5 version. `CartSummary` stores nothing: the count and subtotal are derived from
`items` on every render. `{ ...quantities, [p.id]: qty }` creates a new object instead of changing the old one.
:::

```slide
type: section
title: Lifecycle Methods
subtitle: Mounting, updating, unmounting, and error boundaries
```

## Lifecycle Methods

Every component instance goes through three phases: it **mounts** (appears on the page for the first time),
**updates** (re-renders because its props or state changed) and **unmounts** (is removed). Class components react to
each phase with **lifecycle methods**; function components use the `useEffect` hook (Session 6 goes deeper).

| Phase | Class methods, in order | Typical use | Hook equivalent |
|---|---|---|---|
| Mounting | `constructor` → `static getDerivedStateFromProps` → `render` → **`componentDidMount`** | Start timers, fetch, subscribe, measure the DOM | `useEffect(() => { … }, [])` |
| Updating | `getDerivedStateFromProps` → `shouldComponentUpdate` → `render` → `getSnapshotBeforeUpdate` → **`componentDidUpdate`** | React to changed props or state (refetch for a new id) | `useEffect(() => { … }, [id])` |
| Unmounting | **`componentWillUnmount`** | Clear timers, unsubscribe, cancel requests | The cleanup function returned by `useEffect` |
| Errors | `static getDerivedStateFromError` → `componentDidCatch` | Show a fallback, report the error | None: still class-only |

```jsx
export class ClassClock extends Component {
  state = { now: new Date() };
  componentDidMount() {
    this.timer = setInterval(this.tick, 1000);   // the DOM exists: start the timer
  }
  componentWillUnmount() {
    clearInterval(this.timer);                    // stop it, or it keeps running after the clock is gone
  }
  tick = () => this.setState({ now: new Date() });
  render() {
    return <p>{this.state.now.toLocaleTimeString("en-EG")}</p>;
  }
}

// The same clock with a hook: setup and cleanup live together
export function HookClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  return <p>{now.toLocaleTimeString("en-EG")}</p>;
}
```

- **`componentDidUpdate(prevProps, prevState)`** must compare before acting: `if (prevProps.id !== this.props.id)`.
  Calling `setState` unconditionally there loops forever.
- **`shouldComponentUpdate`** returns `false` to skip a render; `PureComponent` does a shallow comparison for you. In
  function components, `memo` does the same, and the React Compiler does it automatically.
- **`getSnapshotBeforeUpdate`** reads the DOM (a scroll position) just before React changes it, and passes the value
  to `componentDidUpdate`.
- In development, **StrictMode mounts every component, unmounts it and mounts it again** once, so a missing cleanup
  shows up straight away (two timers running, two subscriptions). Production mounts once.

### Error boundaries

A JavaScript error while rendering one component would otherwise unmount the whole app, leaving a blank page. An
**error boundary** is a class component that catches errors thrown while rendering its children and shows a fallback
instead:

```jsx
export class ErrorBoundary extends Component {
  state = { error: null };
  static getDerivedStateFromError(error) {
    return { error };                          // render the fallback next time
  }
  componentDidCatch(error, info) {
    reportError(error, info.componentStack);   // log it (to a service such as Sentry)
  }
  render() {
    if (this.state.error) {
      return (
        <div role="alert">
          <p>Something went wrong.</p>
          <button onClick={() => this.setState({ error: null })}>Try again</button>
        </div>
      );
    }
    return this.props.children;
  }
}
```

Error boundaries catch errors in rendering, lifecycle methods and constructors of the components below them. They
**don't** catch errors in event handlers (use `try`/`catch` there), in asynchronous code, or in the boundary itself.
Put one around each independent area (a product card, the reviews, the whole page) so one failure stays contained.

::: deprecated `componentWillMount`, `componentWillReceiveProps`, `componentWillUpdate` → `componentDidMount`, `componentDidUpdate` and `useEffect`
#### What it is
Three lifecycle methods that ran **before** rendering: `componentWillMount` (before the first render),
`componentWillReceiveProps(nextProps)` (before re-rendering with new props) and `componentWillUpdate`.

#### Why it's deprecated
With concurrent rendering, React can start a render, pause it, throw it away and start again, so "will" methods could
run several times for one update. Code that fetched or subscribed in them leaked or ran twice. React 16.3 renamed them
`UNSAFE_componentWillMount` and so on, and they warn in StrictMode.

#### What replaced it
Side effects go in `componentDidMount` and `componentDidUpdate` (or `useEffect`); state derived from props uses
`static getDerivedStateFromProps` (rarely needed: usually compute the value while rendering, or reset with a `key`);
reading the DOM before an update uses `getSnapshotBeforeUpdate`.

#### When you'll still see it
In class components written before 2018, as `UNSAFE_` methods in codebases that were upgraded without being fixed.
:::

::: ar
كل component يمر بثلاث مراحل: mounting عند ظهوره أول مرة، و updating عند إعادة رسمه، و unmounting عند إزالته. الـ class components تستخدم lifecycle methods: componentDidMount لبدء المؤقتات والجلب، و componentDidUpdate مع مقارنة القيم السابقة، و componentWillUnmount للتنظيف. في الدوال نستخدم useEffect ودالة التنظيف.
في وضع التطوير StrictMode يركّب الـ component ثم يزيله ثم يركّبه مرة أخرى لكشف التنظيف الناقص.
الـ error boundary هو class يلتقط أخطاء الرسم في أبنائه بـ getDerivedStateFromError و componentDidCatch ويعرض بديلاً، ولا يلتقط أخطاء معالجات الأحداث أو الكود غير المتزامن. الدوال componentWillMount و componentWillReceiveProps و componentWillUpdate قديمة.
:::

```slide
type: diagram
title: The class lifecycle
steps:
  - caption: "**Mounting**: render, then componentDidMount."
    nodes:
      - { id: c, label: "constructor", x: 0.4, y: 1.4, w: 2.6, h: 0.9, style: mist }
      - { id: r, label: "render", x: 3.6, y: 1.4, w: 2.2, h: 0.9, style: accent }
      - { id: d, label: "React updates the DOM", x: 6.4, y: 1.4, w: 3.0, h: 0.9, style: mist }
      - { id: m, label: "componentDidMount", x: 9.9, y: 1.4, w: 2.4, h: 0.9, style: teal }
    edges:
      - [c, r]
      - [r, d]
      - [d, m]
  - caption: "**Updating**: new props or state → render → componentDidUpdate."
    nodes:
      - { id: s, label: "setState / new props", x: 0.4, y: 1.4, w: 3.0, h: 0.9, style: mist }
      - { id: scu, label: "shouldComponentUpdate", x: 3.8, y: 1.4, w: 3.0, h: 0.9, style: mist }
      - { id: r2, label: "render", x: 7.2, y: 1.4, w: 2.0, h: 0.9, style: accent }
      - { id: u, label: "componentDidUpdate", x: 9.7, y: 1.4, w: 2.6, h: 0.9, style: teal }
    edges:
      - [s, scu]
      - [scu, r2]
      - [r2, u]
  - caption: "**Unmounting**: componentWillUnmount cleans up."
    nodes:
      - { id: x, label: "removed from the tree", x: 2.4, y: 1.4, w: 3.6, h: 0.9, style: mist }
      - { id: w, label: "componentWillUnmount", x: 6.8, y: 1.4, w: 3.4, h: 0.9, style: teal }
    edges:
      - [x, w]
notes: |
  Tab 6 logs every method as it runs. Unmount and mount the logger, then click it, and compare with the diagram.
```

```slide
type: code
title: Lifecycle methods and error boundaries
lang: jsx
file: examples/06-lifecycle/Lifecycle.jsx
steps:
  - caption: "**Mount** starts the timer; **unmount** clears it."
    code: |
      export class ClassClock extends Component {
        state = { now: new Date() };
        componentDidMount() {
          this.timer = setInterval(this.tick, 1000);
        }
        componentWillUnmount() {
          clearInterval(this.timer);
        }
        tick = () => this.setState({ now: new Date() });
        render() {
          return <p>{this.state.now.toLocaleTimeString("en-EG")}</p>;
        }
      }
  - caption: "**componentDidUpdate** compares before acting."
    code: |
      componentDidUpdate(prevProps) {
        if (prevProps.productId !== this.props.productId) {
          this.loadReviews(this.props.productId);
        }
      }
  - caption: "The **hook** version: setup and cleanup together."
    code: |
      useEffect(() => {
        const timer = setInterval(() => setNow(new Date()), 1000);
        return () => clearInterval(timer);
      }, []);
  - caption: "An **error boundary**: a fallback instead of a blank page."
    code: |
      static getDerivedStateFromError(error) {
        return { error };
      }
      componentDidCatch(error, info) {
        reportError(error, info.componentStack);
      }
      render() {
        if (this.state.error) return <div role="alert"><p>Something went wrong.</p></div>;
        return this.props.children;
      }
notes: |
  In tab 6, press "Break this component": only the box with the boundary changes; the rest of the page keeps working.
```

```slide
type: lab
label: Task
title: "Task 03: a countdown and an error boundary"
goal: Lifecycle methods in class components.
tasks:
  - "Open `code/tasks/03-class-lifecycle/classes.jsx`"
  - "Countdown: mm:ss, ticks every second, Offer ended at 0"
  - "componentDidMount, componentDidUpdate, componentWillUnmount"
  - "Call onFinish exactly once"
  - "ErrorBoundary: default or custom fallback, onError, Try again"
starter: code/tasks/03-class-lifecycle/
done:
  - "npm run task tasks/03-class-lifecycle: 8 tests pass"
notes: |
  The tests use fake timers and jump several seconds at once. If the countdown only drops by one, the student used
  this.state inside setState instead of the updater form. Solution in code/solutions/03-class-lifecycle/.
```

::: task Task 03: Class components and lifecycle methods
In `code/tasks/03-class-lifecycle/classes.jsx`, write `Countdown`, a class component that shows "Offer ends in mm:ss",
counts down every second, restarts when its `seconds` prop changes, shows "Offer ended" at zero, calls `onFinish`
once, and clears its interval when unmounted. Then write `ErrorBoundary`, which renders its children, or after an
error calls `onError` and shows `fallback` (or a default alert with a Try again button that renders the children
again).
:::

::: solution
```jsx
const mmss = (total) => `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;

export class Countdown extends Component {
  state = { remaining: this.props.seconds };
  finished = false;

  componentDidMount() {
    this.start();
  }
  componentDidUpdate(prevProps) {
    if (prevProps.seconds !== this.props.seconds) {
      this.finished = false;
      this.setState({ remaining: this.props.seconds });
      this.start();
    }
  }
  componentWillUnmount() {
    clearInterval(this.timer);
  }
  start() {
    clearInterval(this.timer);
    this.timer = setInterval(this.tick, 1000);
  }
  tick = () => {
    this.setState((s) => ({ remaining: Math.max(0, s.remaining - 1) }), this.checkFinished);
  };
  checkFinished = () => {
    if (this.state.remaining === 0 && !this.finished) {
      this.finished = true;
      clearInterval(this.timer);
      this.props.onFinish?.();
    }
  };
  render() {
    const { remaining } = this.state;
    return <p role="timer">{remaining > 0 ? `Offer ends in ${mmss(remaining)}` : "Offer ended"}</p>;
  }
}

export class ErrorBoundary extends Component {
  state = { error: null };
  static getDerivedStateFromError(error) {
    return { error };
  }
  componentDidCatch(error) {
    this.props.onError?.(error);
  }
  render() {
    if (this.state.error) {
      return this.props.fallback ?? (
        <div role="alert">
          <p>Something went wrong.</p>
          <button type="button" onClick={() => this.setState({ error: null })}>Try again</button>
        </div>
      );
    }
    return this.props.children;
  }
}
```

The `finished` flag is an instance field, not state: it doesn't affect what's shown, and it must be up to date
immediately so a second batched tick can't call `onFinish` again.
:::

```slide
type: section
title: Rendering Elements
subtitle: createRoot, root.render, and render then commit
```

## Rendering Elements

An **element** is the smallest building block: a plain object describing what to show (`{ type: "h1", props: … }`).
Elements are **immutable**: once created, you can't change their children or attributes. To update the screen, React
creates new elements and compares them with the previous ones.

### Rendering into the page

A React app has one **root**: a DOM node (the `#root` div in `index.html`) that React manages completely.

```jsx
import { createRoot } from "react-dom/client";

const root = createRoot(document.getElementById("root"));
root.render(<App />);
```

`root.render()` can be called again with a new element; React updates the DOM to match. The gallery's `tick.html`
does that every second with a new element containing the time. Open the Elements panel: only the time's text node
changes, never the heading. That's **reconciliation**: React compares the new tree with the previous one and applies
the minimum changes.

```jsx
function tick() {
  root.render(
    <main>
      <h1>Flash sale</h1>
      <p>It is <strong>{new Date().toLocaleTimeString("en-EG")}</strong>.</p>
    </main>,
  );
}
setInterval(tick, 1000);
```

In a real app you call `root.render(<App />)` once; after that, **state changes** inside components trigger
re-renders. `root.unmount()` removes everything (useful when React is only part of a page). A page can have several
roots, for example when adding React widgets to an existing site.

### Render and commit

Every update goes through the same steps:

1. **Trigger**: the first `root.render()`, or a state change (`setQty(2)`).
2. **Render**: React calls your components to get the new elements. This is pure calculation: no DOM changes yet.
   React may batch several state updates into one render.
3. **Commit**: React compares the result with the previous render and applies the differences to the DOM. Then it
   runs effects (`componentDidMount`, `useEffect`).
4. **Paint**: the browser draws the updated page.

"Rendering" means calling the component, not changing the screen. A component can render without any DOM change if
the result is the same. That's why rendering must be pure: React may call a component more than once (StrictMode does
it on purpose in development) and expects the same result each time.

Server-side, `react-dom/server` renders components to HTML, and `hydrateRoot` attaches React to that HTML in the
browser; Next.js (Session 11) does this for you.

::: deprecated `ReactDOM.render` → `createRoot`
#### What it is
Until React 18, apps started with `ReactDOM.render(<App />, document.getElementById("root"))` from `react-dom`, and
server-rendered apps used `ReactDOM.hydrate`.

#### Why it's deprecated
The old API couldn't support concurrent features (automatic batching everywhere, transitions, Suspense on the client).
React 18 introduced `createRoot` and logged a warning for `ReactDOM.render`; **React 19 removed `ReactDOM.render`,
`ReactDOM.hydrate` and `unmountComponentAtNode`**.

#### What replaced it
`createRoot(container).render(<App />)` and `root.unmount()` from `react-dom/client`; `hydrateRoot(container,
<App />)` for server-rendered HTML.

#### When you'll still see it
In React 16 and 17 code and tutorials. Upgrading means changing the one line in `main.jsx` or `index.js`.
:::

::: ar
الـ element أصغر وحدة، وهو كائن ثابت لا يتغير يصف ما يُعرض. للتطبيق root واحد: عنصر في الصفحة مثل #root، ننشئه بـ createRoot ونعرض فيه بـ root.render(<App />). عند استدعاء render بعنصر جديد يقارن React الشجرة الجديدة بالقديمة ويغيّر الأقل فقط، وهذا هو الـ reconciliation.
كل تحديث يمر بخطوات: trigger ثم render (استدعاء الـ components بدون لمس الـ DOM) ثم commit (تطبيق الفروق على الـ DOM وتشغيل الـ effects) ثم يرسم المتصفح. لذلك يجب أن يكون الـ render نقياً. ReactDOM.render قديمة وأُزيلت في React 19 وبديلها createRoot.
:::

```slide
type: code
title: Rendering elements
lang: jsx
file: examples/07-rendering/tick.jsx
steps:
  - caption: "**createRoot** once, then **render** an element."
    code: |
      import { createRoot } from "react-dom/client";

      const root = createRoot(document.getElementById("root"));
      root.render(<App />);
  - caption: "A **new element** every second; React changes only the text."
    code: |
      function tick() {
        root.render(
          <main>
            <h1>Flash sale</h1>
            <p>It is <strong>{new Date().toLocaleTimeString("en-EG")}</strong>.</p>
          </main>,
        );
      }
      setInterval(tick, 1000);
  - caption: "In an app, **state changes** trigger the re-renders."
    code: |
      const [count, setCount] = useState(0);
      // setCount → render (call the component) → commit (update the DOM) → paint
notes: |
  Open /tick.html with the Elements panel visible: the <h1> never flashes, only the time does.
```

```slide
type: diagram
title: Trigger, render, commit
steps:
  - caption: "A state change **triggers** an update."
    nodes:
      - { id: t, label: "setQty(2)", x: 0.6, y: 1.4, w: 2.6, h: 0.9, style: accent }
      - { id: r, label: "Render: call components", x: 3.9, y: 1.4, w: 3.4, h: 0.9, style: mist }
      - { id: c, label: "Commit: update the DOM", x: 8.0, y: 1.4, w: 3.6, h: 0.9, style: teal }
    edges:
      - [t, r]
      - [r, c]
  - caption: "Commit changes **only what differs**, then effects run."
    nodes:
      - { id: o, label: "old: <output>1</output>", x: 0.6, y: 1.4, w: 3.6, h: 0.9, style: mist }
      - { id: n, label: "new: <output>2</output>", x: 4.6, y: 1.4, w: 3.6, h: 0.9, style: mist }
      - { id: d, label: "DOM: text 1 → 2", x: 8.6, y: 1.4, w: 3.2, h: 0.9, style: teal }
    edges:
      - [o, d]
      - [n, d]
notes: |
  Tab 7 logs every render to the console: clicking re-renders, but only one text node changes in the DOM.
```

## Homework One

Homework one builds **ShopLite's product page** in `code/assignments/homework-one/ProductPage.jsx` from three
components: `Specs` (a description list of the product's specifications), `BuyBox` (the price, a quantity picker up to
the stock, and Add to cart, which calls `onAdd(id, qty)` and shows a confirmation; "Sold out" with no button when the
stock is 0) and `ProductPage` (the heading, the image, the description, the `BuyBox` and the `Specs`). Seven tests
check it (`npm run task assignments/homework-one`).

Rubric (10 points): all tests pass (6); small components with one job each, receiving data through props (2); derived
values (on sale, sold out) computed, not stored in state, and no repeated markup (2).

::: mistakes
- `class` instead of `className`, `for` instead of `htmlFor`, unclosed `<img>` or `<input>`.
- Returning two sibling elements without a wrapper or fragment.
- A lowercase component name (`<productCard />`), which React treats as an HTML tag.
- Defining a component inside another component, so it's recreated (and loses its state) on every render.
- Changing props, or mutating state (`items.push`, `state.count++`) instead of setting a new value.
- `setCount(count + 1)` several times in one handler and expecting several increments (use the updater form).
- Storing derived values (totals, filtered lists) in state, then forgetting to update them.
- Calling hooks inside `if` statements or loops.
- Forgetting to bind class methods (or not using arrow-function fields), so `this` is `undefined`.
- `setState` without a condition in `componentDidUpdate`: an endless loop.
- Starting a timer or subscription without cleaning it up in `componentWillUnmount` (or the effect's cleanup).
- Expecting an error boundary to catch errors in click handlers or promises.
- `{count && …}` rendering a stray `0`.
:::

::: discussion
1. Which parts of ShopLite's milestone 5 pages would become components? Sketch the tree for the products page.
2. For the cart, the header count and the product cards, where should the cart state live, and why?
3. When would you still write a class component in 2026?
4. StrictMode mounts components twice in development. Is that a bug? What does it help you find?
5. React re-renders a component when its parent re-renders. When does that matter, and what can you do about it?
:::

::: quiz
1. What does "declarative" mean in React, compared with the DOM code of Course 05?
2. What are the virtual DOM and reconciliation?
3. Which tool does the React team recommend for a new single-page app, and what replaced Create React App?
4. What does JSX compile to?
5. Why `className` and `htmlFor` instead of `class` and `for`?
6. Give three JSX rules.
7. Why does `{"<b>hi</b>"}` show the tags instead of bold text?
8. What makes a function a React component?
9. What is `children`, and why is it useful?
10. How does a class component read props, keep state and change it?
11. Why must class methods used as event handlers be bound (or written as arrow functions)?
12. What are props, and can a child change them?
13. How does a child tell its parent that something happened?
14. What does `useState` return, and what does calling the setter do?
15. Why does `setCount(count + 1)` three times in one click add only one?
16. Why must you never mutate state?
17. What does "lifting state up" mean?
18. Name the three lifecycle phases and one method for each.
19. What is the hook equivalent of `componentDidMount` plus `componentWillUnmount`?
20. What does an error boundary catch, and what doesn't it catch?
21. What do `createRoot` and `root.render` do?
22. What are the render and commit phases?
:::

::: answers
1. You describe what the UI should look like for the current data and React updates the DOM to match, instead of writing the steps that change the DOM.
2. React's in-memory description of the UI (the element tree); reconciliation compares the new tree with the previous one and applies only the differences to the real DOM.
3. Vite (or a framework such as Next.js); Create React App was deprecated in February 2025.
4. Calls to `jsx()` / `jsxs()` from `react/jsx-runtime` (or `React.createElement` in the classic runtime), which return element objects.
5. JSX attributes are JavaScript property names, and `class` and `for` are reserved words in JavaScript.
6. Any three: one root element; close every tag; camelCase attributes; `{ }` for expressions; `style` as an object; comments in braces.
7. React escapes strings; it never turns text into HTML, which prevents XSS.
8. A function with a capitalised name that returns JSX (or `null`), used as a tag.
9. The content between a component's opening and closing tags; it lets layout components wrap any content.
10. `this.props`; `this.state`; `this.setState()` (which merges the change and re-renders).
11. React calls the handler without the component as `this`, so `this` would be `undefined`.
12. Data passed from a parent to a child; no, props are read-only.
13. The parent passes a function prop (such as `onSelect`), and the child calls it.
14. The current value and a setter; calling the setter schedules a re-render with the new value.
15. `count` is a snapshot from the current render, so each call sets the same value; use `setCount((c) => c + 1)`.
16. React compares old and new values by reference; a mutated object looks unchanged, so React may not re-render, and other code holding the old value sees it change.
17. Moving shared state to the closest common parent and passing it down as props, with functions to change it.
18. Mounting (`componentDidMount`), updating (`componentDidUpdate`), unmounting (`componentWillUnmount`).
19. `useEffect(() => { … return () => { … }; }, [])`.
20. Errors thrown while rendering, in lifecycle methods and in constructors of its children; not errors in event handlers, asynchronous code or the boundary itself.
21. `createRoot` makes a DOM node a React root; `root.render` renders an element into it (and updates it when called again).
22. Render calls the components to compute the new elements (no DOM changes); commit applies the differences to the DOM and then runs effects.
:::

```slide
type: quiz
question: "Which JSX is valid?"
options:
  - "<img src={src} class=\"card\">"
  - "<img src={src} className=\"card\" />"
  - "<img src=\"{src}\" className=\"card\" />"
  - "<Img src={src} class=\"card\" />"
answer: 1
explain: "className, a closed tag, and braces (not quotes) around the expression."
```

```slide
type: quiz
question: "setQty(qty + 1) runs three times in one click, starting at 1. What is qty after?"
options:
  - "4"
  - "2"
  - "3"
  - "It throws"
answer: 1
explain: "qty is a snapshot (1) for the whole handler, so each call sets 2. Use setQty((q) => q + 1)."
```

```slide
type: quiz
question: "Where do you clear an interval started in componentDidMount?"
options:
  - "render"
  - "componentDidUpdate"
  - "componentWillUnmount"
  - "constructor"
answer: 2
explain: "componentWillUnmount runs when the component is removed; in a hook, the effect's cleanup function."
```

```slide
type: quiz
question: "A click handler throws an error. Does the nearest error boundary catch it?"
options:
  - "Yes, always"
  - "No: use try/catch in the handler"
  - "Only in production"
  - "Only in StrictMode"
answer: 1
explain: "Error boundaries catch errors during rendering and lifecycle methods, not in event handlers or async code."
```

```slide
type: recap
items:
  - "React: declarative UI from components; reconciliation updates the DOM"
  - "Start with Vite; JSX compiles to jsx() calls"
  - "Function components by default; classes for old code and error boundaries"
  - "Props flow down, events flow up; state with useState, never mutated"
  - "Lifecycle: mount, update, unmount; useEffect in functions"
  - "createRoot + render; render (pure) then commit"
notes: |
  Next session: conditional rendering, lists and keys, forms, refs, higher-order components and portals.
```
