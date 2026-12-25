---
track: React Track
course: React
courseShort: RE
courseNo: "08"
session: 6
title: React Hooks
subtitle: State, effects, context, reducers, and your own hooks
glyph: "R"
version: "1.0"
objectives:
  - Explain what hooks are, why they replaced class components, and follow the rules of hooks
  - Use useState correctly with functional updates, lazy initial state, and immutable objects and arrays
  - Use useEffect to synchronise with things outside React, with dependencies and cleanups, and know when not to use it
  - Share a value through the component tree with createContext and useContext (and React 19's use)
  - Manage complex state with useReducer and typed actions
  - Write, compose and test custom hooks, and recognise the other built-in hooks
prerequisites:
  - "Sessions 1–5: components, props, state, events, refs, routing, Redux, TypeScript in React, testing"
  - "JavaScript closures and timers (setTimeout, setInterval)"
materials:
  - "`slides.pptx`: presentation deck"
  - "`code/`: a Vite + React + TypeScript project. `npm run dev` opens the examples gallery; `npm run task <folder>` type-checks and tests a task"
  - "`code/examples/`: useState, useEffect, useContext, useReducer, custom hooks with tests, useId and useLayoutEffect"
  - "`code/tasks/` and `code/solutions/`: a stopwatch and a quantity picker; a cart reducer with context; three custom hooks"
  - "`code/assignments/homework-six/`: a wishlist with a reducer, context and localStorage"
outline:
  - Introduction to React Hooks
  - useState and useEffect
  - useContext
  - useReducer
  - Custom Hooks
flow:
  - "What hooks are, and the rules of hooks"
  - "useState in depth; useEffect, cleanups and fetching; task 01"
  - "useContext and useReducer; task 02"
  - "Custom hooks, testing them, and the other built-in hooks; task 03"
  - "Quiz and homework six"
titleNotes: |
  Every component since Session 1 has used useState. Today we look at hooks properly: why they exist, the rules that
  make them work, how effects really behave, and how to package your own logic as a hook that any component can use.
agendaNotes: |
  Five outline topics, three tasks and a homework. Session 7 builds on this with useMemo, useCallback and the
  performance hooks; Session 8 goes deeper into context.
---

# React Hooks

**Hooks** are functions that let a function component *hook into* React's features: keep state between renders
(`useState`, `useReducer`), run code after rendering to talk to the outside world (`useEffect`), read a shared value
(`useContext`), keep a mutable value or a DOM node (`useRef`), and more. Their names all start with **`use`**. Since
React 16.8 (2019), hooks have been the way to write React: everything a class component could do, a function
component with hooks does more simply, and the logic can be shared in **custom hooks**.

::: ar
الـ hooks دوال تسمح للـ function component باستخدام مزايا React: حفظ الـ state بين مرات الرسم بـ useState و useReducer، وتشغيل كود بعد الرسم للتعامل مع العالم الخارجي بـ useEffect، وقراءة قيمة مشتركة بـ useContext، وغيرها. كل أسمائها تبدأ بـ use. منذ React 16.8 أصبحت الـ hooks الطريقة المعتمدة لكتابة React، ويمكن مشاركة المنطق في custom hooks.
:::

```slide
type: section
title: Introduction to React Hooks
subtitle: What they are, why they exist, and two rules
```

## Introduction to React Hooks

### Why hooks

Before hooks, only **class components** could have state and lifecycle methods (Session 1). That had three problems:

- **Related logic was split up, unrelated logic mixed together.** Subscribing in `componentDidMount` and unsubscribing
  in `componentWillUnmount` put one feature in two places, next to code for other features.
- **Sharing logic was awkward.** Higher-order components (Session 2) and render props wrapped components in layers of
  extra components ("wrapper hell"), and it was hard to see where a prop came from.
- **Classes were harder to learn and to optimise:** `this`, binding event handlers, and methods that tools couldn't
  shrink well.

With hooks, a feature's state and effects sit together in one function, and a custom hook shares that function between
components with no extra layers.

### The built-in hooks

| Hook | What it's for | This course |
|---|---|---|
| `useState` | A value that, when changed, re-renders the component | Sessions 1, 6 |
| `useReducer` | State with many ways to change, described as actions | Session 6 |
| `useContext`, `use` | Read a value from a provider higher up the tree | Sessions 6, 8 |
| `useEffect` | Synchronise with something outside React after rendering | Session 6 |
| `useLayoutEffect` | Like `useEffect`, but before the browser paints (measure the layout) | Session 6 |
| `useRef` | A mutable value that survives renders without causing one; DOM nodes | Sessions 2, 6 |
| `useId` | A unique, stable id for accessibility attributes | Session 6 |
| `useSyncExternalStore` | Subscribe to a store outside React | Session 6 |
| `useMemo`, `useCallback` | Keep a computed value or a function between renders | Session 7 |
| `useTransition`, `useDeferredValue` | Keep the page responsive during slow updates | Session 7 |
| `useActionState`, `useOptimistic`, `useFormStatus` | Forms and server actions (React 19) | Session 10 |
| `useImperativeHandle`, `useDebugValue`, `useInsertionEffect` | Library authors, mostly | Mentioned |

### The rules of hooks

React finds each hook's state by the **order** in which the hooks are called during a render. The first `useState`
call gets the first piece of state, the second gets the second, and so on. That order must be the same on every
render, which gives two rules:

1. **Only call hooks at the top level** of a component or a custom hook: not inside conditions, loops, nested
   functions or after an early `return`.
2. **Only call hooks from React functions**: function components and custom hooks (functions named `use…`), not
   from ordinary functions, event handlers or class components.

```tsx
function ProductPage({ id }: { id: string }) {
  if (!id) return <p>No product.</p>;      // ✗ an early return before a hook
  const [qty, setQty] = useState(1);        //   on some renders this hook isn't called: React mixes up the state
  …
}

function ProductPage({ id }: { id: string }) {
  const [qty, setQty] = useState(1);        // ✓ every hook first, always in the same order
  if (!id) return <p>No product.</p>;
  …
}
```

The linter enforces both: `react/rules-of-hooks` is an error in this course's oxlint config (`eslint-plugin-react-hooks`
in ESLint projects). The one exception is React 19's **`use`**, which may be called inside `if`s and loops.

::: deprecated Class lifecycle methods and mixins → hooks
#### What it is
Class components kept state in `this.state`, changed it with `this.setState()`, and ran side effects in lifecycle
methods: `componentDidMount`, `componentDidUpdate` and `componentWillUnmount`. Shared behaviour came from mixins
(`React.createClass`), then from higher-order components and render props.

#### Why it's deprecated
The class API still works in React 19 but gets no new features: hooks such as `useTransition`, `useOptimistic` or
`use` only work in function components. One feature's code was spread across several methods, and HOCs and render
props nested components deeply.

#### What replaced it
Function components with hooks. One `useEffect` with a cleanup replaces the matching `componentDidMount`,
`componentDidUpdate` and `componentWillUnmount` code; custom hooks replace mixins, most HOCs and render props.

