---
track: React Track
course: React
courseShort: RE
courseNo: "08"
session: 7
title: Performance Optimization
subtitle: Measure, render less, memoize, and load only what's needed
glyph: "R"
version: "1.0"
objectives:
  - Measure performance with React DevTools' Profiler, the Profiler API, browser DevTools, Lighthouse and Core Web Vitals
  - Explain what makes a component re-render, and avoid unnecessary renders by structuring state and components well
  - Use memo, useMemo and useCallback where they help, and explain what React Compiler does automatically
  - Keep the page responsive during slow updates with useTransition and useDeferredValue
  - Split the JavaScript bundle with dynamic import, React.lazy and Suspense, and preload what's likely to be needed
  - Lazy-load images and components with native loading attributes and IntersectionObserver, and virtualize long lists
prerequisites:
  - "Sessions 1–6, especially Session 3 (React Router and code splitting) and Session 6 (hooks)"
  - "Browser DevTools: the Elements and Network panels"
materials:
  - "`slides.pptx`: presentation deck"
  - "`code/`: a Vite + React + TypeScript project. `npm run dev` opens the examples gallery, `npm run dev:compiler` the same gallery with React Compiler, `npm run analyze` a map of the bundle; `npm run task <folder>` type-checks and tests a task"
  - "`code/examples/`: measuring, re-rendering, memoization, transitions, code splitting, lazy loading"
  - "`code/tasks/` and `code/solutions/`: memoize a product page; a lazy reviews panel with preloading and a lazy image"
  - "`code/assignments/homework-seven/`: a virtual list for 2,000 products, with a profiling report"
outline:
  - Performance Measurement Tools
  - Optimizing Rendering Performance
  - Memoization
  - Code Splitting
  - Lazy Loading
flow:
  - "What \"fast\" means; measuring with the Profiler, DevTools, Lighthouse and web-vitals"
  - "Why components re-render; state placement, children, keys, transitions"
  - "memo, useMemo, useCallback and React Compiler; task 01"
  - "Code splitting and lazy loading; task 02"
  - "Virtual lists; quiz and homework seven"
titleNotes: |
  ShopLite works, but on a cheap phone the product list stutters when you type in the search, and the first visit
  downloads code for pages the customer never opens. Today we measure that, then fix it: fewer renders, cheaper
  renders, and less JavaScript up front.
agendaNotes: |
  Five outline topics, two tasks and a homework. The rule for the whole session: measure first, change one thing,
  measure again.
---

# Performance Optimization

A fast React app does two things well: it **loads quickly** (little JavaScript, images that don't block, the most
important content first) and it **responds quickly** (typing, clicking and scrolling never freeze). Both are
measurable, and the most important rule of performance work is to **measure before and after every change**:
optimizations that aren't needed make code harder to read and can even make it slower. This session follows that
order: measurement tools first, then rendering, memoization, code splitting and lazy loading.

::: ar
التطبيق السريع يحمّل بسرعة، أي JavaScript قليل وصور لا تعطّل الصفحة والمحتوى الأهم أولاً، ويستجيب بسرعة فلا تتجمد الكتابة والنقر والتمرير. القاعدة الأهم: نقيس قبل كل تغيير وبعده، لأن التحسينات غير الضرورية تجعل الكود أصعب وقد تجعله أبطأ.
:::

```slide
type: section
title: Performance Measurement Tools
subtitle: What "fast" means, and how to measure it
```

## Performance Measurement Tools

### What to measure: Core Web Vitals

Google's **Core Web Vitals** describe what users feel. They're measured on real devices, and the 75th percentile of
your visitors should reach "good":

| Metric | Measures | Good | React's part in it |
|---|---|---|---|
| **LCP**, Largest Contentful Paint | When the main content (often the hero image or product photo) appears | ≤ 2.5 s | Bundle size, render-blocking JavaScript, image loading |
| **INP**, Interaction to Next Paint | How long the page takes to respond to clicks, taps and typing (the slowest ones) | ≤ 200 ms | Expensive renders, long tasks on the main thread |
| **CLS**, Cumulative Layout Shift | How much the content jumps around while loading | ≤ 0.1 | Images without sizes, content inserted above what users see |

Two helpers explain bad numbers: **TTFB** (Time to First Byte, the server) and **FCP** (First Contentful Paint, the
first text or image).

### The tools

| Tool | Answers | When |
|---|---|---|
| **React DevTools Profiler** | Which components rendered, how long each took, and **why** it rendered | Slow interactions in React |
| **React DevTools "Highlight updates"** | Flashes every component as it re-renders | Spotting unnecessary renders |
| **`<Profiler>` API** | Render timings in code, for logs or tests | Measuring a part of the tree, also in production builds that enable it |
| **Chrome DevTools Performance panel** | A timeline of the main thread: scripting, rendering, painting, long tasks; Core Web Vitals live | Any slowness; with CPU throttling (4× or 6× slower) to act like a cheap phone |
| **Network panel** | What's downloaded, how big, in what order; throttling (Fast 4G, Slow 4G) | Loading performance |
| **Lighthouse** (DevTools, or PageSpeed Insights) | A lab score and a list of fixes for LCP, CLS, total blocking time, image sizes… | Before a release |
| **`web-vitals` library** | LCP, INP, CLS, TTFB from **real users**, sent to your analytics | In production |
| **Bundle analyzer** (`rollup-plugin-visualizer`) | Which modules make each JavaScript file big | When the bundle grows |

Measure a **production build** (`npm run build && npm run preview`), never the dev server: development React does
extra checks (StrictMode double renders, warnings) and is several times slower.

### The React DevTools Profiler

Install the React Developer Tools browser extension. In the **Profiler** tab: press record, do the slow interaction
(type a letter in the search), stop. Each **commit** (each time React updated the page) appears as a bar; the
**flame graph** shows every component that rendered in that commit, coloured by how long it took, and grey for those
that didn't render. Turn on "Record why each component rendered while profiling" in the settings to see "Props
changed: onAdd" or "Parent component rendered", which is exactly what the next sections fix.

### The `<Profiler>` API

