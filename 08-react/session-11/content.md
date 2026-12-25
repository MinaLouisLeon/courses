---
track: React Track
course: React
courseShort: RE
courseNo: "08"
session: 11
title: Case Studies and Best Practices
subtitle: How real teams build React apps, review and refactor code, include everyone, and keep up
glyph: "R"
version: "1.0"
objectives:
  - Describe how real React applications are structured, and what ShopLite's three apps teach about choosing an architecture
  - Review React code with clear, labelled comments, and refactor safely behind characterization tests
  - Build accessible React components (semantics, names, keyboard, focus, live regions) and test them, including with axe
  - Apply a checklist of performance practices, from measurement to bundles, rendering, images and data
  - Use React 19's newer features (Actions, useOptimistic, use, Activity, useEffectEvent) and explain where React is heading
prerequisites:
  - "Sessions 1–10 of this course"
  - "Course 02 (semantic HTML and accessibility basics) and Course 04 (UX)"
materials:
  - "`slides.pptx`: presentation deck"
  - "`code/`: a Vite + React + TypeScript project. `npm run dev` opens the examples gallery; `npm run task <folder>` type-checks and tests a task"
  - "`code/docs/REVIEW.md`: a worked code review"
  - "`code/examples/`: before and after a review, accessible tabs and dialog with axe tests, React 19 features"
  - "`code/tasks/` and `code/solutions/`: refactor behind characterization tests; fix an inaccessible product card"
  - "`code/assignments/homework-eleven/`: product reviews with Actions and optimistic updates"
outline:
  - Real-world React Applications
  - Code Reviews and Refactoring
  - Accessibility
  - Performance Optimization Best Practices
  - Emerging Trends in React Development
flow:
  - "Real-world React: who uses it, and ShopLite's three architectures"
  - "Code reviews and safe refactoring; task 01"
  - "Accessibility: semantics, keyboard, focus, testing; task 02"
  - "The performance checklist"
  - "React 19 and what's next; homework eleven and the course project"
titleNotes: |
  The last session of the React course looks back and forward. Back: what real teams do with everything we've
  learned, how they review and improve each other's code, and the practices that separate a demo from a product.
  Forward: what React itself is becoming.
agendaNotes: |
  Five outline topics, two tasks and a homework. The course project (ShopLite milestone 6) is introduced at the end.
---

# Case Studies and Best Practices

The previous ten sessions covered React's features one at a time. Real projects combine all of them, under
constraints: a team, deadlines, users with different devices and abilities, and code that lives for years. This
session looks at how real applications are built, how teams keep code healthy with reviews and refactoring, how to
make sure everyone can use what you build, which performance practices matter most, and where React is going.

::: ar
غطّت الجلسات السابقة مزايا React واحدة تلو الأخرى، والمشاريع الحقيقية تجمعها كلها تحت قيود: فريق ومواعيد ومستخدمون بأجهزة وقدرات مختلفة وكود يعيش سنوات. في هذه الجلسة نرى كيف تُبنى التطبيقات الحقيقية، وكيف تحافظ الفرق على صحة الكود بالمراجعة وإعادة الهيكلة، وكيف نضمن أن يستخدم الجميع ما نبنيه، وأهم ممارسات الأداء، وإلى أين يتجه React.
:::

```slide
type: section
title: Real-world React Applications
subtitle: Who builds with React, and how ShopLite's apps differ
```

## Real-world React Applications

### Where React is used

React was created at Facebook in 2011 for the news feed, open-sourced in 2013, and React Native followed in 2015.
Meta's own products (Facebook, Instagram, WhatsApp on the web, Messenger) are built with it, and so are thousands of
other products. Companies have described publicly, for example, that **Shopify** builds its mobile apps with React
Native and its storefront framework Hydrogen on React Router, that **Discord** uses React on the web and React Native
on phones, and that **Microsoft** uses React Native in parts of Office and Windows.

Since February 2026 React and React Native are no longer owned by Meta: they belong to the **React Foundation**, an
independent foundation hosted by the Linux Foundation, with Meta, Microsoft, Amazon, Vercel, Expo, Callstack,
Software Mansion and Huawei among its first members. Governance is shared, but the libraries and their roadmap are
the same.

### What large React codebases have in common

| Practice | What it looks like | In this course |
|---|---|---|
| **TypeScript everywhere** | Shared types between front end and back end, strict mode | Course 06, every session from 3 |
| **A design system** | Shared, accessible components (buttons, dialogs, forms) with documentation, often in Storybook | Course 07 (Bootstrap), Session 11 |
| **Feature folders and boundaries** | Each feature owns its components, hooks and API calls | Session 9 |
| **Server state in a data library** | TanStack Query, RTK Query, Relay (Meta), Apollo (GraphQL) | Sessions 4 and 9 |
| **A framework for routing and rendering** | React Router, Next.js, Expo Router; SSR where it helps | Sessions 3 and 10 |
| **Automated checks on every change** | Type check, lint, unit and integration tests, end-to-end tests, bundle-size budgets | Sessions 5 and 9 |
| **Code review** | Every change reviewed by someone else before merging | This session |
| **Monitoring** | Error tracking, Core Web Vitals, feature flags | Sessions 7 and 10 |
| **Monorepos** (sometimes) | Web, mobile and shared packages in one repository (npm workspaces, pnpm, Turborepo, Nx) | Course 10 |

### ShopLite's three React apps

This course built three apps for the same business. They show that there's no single "right" architecture: each
choice follows from who the users are and what the app does.

| | Storefront (milestone 6, the course project) | ShopLite Admin (Session 9) | ShopLite mobile (Session 10) |
|---|---|---|---|
| Users | Anyone, often on phones, often from search | 2–3 staff, signed in | Repeat customers |
| Rendering | SPA (Vite); SSR/SSG for product pages in `framework/` | SPA | React Native (Expo) |
| Routing | React Router (data mode) | React Router (data mode) | Expo Router |
| Shared client state | Cart and wishlist: Redux Toolkit | Session: context | Cart: context + reducer |
| Server state | RTK Query | TanStack Query | (the same API, Course 09) |
| What matters most | Speed (LCP), SEO, accessibility | Correct data, forms, permissions | Native feel, offline-friendly |
| Tests | Vitest and Jest, RTL, MSW | Vitest, RTL, MSW | Jest, React Native Testing Library |

Questions to ask when choosing: Who uses it and on what? Does it need search engines? How much state is shared and
how often does it change? How many people work on it? What does the team already know?