#### When you'll still see it
In older codebases, and for **error boundaries**, which still need a class (`componentDidCatch`,
`getDerivedStateFromError`) or a library such as `react-error-boundary`.
:::

::: ar
قبل الـ hooks كانت الـ class components وحدها تملك state و lifecycle methods، فكان منطق الميزة الواحدة مقسّماً بين عدة methods، ومشاركة المنطق صعبة عبر HOCs و render props، والـ classes أصعب في التعلم. مع الـ hooks تجتمع state الميزة وتأثيراتها في دالة واحدة، والـ custom hook يشاركها بلا طبقات إضافية.
تعتمد React على ترتيب استدعاء الـ hooks في كل render، لذلك قاعدتان: نستدعي الـ hooks في المستوى الأعلى فقط، وليس داخل شرط أو حلقة أو بعد return مبكر، ونستدعيها فقط من function components أو custom hooks. الاستثناء هو use في React 19.
:::

```slide
type: cards
title: Why hooks replaced classes
cards:
  - title: "One feature, one place"
    text: "State and its effect sit together, not split across lifecycle methods."
    icon: "●"
  - title: "Share logic"
    text: "A custom hook, instead of HOC and render-prop layers."
    icon: "⇄"
    color: teal
  - title: "Simpler"
    text: "No this, no binding, no classes."
    icon: "✓"
  - title: "Every new feature"
    text: "use, useTransition, useOptimistic: function components only."
    icon: "↑"
    color: teal
notes: |
  Show the Session 1 ClassClock next to a function clock with one useEffect: the class needs three methods.
```

```slide
type: compare
title: The rules of hooks
left:
  label: "Breaks"
  color: danger
  title: Hooks in different orders
  items:
    - "useState inside an if"
    - "A hook after an early return"
    - "A hook in a loop or an event handler"
right:
  label: "Works"
  color: teal
  title: Same order every render
  items:
    - "Every hook at the top level"
    - "Only in components and use… functions"
    - "The linter checks both"
notes: |
  React stores hook state in a list per component, in call order. Skip one call and every hook after it reads the
  wrong slot.
```

```slide
type: section
title: useState and useEffect
subtitle: State that re-renders, and effects that synchronise
```

## useState and useEffect

### useState in depth

```tsx
const [qty, setQty] = useState(1);            // [current value, setter]; 1 is used on the first render only
const [address, setAddress] = useState<Address>({ name: "", city: "Cairo" }); // a type when it can't be inferred
```

**A render is a snapshot.** During one render, `qty` is a constant. Calling `setQty` doesn't change it; it asks React
for a new render with a new value. And React **batches** updates: all the `set` calls in an event handler become one
re-render at the end.

```tsx
function addThree() {
  setQty(qty + 1);   // qty is 1 in this render: "set to 2"
  setQty(qty + 1);   // still 1: "set to 2"
  setQty(qty + 1);   // result: 2, not 4
}
function addThreeRight() {
  setQty((q) => q + 1);  // a function: "take the latest value and add 1"
  setQty((q) => q + 1);  // queued after the first: 3
  setQty((q) => q + 1);  // result: 4
}
```

Use a **functional update** whenever the new value depends on the old one, especially in timers, effects and
callbacks that might hold an old snapshot (a "stale closure").

**Lazy initial state.** If the starting value is expensive (reading `localStorage`, parsing data), pass a function:
`useState(readSavedNote)` runs it once, while `useState(readSavedNote())` would run it on every render and throw the
result away.

**Objects and arrays: replace, never change.** React compares the old and new state with `Object.is`; if you change
an object in place, it's the same object and React skips the re-render. Create a new one:

```tsx
setAddress((a) => ({ ...a, city: "Giza" }));                // objects: spread, then override
setTags((all) => [...all, "Fragile"]);                       // add
setTags((all) => all.filter((t) => t !== "Gift"));           // remove
setLines((all) => all.map((l) => (l.id === id ? { ...l, qty: l.qty + 1 } : l))); // change one item
```

**Don't store what you can compute.** A cart's count and subtotal come from its lines: work them out during render
instead of keeping them in separate state that can get out of sync. Keep the **minimum** state, and derive the rest.

**Resetting state with a key.** A component's state belongs to its position in the tree. Rendering
`<ProductForm key={product.id} />` gives each product a fresh form with its own state.

### useEffect: synchronising with the outside world

Rendering must be **pure**: given the same props and state, a component returns the same JSX and changes nothing
else. But apps also need to talk to things outside React: set the tab title, start a timer, subscribe to an event,
connect to a server, fetch data. **`useEffect`** runs that code **after** React has updated the page:

```tsx
useEffect(() => {
  // the effect: runs after the render is on the screen
  const previous = document.title;
  document.title = `Cart (${count}) · ShopLite`;
  return () => {
    // the cleanup: runs before the effect runs again, and when the component unmounts
    document.title = previous;
  };
}, [count]); // dependencies: run again only when one of these has changed
```

| Dependencies | The effect runs |
|---|---|
| none: `useEffect(fn)` | After **every** render |
| `[]` | After the first render only (cleanup when the component unmounts) |
| `[a, b]` | After the first render, and after any render where `a` or `b` changed (`Object.is`) |

**List every value from the component that the effect uses** (props, state, functions defined in the component). The
linter's `exhaustive-deps` rule checks this. Leaving one out makes the effect use a stale value. If a dependency makes
the effect run too often, change the code (move a function inside the effect, use a functional update) rather than
lying about the dependencies.

**Think "start and stop", not "mount and unmount".** Each effect should describe how to *start* synchronising (subscribe,
start a timer, connect) and its cleanup how to *stop*. React may stop and start it again at any time: when a
dependency changes, and, in development, once straight after mounting.

```tsx
useEffect(() => {
  const id = setInterval(() => setNow(new Date()), 1000);
  return () => clearInterval(id);                     // without this, every mount leaves a timer running
}, []);

useEffect(() => {
  const onResize = () => setWidth(window.innerWidth);
  window.addEventListener("resize", onResize);
  return () => window.removeEventListener("resize", onResize);
}, []);
```

**StrictMode runs every effect twice.** In development, `<StrictMode>` mounts each component, runs its effects, runs
the cleanups and runs the effects again. If that breaks something (two intervals, a doubled counter, two
connections), the cleanup is missing or incomplete. Fix the cleanup, never remove StrictMode. Production runs effects
once.

### Fetching data in an effect

A component can fetch in an effect, but it must handle **race conditions**: the user types "l", then "la"; if the
answer for "l" arrives last, it would replace the right results. The cleanup fixes that by cancelling the old request
with an **`AbortController`** (or by ignoring its answer):

```tsx
useEffect(() => {
  if (!query.trim()) return;
  const controller = new AbortController();
  searchProducts(query, controller.signal)              // fetch(url, { signal }) works the same way
    .then((products) => setAnswer({ query, products }))
    .catch((error) => {
      if (error.name === "AbortError") return;          // we cancelled it: not an error
      setAnswer({ query, failed: true });
    });
  return () => controller.abort();                      // the query changed: cancel the old request
}, [query]);
```