```tsx
import { Profiler, type ProfilerOnRenderCallback } from "react";

const onRender: ProfilerOnRenderCallback = (id, phase, actualDuration, baseDuration) => {
  // phase: "mount" | "update" | "nested-update"
  // actualDuration: ms spent rendering this commit; baseDuration: ms to render the whole subtree with no memoization
  console.log(id, phase, actualDuration.toFixed(1), baseDuration.toFixed(1));
};

<Profiler id="ProductList" onRender={onRender}>
  <ProductList products={products} />
</Profiler>
```

If `actualDuration` is much smaller than `baseDuration`, memoization is working. Don't set state in `onRender` from
a component that contains the profiler: the update re-renders the profiled tree, which calls `onRender` again (the
example keeps the samples in a small external store instead). Profiling is off in production builds unless you use
React's profiling build.

### Real-user measurements with `web-vitals`

```ts
import { onCLS, onINP, onLCP, type Metric } from "web-vitals";

function send(metric: Metric) {
  navigator.sendBeacon("/analytics", JSON.stringify({ name: metric.name, value: metric.value, rating: metric.rating }));
}
onLCP(send);
onINP(send);
onCLS(send);
```

Lab tools (Lighthouse, your laptop) are repeatable; field data (`web-vitals`, Chrome's CrUX report) shows what real
customers on real phones and networks get. You need both.

::: deprecated `React.addons.Perf`, `?react_perf` and FID → React DevTools Profiler and INP
#### What it is
React 15 had `React.addons.Perf` (`Perf.start()`, `Perf.printWasted()`) and a `?react_perf` URL flag that added React
marks to the browser timeline. Google's Core Web Vitals used **FID** (First Input Delay) to measure responsiveness,
and `why-did-you-render` patched React to log avoidable renders.

#### Why it's deprecated
The Perf addon and `?react_perf` were removed in React 16 and 17. FID only measured the *delay* before the *first*
interaction was handled, so it missed slow renders; Google replaced it with INP in March 2024, and `web-vitals` 5
removed `onFID`. `why-did-you-render` depends on React internals and lags behind new React versions.

#### What replaced it
The React DevTools Profiler (with "why did this render"), the `<Profiler>` API, React's tracks in the Chrome
Performance panel, and INP for responsiveness.

#### When you'll still see it
In old articles and performance budgets that still list FID or "Time to Interactive".
:::

::: ar
مقاييس Core Web Vitals تصف ما يشعر به المستخدم: LCP لظهور المحتوى الرئيسي خلال 2.5 ثانية، و INP لسرعة الاستجابة للنقر والكتابة خلال 200 ملي ثانية، و CLS لقفز المحتوى أثناء التحميل أقل من 0.1.
الأدوات: React DevTools Profiler يبيّن أي components رُسمت وكم استغرقت ولماذا، و Profiler API للقياس في الكود، و Performance panel في Chrome مع إبطاء المعالج لمحاكاة هاتف رخيص، و Network panel، و Lighthouse، ومكتبة web-vitals لقياس المستخدمين الحقيقيين، و bundle analyzer لمعرفة حجم الملفات. نقيس دائماً نسخة production وليس خادم التطوير.
:::

```slide
type: cards
title: Core Web Vitals
cards:
  - title: "LCP ≤ 2.5 s"
    text: "The main content appears. Bundle size, images."
    icon: "↓"
  - title: "INP ≤ 200 ms"
    text: "Clicks and typing respond. Expensive renders."
    icon: "●"
    color: teal
  - title: "CLS ≤ 0.1"
    text: "Nothing jumps. Image sizes, inserted content."
    icon: "="
  - title: "Measure the build"
    text: "npm run build && npm run preview, never the dev server."
    icon: "!"
    color: teal
notes: |
  Run Lighthouse on the gallery's production build, then on the dev server: the dev score is much worse, and
  meaningless.
```

```slide
type: cards
title: Which tool?
cards:
  - title: "React Profiler"
    text: "Which components rendered, how long, and why."
    icon: "R"
  - title: "Performance panel"
    text: "The main thread timeline, with CPU throttling."
    icon: "≡"
    color: teal
  - title: "Lighthouse"
    text: "A lab score and a list of fixes."
    icon: "✓"
  - title: "web-vitals"
    text: "Real users' LCP, INP and CLS."
    icon: "↑"
    color: teal
notes: |
  Demo: React DevTools → Profiler → record → type in the gallery's Measure tab → stop. Show the flame graph and
  "why did this render".
```

```slide
type: code
title: Measuring in code
lang: tsx
file: examples/01-measure/MeasureDemo.tsx
steps:
  - caption: "**`<Profiler>`** reports every commit of its subtree."
    code: |
      const onRender: ProfilerOnRenderCallback = (id, phase, actualDuration, baseDuration) => {
        sampleStore.add({ phase, actual: actualDuration, base: baseDuration });
      };

      <Profiler id="ProductList" onRender={onRender}>
        <ul className="list">{shown.map((p) => <SlowRow key={p.id} {...p} />)}</ul>
      </Profiler>
  - caption: "**web-vitals**: real users' numbers, sent to your analytics."
    code: |
      useEffect(() => {
        const report = (m: Metric) => navigator.sendBeacon("/analytics", JSON.stringify(m));
        onLCP(report);
        onINP(report);
        onCLS(report);
      }, []);
notes: |
  actualDuration much smaller than baseDuration means memoization is saving work.
```

```slide
type: section
title: Optimizing Rendering Performance
subtitle: Render less, and render the urgent things first
```

## Optimizing Rendering Performance

### When does a component re-render?

React re-renders a component when:

1. **Its state changes** (`useState`, `useReducer`).
2. **Its parent re-renders**: by default, every child re-renders with it, whether its props changed or not.
3. **A context it reads changes** (`useContext`, `use`).

"Re-render" means React calls the function again and compares the result with the last one; it only touches the
real DOM where something differs. Re-rendering is usually cheap. It becomes a problem when a re-render is
**expensive** (a big list, heavy calculations) or happens **very often** (every keystroke, every scroll event). Fix
the structure first; memoization comes after.

### Put state where it's used

If a gift-note input keeps its state in the page component, every keystroke re-renders the page and the product grid
under it. **Move the state down** into a small component, and only that component re-renders:

```tsx
// ✗ Before: typing re-renders <ProductGrid> on every keystroke
function CartPage() {
  const [note, setNote] = useState("");
  return (
    <>
      <input value={note} onChange={(e) => setNote(e.target.value)} />
      <ProductGrid />
    </>
  );
}

// ✓ After: the state lives in the only component that needs it
function GiftNote() {
  const [note, setNote] = useState("");
  return <input value={note} onChange={(e) => setNote(e.target.value)} />;
}
function CartPage() {
  return (
    <>
      <GiftNote />
      <ProductGrid />
    </>
  );
}
```

### Pass slow parts as `children`

When a component *wraps* expensive content and has state of its own (a colour picker, a collapsible panel), take
the content as `children`. The JSX for the children is created by the parent, so when the wrapper's state changes,
React sees the same `children` elements and doesn't re-render them:

```tsx
function ColourPicker({ children }: { children: ReactNode }) {
  const [colour, setColour] = useState("#fdebd8");
  return <div style={{ background: colour }}>…{children}</div>; // children don't re-render when colour changes
}

<ColourPicker>
  <ExpensiveTree />
</ColourPicker>
```

### Other rendering rules

- **Stable keys** (Session 2): `key={product.id}`, never the index for lists that reorder or filter. A wrong key makes
  React re-create DOM nodes and lose their state.
- **Don't define components inside components.** `function Page() { function Row() {…} }` creates a *new* component
  type on every render, so React unmounts and remounts every row each time.
- **Split contexts**, and keep provider values stable (Session 6): a context change re-renders every consumer.
- **Avoid layout thrashing**: don't read layout (`offsetHeight`) and write styles in a loop; React batches DOM
  writes, but your effects can still force extra layouts.
- **Long lists**: render only what's visible (virtualization, homework seven), or let the browser skip off-screen
  work with CSS `content-visibility: auto`.

### Urgent and non-urgent updates: transitions

Some renders are slow no matter what: filtering and drawing 250 results takes time. React can keep the page
responsive by treating some updates as **non-urgent**: it renders them in the background and interrupts that work
when the user types or clicks again.

```tsx
// useDeferredValue: a copy of a value that "lags behind" while React is busy
function Search() {
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);       // the input updates at once; the list catches up
  const isStale = query !== deferredQuery;
  return (
    <>
      <input value={query} onChange={(e) => setQuery(e.target.value)} />
      <div style={{ opacity: isStale ? 0.5 : 1 }}>
        <SlowResults query={deferredQuery} />           {/* must be memo(), so the old value doesn't re-render it */}
      </div>
    </>
  );
}

// useTransition: mark a state update as non-urgent, and get a pending flag
const [isPending, startTransition] = useTransition();
<button onClick={() => startTransition(() => setTab("Reviews"))}>Reviews</button>
{isPending && <Spinner />}
```

Use `useDeferredValue` when you receive a value (from props or an input) and something slow depends on it; use
`useTransition` when you own the update (a tab, a filter, a navigation). Neither makes the slow render faster; they
stop it from blocking typing and clicking, which is what INP measures. Router navigations in React Router are already
transitions.

::: ar
يعاد رسم الـ component عندما يتغير الـ state الخاص به، أو عندما يُعاد رسم الأب، أو عندما يتغير context يقرؤه. إعادة الرسم رخيصة عادة، وتصبح مشكلة عندما تكون مكلفة أو متكررة جداً. نصلح البنية أولاً: ننقل الـ state إلى أصغر component يحتاجه، ونمرر الأجزاء البطيئة كـ children فلا تُعاد مع تغيّر state المغلّف، ونستخدم keys ثابتة، ولا نعرّف components داخل components.
بعض التحديثات بطيئة مهما فعلنا، فنجعلها غير عاجلة: useDeferredValue يعطي نسخة متأخرة من القيمة فيتحدث الحقل فوراً وتلحقه القائمة، و useTransition يعلّم تحديثاً كغير عاجل مع علامة isPending. لا يسرّعان الرسم البطيء لكنهما يمنعانه من تجميد الكتابة والنقر.
:::

```slide
type: cards
title: Why a component re-renders
cards:
  - title: "Its state changed"
    text: "useState or useReducer set a new value."
    icon: "●"
  - title: "Its parent rendered"
    text: "By default, every child renders with it."
    icon: "↓"
    color: teal
  - title: "A context changed"
    text: "Every component that reads it."
    icon: "⇄"
  - title: "Not \"props changed\""
    text: "Props only matter for memo components."
    icon: "?"
    color: teal
notes: |
  Turn on "Highlight updates when components render" in React DevTools and type in the Rendering tab.
```

```slide
type: code
title: Render less without memo
lang: tsx
file: examples/02-rendering/RenderingDemo.tsx
steps:
  - caption: "**Before**: the note's state re-renders the slow tree."
    code: |
      function Before() {
        const [note, setNote] = useState("");
        return (
          <>
            <input value={note} onChange={(e) => setNote(e.target.value)} />
            <ExpensiveTree />
          </>
        );
      }
  - caption: "**Move state down**: only GiftNote re-renders."
    code: |
      function GiftNote() {
        const [note, setNote] = useState("");
        return <input value={note} onChange={(e) => setNote(e.target.value)} />;
      }
      function MovedDown() {
        return <><GiftNote /><ExpensiveTree /></>;
      }
  - caption: "**Pass children**: the wrapper's state doesn't re-render them."
    code: |
      function ColourPicker({ children }: { children: ReactNode }) {
        const [colour, setColour] = useState("#fdebd8");
        return <div style={{ background: colour }}>…{children}</div>;
      }

      <ColourPicker><ExpensiveTree /></ColourPicker>
notes: |
  Each slow tree shows how many times it rendered. Type in all three: only "Before" keeps counting.
```

```slide
type: code
title: Transitions
lang: tsx
file: examples/04-transitions/TransitionsDemo.tsx
steps:
  - caption: "**useDeferredValue**: the input first, the slow list after."
    code: |
      const [query, setQuery] = useState("");
      const deferredQuery = useDeferredValue(query);

      <input value={query} onChange={(e) => setQuery(e.target.value)} />
      <div className={query !== deferredQuery ? "stale" : ""}>
        <SlowResults query={deferredQuery} />
      </div>
  - caption: "**useTransition**: a non-urgent update you can interrupt."
    code: |
      const [isPending, startTransition] = useTransition();

      <button onClick={() => startTransition(() => setTab(t))}>{t}</button>
      {isPending && <p>Loading the tab…</p>}
notes: |
  Type quickly in "Without": letters appear in bursts. In "With useDeferredValue" every letter appears at once.
  SlowResults must be memo: otherwise the render with the old value is as slow as before.
```

```slide
type: section
title: Memoization
subtitle: Remember results, and skip work when nothing changed
```

## Memoization

**Memoization** means remembering the result of some work and reusing it while its inputs are the same. React has
three tools for it, and a compiler that applies them for you.

### `memo`: skip re-rendering a component

```tsx
const ProductCard = memo(function ProductCard({ product, inCart, onAdd }: Props) {
  return <li>…</li>;
});
```

A memoized component re-renders only when **a prop changed** (each prop compared with `Object.is`), its own state
changed, or a context it reads changed. A re-render of the parent alone no longer re-renders it.

`memo` only works if the props really stay the same. These break it, because they create a **new value on every
render**:

- an inline function: `onAdd={(id) => add(id)}`
- an inline object or array: `style={{ color: "red" }}`, `options={["S", "M"]}`
- JSX passed as a prop: `icon={<Star />}`

### `useMemo`: remember a calculated value

```tsx
const shown = useMemo(() => filterProducts(products, query, category), [products, query, category]);
```

React runs the function on the first render and again only when a dependency changes. Use it when:

1. the calculation is **measurably slow** (`console.time` around it shows ≥ 1 ms), or
2. the value is passed to a **memo component** or used as an **effect dependency**, so its identity must be stable.

### `useCallback`: remember a function

```tsx
const add = useCallback((id: string) => setCart((c) => ({ ...c, [id]: (c[id] ?? 0) + 1 })), []);
```

`useCallback(fn, deps)` is `useMemo(() => fn, deps)`: the same function object until a dependency changes. It only
helps when the function goes to a memo component, into a dependency array, or into a custom hook's return value. The
**functional update** is what lets the dependency array stay empty: the function never reads `cart` directly.

### How much does it save?

The gallery's Memoization tab renders the same 15 products three ways. Typing three letters in an unrelated field and
clicking one "Add" button gave, in development with StrictMode:

| Version | Card renders |
|---|---|
| Plain components, inline `onAdd` | 150 |
| `memo`, but `onAdd` is a new function every render | 150 (memo is useless) |
| `memo` + `useCallback` | 30 (only the two StrictMode mounts) |
| Plain components with **React Compiler** (`npm run dev:compiler`) | 30 |

### When not to memoize

Memoization has a cost: more code, dependency arrays to keep right, memory, and a comparison on every render.
Don't wrap everything. Skip it when the component is cheap, its props change on almost every render anyway, or the
structure fixes above solve the problem. Measure, add memoization where the Profiler shows wasted time, and measure
again.

### React Compiler

**React Compiler** (version 1.0, October 2025) is a build-time tool that analyses your components and hooks and adds
memoization automatically, at a finer grain than you would by hand: it memoizes JSX, values and callbacks inside a
component, and can skip re-rendering children. Code written with the rules of React (pure components, hooks at the
top level, no mutation of props or state) needs no changes.

```ts
// vite.compiler.config.ts: React Compiler through Babel (@rolldown/plugin-babel + babel-plugin-react-compiler)
import babel from "@rolldown/plugin-babel";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react(), babel({ presets: [reactCompilerPreset()] })],
});
```

With the compiler, `memo`, `useMemo` and `useCallback` are rarely needed in new code. You'll still read them in every
existing codebase, and they remain the escape hatch when you need precise control (an effect dependency that must be
stable, for example). The compiler skips components that break the rules of React; its ESLint rules
(`eslint-plugin-react-hooks` 6+) and oxlint's React rules point them out. Expo and Next.js can enable it with a
setting; `@vitejs/plugin-react` 6 also has an experimental Rust version (`react({ compiler: true })`).

::: deprecated `shouldComponentUpdate` and `PureComponent` → `memo` (and React Compiler)
#### What it is
Class components skipped renders with `shouldComponentUpdate(nextProps, nextState)` returning `false`, or by
extending `React.PureComponent`, which compared props and state shallowly.

#### Why it's deprecated
They only work in class components, and a hand-written `shouldComponentUpdate` that forgets a prop causes bugs that
show stale data.

#### What replaced it
`memo(Component)` (with an optional `arePropsEqual` function, rarely needed), `useMemo` and `useCallback` for stable
props, and React Compiler, which memoizes automatically.

#### When you'll still see it
In class-component codebases and libraries written before 2019.
:::

::: ar
الـ memoization تعني تذكّر نتيجة عمل وإعادة استخدامها ما دامت المدخلات نفسها. memo يمنع إعادة رسم الـ component إلا إذا تغيّر أحد الـ props، لكنه يفشل إذا مررنا دالة أو object جديداً في كل render. useMemo يتذكر قيمة محسوبة، و useCallback يتذكر دالة، ويفيدان عندما يكون الحساب بطيئاً أو عندما تُمرّر القيمة إلى memo component أو تُستخدم في dependencies.
لا نضع memoization في كل مكان لأن لها تكلفة، بل نقيس أولاً. React Compiler أداة وقت البناء تضيف الـ memoization تلقائياً، وفي المثال انخفض عدد مرات الرسم من 150 إلى 30 بدون أي تعديل في الكود.
:::

```slide
type: code
title: memo, useMemo, useCallback
lang: tsx
file: examples/03-memo/MemoDemo.tsx
steps:
  - caption: "**memo**: skip the render when every prop is the same."
    code: |
      const MemoCard = memo(function MemoCard({ product, onAdd }: CardProps) {
        return <li>{product.name} <button onClick={() => onAdd(product.id)}>Add</button></li>;
      });
  - caption: "**useMemo**: re-filter only when query or sort change."
    code: |
      const shown = useMemo(() => filterAndSort(CATALOGUE, query, sort), [query, sort]);
  - caption: "**useCallback**: one function for every render, so memo works."
    code: |
      const add = useCallback((_id: string) => setCart((n) => n + 1), []);
      const addUnstable = (_id: string) => setCart((n) => n + 1);   // new every render: memo can't help
notes: |
  Measured in the gallery (3 keystrokes + 1 click): plain 150 renders, memo with an unstable callback 150, memo +
  useCallback 30.
```

```slide
type: compare
title: Memoize by hand, or let the compiler?
left:
  label: "By hand"
  color: accent
  title: memo, useMemo, useCallback
  items:
    - "You choose what and where"
    - "Dependency arrays to keep right"
    - "Every existing codebase uses them"
right:
  label: "React Compiler"
  color: teal
  title: Automatic, at build time
  items:
    - "Memoizes values, JSX and callbacks"
    - "Needs code that follows the rules"
    - "150 renders → 30 in the gallery"
notes: |
  Run npm run dev:compiler and repeat the experiment: the plain cards render as little as the hand-memoized ones.
```

```slide
type: lab
label: Task
title: "Task 01: memoization"
goal: A product page that only does the work it needs.
tasks:
  - "Open `code/tasks/01-memo/`"
  - "ProductCard: wrap it with memo"
  - "ProductBrowser: useMemo for the filtered list"
  - "useCallback with a functional update for add"
  - "npm run task tasks/01-memo"
starter: code/tasks/01-memo/
done:
  - "Type check passes and all 5 tests pass"
notes: |
  The common mistake: useCallback with [cart] as dependencies, which changes the function on every add and re-renders
  every card. Solution in solutions/01-memo/.
```

::: task Task 01: memo, useMemo and useCallback
In `tasks/01-memo/`, the product page re-filters the catalogue and re-renders every card on every keystroke and
click. Wrap `ProductCard` in `memo`, compute the filtered list with `useMemo`, and make `add` stable with
`useCallback` and a functional update, so typing a note neither re-filters nor re-renders a card, and adding a product
re-renders only that product's card.
:::

::: solution
```tsx
// ProductCard.tsx
export const ProductCard = memo(function ProductCard({ product, inCart, onAdd }: Props) {
  countRender(`card:${product.id}`);
  return …;
});

// ProductBrowser.tsx
const shown = useMemo(() => filterProducts(PRODUCTS, query, category), [query, category]);
const add = useCallback((id: string) => setCart((c) => ({ ...c, [id]: (c[id] ?? 0) + 1 })), []);
```

`inCart` changes only for the product that was added, so only its card re-renders. With `useCallback(…, [cart])`,
`add` would be a new function after every click and every card would re-render again.
:::

```slide
type: section
title: Code Splitting
subtitle: Download the code for a page when it's needed
```

## Code Splitting

By default, a bundler puts the whole app into one JavaScript file. Every visitor downloads, parses and runs the code
for every page, including the admin panel, the checkout and charts they may never open. **Code splitting** cuts the
bundle into **chunks** that are loaded on demand.

### Dynamic `import()`

A static `import` is part of the main bundle. A **dynamic** `import("./module")` returns a promise, and the bundler
(Vite, Rollup, webpack) puts that module and its dependencies in a separate chunk:

```ts
const { formatInvoice } = await import("./invoice.ts"); // downloaded the first time this line runs
```

### `React.lazy` and `Suspense`

```tsx
const ReviewsChart = lazy(() => import("./ReviewsChart.tsx"));   // defined once, at the top level of a module

function ProductPage() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(true)}>Show the ratings chart</button>
      {open && (
        <Suspense fallback={<p role="status">Loading the chart…</p>}>
          <ReviewsChart />
        </Suspense>
      )}
    </>
  );
}
```

- `lazy` takes a function that returns `import(…)`, and expects the module's **default export**. For a named export:
  `lazy(() => import("./DeliveryMap.tsx").then((m) => ({ default: m.DeliveryMap })))`.
- The first render of a lazy component **suspends** while its code downloads; the nearest `<Suspense>` above it shows
  its `fallback`. One boundary can wrap several lazy components.
- Declare lazy components **outside** other components; inside, a new lazy component is created on every render and
  its state is lost.
- If the download fails (offline, a new deployment removed the old chunk), the component throws: put an **error
  boundary** around it to offer "Try again" or reload.

### Where to split

1. **Routes**: the biggest win. Session 3 showed React Router's `lazy` route property; each page becomes a chunk.
2. **Heavy, rarely used components**: charts, rich text editors, maps, date pickers, modals.
3. **Heavy libraries used in one place**: `await import("xlsx")` only when the user clicks "Export".

Don't split tiny components: each chunk is another request, and a waterfall of small chunks can be slower than one
file.

### Preloading

Splitting moves the download to the moment the user asks for something, which adds a delay. Start the download a
little earlier, when the user **probably** will ask:

```tsx
const loadChart = () => import("./ReviewsChart.tsx");
const ReviewsChart = lazy(loadChart);

<button onPointerEnter={loadChart} onFocus={loadChart} onClick={() => setOpen(true)}>Show the ratings chart</button>
```

The browser caches the module, so `lazy`'s own call gets it at once. React Router can preload a route's code and data
when a link is hovered (`<Link prefetch="intent">` in framework mode). `<link rel="modulepreload">` does the same in
HTML.

### Seeing the chunks

`npm run build` lists every file with its size; `npm run analyze` (with `rollup-plugin-visualizer`) draws a treemap
of what's inside each one. Look for big libraries in the main chunk that are used on one page, and for the same
library bundled twice.

::: ar
بشكل افتراضي يضع الـ bundler التطبيق كله في ملف JavaScript واحد، فيحمّل كل زائر كود كل الصفحات. الـ code splitting يقسّم الكود إلى chunks تُحمّل عند الحاجة: الـ import الديناميكي يرجع promise ويضع الـ bundler الوحدة في ملف منفصل، و React.lazy مع Suspense يعرض fallback حتى يكتمل التحميل.
نقسّم عند الـ routes أولاً، ثم الـ components الثقيلة النادرة الاستخدام مثل الرسوم البيانية والمحررات، ثم المكتبات الثقيلة المستخدمة في مكان واحد. ونبدأ التحميل مبكراً عند مرور المؤشر أو التركيز على الزر. ونرى الملفات وأحجامها بـ npm run build و npm run analyze.
:::

```slide
type: diagram
title: One bundle, or chunks
steps:
  - caption: "**One bundle**: every visitor downloads every page's code."
    nodes:
      - { id: html, label: "index.html", x: 0.4, y: 1.4, w: 2.6, h: 0.9, style: mist }
      - { id: main, label: "index.js: shop + cart + checkout + charts + admin", x: 3.6, y: 1.4, w: 8.2, h: 0.9, style: accent }
    edges:
      - [html, main]
  - caption: "**Chunks**: the main code first, the rest when it's needed."
    nodes:
      - { id: html2, label: "index.html", x: 0.4, y: 1.4, w: 2.6, h: 0.9, style: mist }
      - { id: main2, label: "index.js: shop", x: 3.6, y: 1.4, w: 3.0, h: 0.9, style: teal }
      - { id: c1, label: "Checkout.js", x: 7.4, y: 0.4, w: 2.8, h: 0.8, style: mist }
      - { id: c2, label: "ReviewsChart.js", x: 7.4, y: 1.45, w: 2.8, h: 0.8, style: mist }
      - { id: c3, label: "Admin.js", x: 7.4, y: 2.5, w: 2.8, h: 0.8, style: mist }
    edges:
      - [html2, main2]
      - [main2, c1]
      - [main2, c2]
      - [main2, c3]
notes: |
  Run npm run build in code/: SplittingDemo, ReviewsChart and DeliveryMap are separate files.
```

```slide
type: code
title: React.lazy and Suspense
lang: tsx
file: examples/05-code-splitting/SplittingDemo.tsx
steps:
  - caption: "**lazy** + dynamic **import()**: a separate chunk."
    code: |
      const loadReviews = () => import("./ReviewsChart.tsx");
      const ReviewsChart = lazy(loadReviews);
  - caption: "**Suspense** shows a fallback while the code downloads."
    code: |
      {showReviews && (
        <Suspense fallback={<p role="status">Loading the chart…</p>}>
          <ReviewsChart />
        </Suspense>
      )}
  - caption: "**Preload** on hover and focus."
    code: |
      <button onPointerEnter={loadReviews} onFocus={loadReviews} onClick={() => setShowReviews(true)}>
        Show the ratings chart
      </button>
  - caption: "A **named export** needs an adapter."
    code: |
      const DeliveryMap = lazy(() => import("./DeliveryMap.tsx").then((m) => ({ default: m.DeliveryMap })));
notes: |
  Network panel, filter JS, hover the button: ReviewsChart-….js downloads before the click.
```

```slide
type: section
title: Lazy Loading
subtitle: Images and components when they're about to be seen
```

## Lazy Loading

Code splitting decides **what** is in a chunk; lazy loading decides **when** to fetch something: not at page load,
but when it's about to scroll into view or be used. It applies to images, iframes, components and data.

### Images

Images are usually the biggest downloads on a store's page. The browser can lazy-load them natively:

```tsx
<img
  src="/images/products/lamp-400.jpg"
  srcSet="/images/products/lamp-400.jpg 400w, /images/products/lamp-800.jpg 800w"
  sizes="(min-width: 60rem) 20rem, 100vw"
  width={400}
  height={300}                 // reserve the space: no layout shift (CLS)
  alt="Arc LED desk lamp"
  loading="lazy"               // fetch it only when it's near the viewport
  decoding="async"
/>
```

- **Never lazy-load the LCP image** (the hero or the first product photos above the fold): it delays the most
  important paint. Give that one `loading="eager"` (the default) and `fetchPriority="high"`.
- Always set `width` and `height` (or `aspect-ratio` in CSS) so the page doesn't jump when the image arrives.
- Serve the right size (`srcset`/`sizes`, Bootstrap session 4) and modern formats (AVIF, WebP).
- `loading="lazy"` works on `<iframe>` too (embedded maps and videos).

### Components and data: IntersectionObserver

For anything that isn't an image (a "You may also like" block that fetches recommendations, a heavy widget), watch
the element with an **IntersectionObserver** and mount the real content when it comes near:

```ts
export function useInView<T extends Element>(rootMargin = "200px") {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element || inView) return;
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        setInView(true);
        observer.disconnect();               // only needed once
      }
    }, { rootMargin });                      // start 200px before it's visible
    observer.observe(element);
    return () => observer.disconnect();      // the component left first
  }, [inView, rootMargin]);
  return [ref, inView] as const;
}
```

Combined with `lazy()`, the code for a below-the-fold widget is only downloaded when the user scrolls to it.

### Virtualization

A list of 2,000 products renders 2,000 DOM rows, even though only ten are visible. A **virtual list** renders only
the visible rows plus a few (the *overscan*) inside a scrolling container whose inner element is as tall as every row
together, and swaps rows as the user scrolls. Homework seven builds one; in real projects, use **TanStack Virtual**
or **react-window**, which also handle rows of different heights, grids and horizontal lists. Virtual lists need care
for accessibility (`aria-setsize`, `aria-posinset`) and break the browser's find-in-page for rows not rendered.

### Data

Don't fetch everything up front either: paginate or "load more" (infinite scroll with an IntersectionObserver on a
sentinel element), fetch a product's reviews when the tab opens, and cache what you fetched (TanStack Query, RTK
Query; Session 9).