::: ar
أُنشئ React في Facebook عام 2011 وأصبح مفتوح المصدر عام 2013، وتلاه React Native عام 2015. منتجات Meta مبنية به، وأعلنت شركات مثل Shopify و Discord و Microsoft استخدامه في تطبيقاتها. ومنذ فبراير 2026 أصبح React و React Native ملكاً لـ React Foundation المستقلة التابعة لـ Linux Foundation.
تتشارك قواعد الكود الكبيرة في ممارسات: TypeScript في كل مكان، و design system، ومجلدات حسب الميزة، ومكتبة لبيانات الخادم، وإطار للـ routing والرسم، وفحوص آلية، ومراجعة الكود، ومراقبة. وتطبيقات ShopLite الثلاثة توضّح أنه لا توجد بنية واحدة صحيحة، بل يتبع الاختيار المستخدمين وطبيعة التطبيق.
:::

```slide
type: cards
title: What large React codebases share
cards:
  - title: "Types and a design system"
    text: "TypeScript strict; shared, accessible components."
    icon: "T"
  - title: "Feature boundaries"
    text: "Each feature owns its UI, hooks and API calls."
    icon: "≡"
    color: teal
  - title: "Automated checks"
    text: "Types, lint, tests, bundle budgets on every change."
    icon: "✓"
  - title: "Review and monitoring"
    text: "Every change reviewed; errors and vitals watched."
    icon: "●"
    color: teal
notes: |
  React and React Native now belong to the React Foundation (Linux Foundation), formed in February 2026.
```

```slide
type: compare
title: Same business, different architectures
left:
  label: "Storefront"
  color: accent
  title: Public, fast, findable
  items:
    - "SPA, with SSR/SSG for product pages"
    - "Cart in Redux Toolkit, RTK Query"
    - "LCP, SEO and accessibility first"
right:
  label: "Admin"
  color: teal
  title: Private, correct, form-heavy
  items:
    - "SPA behind a login"
    - "Session in context, TanStack Query"
    - "Data correctness and permissions first"
notes: |
  And the mobile app: React Native with the same reducer. Ask the class which choices they'd change, and why.
```

```slide
type: section
title: Code Reviews and Refactoring
subtitle: Improve code together, without breaking it
```

## Code Reviews and Refactoring

### Why review

A **code review** (usually on a pull request) means another developer reads a change before it's merged. Reviews
catch bugs and security problems, but their bigger benefits are shared knowledge (more than one person understands
each part), consistent code, and learning in both directions.

### Being a good author

- **Small pull requests**: one purpose, a few hundred lines at most. Large ones get skimmed.
- **A description**: what changed, why, how to test it, screenshots for UI changes, and what you're unsure about.
- **Review your own diff first**, and let the machines do their part: CI runs types, lint, tests and the build before
  a human looks.
- **Respond to every comment**: fix it, or explain why not. Disagreements are about the code, not the person.

### Being a good reviewer

Look at the important things first:

1. **Correctness**: does it do what the story asks? Edge cases (empty, zero, one, many, errors, slow network)?
2. **Security and data**: user input, HTML from data, secrets, permissions.
3. **Design**: is it in the right place? Will the next person understand it? Is there a simpler way?
4. **Tests**: do they test behaviour, and would they catch a regression?
5. **Accessibility and performance**: semantic elements, labels, keyboard; unnecessary renders or big imports.
6. **Style**: names, readability. Formatting is the formatter's job, not the reviewer's.

Write comments that say **what**, **why** and **a suggestion**, and **label** them so the author knows what blocks
the merge: *must* (a bug or risk), *should* (quality), *nit* (optional), *question*, and *praise* for what's good.

```text
must: `key={i}` re-uses the wrong row when a line is removed (focus and state jump).
      Suggest `key={line.id}`.
nit:  "2300 EGP" → `formatEGP()` gives "2,300 EGP", like the rest of the app.
```

### React-specific review checklist

| Smell | Why it matters | Better |
|---|---|---|
| State that copies props or other state, synced by `useEffect` | Extra renders, values out of sync | Compute during render (Sessions 6–7) |
| `useEffect` for event logic ("after clicking, send…") | Hard to follow, runs at the wrong time | Do it in the event handler |
| Effects without cleanup, missing dependencies | Leaks, stale values, races | Cleanups, complete dependency lists |
| Mutating state or props (`push`, `splice`, `sort`) | No re-render, shared data corrupted | New arrays and objects (`toSorted`, spread) |
| Index keys on dynamic lists | State and focus on the wrong row | Stable ids |
| `any`, non-null `!` | Hides real errors | Proper types, handle the `undefined` case |
| `<div onClick>`, images without `alt`, inputs without labels | Unusable with a keyboard or screen reader | Semantic elements (Accessibility) |
| Giant components (300+ lines, many responsibilities) | Hard to read, test and change | Extract hooks, pure functions and child components |
| `dangerouslySetInnerHTML` with data | XSS | Render text, or sanitize with DOMPurify |
| Fetching in components | Duplicated loading and error code, races | A data library or a custom hook (Session 9) |

`code/docs/REVIEW.md` reviews `examples/01-code-review/before/CartSummary.tsx` with these labels; the `after/`
folder is the result.

### Refactoring safely

**Refactoring** means changing the structure of code without changing what it does. It's how codebases stay healthy,
and it's only safe with tests:

1. **Write characterization tests first**: tests that describe what the code does *today*, through its public
   behaviour (what's rendered, what's called). They should pass before you touch anything.
2. **Change in small steps**, running the tests after each: extract a pure function, then a custom hook, then a
   child component; rename; remove the effect that's no longer needed.
3. **Don't mix refactoring and new behaviour** in one commit. A reviewer should be able to see that a refactoring
   commit changes no tests.
4. **Commit often**, so any step can be undone.

Common React refactorings:

| Refactoring | When |
|---|---|
| Extract a **pure function** (`filterProducts`, `shippingFor`) | Business rules inside a component |
| Extract a **custom hook** (`useProductFilters`) | State and effects that belong together, or are reused |
| Extract a **component** | A block of JSX with its own purpose, or repeated JSX |
| **Derive instead of store** | State that can be computed from other state or props |
| **Lift state up / push it down** | Two components need it / only one does (Session 7) |
| Replace **prop drilling** with composition or context | Props passed through many levels (Session 8) |
| Replace `useState` soup with `useReducer` | Many related fields changed together (Session 6) |
| Replace hand-written fetching with a **query hook** | Loading/error/caching code repeated (Session 9) |

Editors help: rename symbol, extract function, move to a new file. AI assistants (Course 01) can propose
refactorings quickly; the characterization tests are what make it safe to accept them.

::: deprecated "Big bang" rewrites → incremental refactoring behind tests
#### What it is
When code became hard to change, teams often stopped feature work to rewrite a whole app or module from scratch
("let's redo it properly in the new framework").

#### Why it's deprecated
Rewrites take longer than planned, lose behaviour nobody wrote down (bug fixes, edge cases), and deliver nothing
until they're finished. Meanwhile the old code still needs fixes in two places.