In real apps, prefer a data library that does this, plus caching, retries and deduplication, for you: **TanStack
Query**, **SWR**, **RTK Query** (Session 4), or a framework's loaders (React Router, Next.js). Session 9 uses one.

### You might not need an effect

Effects are an escape hatch for **external systems**. Many effects in real code are unnecessary and cause extra
renders and bugs:

| Instead of an effect that… | Do this |
|---|---|
| Computes a value from props or state and stores it in state | Compute it during render (`const total = lines.reduce(…)`) |
| Resets state when a prop changes | Give the component a `key` |
| Reacts to a user action ("after the click, send…") | Do it in the event handler |
| Sets state straight away from other state | Derive it, or store less state |
| Fetches data in many components | A data library or a custom hook |

The linter warns about the common mistake of calling `setState` synchronously inside an effect
(`react/set-state-in-effect`). The examples avoid it: the search hook stores only the server's answers and works out
"idle" and "loading" during render.

**`useLayoutEffect`** has the same API but runs after the DOM changes and **before the browser paints**. Use it only
to measure the layout and adjust it without a visible flicker (positioning a tooltip, for example); it blocks
painting, so `useEffect` is the default.

::: deprecated `componentDidMount`, `componentDidUpdate`, `componentWillUnmount` and the `UNSAFE_` lifecycles → `useEffect`
#### What it is
Class components ran side effects in three methods: set up in `componentDidMount`, react to changes by comparing
`prevProps` in `componentDidUpdate`, and tear down in `componentWillUnmount`. Older code also used
`componentWillMount`, `componentWillReceiveProps` and `componentWillUpdate`, renamed `UNSAFE_…` in React 16.3.

#### Why it's deprecated
The `UNSAFE_` methods break with concurrent rendering and are deprecated outright. The other three still work, but
they split one feature into three places, and forgetting the `componentDidUpdate` comparison was a classic bug.

#### What replaced it
One `useEffect` per feature: its body starts the synchronisation, its cleanup stops it, and its dependency array
replaces the `prevProps` comparison. `getDerivedStateFromProps` is replaced by computing during render or a `key`.

#### When you'll still see it
In class-based codebases and libraries that support old React versions.
:::

::: ar
useState يرجع القيمة الحالية ودالة التغيير. كل render لقطة ثابتة، و React يجمع التحديثات في render واحد، لذلك عندما تعتمد القيمة الجديدة على القديمة نستخدم الدالة setQty(q => q + 1). القيمة الابتدائية المكلفة نمررها كدالة لتعمل مرة واحدة. الكائنات والمصفوفات لا نعدّلها بل ننشئ نسخة جديدة. ولا نخزن ما يمكن حسابه أثناء الـ render.
useEffect يشغّل كوداً بعد الـ render للتزامن مع أنظمة خارج React، والـ cleanup يعمل قبل التشغيل التالي وعند إزالة الـ component. مصفوفة الـ dependencies تحدد متى يعاد التشغيل، ويجب أن تحتوي كل قيمة يستخدمها. في وضع StrictMode يعمل كل effect مرتين أثناء التطوير ليكشف نقص الـ cleanup.
عند جلب البيانات نلغي الطلب القديم بـ AbortController لتجنب الـ race condition، والأفضل مكتبة مثل TanStack Query. وكثير من الـ effects غير ضروري: نحسب القيم أثناء الـ render، ونستخدم key، ونضع منطق الأحداث في event handler.
:::

```slide
type: code
title: useState in depth
lang: tsx
file: examples/01-state/StateDemo.tsx
steps:
  - caption: "A render is a **snapshot**: three updates from the same value add 1."
    code: |
      function addThreeWrong() {
        setCount(count + 1);
        setCount(count + 1);
        setCount(count + 1);
      }
  - caption: "**Functional updates** start from the latest value: +3."
    code: |
      function addThree() {
        setCount((c) => c + 1);
        setCount((c) => c + 1);
        setCount((c) => c + 1);
      }
  - caption: "**Lazy initial state**: pass the function, not its result."
    code: |
      const [note, setNote] = useState(readSavedNote);   // ✓ called once
      const [note, setNote] = useState(readSavedNote()); // ✗ called on every render
  - caption: "Objects and arrays: **replace**, never change."
    code: |
      setAddress((a) => ({ ...a, city: "Giza" }));
      setTags((all) => [...all, "Fragile"]);
      setTags((all) => all.filter((t) => t !== "Gift"));
notes: |
  Click "+3 with values" in the gallery, then "+3 with functions". Ask why the first adds one.
```

```slide
type: code
title: useEffect and cleanups
lang: tsx
file: examples/02-effects/EffectsDemo.tsx
steps:
  - caption: "The effect runs **after** the render; **dependencies** decide when again."
    code: |
      useEffect(() => {
        const previous = document.title;
        document.title = `Cart (${count}) · ShopLite`;
        return () => {
          document.title = previous;
        };
      }, [count]);
  - caption: "**Start** in the effect, **stop** in the cleanup."
    code: |
      useEffect(() => {
        const id = setInterval(() => setNow(new Date()), 1000);
        return () => clearInterval(id);
      }, []);
  - caption: "Events: the cleanup removes the **same** function."
    code: |
      useEffect(() => {
        const onResize = () => setWidth(window.innerWidth);
        window.addEventListener("resize", onResize);
        return () => window.removeEventListener("resize", onResize);
      }, []);
notes: |
  Open the clock card: the log shows start, cleanup, start. That's StrictMode checking the cleanup.
```

```slide
type: cards
title: Dependencies
cards:
  - title: "useEffect(fn)"
    text: "After every render."
    icon: "○"
  - title: "useEffect(fn, [])"
    text: "After the first render; cleanup on unmount."
    icon: "◐"
    color: teal
  - title: "useEffect(fn, [a, b])"
    text: "Again whenever a or b changed."
    icon: "●"
  - title: "List everything"
    text: "Every prop, state and function the effect uses."
    icon: "!"
    color: teal
notes: |
  A missing dependency means a stale value. Fix the code, not the array.
```

```slide
type: code
title: Fetching without races
lang: tsx
file: examples/02-effects/EffectsDemo.tsx
steps:
  - caption: "An **AbortController** per request."
    code: |
      useEffect(() => {
        if (!query.trim()) return;
        const controller = new AbortController();
        searchProducts(query, controller.signal)
          .then((products) => setAnswer({ query, products }))
  - caption: "A cancelled request isn't an **error**."
    code: |
      .catch((error) => {
        if (error.name === "AbortError") return;
        setAnswer({ query, failed: true });
      });
  - caption: "The **cleanup** cancels the old request when the query changes."
    code: |
      useEffect(() => {
        …
        return () => controller.abort();
      }, [query]);
notes: |
  In the gallery, tick "No cleanup (buggy)" and type "la" quickly: after two seconds the results for "l" replace the
  right ones. Untick it and try again.
```