::: deprecated `data-src` lazy-loading scripts (lazysizes) and scroll listeners → `loading="lazy"` and IntersectionObserver
#### What it is
Before browsers supported lazy loading, pages put the real URL in `data-src` and a library such as lazysizes, or a
hand-written `scroll` listener that measured `getBoundingClientRect()` on every scroll event, swapped it into `src`.

#### Why it's deprecated
Scroll listeners run constantly on the main thread and hurt INP; scripts must download before any image loads, and
images in `data-src` are invisible to the browser's preload scanner and to search engines.

#### What replaced it
The native `loading="lazy"` attribute for images and iframes (all modern browsers), `fetchpriority` for the
important ones, and `IntersectionObserver` for everything else.

#### When you'll still see it
On older sites and WordPress themes, and in libraries that support very old browsers.
:::

::: ar
الـ lazy loading يحدد متى نحمّل الشيء: ليس عند فتح الصفحة بل عندما يقترب من الظهور. للصور نستخدم loading="lazy" مع width و height لمنع قفز المحتوى، لكن لا نؤجل صورة الـ LCP الأساسية بل نعطيها fetchPriority="high". لغير الصور نستخدم IntersectionObserver لنعرض المحتوى عند اقترابه، ونجمعه مع lazy لتأجيل تحميل الكود أيضاً.
القائمة الطويلة نعرض منها الصفوف الظاهرة فقط عبر virtualization، وفي المشاريع الحقيقية نستخدم TanStack Virtual أو react-window. والبيانات أيضاً نحمّلها على دفعات ونخزنها مؤقتاً.
:::