#### What replaced it
Incremental change: characterization tests, then small refactorings merged continuously; the **strangler fig**
pattern for bigger moves (new routes or features in the new code, old ones migrated one at a time, for example a
class-component app moving to hooks screen by screen, or CRA to Vite).

#### When you'll still see it
In plans for "v2"; sometimes justified for small apps or when the platform truly changes (web to native).
:::

::: ar
مراجعة الكود تعني أن يقرأ مطوّر آخر التغيير قبل دمجه، فتكشف الأخطاء ومشكلات الأمان وتنشر المعرفة وتوحّد الكود. على الكاتب أن يقدّم pull requests صغيرة مع وصف ويراجع تغييره أولاً ويرد على كل تعليق. وعلى المراجع أن يبدأ بالأهم: الصحة ثم الأمان ثم التصميم ثم الاختبارات ثم إمكانية الوصول والأداء ثم الأسلوب، وأن يكتب تعليقات تقول ماذا ولماذا مع اقتراح وتصنيف: must و should و nit و praise.
إعادة الهيكلة تغيّر بنية الكود دون تغيير سلوكه، ولا تكون آمنة إلا بالاختبارات: نكتب characterization tests تصف السلوك الحالي، ثم نغيّر بخطوات صغيرة مع تشغيل الاختبارات بعد كل خطوة، ولا نخلط إعادة الهيكلة بسلوك جديد. ومن أشهرها استخراج دالة نقية أو hook أو component واشتقاق الـ state بدل تخزينه.
:::

```slide
type: cards
title: Review in this order
cards:
  - title: "1 · Correct and safe"
    text: "The story, edge cases, input, secrets."
    icon: "!"
  - title: "2 · Design and tests"
    text: "Right place, simplest way, tests that catch regressions."
    icon: "≡"
    color: teal
  - title: "3 · Users"
    text: "Accessibility and performance."
    icon: "A"
  - title: "4 · Style"
    text: "Names and readability; formatting is the tool's job."
    icon: "T"
    color: teal
notes: |
  Labels on comments: must, should, nit, question, praise. Open code/docs/REVIEW.md as an example.
```

```slide
type: code
title: Before and after a review
lang: tsx
file: examples/01-code-review/before/CartSummary.tsx
steps:
  - caption: "**Before**: any, derived state in an effect, magic numbers."
    code: |
      export default function CartSummary(props: any) {
        const [total, setTotal] = useState(0);
        const [lines, setLines] = useState(props.lines);
        useEffect(() => {
          let t = 0;
          for (let i = 0; i < lines.length; i++) t = t + PRODUCTS.find((p) => p.id == lines[i].id)!.price * lines[i].qty;
          setTotal(t);
          if (t > 999) setShipping(0); else setShipping(60);
        }, [lines]);
  - caption: "**Before**: index keys, a span as a button, mutation."
    code: |
      {lines.map((l: any, i: number) => (
        <div key={i}>
          … <span onClick={() => { lines.splice(i, 1); setLines([...lines]); }}>X</span>
        </div>
      ))}
  - caption: "**After**: named, tested rules in one module."
    lang: ts
    file: examples/01-code-review/after/cart.ts
    code: |
      export const FREE_SHIPPING_FROM = 1000;
      export const SHIPPING_FEE = 60;
      export const subtotalOf = (lines: CartLine[]) => lines.reduce((sum, line) => sum + lineTotal(line), 0);
      export const shippingFor = (subtotal: number) => (subtotal === 0 || subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE);
  - caption: "**After**: typed props, derived values, ids, real buttons."
    file: examples/01-code-review/after/CartSummary.tsx
    code: |
      export function CartSummary({ lines, onRemove }: Props) {
        const subtotal = subtotalOf(lines);
        const shipping = shippingFor(subtotal);
        …
        <li key={line.id}>
          {name} × {line.qty} <button type="button" onClick={() => onRemove(line.id)}>Remove <span className="visually-hidden">{name}</span></button>
        </li>
notes: |
  The gallery shows both: try the "before" with only a keyboard, and empty the cart to see the 60 EGP bug.
```

```slide
type: diagram
title: Refactoring safely
steps:
  - caption: "**Tests first**: pin down today's behaviour."
    nodes:
      - { id: legacy, label: "Working, messy code", x: 0.4, y: 1.4, w: 3.4, h: 0.9, style: mist }
      - { id: tests, label: "Characterization tests ✓", x: 4.4, y: 1.4, w: 3.6, h: 0.9, style: teal }
    edges:
      - [legacy, tests]
  - caption: "**Small steps**, tests green after each."
    nodes:
      - { id: s1, label: "Extract a pure function ✓", x: 0.3, y: 1.4, w: 3.6, h: 0.9, style: teal }
      - { id: s2, label: "Extract a hook ✓", x: 4.3, y: 1.4, w: 3.0, h: 0.9, style: teal }
      - { id: s3, label: "Remove the effect ✓", x: 7.7, y: 1.4, w: 3.4, h: 0.9, style: teal }
    edges:
      - [s1, s2]
      - [s2, s3]
notes: |
  Task 01 works exactly like this: the first describe block passes before you start and must still pass at the end.
```

```slide
type: lab
label: Task
title: "Task 01: refactor safely"
goal: The same behaviour, in a pure function, a hook and a lean component.
tasks:
  - "Open `code/tasks/01-refactor/ProductFilters.tsx`"
  - "Run the tests: the behaviour tests already pass"
  - "Extract filterProducts (pure, toSorted)"
  - "Extract useProductFilters; remove the effect and keys by index"
  - "npm run task tasks/01-refactor"
starter: code/tasks/01-refactor/
done:
  - "Type check passes and all 9 tests pass"
notes: |
  The frozen-array test catches sorting the input in place; the identity test catches a missing useMemo. Solution
  in solutions/01-refactor/.
```

::: task Task 01: Refactor safely
`tasks/01-refactor/ProductFilters.tsx` works, and the first group of tests proves it. Refactor it without changing
its behaviour: write the pure `filterProducts(products, filters)` (trimmed, case-insensitive search, category, in-stock
only, price sorting with `toSorted`), a `useProductFilters(products)` hook that returns `{ filters, setFilter, reset,
results }` with memoized results, and make the component use the hook, with product ids as keys and no effect.
:::