```slide
type: compare
title: You might not need an effect
left:
  label: "Effect"
  color: danger
  title: Unnecessary effects
  items:
    - "setTotal(…) when lines change"
    - "Reset state when a prop changes"
    - "Send a request after a click"
right:
  label: "Instead"
  color: teal
  title: Simpler code
  items:
    - "const total = lines.reduce(…) during render"
    - "<Form key={product.id} />"
    - "Do it in the event handler"
notes: |
  Effects are for external systems: the DOM outside React, timers, subscriptions, the network.
```

```slide
type: lab
label: Task
title: "Task 01: state and effects"
goal: A stopwatch and a quantity picker that behave in StrictMode.
tasks:
  - "Open `code/tasks/01-state-effects/`"
  - "Stopwatch: an interval only while running, with a cleanup"
  - "QuantityPicker: +5 adds exactly 5, capped at max"
  - "Sync the tab title, and restore it on unmount"
  - "npm run task tasks/01-state-effects"
starter: code/tasks/01-state-effects/
done:
  - "Type check passes and all 7 tests pass"
notes: |
  The StrictMode test catches a missing cleanup (the stopwatch runs at double speed). Solution in
  solutions/01-state-effects/.
```

::: task Task 01: useState and useEffect
In `tasks/01-state-effects/`, make `Stopwatch` count whole seconds while running (an interval set up in an effect that
depends on `running`, cleared by its cleanup), with Reset going back to 0 and stopping. Then fix `QuantityPicker` so
"+5", which calls `addOne()` five times, adds exactly 5 and never goes above `max`, and add an effect that sets the tab
title to "<product> × <qty> · ShopLite" and restores the old title on unmount.
:::

::: solution
```tsx
// Stopwatch.tsx
const [running, setRunning] = useState(false);
const [seconds, setSeconds] = useState(0);

useEffect(() => {
  if (!running) return;                                          // nothing to start, nothing to stop
  const id = setInterval(() => setSeconds((s) => s + 1), 1000);  // functional: never a stale "seconds"
  return () => clearInterval(id);                                // on Stop, on unmount, and in StrictMode's check
}, [running]);

function reset() {
  setRunning(false);
  setSeconds(0);
}

// QuantityPicker.tsx
function addOne() {
  setQty((q) => Math.min(q + 1, max));
}

useEffect(() => {
  const previous = document.title;
  document.title = `${productName} × ${qty} · ShopLite`;
  return () => {
    document.title = previous;
  };
}, [productName, qty]);
```

`setSeconds(seconds + 1)` inside the interval would always add 1 to the value from the render that started it, so
the stopwatch would stick at 1: the functional update avoids the stale closure.
:::

```slide
type: section
title: useContext
subtitle: Pass a value to a whole subtree without props
```

## useContext

### Prop drilling

ShopLite's theme, the signed-in user, the language and the cart are needed by components all over the page. Passing
them down as props through every level, including components that don't use them, is called **prop drilling**. It
works for two or three levels, then every change to the data touches many files.

**Context** lets a parent provide a value to **every** component below it, however deep, without passing props.

### Creating, providing and reading a context

```tsx
// ThemeContext.ts
import { createContext, useContext } from "react";

export interface ThemeValue {
  theme: "light" | "dark";
  toggle: () => void;
}
// 1. Create it, with the default used when there's NO provider above a component
export const ThemeContext = createContext<ThemeValue>({ theme: "light", toggle: () => {} });

// 4. A custom hook around it: one import for components
export const useTheme = () => useContext(ThemeContext);
```

```tsx
// ThemeProvider.tsx
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const value = useMemo(() => ({ theme, toggle: () => setTheme((t) => (t === "light" ? "dark" : "light")) }), [theme]);
  // 2. Provide it: everything inside reads this value
  return <ThemeContext value={value}>{children}</ThemeContext>;
}
```

```tsx
// 3. Read it anywhere below the provider
function ProductCard({ product }: { product: Product }) {
  const { theme } = useContext(ThemeContext); // or: useTheme()
  return <article className={theme === "dark" ? "card dark" : "card"}>…</article>;
}
```

- `useContext` returns the value of the **nearest** provider above the component; with none, the default.
- When the provided value changes, **every** component that reads the context re-renders. Keep the value stable with
  `useMemo` (or the provider re-renders all consumers on every render), and split unrelated data into separate
  contexts.
- **React 19** lets you render the context itself as the provider (`<ThemeContext value={…}>`); before, it was
  `<ThemeContext.Provider value={…}>`, which still works.
- **`use(ThemeContext)`** (React 19) reads a context like `useContext`, but may be called inside an `if` or a loop.
- A context with **`null` as its default** plus a hook that throws outside a provider catches a forgotten provider
  straight away (task 02 does this).