```slide
type: code
title: Lazy loading
lang: tsx
file: examples/06-lazy-loading/LazyLoadingDemo.tsx
steps:
  - caption: "**Images**: lazy below the fold, eager and high priority for the LCP."
    code: |
      <img
        src={`/images/products/${p.id}-400.jpg`}
        width={400}
        height={300}
        alt={p.name}
        loading={i < 2 ? "eager" : "lazy"}
        fetchPriority={i === 0 ? "high" : "auto"}
        decoding="async"
      />
  - caption: "**useInView**: an IntersectionObserver, disconnected when done."
    file: examples/06-lazy-loading/useInView.ts
    lang: ts
    code: |
      const observer = new IntersectionObserver((entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      }, { rootMargin });
      observer.observe(element);
      return () => observer.disconnect();
  - caption: "Mount the real content only **when it's near**."
    code: |
      const [ref, inView] = useInView<HTMLDivElement>();
      return (
        <div ref={ref}>
          {inView ? <Recommendations /> : <div className="placeholder" aria-hidden="true" />}
        </div>
      );
notes: |
  Network panel, filter Img, scroll the Lazy loading tab: the photos download as they come near.
```

```slide
type: diagram
title: A virtual list
steps:
  - caption: "**2,000 rows** in the DOM: slow to render and to scroll."
    nodes:
      - { id: all, label: "<ul> with 2,000 <li>", x: 3.2, y: 1.4, w: 5.6, h: 0.9, style: accent }
  - caption: "**Only the visible rows** (+ overscan), in a spacer as tall as all of them."
    nodes:
      - { id: vp, label: "Viewport: 400px, scrolls", x: 0.4, y: 1.4, w: 3.8, h: 0.9, style: teal }
      - { id: sp, label: "Spacer: 2,000 × 40px", x: 4.8, y: 1.4, w: 3.4, h: 0.9, style: mist }
      - { id: rows, label: "16 rows at top: i × 40px", x: 8.8, y: 1.4, w: 3.2, h: 0.9, style: accent }
    edges:
      - [vp, sp]
      - [sp, rows]
notes: |
  Homework seven builds this. TanStack Virtual and react-window do it in production code.
```