::: solution
```tsx
const compare: Record<Sort, ((a: Product, b: Product) => number) | null> = {
  featured: null,
  "price-asc": (a, b) => a.price - b.price,
  "price-desc": (a, b) => b.price - a.price,
};

export function filterProducts(products: Product[], { query, category, inStockOnly, sort }: Filters): Product[] {
  const q = query.trim().toLowerCase();
  const found = products.filter(
    (p) => p.name.toLowerCase().includes(q) && (!category || p.category === category) && (!inStockOnly || p.stock > 0),
  );
  const order = compare[sort];
  return order ? found.toSorted(order) : found;
}

export function useProductFilters(products: Product[]) {
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const results = useMemo(() => filterProducts(products, filters), [products, filters]);
  const setFilter = <K extends keyof Filters>(key: K, value: Filters[K]) => setFilters((f) => ({ ...f, [key]: value }));
  const reset = () => setFilters(DEFAULT_FILTERS);
  return { filters, setFilter, reset, results };
}
```

The component keeps its markup and uses `filters`, `setFilter`, `reset` and `results`. The original's `r.sort(…)`
was only safe because `filter` happened to return a copy first; a later change that skipped the filter would have
sorted `PRODUCTS` itself. `toSorted` is safe whatever comes before it, and says so.
:::

```slide
type: section
title: Accessibility
subtitle: React apps everyone can use
```

## Accessibility

### Why it matters

About one person in six lives with a significant disability (WHO), and everyone is sometimes limited: a broken arm,
bright sunlight on a phone, a noisy room. Accessible apps work with **keyboards**, **screen readers** (NVDA, JAWS,
VoiceOver, TalkBack), **zoom** and **voice control**. In many places it's also the law: the European Accessibility
Act applies to online shops since June 2025, and WCAG 2.2 level AA (Course 02) is the usual target.

React doesn't make an app accessible or inaccessible by itself: it renders whatever HTML you write. Single-page apps
add a few problems of their own (focus after navigation, announcements of changes, custom widgets), so this topic
focuses on those.

### The rules that catch most problems

1. **Use the right element.** `<button>` for actions, `<a href>` for navigation, `<label>` for every input,
   headings in order, landmarks (`<header>`, `<nav>`, `<main>`), lists for lists. A `<div onClick>` can't be focused,
   isn't announced as a button, and doesn't respond to Enter or Space.
2. **Every control has an accessible name.** Text content, `<label htmlFor>`, `aria-label` for icon buttons
   ("Close", not "×"), visually hidden text to add context ("Remove *Arc LED desk lamp*"). Images have `alt` (empty
   `alt=""` when decorative).
3. **Everything works with a keyboard**, in a logical order, with a visible focus ring (`:focus-visible`).
4. **Manage focus when the UI changes.** Opening a dialog moves focus into it; closing returns focus to the button
   that opened it; navigating to a new route moves focus to the new page's heading (or `main`).
5. **Announce changes** that happen away from the focus with a live region: `role="status"` (polite: "Saved.",
   "3 products") or `role="alert"` (assertive: errors). The region must exist before its text changes.
6. **Forms**: errors next to the field, linked with `aria-describedby`, plus `aria-invalid`; don't rely on colour or
   placeholder text alone.
7. **ARIA only when HTML has nothing.** "No ARIA is better than bad ARIA": a wrong `role` hides information. For
   custom widgets (tabs, comboboxes, menus), follow the **ARIA Authoring Practices Guide** patterns exactly.