Context is for values that many components need: theme, language, the current user, a cart, feature flags. It isn't
a replacement for props (explicit and easy to follow) or for a store when state changes very often and many
components read small pieces of it (Redux's selectors re-render only what changed). Session 8 covers context in
depth: patterns, performance, and context with reducers.

::: deprecated Legacy context (`contextTypes`) and `<Context.Consumer>` → `useContext` and `use`
#### What it is
Before React 16.3, context used `childContextTypes` and `getChildContext()` on the provider and `contextTypes` on
consumers. React 16.3's `createContext` read values with a render prop, `<ThemeContext.Consumer>{(theme) => …}
</ThemeContext.Consumer>`, or with `static contextType` in classes.

#### Why it's deprecated
Legacy context was removed in React 19. The `Consumer` render prop still works, but nests a function in the JSX for
every context read, which gets hard to read with several contexts.

#### What replaced it
`useContext(Context)` and React 19's `use(Context)`; `<Context value>` instead of `<Context.Provider value>`.

#### When you'll still see it
`Consumer` and `.Provider` in code written for React 16 to 18, and `contextTypes` in very old libraries.
:::

::: ar
تمرير القيمة عبر props في كل مستوى، حتى للـ components التي لا تستخدمها، يسمى prop drilling. الـ context يسمح للأب بتوفير قيمة لكل الـ components تحته مهما كان العمق: ننشئه بـ createContext مع قيمة افتراضية، ونوفّره بـ provider، ونقرؤه بـ useContext أو use في React 19.
useContext يرجع قيمة أقرب provider، وعند تغيّر القيمة يعاد رسم كل من يقرؤها، لذلك نثبّت القيمة بـ useMemo ونفصل البيانات غير المرتبطة. الـ context مناسب للـ theme واللغة والمستخدم والسلة، وسنتعمق فيه في السيشن الثامنة.
:::

```slide
type: diagram
title: Context instead of prop drilling
steps:
  - caption: "**Prop drilling**: every level passes theme down."
    nodes:
      - { id: app, label: "App (theme)", x: 0.4, y: 1.4, w: 2.6, h: 0.9, style: accent }
      - { id: page, label: "ShopPage", x: 3.5, y: 1.4, w: 2.4, h: 0.9, style: mist }
      - { id: grid, label: "ProductGrid", x: 6.4, y: 1.4, w: 2.4, h: 0.9, style: mist }
      - { id: card, label: "ProductCard", x: 9.3, y: 1.4, w: 2.6, h: 0.9, style: teal }
    edges:
      - [app, page]
      - [page, grid]
      - [grid, card]
  - caption: "**Context**: the provider at the top, useContext where it's needed."
    nodes:
      - { id: prov, label: "<ThemeContext value>", x: 0.4, y: 1.4, w: 3.4, h: 0.9, style: accent }
      - { id: page2, label: "ShopPage", x: 4.4, y: 0.6, w: 2.4, h: 0.9, style: mist }
      - { id: card2, label: "ProductCard: useContext", x: 7.6, y: 1.4, w: 4.2, h: 0.9, style: teal }
    edges:
      - [prov, card2]
      - [prov, page2]
notes: |
  ShopPage and ProductGrid no longer mention the theme at all.
```

```slide
type: code
title: Create, provide, read
lang: tsx
file: examples/03-context/ThemeContext.ts
steps:
  - caption: "**Create** it, with a default for components outside any provider."
    code: |
      export const ThemeContext = createContext<ThemeValue>({ theme: "light", toggle: () => {} });
      export const useTheme = () => useContext(ThemeContext);
  - caption: "**Provide** it: a stable value with useMemo."
    file: examples/03-context/ThemeProvider.tsx
    code: |
      export function ThemeProvider({ children }: { children: ReactNode }) {
        const [theme, setTheme] = useState<Theme>("light");
        const value = useMemo(() => ({ theme, toggle: () => setTheme((t) => (t === "light" ? "dark" : "light")) }), [theme]);
        return <ThemeContext value={value}>{children}</ThemeContext>;
      }
  - caption: "**Read** it anywhere below: useContext, or use() after an if."
    file: examples/03-context/ContextDemo.tsx
    code: |
      const { theme } = useContext(ThemeContext);

      if (!show) return null;
      const { theme } = use(ThemeContext);
notes: |
  The gallery shows a card outside the provider: it gets the default value, and its toggle does nothing.
```

```slide
type: section
title: useReducer
subtitle: Every way the state can change, in one pure function
```

## useReducer

When a component's state has many fields and many ways to change, the `set` calls get scattered over many event
handlers, and it's hard to see every possible change. **`useReducer`** puts all of them in one place, the same idea
as Redux (Session 4), but local to a component:

```tsx
const [state, dispatch] = useReducer(reducer, initialState);
dispatch({ type: "added", id: "lamp" });   // describe WHAT happened; the reducer decides the new state
```

A **reducer** is a pure function `(state, action) => newState`. It never changes `state` (it returns a new object),
has no side effects (no requests, no `localStorage`), and returns the same result for the same input. That makes it
easy to test without React at all.

```ts
// A discriminated union: TypeScript knows each action's fields from its "type"
export type CartAction =
  | { type: "added"; id: string }
  | { type: "qtyChanged"; id: string; qty: number }
  | { type: "removed"; id: string }
  | { type: "cleared" };

export function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "added": {
      const line = state.lines.find((l) => l.id === action.id);
      return line
        ? { lines: state.lines.map((l) => (l.id === action.id ? { ...l, qty: l.qty + 1 } : l)) }
        : { lines: [...state.lines, { id: action.id, qty: 1 }] };
    }
    case "qtyChanged":
      return action.qty <= 0
        ? { lines: state.lines.filter((l) => l.id !== action.id) }
        : { lines: state.lines.map((l) => (l.id === action.id ? { ...l, qty: action.qty } : l)) };
    case "removed":
      return { lines: state.lines.filter((l) => l.id !== action.id) };
    case "cleared":
      return { lines: [] };
    default: {
      const unknown: never = action;   // a compile error if a new action type isn't handled
      throw new Error(`Unknown action: ${JSON.stringify(unknown)}`);
    }
  }
}
```

The third argument is an **initialiser** that runs on the first render only, like `useState(fn)`:
`useReducer(cartReducer, null, loadCartFromStorage)`. `dispatch` never changes between renders, so it's safe to pass
down and to leave out of effect dependencies.

### useState or useReducer?

| | `useState` | `useReducer` |
|---|---|---|
| Best for | One or a few independent values | Related values with several kinds of change |
| Update logic | In each event handler | In one reducer, named actions |
| Testing | Through the component | The reducer alone, as a plain function |
| Debugging | Log in each handler | Log every action in one place |
| Amount of code | Less | More up front |

### useReducer + useContext

Put the reducer's `state` and `dispatch` (or functions that dispatch) into a context, and every component below can
read and change the cart: a small, built-in alternative to a global store. Task 02 builds exactly that; Session 8
goes further. If many components need many slices of a large, frequently changing state, Redux Toolkit's selectors
and DevTools are still worth it.

::: ar
عندما يكون للـ state حقول كثيرة وطرق تغيير كثيرة، يجمعها useReducer في دالة واحدة مثل Redux لكن داخل الـ component. الـ reducer دالة نقية تأخذ الـ state والـ action وترجع state جديداً دون تعديل القديم ودون side effects، فيسهل اختبارها بلا React. نصف ما حدث بـ dispatch({ type: "added" }) ونكتب أنواع الـ actions كـ discriminated union في TypeScript.
useState مناسب للقيم القليلة المستقلة، و useReducer للقيم المرتبطة وأنواع التغيير المتعددة. وبجمع useReducer مع useContext نشارك السلة مع كل الـ components تحت الـ provider.
:::

```slide
type: code
title: useReducer
lang: ts
file: examples/04-reducer/cartReducer.ts
steps:
  - caption: "**Actions** as a discriminated union."
    code: |
      export type CartAction =
        | { type: "added"; id: string }
        | { type: "qtyChanged"; id: string; qty: number }
        | { type: "removed"; id: string }
        | { type: "cleared" };
  - caption: "A **pure** reducer: a new state for each action."
    code: |
      export function cartReducer(state: CartState, action: CartAction): CartState {
        switch (action.type) {
          case "removed":
            return { lines: state.lines.filter((l) => l.id !== action.id) };
          case "cleared":
            return { lines: [] };
          …
        }
      }
  - caption: "**dispatch** describes what happened; an **initialiser** loads the start."
    lang: tsx
    file: examples/04-reducer/ReducerDemo.tsx
    code: |
      const [cart, dispatch] = useReducer(cartReducer, null, loadCart);

      <button onClick={() => dispatch({ type: "added", id: p.id })}>Add to cart</button>
notes: |
  The gallery logs every action, like Redux DevTools. Point out the never check in the default case.
```

```slide
type: compare
title: useState or useReducer?
left:
  label: "useState"
  color: accent
  title: A few independent values
  items:
    - "Updates in each handler"
    - "Less code"
    - "Test through the component"
right:
  label: "useReducer"
  color: teal
  title: Related values, many changes
  items:
    - "Every change in one reducer"
    - "Named, typed actions"
    - "Test the reducer alone"
notes: |
  The same cart could use useState; with stock limits and four actions, the reducer is easier to read and test.
```

```slide
type: lab
label: Task
title: "Task 02: a reducer and a context"
goal: One cart shared by any component, with stock limits.
tasks:
  - "Open `code/tasks/02-context-reducer/`"
  - "cartReducer: four actions, never above the stock"
  - "countOf and subtotalOf"
  - "CartProvider with useReducer; useCart throws outside it"
  - "npm run task tasks/02-context-reducer"