```slide
type: lab
label: Task
title: "Task 02: code splitting and lazy loading"
goal: A reviews panel loaded on demand, and an image loaded when it's near.
tasks:
  - "Open `code/tasks/02-splitting/`"
  - "lazy(loadReviews) with a Suspense fallback"
  - "Preload on pointer enter and focus"
  - "useInView with an IntersectionObserver; LazyImage"
  - "npm run task tasks/02-splitting, then npm run build"
starter: code/tasks/02-splitting/
done:
  - "Type check passes and all 6 tests pass"
notes: |
  The tests replace IntersectionObserver with a fake that decides when the element is "in view". Solution in
  solutions/02-splitting/.
```

::: task Task 02: Code splitting and lazy loading
In `tasks/02-splitting/`, replace `ProductPage`'s static import of `ReviewsPanel` with `lazy(loadReviews)` inside a
`<Suspense>` whose fallback is `<p role="status">Loading reviews…</p>`, and call `loadReviews()` when the pointer
enters the button or it gets the focus. Then write `useInView` (an `IntersectionObserver` with a `rootMargin`,
disconnected once the element is in view or the component unmounts) and make `LazyImage` render a placeholder until
then, and a lazy, async-decoded `<img>` after.
:::

::: solution
```tsx
// ProductPage.tsx
const ReviewsPanel = lazy(loadReviews);

<button type="button" onPointerEnter={loadReviews} onFocus={loadReviews} onClick={() => setOpen(true)}>
  Show reviews
</button>
{open && (
  <Suspense fallback={<p role="status">Loading reviews…</p>}>
    <ReviewsPanel />
  </Suspense>
)}

// LazyImage.tsx
export function LazyImage({ src, alt, width, height }: Props) {
  const [ref, inView] = useInView<HTMLDivElement>();
  if (!inView) return <div className="placeholder" ref={ref} aria-hidden="true" />;
  return <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" />;
}
```