8. **Respect user settings**: `prefers-reduced-motion`, text zoom (use `rem`), dark mode, `lang` and `dir`
   (Session 8's Arabic locale).

### Accessible components in React

Use the platform where you can: the native **`<dialog>`** element with `showModal()` traps focus, closes on Escape,
makes the page behind inert, and has `role="dialog"`:

```tsx
useEffect(() => {
  if (open) dialog.current?.showModal();       // focus moves in; the page behind is inert
}, [open]);

<dialog ref={dialog} aria-labelledby="notify-title" onCancel={close}>
  <h2 id="notify-title">Get an email when it's back</h2>
  …
</dialog>
```

For tabs, the APG pattern uses `role="tablist"`, `role="tab"` with `aria-selected` and `aria-controls`,
`role="tabpanel"`, and a **roving tabindex**: only the selected tab has `tabIndex={0}`, arrow keys move between tabs
(`examples/02-accessibility/Tabs.tsx`). `useId` creates the ids that link them, safely with SSR.

For anything complex (comboboxes, date pickers, menus, drag and drop), use a tested headless library rather than
writing your own: **React Aria** (Adobe), **Radix UI**, **Headless UI**, **Ariakit**. They handle keyboard and
screen-reader details across browsers and leave the styling to you.

### Testing accessibility

| Layer | Tool | Finds |
|---|---|---|
| While coding | Linter rules (`jsx-a11y` in oxlint and ESLint) | Missing `alt`, click handlers on divs, invalid ARIA |
| Unit and integration tests | **Testing Library queries by role and label** (Session 5) | Unnamed controls, wrong roles: if `getByRole("button", { name })` fails, users have the same problem |
| Automated audits | **axe-core** in tests, Lighthouse, the axe DevTools extension | About a third to a half of WCAG problems automatically |
| Manual | Keyboard only, a screen reader, 200 % zoom, high contrast | Everything else: order, meaning, usability |

```ts
// src/test/axe.ts: axe in Vitest
const results = await axe.run(container);
expect(results.violations).toEqual([]);
```

Automated checks can't tell whether an `alt` text is *useful* or a focus order makes *sense*: test with a keyboard and
a screen reader before every release, and include people with disabilities in user testing (Course 04).

::: deprecated `<div role="button">`, positive `tabIndex` and focus-trap libraries → native elements and `<dialog>`
#### What it is
Older React apps built buttons from `<div role="button" tabIndex="0" onKeyDown={…}>`, fixed focus order with
`tabIndex="1"`, `"2"`…, and built modals from `<div>`s with a focus-trap library and `aria-hidden` on the rest of the
page.

#### Why it's deprecated
Hand-made buttons usually miss Space, disabled states or screen-reader behaviour; positive `tabIndex` breaks the
natural order for everyone. Hand-made modals often let focus escape or forget to restore it.

#### What replaced it
`<button>` and `<a>`; DOM order that matches the visual order; the native `<dialog>` with `showModal()` and the
`inert` attribute (in all modern browsers since 2023); headless libraries for complex widgets.

#### When you'll still see it
In older component libraries and codebases, and where `<dialog>` needs extra polyfills for very old browsers.
:::

::: ar
نحو شخص من كل ستة يعيش بإعاقة كبيرة، والجميع يمر بقيود مؤقتة. التطبيق المتاح يعمل بلوحة المفاتيح وقارئات الشاشة والتكبير والتحكم الصوتي، وهو قانون في أماكن كثيرة، والهدف المعتاد WCAG 2.2 AA. React يرسم ما نكتبه من HTML، وتطبيقات الصفحة الواحدة تضيف مشكلات مثل التركيز بعد التنقل والإعلان عن التغييرات.
القواعد: العنصر الصحيح مثل button و a و label، واسم واضح لكل عنصر تحكم، وكل شيء يعمل بلوحة المفاتيح، وإدارة التركيز عند فتح النوافذ وإغلاقها، والإعلان عن التغييرات بـ role="status" و role="alert"، وربط أخطاء النماذج بالحقول، و ARIA فقط عند الحاجة. نستخدم dialog الأصلي، ونتبع أنماط APG، ونستعين بمكتبات مثل React Aria و Radix. ونختبر بالـ linter وباستعلامات Testing Library وبـ axe ثم يدوياً بلوحة المفاتيح وقارئ الشاشة.
:::

```slide
type: cards
title: The rules that catch most problems
cards:
  - title: "Right element, real name"
    text: "button, a, label, headings; no \"×\" without a label."
    icon: "A"
  - title: "Keyboard and focus"
    text: "Everything reachable; focus moves into dialogs and back."
    icon: "→"
    color: teal
  - title: "Announce changes"
    text: "role=\"status\" and role=\"alert\" live regions."
    icon: "!"
  - title: "ARIA last"
    text: "Native HTML first; APG patterns for custom widgets."
    icon: "?"
    color: teal
notes: |
  Try the Before card in the gallery with only Tab and Enter: the X can't be reached.
```

```slide
type: code
title: Accessible components
lang: tsx
file: examples/02-accessibility/Tabs.tsx
steps:
  - caption: "**Tabs**: roles, aria-selected, aria-controls, and a roving tabindex."
    code: |
      <div role="tablist" aria-label={label} onKeyDown={onKeyDown}>
        {tabs.map((tab, i) => (
          <button role="tab" id={`${id}-tab-${i}`} aria-selected={i === active} aria-controls={`${id}-panel-${i}`}
                  tabIndex={i === active ? 0 : -1} onClick={() => setActive(i)}>{tab.title}</button>
        ))}
      </div>
  - caption: "**Arrow keys** move between tabs, and the focus follows."
    code: |
      const next = { ArrowRight: …, ArrowLeft: …, Home: 0, End: last }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      setActive(next);
      refs.current[next]?.focus();
  - caption: "**Dialog**: native <dialog> with showModal(), named by its title."
    file: examples/02-accessibility/ConfirmDialog.tsx
    code: |
      useEffect(() => {
        if (open && !dialog.open) dialog.showModal();
        if (!open && dialog.open) dialog.close();
      }, [open]);

      <dialog ref={ref} aria-labelledby="confirm-title" onClose={onClose} onCancel={onClose}>
notes: |
  Turn on a screen reader (NVDA or VoiceOver) and use the gallery's tabs: it announces "tab, 2 of 3, selected".
```

```slide
type: code
title: Testing accessibility
lang: tsx
file: examples/02-accessibility/a11y.test.tsx
steps:
  - caption: "**axe** in a test: no automatically detectable violations."
    code: |
      const { container } = render(<Tabs label="Product details" tabs={tabs} />);
      expect(await a11yViolations(container)).toEqual([]);
  - caption: "**Keyboard** behaviour, checked with user-event."
    code: |
      await user.tab();
      expect(screen.getByRole("tab", { name: "Description" })).toHaveFocus();
      await user.keyboard("{ArrowRight}");
      expect(screen.getByRole("tab", { name: "Delivery", selected: true })).toBeTruthy();
  - caption: "**Names and descriptions**: what a screen reader would say."
    file: tasks/02-a11y/a11y.test.tsx
    code: |
      expect(field).toHaveAttribute("aria-invalid", "true");
      expect(field).toHaveAccessibleDescription("Enter a valid email address.");
notes: |
  axe finds roughly a third to a half of problems. The keyboard and a screen reader find the rest.
```

```slide
type: lab
label: Task
title: "Task 02: accessibility fixes"
goal: A product card and dialog that work for everyone.
tasks:
  - "Open `code/tasks/02-a11y/ProductCard.tsx`"
  - "article, heading, alt text; a real, well-named button"
  - "A labelled dialog; focus in, and back on close"
  - "A form with a label, aria-invalid and aria-describedby"
  - "npm run task tasks/02-a11y, then try it with a keyboard"
starter: code/tasks/02-a11y/
done:
  - "Type check passes and all 7 tests pass"
notes: |
  The last test runs axe on the card with the dialog closed and open. Solution in solutions/02-a11y/.
```

::: task Task 02: Accessibility fixes
In `tasks/02-a11y/ProductCard.tsx`, make the card an `<article>` named by a heading with an image `alt`; make
"Notify me" a real button named "Notify me when <name> is back"; put the form in a dialog named by its title that
moves focus to a labelled Email field; link the validation error with `aria-describedby` and set `aria-invalid`; and
close it with Send, Escape or a "Close" button, returning focus to the button. axe must find no violations.
:::

::: solution
```tsx
<article className="card" aria-labelledby={`${id}-name`}>
  <img src={…} width={400} height={300} alt={product.name} />
  <h3 id={`${id}-name`}>{product.name}</h3>
  <p>{formatEGP(product.price)}</p>
  {product.stock === 0 && (
    <button ref={opener} type="button" className="button" onClick={() => setOpen(true)}>
      Notify me <span className="visually-hidden">when {product.name} is back</span>
    </button>
  )}
  {open && (
    <dialog ref={dialog} aria-labelledby={`${id}-dialog-title`} onCancel={(e) => { e.preventDefault(); close(); }}
            onKeyDown={(e) => { if (e.key === "Escape") close(); }}>
      <form onSubmit={submit} noValidate>
        <h2 id={`${id}-dialog-title`}>Get an email when it's back</h2>
        <label htmlFor={`${id}-email`}>Email</label>
        <input id={`${id}-email`} ref={emailField} type="email" autoComplete="email" value={email} onChange={…}
               aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} />
        {error && <p id={`${id}-error`} role="alert">{error}</p>}
        <button type="submit">Send</button>
        <button type="button" onClick={close} aria-label="Close">×</button>
      </form>
    </dialog>
  )}
</article>
```

An effect calls `showModal()` and focuses the email field when the dialog opens; `close()` sets `open` to false and
focuses `opener` again. A `<form>` makes Enter submit without extra code.
:::

```slide
type: section
title: Performance Best Practices
subtitle: A checklist, in the order that pays off
```

## Performance Optimization Best Practices

Session 7 explained the tools; this is the checklist teams apply, roughly in order of payoff.

### 1. Measure, set budgets, and watch

- Measure **production builds** on a mid-range phone with CPU and network throttling; collect **field data**
  (`web-vitals`, CrUX) to see what real users get.
- Set **budgets**: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 at the 75th percentile; a JavaScript size limit per route.
  Check them in CI (Lighthouse CI, `size-limit`, the bundle analyzer).
- Fix the **biggest** problem first, one change at a time.

### 2. Ship less JavaScript

- **Split by route** (lazy routes), then split heavy, rarely used components (Session 7).
- **Check what you import**: one icon from a library, not the whole library; native APIs (`Intl`, `fetch`,
  `structuredClone`) instead of utility libraries; dates with `Intl.DateTimeFormat` instead of moment.js.
- Remove dead code and unused dependencies; keep them up to date (newer versions are often smaller and faster).
- Render static or SEO-critical pages on the server or at build time (Session 10).

### 3. Load the important things first

- The **LCP image**: `fetchpriority="high"`, never lazy, the right size (`srcset`), modern format (AVIF/WebP).
- Everything below the fold: `loading="lazy"`, `IntersectionObserver` for components and data.
- **Reserve space** for images, ads and late content (`width`/`height`, `aspect-ratio`): no layout shift.
- **Preload** what the next interaction needs (route code on hover, `<link rel="preconnect">` for the API and CDN).
- Fonts: `font-display: swap`, self-hosted, subset, at most two families.

### 4. Render less, and keep interactions responsive

- **Structure first**: state where it's used, `children` for slow subtrees, stable keys, split contexts
  (Sessions 7–8).
- **React Compiler** (or `memo`/`useMemo`/`useCallback` where the Profiler shows wasted renders).
- **Transitions** for slow updates (`useTransition`, `useDeferredValue`) so typing and clicking stay instant.
- **Virtualize** long lists; avoid layout thrashing in effects; move heavy computation to a Web Worker.

### 5. Handle data efficiently

- A data library for **caching, deduplication and background refetching** (TanStack Query, RTK Query).
- Fetch in parallel, not in waterfalls (route loaders start before the component renders; `Promise.all`).
- Paginate or "load more"; ask the API only for the fields you show.
- **Optimistic updates** for small, likely-to-succeed changes (`useOptimistic`), so the UI responds before the server.

### 6. Cache well

- Hashed assets cached for a year; HTML briefly; CDN caching for shared SSR pages with `stale-while-revalidate`
  (Session 10). A service worker (Course 02) for repeat visits and offline.

::: ar
نطبق قائمة الأداء بترتيب الفائدة: نقيس نسخة الإنتاج على هاتف متوسط ونجمع بيانات المستخدمين ونضع ميزانيات ونتحقق منها في CI، ثم نرسل JavaScript أقل بالتقسيم حسب الـ routes ومراجعة ما نستورده، ثم نحمّل المهم أولاً مثل صورة الـ LCP ونحجز المساحات، ثم نرسم أقل بالبنية الصحيحة و React Compiler و transitions والقوائم الافتراضية، ثم نتعامل مع البيانات بكفاءة بالتخزين المؤقت والطلبات المتوازية والتحديثات المتفائلة، وأخيراً نستخدم التخزين المؤقت جيداً.
:::

```slide
type: cards
title: The performance checklist
cards:
  - title: "1 · Measure and budget"
    text: "Production build, real devices, CI budgets."
    icon: "#"
  - title: "2 · Ship less JS"
    text: "Route splitting, careful imports, SSR/SSG."
    icon: "↓"
    color: teal
  - title: "3 · Important first"
    text: "LCP image, reserved space, preloading."
    icon: "↑"
  - title: "4 · Render less"
    text: "Structure, Compiler, transitions, virtual lists."
    icon: "◐"
    color: teal
notes: |
  Then data (caching, parallel requests, optimistic updates) and HTTP caching. Ask the class which ShopLite page
  would gain most from each item.
```

```slide
type: section
title: Emerging Trends in React Development
subtitle: React 19 and where React is heading
```

## Emerging Trends in React Development

### Actions and forms (React 19)

An **Action** is an async function passed to a `<form action>` or run in a transition. React tracks its pending state,
errors and result, and resets the form when it succeeds:

```tsx
const [state, formAction] = useActionState(async (previous, form: FormData) => {
  try {
    await subscribe(String(form.get("email")));
    return { ok: true, message: "Subscribed. Check your inbox." };
  } catch (error) {
    return { ok: false, message: (error as Error).message };
  }
}, { ok: false, message: "" });

<form action={formAction}>
  <input name="email" type="email" required />
  <SubmitButton />                                 {/* useFormStatus(): { pending } of the parent form */}
  <p role={state.ok ? "status" : "alert"}>{state.message}</p>
</form>
```

**`useOptimistic`** shows the expected result immediately and falls back to the real state automatically if the
action fails:

```tsx
const [shown, addOptimistic] = useOptimistic(reviews, (list, review) => [review, ...list]);
// inside the action:
addOptimistic({ ...review, pending: true });      // visible at once
const saved = await postReview(review);            // when it resolves, `reviews` is updated; on error it disappears
```

These replace a lot of hand-written `isLoading`/`error` state, and the same Actions work with **Server Functions**
in frameworks (a form that calls server code directly).

### Other new APIs

- **`use(promise)`** reads a promise during render, suspending until it resolves (with `<Suspense>`); `use(Context)`
  reads context conditionally.
- **`<Activity mode="hidden">`** (React 19.2) hides part of the UI but keeps its state and DOM, and can pre-render
  screens the user will probably open next.
- **`useEffectEvent`** (19.2) reads the latest props and state inside an effect without making them dependencies.
- **`<ViewTransition>`** animates between UI states and routes with the browser's View Transitions API.
- `ref` as a prop (no `forwardRef`), `<Context value>` as a provider, `<title>` and `<meta>` rendered anywhere and
  hoisted to `<head>`, stylesheet and script loading with precedence, `preload`/`preinit` helpers.

### React Server Components

**Server Components** run only on the server (or at build time): they can read a database or files directly, and
their code is never sent to the browser. **Client Components** (marked with `"use client"`) are the interactive parts.
A page mixes both, so most of the code that only displays data ships no JavaScript. **Server Functions**
(`"use server"`) let client code call server code like a function. Next.js's App Router is built on them; React
Router supports them experimentally. They change how data fetching and security are designed, so learn them on top of
the client fundamentals this course covered.

### The React Compiler and the toolchain

- **React Compiler** (1.0, October 2025) memoizes automatically (Session 7); expect new projects to enable it and
  hand-written `useMemo`/`useCallback` to become rarer.
- **Faster tools written in Rust and Go**: Vite 8 with Rolldown, oxc and oxlint (used in this course), Biome; the
  TypeScript compiler rewritten in Go (TypeScript 7, used in this course) type-checks many times faster.
- **Frameworks by default**: the React docs recommend starting with a framework (React Router, Next.js, Expo) for
  routing, data and rendering; Vite for SPAs that don't need one.

### AI in React development

AI assistants (Course 01) generate components, tests and refactorings, explain errors, and review pull requests.
They're fastest when the codebase is consistent and well tested, and they make the skills in this session (reviewing,
characterization tests, accessibility checks) more important, not less: someone has to judge what they produce.