starter: code/tasks/02-context-reducer/
done:
  - "Type check passes and all 7 tests pass"
notes: |
  The tests freeze the state, so any mutation throws. Solution in solutions/02-context-reducer/.
```

::: task Task 02: useReducer and useContext
In `tasks/02-context-reducer/`, write `cartReducer` (added, qtyChanged, removed and cleared, never above a product's
stock, 0 or less removing the line), `countOf` and `subtotalOf`. Then write `CartProvider`, which keeps the cart with
`useReducer` and provides `lines`, `count`, `subtotal`, `add`, `setQty`, `remove` and `clear`, and `useCart()`, which
throws "useCart must be used inside <CartProvider>" outside a provider. `CartWidgets.tsx` is given.
:::

::: solution
```tsx
// cartReducer.ts: one helper keeps the stock rule in a single place
function setQty(state: CartState, id: string, qty: number): CartState {
  const capped = Math.min(qty, stockOf(id));
  if (capped <= 0) return { lines: state.lines.filter((l) => l.id !== id) };
  return state.lines.some((l) => l.id === id)
    ? { lines: state.lines.map((l) => (l.id === id ? { ...l, qty: capped } : l)) }
    : { lines: [...state.lines, { id, qty: capped }] };
}

export function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "added": {
      const current = state.lines.find((l) => l.id === action.id)?.qty ?? 0;
      return current >= stockOf(action.id) ? state : setQty(state, action.id, current + 1);
    }
    case "qtyChanged":
      return state.lines.some((l) => l.id === action.id) ? setQty(state, action.id, action.qty) : state;
    case "removed":
      return { lines: state.lines.filter((l) => l.id !== action.id) };
    case "cleared":
      return emptyCart;
  }
}

// CartContext.tsx
export const CartContext = createContext<CartValue | null>(null);

export function CartProvider({ children, initial = emptyCart }: { children: ReactNode; initial?: CartState }) {
  const [state, dispatch] = useReducer(cartReducer, initial);
  const value = useMemo<CartValue>(() => ({
    lines: state.lines,
    count: countOf(state),
    subtotal: subtotalOf(state),
    add: (id) => dispatch({ type: "added", id }),
    setQty: (id, qty) => dispatch({ type: "qtyChanged", id, qty }),
    remove: (id) => dispatch({ type: "removed", id }),
    clear: () => dispatch({ type: "cleared" }),
  }), [state]);
  return <CartContext value={value}>{children}</CartContext>;
}

export function useCart(): CartValue {
  const value = useContext(CartContext);
  if (!value) throw new Error("useCart must be used inside <CartProvider>");
  return value;
}
```

`count` and `subtotal` are computed from the state, not stored, and `useMemo` keeps the same value object until the
cart changes.
:::

```slide
type: section
title: Custom Hooks
subtitle: Share logic between components
```

## Custom Hooks

A **custom hook** is a function whose name starts with **`use`** and that calls other hooks. It lets several
components share **stateful logic** (a subscription, a timer, a fetch, storage) without copying it and without
wrapper components:

```ts
/** Like useState, but kept in localStorage. */
export function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved === null ? initial : (JSON.parse(saved) as T);
    } catch {
      return initial;                         // missing, unreadable or blocked storage
    }
  });
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);
  return [value, setValue] as const;          // as const: a tuple, typed like useState's
}

/** The value, once it has stopped changing for ms. */
export function useDebouncedValue<T>(value: T, ms = 300): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), ms);
    return () => clearTimeout(id);            // a new value before the time is up cancels the old timer
  }, [value, ms]);
  return debounced;
}
```

Hooks **compose**: one hook's output can be another's input.

```tsx
function SearchBox() {
  const [query, setQuery] = useLocalStorage("shoplite.lastSearch", "");
  const debounced = useDebouncedValue(query, 300);
  const search = useProductSearch(debounced);        // fetches, cancels stale requests, returns a status
  …
}
```

Things to know:

- Custom hooks share **logic, not state**. Two components that call `useToggle()` each get their own state; to share
  the *same* state, lift it up or put it in a context.
- The **`use` prefix** is required: it tells React and the linter that the rules of hooks apply. A helper that calls
  no hooks is an ordinary function and shouldn't start with `use`.
- **Name hooks by what they do**, not by the hooks inside: `useOnlineStatus`, `useCart`, `useProductSearch`. Avoid
  "lifecycle" hooks such as `useMount(fn)`, which hide what the effect synchronises with.
- **Return what's convenient**: a tuple when it's like `useState` (`[value, setValue] as const`), an object when there
  are several named values (`{ status, products, error }`).
- Keep functions you return stable when components may pass them to effects or memoized children (`useCallback`,
  Session 7).
- Hooks that read **outside stores** (browser APIs, a third-party store) use **`useSyncExternalStore`**, which stays
  consistent during concurrent rendering:

```ts
export function useOnlineStatus() {
  return useSyncExternalStore(
    subscribe,                 // (onChange) => unsubscribe: listens to "online" and "offline"
    () => navigator.onLine,    // the current value in the browser
    () => true,                // the value during server rendering
  );
}
```

### Testing custom hooks

Test a hook through a small component that uses it, or alone with **`renderHook`** from React Testing Library
(Session 5). `result.current` is the hook's latest return value; `rerender(newProps)` calls it again with new
arguments; wrap updates in `act()`:

```ts
it("waits until the value stops changing", () => {
  vi.useFakeTimers();
  const { result, rerender } = renderHook(({ v }) => useDebouncedValue(v, 300), { initialProps: { v: "l" } });
  rerender({ v: "la" });
  act(() => vi.advanceTimersByTime(299));
  expect(result.current).toBe("l");
  act(() => vi.advanceTimersByTime(1));
  expect(result.current).toBe("la");
});
```

A hook that needs a provider gets one with `renderHook(() => useCart(), { wrapper: CartProvider })`.

### A few more built-in hooks

- **`useId`** creates a unique id for linking a label, a field and its hint (`htmlFor`, `aria-describedby`). It's
  the same on the server and in the browser, unlike a counter or `Math.random()`. Don't use it for list keys.
- **`useRef`** (Session 2) also holds any value that must survive renders **without causing one**: a timer id, a
  previous value for comparison in an effect, a render counter. Don't read or write `ref.current` during rendering
  (the linter warns); to remember the previous value for display, store it in state.
- **`useLayoutEffect`**: measure the DOM before the browser paints (see above).
- **`useDebugValue(label)`** shows a label next to a custom hook in React DevTools.
- **`useImperativeHandle`** lets a component choose what a parent's ref can call (`focus()`, `scrollIntoView()`).

::: deprecated Render props and HOCs for sharing logic → custom hooks
#### What it is
To share stateful logic, components used **render props** (`<Mouse render={(pos) => <Cursor {...pos} />} />`) or
**higher-order components** (`withWindowWidth(Component)`, Session 2), and libraries shipped both.

#### Why it's deprecated
Both add components to the tree only to pass data, nest deeply when combined, and hide where props come from.
React's docs now recommend custom hooks for sharing logic; HOCs and render props are rarely needed.

#### What replaced it
Custom hooks: `const width = useWindowWidth();` reads like any other variable and composes with other hooks.

#### When you'll still see it
In older libraries (`react-redux`'s `connect`, Formik's `<Field>` render props, React Router 5's `withRouter`), and
render props are still the right tool when a component needs to let its parent decide **what to render** (a list
with a `renderItem` prop).
:::

::: ar
الـ custom hook دالة يبدأ اسمها بـ use وتستدعي hooks أخرى، تتيح لعدة components مشاركة منطق له state مثل التخزين والمؤقتات وجلب البيانات بلا نسخ وبلا wrapper components. الـ hooks تتركّب: مخرج hook يكون مدخلاً لآخر. وهي تشارك المنطق وليس الـ state، فكل component يحصل على نسخته الخاصة.
البادئة use مطلوبة لتطبيق قواعد الـ hooks، ونسمّي الـ hook بما يفعله، ونرجع tuple أو object حسب الأنسب. للقراءة من مخازن خارجية نستخدم useSyncExternalStore. ونختبر الـ hooks بـ renderHook و act. ومن الـ hooks الأخرى useId لربط الحقول بالـ labels، و useRef لقيمة لا تسبب render، و useLayoutEffect للقياس قبل الرسم.
:::

```slide
type: code
title: Custom hooks
lang: ts
file: examples/05-custom-hooks/hooks.ts
steps:
  - caption: "A function named **use…** that calls hooks."
    code: |
      export function useLocalStorage<T>(key: string, initial: T) {
        const [value, setValue] = useState<T>(() => readJSON(key) ?? initial);
        useEffect(() => {
          localStorage.setItem(key, JSON.stringify(value));
        }, [key, value]);
        return [value, setValue] as const;
      }
  - caption: "A timer **per value**, cancelled by the cleanup."
    code: |
      export function useDebouncedValue<T>(value: T, ms = 300): T {
        const [debounced, setDebounced] = useState(value);
        useEffect(() => {
          const id = setTimeout(() => setDebounced(value), ms);
          return () => clearTimeout(id);
        }, [value, ms]);
        return debounced;
      }
  - caption: "Hooks **compose**."
    lang: tsx
    file: examples/05-custom-hooks/CustomHooksDemo.tsx
    code: |
      const [query, setQuery] = useLocalStorage("shoplite.lastSearch", "");
      const debounced = useDebouncedValue(query, 300);
      const search = useProductSearch(debounced);
  - caption: "**useSyncExternalStore** for values outside React."
    code: |
      export function useOnlineStatus() {
        return useSyncExternalStore(subscribe, () => navigator.onLine, () => true);
      }