`useInView` is the one from the examples. After `npm run build`, `ReviewsPanel` is its own file in `dist/assets/`,
and the main chunk no longer contains it.
:::

## Homework Seven

Homework seven builds a **virtual list** for ShopLite's admin page in `assignments/homework-seven/VirtualList.tsx`:
a pure `visibleRange` function and a `VirtualList` component that renders only the visible rows of 2,000 products in
a scrolling viewport, with a spacer for the full height, absolutely positioned rows and `aria-setsize`/`aria-posinset`.
`npm run task assignments/homework-seven` runs 6 tests. Students also fill in `REPORT.md` with Profiler measurements
of a plain list and their virtual list, and two flame-graph screenshots.

Rubric (10 points): tests pass (5); the report with real measurements (3); clean, typed code with no warnings (2).

::: mistakes
- Optimizing without measuring, or measuring the dev server instead of a production build.
- Wrapping every component in `memo`, then passing it a new function, object or JSX element on every render.
- `useCallback` with the state it updates in its dependencies, instead of a functional update.
- `useMemo` around cheap calculations, or forgetting dependencies so the result goes stale.
- Keeping state higher than it needs to be, so typing re-renders the whole page.
- Defining components or `lazy()` calls inside other components.
- Index keys on lists that are filtered or sorted.
- `useDeferredValue` without `memo` on the slow component, so nothing gets faster.
- Splitting tiny components into chunks, or lazy-loading the page's main content.
- `loading="lazy"` on the hero or first product images (the LCP), or images without `width` and `height`.
- No error boundary around lazy components, so a failed chunk download breaks the page.
- A scroll listener that measures elements on every event instead of an IntersectionObserver.
:::