### React Native and the wider ecosystem

React Native's New Architecture is the only architecture, Expo Router brings file-based routing and web support to
mobile, and the same React powers desktop (React Native Windows/macOS, Electron), TV and VR apps. Since February 2026
React and React Native are governed by the **React Foundation**.

### Keeping up

Follow the official sources (react.dev and its blog, the React Native and Expo blogs, framework changelogs, React Conf
talks), upgrade regularly in small steps (Codemods help: `npx codemod react/19/migration-recipe`), and be skeptical of
trends that solve problems you don't have.

::: deprecated `useFormState` and hand-written submit flags → `useActionState` and `useFormStatus`
#### What it is
React 18 forms tracked submission with `useState` flags (`isSubmitting`, `error`) in every component. React's
canary releases named the action hook `useFormState` (in `react-dom`).

#### Why it's deprecated
Hand-written flags are repetitive and easy to get wrong (a double submit, an error that never clears).
`useFormState` was renamed to `useActionState` (in `react`) for React 19, because it works for any action, not only
forms; the old name logs a deprecation warning.

#### What replaced it
`useActionState` for the action's state, `useFormStatus` for pending state inside the form, `useOptimistic` for
instant feedback, and `<form action={fn}>`.

#### When you'll still see it
`useFormState` in code written during React 19's release candidates; manual flags in most React 18 code, and in form
libraries (React Hook Form, Formik), which remain good choices for complex forms.
:::