notes: |
  The gallery renders two Details cards with the same useToggle hook: each opens on its own. Logic is shared, state
  isn't.
```

```slide
type: code
title: Testing a hook
lang: ts
file: examples/05-custom-hooks/hooks.test.ts
steps:
  - caption: "**renderHook**: the hook alone; **result.current** is what it returned."
    code: |
      const { result } = renderHook(() => useToggle());
      act(() => result.current[1]());
      expect(result.current[0]).toBe(true);
  - caption: "**rerender** with new arguments; fake timers for the debounce."
    code: |
      const { result, rerender } = renderHook(({ v }) => useDebouncedValue(v, 300), { initialProps: { v: "l" } });
      rerender({ v: "la" });
      act(() => vi.advanceTimersByTime(299));
      expect(result.current).toBe("l");
  - caption: "Async hooks: **waitFor**; a provider with **wrapper**."
    code: |
      await waitFor(() => expect(result.current.status).toBe("success"));

      renderHook(() => useCart(), { wrapper: CartProvider });
notes: |
  Run npm test: the example tests run alongside the tasks.
```

```slide
type: cards
title: More built-in hooks
cards:
  - title: "useId"
    text: "Unique ids for labels and aria attributes. Not for keys."
    icon: "#"
  - title: "useRef"
    text: "A value kept between renders without re-rendering."
    icon: "○"
    color: teal
  - title: "useLayoutEffect"
    text: "Measure the DOM before the browser paints."
    icon: "↓"
  - title: "useDebugValue"
    text: "A label for your hook in React DevTools."
    icon: "?"
    color: teal
notes: |
  Session 7 adds useMemo, useCallback, useTransition and useDeferredValue.
```

```slide
type: lab
label: Task
title: "Task 03: custom hooks"
goal: Three reusable hooks, tested with renderHook.
tasks:
  - "Open `code/tasks/03-custom-hooks/hooks.ts`"
  - "useLocalStorage: read once, save as JSON"
  - "useDebouncedValue: a timer and a cleanup"
  - "useProductSearch: idle, loading, success, error; abort stale requests"
  - "npm run task tasks/03-custom-hooks"
starter: code/tasks/03-custom-hooks/
done:
  - "Type check passes and all 9 tests pass"
notes: |
  The race test makes "k" answer after "keyboard": without the abort, the wrong results win. Solution in
  solutions/03-custom-hooks/.