::: discussion
1. A teammate says "let's wrap every component in memo, just in case." What would you answer, and how would you
   decide?
2. ShopLite's product page feels slow when typing in the search on a cheap phone. Walk through how you'd find the
   cause, step by step.
3. Lighthouse gives the home page 98, but real users' LCP is 4 seconds. How can both be true?
4. Which parts of ShopLite would you split into separate chunks, and which would you keep in the main bundle?
5. React Compiler memoizes automatically. Does that make understanding `memo`, `useMemo` and `useCallback`
   unnecessary?
6. What are the downsides of a virtual list compared with rendering every row, or with pagination?
:::

::: quiz
1. Why must you measure before and after an optimization?
2. What do LCP, INP and CLS measure, and what are the "good" thresholds?
3. Why measure a production build and not the dev server?
4. What does the React DevTools Profiler show, and how do you find out why a component rendered?
5. What are `actualDuration` and `baseDuration` in a `<Profiler>` callback?
6. What's the difference between lab data (Lighthouse) and field data (`web-vitals`)?
7. Name the three reasons a component re-renders.
8. How does moving state down reduce renders?
9. Why don't `children` re-render when the wrapping component's state changes?
10. What do `useDeferredValue` and `useTransition` do, and when would you use each?
11. What does `memo` do, and how are props compared?
12. Name two kinds of props that make `memo` useless, and how to fix each.
13. When is `useMemo` worth using?
14. How is `useCallback` related to `useMemo`?
15. Why does a functional update let `useCallback` have an empty dependency array?
16. What does React Compiler do?
17. What is code splitting, and what creates a new chunk?
18. What do `lazy` and `Suspense` each do?
19. How do you lazy-load a component that is a named export?
20. Why preload a lazy component on hover or focus?
21. Which images should never be lazy-loaded, and why?
22. What does an IntersectionObserver report, and why is it better than a scroll listener?
23. What is a virtual list, and what does the overscan do?
:::