::: ar
في React 19 الـ Action دالة غير متزامنة تُمرر إلى form action أو تعمل داخل transition، ويتابع React حالة الانتظار والأخطاء والنتيجة: useActionState لحالة الإجراء، و useFormStatus لحالة الإرسال داخل النموذج، و useOptimistic لعرض النتيجة المتوقعة فوراً والرجوع تلقائياً عند الفشل. ومن الواجهات الجديدة use و Activity و useEffectEvent و ViewTransition.
Server Components تعمل على الخادم فقط ولا يُرسل كودها للمتصفح، و Server Functions تسمح باستدعاء كود الخادم كدالة. و React Compiler يضيف الـ memoization تلقائياً، والأدوات أصبحت أسرع بلغات Rust و Go، والأطر هي البداية الموصى بها. والذكاء الاصطناعي يسرّع العمل ويزيد أهمية المراجعة والاختبار. ولمتابعة الجديد نعتمد المصادر الرسمية ونحدّث بخطوات صغيرة.
:::

```slide
type: code
title: React 19 Actions
lang: tsx
file: examples/03-modern-react/ModernReactDemo.tsx
steps:
  - caption: "**useActionState**: the form's action, its result, and its errors."
    code: |
      const [state, formAction] = useActionState(async (_previous, form: FormData) => {
        try {
          await subscribe(String(form.get("email")));
          return { ok: true, message: "Subscribed. Check your inbox." };
        } catch (error) {
          return { ok: false, message: (error as Error).message };
        }
      }, { ok: false, message: "" });

      <form action={formAction}>…</form>
  - caption: "**useFormStatus**: pending, from inside the form."
    code: |
      function SubmitButton() {
        const { pending } = useFormStatus();
        return <button type="submit" disabled={pending}>{pending ? "Subscribing…" : "Subscribe"}</button>;
      }
  - caption: "**useOptimistic**: show it now, roll back on failure."
    code: |
      const [optimisticLiked, setOptimistic] = useOptimistic(liked);
      startTransition(async () => {
        setOptimistic(!liked);
        setLiked(await toggleLike("lamp", !liked));
      });
notes: |
  In the gallery, tick "Make the next request fail" and press Save: the heart fills at once, then empties with an error.
```

```slide
type: cards
title: Where React is heading
cards:
  - title: "Server Components"
    text: "Code that never ships to the browser; Server Functions."
    icon: "●"
  - title: "React Compiler"
    text: "Automatic memoization, 1.0 since October 2025."
    icon: "✓"
    color: teal
  - title: "New primitives"
    text: "Actions, use, Activity, ViewTransition, useEffectEvent."
    icon: "R"
  - title: "Faster tools, AI help"
    text: "Rolldown, oxc, TypeScript 7; assistants that need reviewers."
    icon: "↑"
    color: teal
notes: |
  And governance: the React Foundation (Linux Foundation) since February 2026.
```

```slide
type: lab
label: Homework
title: "Homework eleven: reviews with Actions"
goal: A review form with validation, optimistic updates and a pending button.
tasks:
  - "Open `code/assignments/homework-eleven/Reviews.tsx`"
  - "useActionState with field errors"
  - "useOptimistic: the review appears at once, marked as posting"
  - "useFormStatus in the submit button"
  - "npm run task assignments/homework-eleven"
starter: code/assignments/homework-eleven/
done:
  - "Type check passes and all 5 tests pass"
notes: |
  The failure test makes the server reject the review: the optimistic item must disappear by itself.
```

## Homework Eleven

Homework eleven builds ShopLite's **product reviews** in `assignments/homework-eleven/Reviews.tsx` with React 19:
a list with accessible star ratings; a form driven by `useActionState` that validates name, rating and text and
links each error to its field; `useOptimistic` so a review appears at once marked "(posting…)" with `aria-busy`, stays
when saved (with a thank-you status) and disappears with an alert when posting fails; and a submit button using
`useFormStatus`. `npm run task assignments/homework-eleven` runs 5 tests.

Rubric (10 points): the tests pass (6); uses the three React 19 hooks rather than hand-written loading flags (2);
accessible errors and status messages, no type errors or warnings (2).

### The course project: ShopLite milestone 6

The React course ends with the **course project**, ShopLite's storefront as a React single-page app with routing,
Redux Toolkit, RTK Query and tests in both Jest and Vitest. Its brief, starter, rubric and the reference build are in
`08-react/project/` and `shoplite/` (milestone 6).

::: mistakes
- Pull requests with thousands of lines, or no description.
- Review comments without a reason or a suggestion, or about formatting a tool could fix.
- Refactoring and changing behaviour in the same commit, or refactoring without tests.
- A rewrite when small refactorings would do.
- `<div onClick>` and `<span>`s as buttons; icon buttons without accessible names.
- Placeholder text instead of labels; errors shown only in red.
- Modals that don't move or restore focus; route changes that leave focus on a removed element.
- Adding ARIA roles to fix what the right HTML element would fix.
- Treating an axe pass as "accessible" without a keyboard or screen-reader test.
- Optimizing before measuring, or measuring the dev server.
- Hand-written loading and error flags where `useActionState` or a data library would do.
- Adopting every new trend at once instead of upgrading in small, tested steps.
:::