```

::: task Task 03: Custom hooks
In `tasks/03-custom-hooks/hooks.ts`, write `useLocalStorage` (reads storage once, falls back to the initial value for
missing or broken JSON, saves every change), `useDebouncedValue`, and `useProductSearch`, which calls
`searchProducts(query, signal)`, reports idle, loading, success or error, and aborts a request when the query changes
or the component unmounts.
:::

::: solution
```ts
export function useProductSearch(query: string): SearchState {
  // Store only the answers; "idle" and "loading" are worked out from the query during render
  const [answer, setAnswer] = useState<{ query: string; state: SearchState } | null>(null);
  useEffect(() => {
    if (!query.trim()) return;
    const controller = new AbortController();
    searchProducts(query, controller.signal).then(
      (products) => setAnswer({ query, state: { status: "success", products } }),
      (error: unknown) => {
        if (controller.signal.aborted) return;
        const message = error instanceof Error ? error.message : String(error);
        setAnswer({ query, state: { status: "error", products: [], error: message } });
      },
    );
    return () => controller.abort();
  }, [query]);

  if (!query.trim()) return { status: "idle", products: [] };
  if (answer?.query !== query) return { status: "loading", products: [] };
  return answer.state;
}
```

`useLocalStorage` passes a function to `useState` so storage is read once, inside a `try` for broken JSON;
`useDebouncedValue` is the example's version. Keeping the query with each answer is what makes "loading" correct: an
answer for an old query never counts as the current one.
:::

## Homework Six

Homework six adds a **wishlist** to ShopLite in `assignments/homework-six/wishlist.tsx`: a pure `wishlistReducer`
(toggle and clear), a `WishlistProvider` that keeps the ids with the given `useLocalStorage` so the list survives a
reload, a `useWishlist()` hook that throws outside the provider, a ♡ toggle button with `aria-pressed`, a "Wishlist
(n)" link, and a page that lists the saved products with prices, "Sold out" where needed, a total, and buttons to
remove one or clear them all. The README lists exactly what each part must do; `npm run task assignments/homework-six`
runs 7 tests.

Rubric (10 points): the tests pass (6); the reducer is pure and the provider memoizes its value (2); clear, accessible
markup and no type errors or warnings (2).

::: mistakes
- Calling a hook inside an `if`, a loop, a nested function, or after an early `return`.
- `setCount(count + 1)` several times, or inside an interval, instead of a functional update.
- Changing state objects or arrays in place (`state.items.push(…)`), so React doesn't re-render.
- Storing values you can compute (totals, filtered lists) in extra state, then syncing them with an effect.
- An effect with missing dependencies, or a dependency list edited to "stop the loop" instead of fixing the code.
- No cleanup for intervals, listeners, subscriptions or requests; then "fixing" the double run by removing StrictMode.
- Fetching in an effect without cancelling or ignoring stale answers.
- `async` directly as the effect function (`useEffect(async () => …)`): an effect must return a cleanup or nothing.
- A context value created fresh on every render, re-rendering every consumer.
- Forgetting the provider, and getting the default value without noticing (throw in the hook instead).
- Side effects inside a reducer (requests, `localStorage`, `Math.random()`).
- Naming an ordinary function `use…`, or a hook without the `use` prefix.
:::

::: discussion
1. Which of ShopLite's features would you write as custom hooks? Which belong in a context, and which in Redux?
2. A teammate's effect copies `props.products.filter(…)` into state whenever the products change. What would you
   suggest, and why?
3. StrictMode runs effects twice in development. Is that a bug in React? What does it protect you from?
4. When would you choose `useReducer` over several `useState` calls? When is it overkill?
5. Why does React need hooks to be called in the same order every time? What would break otherwise?
6. Data libraries such as TanStack Query replace most fetching effects. What do they give you that a hand-written
   `useProductSearch` doesn't?
:::

::: quiz
1. What is a hook, and what do all hooks' names start with?
2. Name two problems with class components that hooks solve.
3. What are the two rules of hooks, and why do they exist?
4. Which built-in hook may be called inside a condition?
5. Why does calling `setCount(count + 1)` three times add only one?
6. What is a functional update, and when should you use one?
7. What does passing a function to `useState` do?
8. Why must you create a new object or array instead of changing the old one?
9. What is `useEffect` for? Give two examples.
10. When does an effect run with no dependency array, with `[]`, and with `[a, b]`?
11. When does the cleanup function run?
12. Why does StrictMode run effects twice in development, and how should you respond?
13. What is a race condition when fetching in an effect, and how do you prevent it?
14. Name two cases where you don't need an effect, and what to do instead.
15. How is `useLayoutEffect` different from `useEffect`?
16. What is prop drilling, and how does context help?
17. What value does `useContext` return when there's no provider above the component?
18. Why wrap a provider's value in `useMemo`?
19. What is a reducer, and what makes it pure?
20. What does the third argument of `useReducer` do?
21. Do two components that call the same custom hook share state? Explain.
22. What does `useSyncExternalStore` do, and what does `useId` do?
23. How do you test a custom hook on its own?
:::

::: answers
1. A function that lets a function component use a React feature (state, effects, context…); names start with `use`.
2. Any two: one feature's logic split across lifecycle methods; logic sharing through HOCs and render props that nest components; classes with `this` and binding are harder to learn and optimise.
3. Call hooks only at the top level (not in conditions, loops, nested functions or after an early return), and only from components and custom hooks; React matches each hook to its state by call order, which must be the same every render.
4. `use` (React 19).
5. All three use the same `count` from the current render's snapshot, so each sets it to `count + 1`.
6. Passing a function `(previous) => next` to the setter; whenever the new value depends on the old one, especially in timers and callbacks.
7. Lazy initial state: React calls the function on the first render only, so expensive set-up isn't repeated.
8. React compares states with `Object.is`; an object changed in place is the same object, so React skips the re-render.
9. Synchronising with systems outside React after rendering; for example, setting `document.title`, starting a timer, subscribing to an event, fetching data.
10. No array: after every render; `[]`: after the first render only; `[a, b]`: after the first render and whenever `a` or `b` changed.
11. Before the effect runs again (a dependency changed) and when the component unmounts.
12. To show missing or incomplete cleanups; fix the cleanup so stopping and starting again works, never remove StrictMode.
13. An older request's answer arriving after a newer one and replacing it; cancel the old request in the cleanup (`AbortController`) or ignore its answer.
14. Any two: values computed from props or state (compute during render); resetting state when a prop changes (use a `key`); reacting to a user action (do it in the event handler).
15. It runs after the DOM changes but before the browser paints, so it can measure and adjust the layout without a flicker; it blocks painting, so `useEffect` is the default.
16. Passing props through components that don't use them just to reach a deep child; a provider makes the value available to every component below it.
17. The default value given to `createContext`.
18. So the value is the same object until its data changes; otherwise every consumer re-renders whenever the provider renders.
19. A function `(state, action) => newState`; pure because it doesn't change its inputs, has no side effects, and returns the same output for the same input.
20. An initialiser function that computes the initial state on the first render only.
21. No: each call has its own state; hooks share logic. To share the same state, lift it up or use a context.
22. `useSyncExternalStore` subscribes to and reads a value from a store outside React; `useId` creates a unique, stable id for accessibility attributes.
23. With `renderHook` from React Testing Library: read `result.current`, call `rerender` with new arguments, and wrap updates in `act` (with a `wrapper` for providers).
:::

```slide
type: quiz
question: "setCount(count + 1) is called three times in one click, starting from 0. What is count after?"
options:
  - "0"
  - "1"
  - "3"
  - "It depends on the browser"
answer: 1
explain: "All three read count from the same render, so each sets it to 1. Use setCount((c) => c + 1)."
```

```slide
type: quiz
question: "An interval starts in an effect with []. In development it ticks twice as fast. Why?"
options:
  - "React is slow in development"
  - "The effect has no cleanup, and StrictMode runs it twice"
  - "The dependency array should be [count]"
  - "setInterval is deprecated"
answer: 1
explain: "StrictMode mounts, cleans up and mounts again; without clearInterval, two intervals run."
```

```slide
type: quiz
question: "Two components call useToggle(). One is opened. What happens to the other?"
options:
  - "It opens too"
  - "It stays closed: each call has its own state"
  - "React throws an error"
  - "It opens after a re-render"
answer: 1
explain: "Custom hooks share logic, not state."
```

```slide
type: quiz
question: "A component outside any provider calls useContext(ThemeContext). What does it get?"
options:
  - "undefined"
  - "An error"
  - "The default passed to createContext"
  - "The nearest provider's value anywhere on the page"
answer: 2
explain: "Task 02 uses a null default and a hook that throws, to catch a forgotten provider."
```

```slide
type: recap
items:
  - "Hooks: top level only, in components and use… functions"
  - "useState: snapshots, functional updates, replace objects"
  - "useEffect: synchronise, clean up, list every dependency"
  - "useContext: a value for a whole subtree"
  - "useReducer: every change in one pure function"
  - "Custom hooks share logic; test them with renderHook"
notes: |
  Next session: performance. Measuring renders, memo, useMemo, useCallback, code splitting and lazy loading.
```