::: answers
1. To know whether there's a real problem and whether the change fixed it; unneeded optimizations add complexity and can be slower.
2. LCP: when the main content appears (≤ 2.5 s); INP: how quickly the page responds to interactions (≤ 200 ms); CLS: how much the layout shifts (≤ 0.1).
3. Development React does extra work (StrictMode double renders, checks, warnings) and isn't minified, so it's much slower than what users get.
4. Each commit, the components that rendered in it and how long each took; turn on "Record why each component rendered while profiling".
5. `actualDuration`: the time spent rendering the subtree in this commit; `baseDuration`: the estimated time to render the whole subtree without memoization.
6. Lab data is measured on one controlled machine and is repeatable; field data comes from real users' devices and networks.
7. Its state changed, its parent re-rendered, or a context it reads changed.
8. Only the small component that owns the state re-renders when it changes, not the parent and its other children.
9. The parent created those elements, so the wrapper receives the same `children` objects and React skips them.
10. Both mark work as non-urgent so typing and clicking stay responsive; `useDeferredValue` when you receive a value something slow depends on, `useTransition` when you make the state update yourself.
11. It skips re-rendering a component when its props are unchanged; each prop is compared with `Object.is`.
12. Inline functions (wrap them in `useCallback`) and inline objects or arrays (`useMemo` or move them outside the component); also JSX elements as props.
13. When the calculation is measurably slow, or when its result must keep the same identity for a memo component or an effect dependency.
14. `useCallback(fn, deps)` is the same as `useMemo(() => fn, deps)`: it memoizes the function itself.
15. The function never reads the current state; React passes the latest value to the updater.
16. It analyses components at build time and adds memoization of values, JSX and callbacks automatically.
17. Splitting the bundle into files loaded on demand; a dynamic `import()` creates a new chunk.
18. `lazy` turns a dynamic import into a component that loads its code on first render; `Suspense` shows a fallback while it loads.
19. `lazy(() => import("./File.tsx").then((m) => ({ default: m.Name })))`.
20. To start the download before the click, so the content appears with little or no wait.
21. The LCP image and other images visible without scrolling; lazy-loading them delays the most important paint.
22. Whether an element intersects the viewport (or a margin around it); the browser computes it off the main thread instead of running code on every scroll event.
23. A list that renders only the visible rows inside a full-height spacer; the overscan renders a few extra rows above and below so scrolling doesn't show gaps.
:::

```slide
type: quiz
question: "A memo(ProductCard) still re-renders on every keystroke. What's the most likely cause?"
options:
  - "memo doesn't work with TypeScript"
  - "A prop is a new function or object on every render"
  - "The card has a key"
  - "StrictMode is on"
answer: 1
explain: "An inline onAdd or style object is a new value each render, so memo sees a changed prop. useCallback or useMemo fixes it."
```

```slide
type: quiz
question: "useCallback((id) => setCart({ ...cart, [id]: 1 }), [cart]). What's wrong?"
options:
  - "Nothing"
  - "It changes whenever cart changes, so memo children re-render"
  - "useCallback can't call setState"
  - "The dependency array must be empty"
answer: 1
explain: "Use a functional update, setCart((c) => …), and the dependency array can be empty."
```

```slide
type: quiz
question: "Which image should NOT have loading=\"lazy\"?"
options:
  - "The product photos at the bottom of the page"
  - "The hero image at the top of the home page"
  - "Images in a hidden tab"
  - "Thumbnails in the footer"
answer: 1
explain: "The hero is probably the LCP element: give it fetchPriority=\"high\" and load it at once."
```

```slide
type: quiz
question: "Where does code splitting usually save the most?"
options:
  - "Splitting every small component"
  - "Splitting by route"
  - "Splitting CSS files"
  - "Splitting the React library"
answer: 1
explain: "Each page's code loads when the page is opened. Then split heavy, rarely used components."
```

```slide
type: recap
items:
  - "Measure first: Profiler, Performance panel, Lighthouse, web-vitals"
  - "Render less: state down, children, keys, transitions"
  - "memo + stable props (useMemo, useCallback), or React Compiler"
  - "Split by route and heavy components: lazy + Suspense, preload"
  - "Lazy-load images below the fold, never the LCP"
  - "IntersectionObserver and virtual lists for the rest"
notes: |
  Next session: the Context API in depth, including how to keep context from slowing the app down.
```