::: discussion
1. Pick one of ShopLite's three apps. Which architecture decision would you revisit first if the business grew ten
   times, and why?
2. What makes a code review comment helpful? Rewrite a harsh comment ("this is wrong") into a useful one.
3. When is a rewrite justified instead of incremental refactoring?
4. Which accessibility problems can automated tools never find? How would you find them?
5. Which item of the performance checklist would make the biggest difference for ShopLite's customers in Egypt, many
   of whom are on mid-range Android phones and mobile data?
6. Which emerging React feature would you adopt first in ShopLite, and which would you wait on?
:::

::: quiz
1. Name three practices most large React codebases share.
2. Who owns React and React Native since February 2026?
3. Name two ways ShopLite's storefront and admin app differ, and why.
4. What makes a pull request easy to review?
5. In what order should a reviewer look at a change?
6. What do the labels must, should and nit mean on a review comment?
7. Name four React-specific code smells and their fixes.
8. What is refactoring, and why does it need tests?
9. What are characterization tests?
10. Name three common React refactorings.
11. Why is a "big bang" rewrite risky, and what's the alternative?
12. Why is `<div onClick>` worse than `<button>`?
13. How can an icon button get an accessible name?
14. What should happen to focus when a dialog opens and closes?
15. What are `role="status"` and `role="alert"` for?
16. How do you link a form error to its field?
17. What is a roving tabindex?
18. What does the native `<dialog>` with `showModal()` give you?
19. What can axe find, and what can't it?
20. Name four items of the performance checklist.
21. What do `useActionState`, `useFormStatus` and `useOptimistic` do?
22. What are React Server Components?
23. What do `<Activity>` and `useEffectEvent` do?
24. How should a team keep up with React's changes?
:::

::: answers
1. Any three: TypeScript, a design system, feature folders, a data library for server state, a framework, automated checks, code review, monitoring, monorepos.
2. The React Foundation, an independent foundation hosted by the Linux Foundation.
3. Any two: public vs signed-in users; SEO and LCP matter for the storefront, data correctness for the admin; cart in Redux vs session in context; RTK Query vs TanStack Query; SSR/SSG for product pages vs a plain SPA.
4. It's small and has one purpose, a description (what, why, how to test, screenshots), and CI has already checked it.
5. Correctness and security, then design and tests, then accessibility and performance, then style.
6. Must: a bug or risk that blocks merging; should: a quality improvement; nit: optional, minor style.
7. Any four: derived state synced with effects (compute during render); effects for event logic (event handlers); missing cleanups or dependencies; mutating state (new arrays/objects); index keys (ids); `any`/`!` (real types); divs as buttons (semantic elements); giant components (extract hooks/components); `dangerouslySetInnerHTML` with data (text or sanitizing); fetching in components (a data library).
8. Changing the structure of code without changing its behaviour; tests show the behaviour really didn't change.
9. Tests that describe what existing code does today, written before refactoring it.
10. Any three: extract a pure function, a custom hook or a component; derive instead of storing state; lift state up or push it down; composition or context instead of prop drilling; `useReducer` instead of many `useState`s; a query hook instead of hand-written fetching.
11. It takes longer than planned, loses undocumented behaviour and delivers nothing until done; incremental refactoring and the strangler fig pattern.
12. It can't be focused or activated with the keyboard and isn't announced as a button.
13. `aria-label`, visually hidden text inside the button, or `aria-labelledby`.
14. It moves into the dialog when it opens, and returns to the element that opened it when it closes.
15. Live regions that announce changes away from the focus: `status` politely (saved, counts), `alert` assertively (errors).
16. Give the error an id, reference it with `aria-describedby` on the input, and set `aria-invalid`.
17. Only the active item of a widget (such as the selected tab) has `tabIndex={0}`; the others have `-1` and are reached with arrow keys.
18. Focus moves into it and is kept there, Escape closes it, the page behind is inert, and it has the dialog role.
19. Rule-based problems such as missing names, labels, invalid ARIA and (in browsers) contrast; not whether text is meaningful, the order makes sense, or the experience is usable.
20. Any four: measure production builds and set budgets; ship less JavaScript; load the LCP image first and reserve space; render less (structure, Compiler, transitions, virtualization); efficient data (caching, parallel requests, optimistic updates); caching.
21. `useActionState` runs an action and keeps its result and errors; `useFormStatus` gives the pending state of the parent form; `useOptimistic` shows an expected result immediately and reverts if the action fails.
22. Components that run only on the server or at build time, can access server resources directly, and send no JavaScript to the browser.
23. `<Activity>` hides UI while keeping its state (and can pre-render it); `useEffectEvent` lets an effect read the latest values without making them dependencies.
24. Follow official sources, upgrade regularly in small tested steps (with codemods), and adopt new things when they solve a real problem.
:::

```slide
type: quiz
question: "A teammate's PR changes the cart's structure AND its shipping rules. What do you suggest?"
options:
  - "Approve: fewer PRs is better"
  - "Split it: a refactoring PR with unchanged tests, then the behaviour change"
  - "Rewrite the cart from scratch"
  - "Remove the tests that fail"
answer: 1
explain: "A refactoring that changes no tests is easy to review and safe to merge; the new rule gets its own tests."
```

```slide
type: quiz
question: "An icon-only \"×\" button closes a dialog. What does a screen reader need?"
options:
  - "Nothing"
  - "An accessible name such as aria-label=\"Close\""
  - "A red colour"
  - "tabIndex=\"1\""
answer: 1
explain: "Without a name it's announced as \"times\" or just \"button\"."
```

```slide
type: quiz
question: "axe reports no violations. Is the page accessible?"
options:
  - "Yes"
  - "Not necessarily: test with a keyboard and a screen reader too"
  - "Only on mobile"
  - "Only if Lighthouse agrees"
answer: 1
explain: "Automated tools find a part of the problems. Order, meaning and usability need people."
```

```slide
type: quiz
question: "Which React 19 hook shows a new review immediately and removes it if posting fails?"
options:
  - "useActionState"
  - "useOptimistic"
  - "useFormStatus"
  - "useDeferredValue"
answer: 1
explain: "useOptimistic returns the optimistic list while the action runs, then the real state."
```

```slide
type: recap
items:
  - "Architecture follows users and needs: ShopLite's three apps"
  - "Small PRs, labelled comments, the important things first"
  - "Refactor behind characterization tests, in small steps"
  - "Accessible: right elements, names, keyboard, focus, live regions"
  - "Performance: measure, ship less, load first what matters"
  - "React 19 Actions, Server Components, the Compiler, the Foundation"
notes: |
  That's the React course. Next: the course project (ShopLite milestone 6), then Node.js and Express.
```
