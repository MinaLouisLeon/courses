---
track: React Track
course: React
courseShort: RE
courseNo: "08"
session: 5
title: Testing React
subtitle: Unit and integration tests with React Testing Library, MSW and a modern test runner
glyph: "R"
version: "1.0"
variants: [jest, vitest]
objectives:
  - Explain why and what to test in a React app, and tell unit, integration and end-to-end tests apart
  - Set up a test runner (Jest or Vitest) with jsdom, React Testing Library, user-event and jest-dom
  - Write clear tests with describe, it, expect, matchers, it.each and setup and cleanup hooks
  - Query the page the way users and assistive technology do, and simulate real interactions
  - Unit-test components with mock functions, module mocks, fake timers and async queries
  - Write integration tests for whole flows with the real store and router and an MSW pretend server
  - Judge a test suite with coverage and mutation testing, and compare Jest with Vitest
prerequisites:
  - "Sessions 1–4: components, state, forms, refs, routing, Redux; TypeScript in React"
  - "Promises and async/await"
materials:
  - "`slides-jest.pptx` / `slides-vitest.pptx`: the presentation deck, one per test runner"
  - "`code/jest/` and `code/vitest/`: the same small ShopLite and the same tests, one project per test runner. `npm test` runs every test; `npm run task <folder>` checks a task"
  - "`examples/`: unit tests, component tests, fake timers and mocks, MSW, integration tests, snapshots"
  - "`tasks/` and `solutions/`: write unit tests, async tests with mocks, and integration tests; each is checked against mutants (planted bugs)"
  - "`assignments/homework-five/`: test the checkout form"
outline:
  - Introduction to Testing in React
  - Jest and React Testing Library
  - Unit Testing Components
  - Integration Testing
flow:
  - "Why test, what to test, and the kinds of tests"
  - "The test runner, React Testing Library and its queries"
  - "Unit tests: components, mocks, fake timers; tasks 01 and 02"
  - "Integration tests with MSW; task 03"
  - "Jest vs Vitest, coverage and mutants; homework five"
titleNotes: |
  Every session so far graded your tasks with tests someone else wrote. Today you write them. By the end of the
  session, your tests will be good enough to catch bugs planted on purpose in ShopLite's code.
agendaNotes: |
  Four outline topics, three tasks and a homework. This guide uses one test runner throughout; the other guide covers
  the other one, with the same app and the same tests.
---

# Testing React

A test is code that checks other code: it runs a piece of the app and **fails** when the result isn't what it should
be. Tests let you change code without fear, document how it's meant to behave, and catch bugs before customers do. In
this session you'll test ShopLite's React code at two levels: **unit tests** for functions and single components, and
**integration tests** for whole flows (search, add to cart, apply a coupon), using **React Testing Library**,
**user-event**, **MSW** and a test runner.

@only jest
This guide uses **Jest**. A second guide covers the other runner with the same app and the same tests; the section
"Jest vs Vitest" compares them. The code is in `code/jest/`.
@end
@only vitest
This guide uses **Vitest**. A second guide covers the other runner with the same app and the same tests; the section
"Jest vs Vitest" compares them. The code is in `code/vitest/`.
@end

::: ar
الاختبار كود يتحقق من كود آخر: يشغّل جزءاً من التطبيق ويفشل عندما لا تكون النتيجة كما يجب. الاختبارات تتيح تغيير الكود بثقة، وتوثّق السلوك المطلوب، وتكشف الأخطاء قبل العملاء. سنختبر كود ShopLite بمستويين: unit tests للدوال والـ components المفردة، و integration tests للتدفقات الكاملة، باستخدام React Testing Library و user-event و MSW ومشغّل اختبارات.
:::

```slide
type: section
title: Introduction to Testing in React
subtitle: Why test, what to test, and which kind of test
```

## Introduction to Testing in React

### Why test

Without tests, every change is checked by hand: open the page, click around, hope nothing else broke. Tests do that
checking automatically, in seconds, every time:

- **Confidence to change code.** Refactoring, upgrading React or a library, fixing a bug: the tests tell you whether
  everything still works.
- **Fewer bugs reaching customers.** A test that fails in your editor or in CI (continuous integration) is a bug
  nobody else sees.
- **Living documentation.** `it("is free from exactly 1,000 EGP")` says more about the shipping rule than a comment.
- **Better design.** Code that's hard to test is usually doing too much; testable code is split into small pieces with
  clear inputs and outputs.

### Kinds of tests

| Kind | Checks | Speed | ShopLite example |
|---|---|---|---|
| **Static** | Types and obvious mistakes, without running the code | Instant | TypeScript, oxlint |
| **Unit** | One function or one component, alone | Milliseconds | `shippingFor(999)` is 60; `QuantityPicker` disables + at the stock |
| **Integration** | Several pieces together: components, store, router, API client | Tens of ms | Search, add 2 lamps, see "Cart (2)" and the cart page |
| **End-to-end (E2E)** | The real app in a real browser, against a real or staging server | Seconds | Playwright: order a lamp from the home page to the thank-you page |

The **testing trophy** (from Kent C. Dodds) suggests where to spend effort in a front-end app: a base of static
checks, some unit tests, **most tests at the integration level**, and a few E2E tests on top. Integration tests give
the most confidence per test: they exercise the code the way it's used, and they don't break when you reorganise
components internally.

### Test behaviour, not implementation

React Testing Library's guiding principle: **"The more your tests resemble the way your software is used, the more
confidence they can give you."** A customer doesn't know about state variables, props or component names; they see
text, labels, buttons and headings. So test what they can see and do:

| Testing implementation details (avoid) | Testing behaviour (do) |
|---|---|
| "The `qty` state is 2" | "The quantity shows 2" |
| "`setOpen` was called" | "The dialog is visible" |
| Find by CSS class `.btn-primary` | Find the button named "Add to cart" |
| Shallow-render and check child props | Render the real children and check the result |

Tests written this way survive refactoring: you can rename state, split components or switch from `useState` to
Redux, and the tests still pass as long as the page behaves the same.

### Anatomy of a test

@only jest
```ts
it("adds the chosen quantity", async () => {
  // Arrange: set up the situation
  const onAdd = jest.fn();
  render(<ProductCard product={lamp} onAdd={onAdd} />);
  // Act: do what the user does
  await user.click(screen.getByRole("button", { name: "Add to cart" }));
  // Assert: check the outcome
  expect(onAdd).toHaveBeenCalledWith("lamp", 1);
});
```
@end
@only vitest
```ts
it("adds the chosen quantity", async () => {
  // Arrange: set up the situation
  const onAdd = vi.fn();
  render(<ProductCard product={lamp} onAdd={onAdd} />);
  // Act: do what the user does
  await user.click(screen.getByRole("button", { name: "Add to cart" }));
  // Assert: check the outcome
  expect(onAdd).toHaveBeenCalledWith("lamp", 1);
});
```
@end

**Arrange, act, assert.** One behaviour per test, a name that reads like a sentence, and no logic (loops, `if`s) in
the test that could itself have bugs.

### The tools

| Tool | Job |
|---|---|
| **Test runner** (Jest or Vitest) | Finds `*.test.ts(x)` files, runs them, reports results; provides `describe`, `it`, `expect`, mocks, fake timers, coverage |
| **jsdom** | A browser DOM written in JavaScript, so components can render in Node without a real browser |
| **React Testing Library** (RTL) | Renders components into jsdom and finds elements the way users do (by role, label, text) |
| **user-event** | Simulates real user interactions: typing, clicking, tabbing, selecting |
| **jest-dom** | Readable DOM matchers: `toBeInTheDocument()`, `toBeDisabled()`, `toHaveTextContent()`… |
| **MSW** (Mock Service Worker) | A pretend server that answers the app's `fetch` requests in tests (and in the browser) |
| **Playwright** | E2E tests in real browsers (Chromium, Firefox, WebKit); not covered here |

::: deprecated Enzyme → React Testing Library
#### What it is
**Enzyme** (Airbnb, 2015) was the most popular React testing library for years. It rendered components "shallowly"
(without their children) and let tests read and set state and props directly:

```jsx
const wrapper = shallow(<ProductCard product={lamp} />);
wrapper.setState({ qty: 2 });
expect(wrapper.find("QuantityPicker").prop("value")).toBe(2);
```

#### Why it's deprecated
Enzyme encouraged testing implementation details, so tests broke on every refactor while missing real bugs. It
needed an "adapter" for every React version, and there has never been an official adapter for React 18 or 19: it
doesn't work with modern React.

#### What replaced it
**React Testing Library**, which renders the full component tree into a DOM and only lets you interact through what
the user can see. The React docs recommend it.

#### When you'll still see it
In React 16 and 17 codebases. Migrating means rewriting each test around behaviour, which usually makes it shorter.
:::

::: ar
الاختبارات تعطي الثقة لتغيير الكود، وتقلل الأخطاء التي تصل للعملاء، وتوثّق السلوك، وتحسّن التصميم. أنواعها: static مثل TypeScript، و unit لدالة أو component واحد، و integration لعدة أجزاء معاً، و end-to-end للتطبيق الحقيقي في متصفح حقيقي. الـ testing trophy يقترح أن تكون أغلب الاختبارات من نوع integration.
نختبر السلوك وليس تفاصيل التنفيذ: ما يراه المستخدم ويفعله، وليس أسماء الـ state أو الـ props، فتبقى الاختبارات صالحة بعد إعادة الهيكلة. كل اختبار: Arrange ثم Act ثم Assert.
الأدوات: مشغّل الاختبارات Jest أو Vitest، و jsdom، و React Testing Library، و user-event، و jest-dom، و MSW. مكتبة Enzyme قديمة ولا تعمل مع React الحديث.
:::

```slide
type: cards
title: Kinds of tests
cards:
  - title: "Static"
    text: "TypeScript and oxlint: mistakes caught without running."
    icon: "T"
  - title: "Unit"
    text: "One function or component, alone. Milliseconds."
    icon: "○"
    color: teal
  - title: "Integration"
    text: "Components, store, router, API together. Most of your tests."
    icon: "●"
  - title: "End-to-end"
    text: "The real app in a real browser. A few critical flows."
    icon: "↑"
    color: teal
notes: |
  Draw the testing trophy on the board: static at the base, a band of unit, the widest part integration, E2E at the
  top. Ask which ShopLite features deserve an E2E test (checkout).
```

```slide
type: compare
title: Implementation or behaviour?
left:
  label: "Implementation"
  color: danger
  title: What the code does inside
  items:
    - "The qty state is 2"
    - "Find .btn-primary"
    - "Breaks when you refactor"
right:
  label: "Behaviour"
  color: teal
  title: What the user sees and does
  items:
    - "The quantity shows 2"
    - "Find the button named Add to cart"
    - "Survives refactoring"
notes: |
  The more your tests resemble the way the software is used, the more confidence they give you.
```

```slide
type: section
title: Jest and React Testing Library
subtitle: The test runner, the matchers, and queries that find what users find
```

@only jest
## Jest and React Testing Library
@end
@only vitest
## Jest and React Testing Library (with Vitest)
@end

### Setting up the project

@only jest
```bash
npm install -D jest jest-environment-jsdom jest-fixed-jsdom babel-jest @jest/globals \
  @babel/core @babel/preset-env @babel/preset-react @babel/preset-typescript \
  @testing-library/react @testing-library/dom @testing-library/user-event @testing-library/jest-dom msw
```

Jest runs tests in Node with its own module system, which is **CommonJS**. It doesn't read Vite's configuration, so it
needs its own way to understand TypeScript and JSX: here **Babel** (`babel-jest`, with the `env`, `react` and
`typescript` presets in `babel.config.json`); `ts-jest` and `@swc/jest` are alternatives.

```js
// jest.config.js
export default {
  testEnvironment: "jest-fixed-jsdom",          // jsdom, plus the fetch/Request/Response globals MSW needs
  setupFiles: ["<rootDir>/test/polyfills.ts"],   // before the framework: setImmediate for MSW
  setupFilesAfterEnv: ["<rootDir>/test/setup.ts"],
  transform: { "^.+\\.(m?[jt]sx?)$": "babel-jest" },
  // ESM-only packages must be compiled to CommonJS too
  transformIgnorePatterns: ["/node_modules/(?!(react-router|@remix-run|cookie-es|msw|@msw|@mswjs|until-async|rettime|@open-draft|cookie)/)"],
};
```

```json
// babel.config.json
{
  "presets": [["@babel/preset-env", { "targets": { "node": "current" } }],
              ["@babel/preset-react", { "runtime": "automatic" }], "@babel/preset-typescript"],
  "plugins": ["./test/babel-import-meta.cjs"]
}
```

Two details come from running ES-module packages as CommonJS. React Router 8 and MSW 3 ship **only** as ES modules,
so `transformIgnorePatterns` lists them for Babel to compile (by default Jest never compiles `node_modules`), and the
transform includes `.mjs` files. Some of their code uses `import.meta`, which doesn't exist in CommonJS, so a small
Babel plugin (`test/babel-import-meta.cjs`, eight lines) replaces it. `jest-fixed-jsdom` is jsdom with Node's `fetch`
globals, which the plain `jest-environment-jsdom` removes. (Jest can also run native ES modules with
`--experimental-vm-modules`, but `jest.mock` then needs `jest.unstable_mockModule` instead.)
@end
@only vitest
```bash
npm install -D vitest jsdom @vitest/coverage-v8 \
  @testing-library/react @testing-library/dom @testing-library/user-event @testing-library/jest-dom msw
```

Vitest is built on Vite, so it uses the app's own configuration: the same plugins, aliases, TypeScript, JSX and ES
modules, with nothing to compile separately. Add a `test` section to `vite.config.ts`:

```ts
// vite.config.ts
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",                 // or "happy-dom"; or the browser mode for real browsers
    setupFiles: ["./test/setup.ts"],
  },
});
```

Packages that ship only as ES modules (React Router 8, MSW 3) just work, because Vitest runs ES modules natively.
@end

The setup file runs before every test file. It adds the jest-dom matchers, starts the MSW server, and cleans up after
each test (unmount what was rendered, drop handlers added by that test):

@only jest
```ts
// test/setup.ts
import "@testing-library/jest-dom/jest-globals"; // toBeInTheDocument(), toBeDisabled()…
import { afterAll, afterEach, beforeAll } from "@jest/globals";
import { cleanup } from "@testing-library/react";
import { server } from "../src/mocks/server.ts";

beforeAll(() => server.listen({ onUnhandledFrame: "error" })); // a request with no handler fails the test
afterEach(() => {
  cleanup();
  server.resetHandlers();
});
afterAll(() => server.close());
```
@end
@only vitest
```ts
// test/setup.ts
import "@testing-library/jest-dom/vitest"; // toBeInTheDocument(), toBeDisabled()…
import { afterAll, afterEach, beforeAll } from "vitest";
import { cleanup } from "@testing-library/react";
import { server } from "../src/mocks/server.ts";

beforeAll(() => server.listen({ onUnhandledFrame: "error" })); // a request with no handler fails the test
afterEach(() => {
  cleanup();
  server.resetHandlers();
});
afterAll(() => server.close());
```
@end

Test files sit next to what they test or in a `tests` folder, and end in **`.test.ts`** or **`.test.tsx`**.

@only jest
```bash
npm test                      # run every test once
npm run test:watch            # re-run the affected tests on every save
npx jest tasks/01-unit-tests     # only the files whose path matches
npm run coverage              # which lines and branches the tests ran
```
@end
@only vitest
```bash
npm test                      # run every test once
npm run test:watch            # re-run the affected tests on every save
npx vitest run tasks/01-unit-tests   # only the files whose path matches
npm run coverage              # which lines and branches the tests ran
```
@end

### Writing tests

@only jest
```ts
import { describe, expect, it } from "@jest/globals";
import { applyCoupon, shippingFor, subtotal } from "../../src/lib/cart.ts";

describe("shippingFor", () => {                // groups related tests; nests
  it("charges 60 EGP below 1,000 EGP", () => { // one behaviour, named like a sentence (test() is the same)
    expect(shippingFor(999)).toBe(60);
  });
  it.each([
    [1000, 0],                                 // a table: one test per row
    [2300, 0],
  ])("is free for %i EGP", (amount, fee) => {
    expect(shippingFor(amount)).toBe(fee);
  });
});
```
@end
@only vitest
```ts
import { describe, expect, it } from "vitest";
import { applyCoupon, shippingFor, subtotal } from "../../src/lib/cart.ts";

describe("shippingFor", () => {                // groups related tests; nests
  it("charges 60 EGP below 1,000 EGP", () => { // one behaviour, named like a sentence (test() is the same)
    expect(shippingFor(999)).toBe(60);
  });
  it.each([
    [1000, 0],                                 // a table: one test per row
    [2300, 0],
  ])("is free for %i EGP", (amount, fee) => {
    expect(shippingFor(amount)).toBe(fee);
  });
});
```
@end

@only jest
Jest makes `describe`, `it`, `expect` and `jest` **globals**, so tests can use them without importing anything. This course imports them from **`@jest/globals`** instead: the types are exact, and the files read the same as their Vitest versions.
@end
@only vitest
Vitest started as a drop-in for Jest's API, which is why this section is called "Jest and React Testing Library": the functions and matchers are the same. Unlike Jest, Vitest doesn't create **globals** by default: import `describe`, `it`, `expect` and `vi` from **`"vitest"`** (or set `globals: true` and add `vitest/globals` to the TypeScript types). Without globals, React Testing Library can't register its automatic cleanup, which is why `test/setup.ts` calls `cleanup()` itself.
@end

The most used **matchers**:

| Matcher | Passes when | Example |
|---|---|---|
| `toBe(x)` | Same value (`Object.is`): primitives, same object | `expect(shippingFor(999)).toBe(60)` |
| `toEqual(x)` | Same structure, recursively | `expect(applyCoupon(1650, "SAVE10")).toEqual({ discount: 165 })` |
| `toMatchObject(x)` | Contains at least these properties | `expect(products[0]).toMatchObject({ id: "mouse" })` |
| `toBeTruthy()`, `toBeNull()`, `toBeUndefined()` | Truthiness and missing values | |
| `toContain(x)`, `toHaveLength(n)` | Arrays and strings | `expect(list).toHaveLength(6)` |
| `toThrow(msg)` | A function throws | `expect(() => parse("x")).toThrow("Invalid")` |
| `toBeCloseTo(n)` | Floating-point numbers | `expect(0.1 + 0.2).toBeCloseTo(0.3)` |
| `.resolves` / `.rejects` | A promise resolves or rejects | `await expect(checkCoupon("FREE")).rejects.toThrow("Unknown coupon")` |
| `.not` | Inverts any matcher | `expect(onSearch).not.toHaveBeenCalled()` |

**Setup and cleanup hooks** run code around tests: `beforeEach`/`afterEach` around every test in the `describe`,
`beforeAll`/`afterAll` once. Use them to reset mocks and timers so tests never depend on each other. **`it.todo`**
lists a test to write (the tasks use it), `it.skip` skips one, and `it.only` runs only that one while you debug (never
commit it).

### React Testing Library

```tsx
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

render(<ProductCard product={lamp} onAdd={onAdd} />);          // render into jsdom's document.body
const card = screen.getByRole("article", { name: "Arc LED desk lamp" });
expect(within(card).getByRole("heading", { level: 3 })).toHaveTextContent("Arc LED desk lamp");
```

`render` mounts the component; **`screen`** has every query bound to `document.body`; **`within(element)`** limits
queries to part of the page. Queries come in three families:

| Prefix | No match | One match | Several | Use for |
|---|---|---|---|---|
| `getBy…` | Throws | Returns it | Throws | Something that must be there now |
| `queryBy…` | Returns `null` | Returns it | Throws | Checking that something **isn't** there |
| `findBy…` | Rejects (after waiting) | Resolves | Rejects | Something that appears **later** (async) |

Each has an `…AllBy…` version that returns an array. And they find elements by, in order of preference:

1. **`ByRole`** with a name: `getByRole("button", { name: "Add to cart" })`, `getByRole("heading", { level: 1 })`.
   Roles come from the accessibility tree (Course 02), so this is how screen-reader users find things too. If
   `ByRole` can't find your button, assistive technology can't either: fix the markup, not the test.
2. **`ByLabelText`**: form fields by their label: `getByLabelText("Coupon code")`.
3. **`ByPlaceholderText`**, **`ByText`**, **`ByDisplayValue`**: visible text.
4. **`ByAltText`**, **`ByTitle`**.
5. **`ByTestId`** (`data-testid`): only when nothing a user perceives identifies the element.

Useful roles: `button`, `link`, `heading`, `textbox`, `searchbox`, `checkbox`, `combobox` (a `<select>`),
`spinbutton` (a number input), `list`/`listitem`, `article`, `region` (a labelled `<section>`), `dialog`, `alert`,
`status` (also an `<output>` element), `navigation`, `main`, `banner` (the page `<header>`). When a query fails, RTL
prints the DOM; `screen.debug()` prints it on demand, and `logRoles(container)` lists every role and name.

**user-event** simulates complete interactions: `user.type()` sends a keydown, keypress, input and keyup per
character, `user.click()` moves the pointer, focuses and clicks. Create it with `userEvent.setup()` at the start of
each test, and `await` every call:

```tsx
const user = userEvent.setup();
await user.type(screen.getByLabelText("Coupon code"), "save10");
await user.click(screen.getByRole("button", { name: "Apply" }));
await user.selectOptions(screen.getByLabelText("City"), "Giza");
await user.tab();                                           // move the focus, like the Tab key
```

`fireEvent` (from RTL) dispatches a single DOM event. It's lower level and synchronous: handy with fake timers, but
`user-event` is closer to what really happens.

**jest-dom** matchers make DOM assertions readable: `toBeInTheDocument()`, `toBeVisible()`, `toBeDisabled()`,
`toBeEnabled()`, `toHaveTextContent()`, `toHaveValue()`, `toBeChecked()`, `toHaveAttribute()`, `toHaveFocus()`,
`toHaveAccessibleName()`, `toHaveAccessibleDescription()`.

::: deprecated `react-test-renderer` and `act` from `react-dom/test-utils` → React Testing Library and `act` from `react`
#### What it is
**`react-test-renderer`** rendered components to plain JavaScript objects (no DOM), mainly for snapshot tests.
**`react-dom/test-utils`** provided `act()`, `Simulate` and `renderIntoDocument` for DOM tests.

#### Why it's deprecated
React 19 deprecated `react-test-renderer` (it logs a warning and gets no new features) because it doesn't behave like
a real DOM, and removed most of `react-dom/test-utils`. `act` moved to the `react` package.

#### What replaced it
React Testing Library for rendering and events; `act` imported from `"react"` (RTL already wraps `render`,
`fireEvent` and user-event in `act` for you, so you only need it around things like advancing fake timers). For React
Native, React Native Testing Library.

#### When you'll still see it
In older snapshot-heavy test suites and in tutorials written before 2024.
:::

::: ar
ملف الـ setup يعمل قبل كل ملف اختبار: يضيف matchers الخاصة بـ jest-dom، ويشغّل خادم MSW، وينظّف بعد كل اختبار. ملفات الاختبار تنتهي بـ .test.ts أو .test.tsx.
نكتب الاختبارات بـ describe لتجميعها و it لكل سلوك و expect مع matchers مثل toBe و toEqual و toThrow و .rejects، و it.each لجدول حالات، و beforeEach و afterEach للتجهيز والتنظيف، و it.todo لاختبار سنكتبه.
React Testing Library ترسم الـ component وتبحث عن العناصر كما يفعل المستخدم: getBy يجب أن يوجد الآن، و queryBy للتحقق من عدم الوجود، و findBy لما يظهر لاحقاً. الأفضلية لـ ByRole مع الاسم ثم ByLabelText ثم النص، و ByTestId آخر حل. user-event يحاكي تفاعلاً كاملاً، و jest-dom يعطي matchers واضحة. react-test-renderer قديم.
:::

@only jest
```slide
type: code
title: "Setting up Jest"
lang: ts
file: jest.config.js
steps:
  - caption: "Install **Jest** with a jsdom environment and **Babel** for TypeScript and JSX."
    lang: bash
    file: Terminal
    code: |
      npm install -D jest jest-fixed-jsdom babel-jest @jest/globals \
        @babel/preset-env @babel/preset-react @babel/preset-typescript
  - caption: "**jest.config.js**: the environment, the setup files, and the ESM-only packages to compile."
    lang: js
    code: |
      export default {
        testEnvironment: "jest-fixed-jsdom",
        setupFiles: ["<rootDir>/test/polyfills.ts"],
        setupFilesAfterEnv: ["<rootDir>/test/setup.ts"],
        transform: { "^.+\\\\.(m?[jt]sx?)$": "babel-jest" },
        transformIgnorePatterns: ["/node_modules/(?!(react-router|msw|@mswjs|…)/)"],
      };
  - caption: "**test/setup.ts**: jest-dom matchers, the MSW server, cleanup."
    file: test/setup.ts
    code: |
      import "@testing-library/jest-dom/jest-globals";
      import { afterAll, afterEach, beforeAll } from "@jest/globals";

      beforeAll(() => server.listen({ onUnhandledFrame: "error" }));
      afterEach(() => {
        cleanup();
        server.resetHandlers();
      });
      afterAll(() => server.close());
notes: |
  Open jest.config.js and babel.config.json in code/jest. Everything in them exists because Jest runs CommonJS and doesn't use Vite.
```
@end
@only vitest
```slide
type: code
title: "Setting up Vitest"
lang: ts
file: vite.config.ts
steps:
  - caption: "Install **Vitest** and **jsdom**."
    lang: bash
    file: Terminal
    code: |
      npm install -D vitest jsdom @vitest/coverage-v8 \
        @testing-library/react @testing-library/user-event @testing-library/jest-dom msw
  - caption: "A **test** section in **vite.config.ts**: the app's own pipeline."
    code: |
      export default defineConfig({
        plugins: [react()],
        test: {
          environment: "jsdom",
          setupFiles: ["./test/setup.ts"],
        },
      });
  - caption: "**test/setup.ts**: jest-dom matchers, the MSW server, cleanup."
    file: test/setup.ts
    code: |
      import "@testing-library/jest-dom/vitest";
      import { afterAll, afterEach, beforeAll } from "vitest";

      beforeAll(() => server.listen({ onUnhandledFrame: "error" }));
      afterEach(() => {
        cleanup();
        server.resetHandlers();
      });
      afterAll(() => server.close());
notes: |
  Point out that there is no separate compiler configuration: Vitest reuses vite.config.ts, the same file that builds the app.
```
@end

@only jest
```slide
type: code
title: Writing tests
lang: ts
file: examples/01-unit/cart.test.ts
steps:
  - caption: "**describe** groups; **it** is one behaviour; **expect** checks."
    code: |
      import { describe, expect, it } from "@jest/globals";
      import { subtotal } from "../../src/lib/cart.ts";

      describe("subtotal", () => {
        it("adds price × quantity for every line", () => {
          expect(subtotal([{ id: "lamp", qty: 2 }, { id: "mouse", qty: 1 }])).toBe(1650);
        });
      });
  - caption: "**it.each**: one test per row of a table. Test the **boundary**."
    code: |
      it.each([
        [999, 60],
        [1000, 0],
      ])("for %i EGP is %i EGP", (amount, fee) => {
        expect(shippingFor(amount)).toBe(fee);
      });
  - caption: "**toEqual** for objects, **toHaveProperty**, **.rejects** for promises."
    code: |
      expect(applyCoupon(1650, " save10 ")).toEqual({ discount: 165 });
      expect(applyCoupon(1000, "FREE")).toHaveProperty("error");
      await expect(checkCoupon("FREE")).rejects.toThrow("Unknown coupon");
notes: |
  Run npm run test:watch, then break shippingFor (>= to >) and watch the boundary test go red.
```
@end
@only vitest
```slide
type: code
title: Writing tests
lang: ts
file: examples/01-unit/cart.test.ts
steps:
  - caption: "**describe** groups; **it** is one behaviour; **expect** checks."
    code: |
      import { describe, expect, it } from "vitest";
      import { subtotal } from "../../src/lib/cart.ts";

      describe("subtotal", () => {
        it("adds price × quantity for every line", () => {
          expect(subtotal([{ id: "lamp", qty: 2 }, { id: "mouse", qty: 1 }])).toBe(1650);
        });
      });
  - caption: "**it.each**: one test per row of a table. Test the **boundary**."
    code: |
      it.each([
        [999, 60],
        [1000, 0],
      ])("for %i EGP is %i EGP", (amount, fee) => {
        expect(shippingFor(amount)).toBe(fee);
      });
  - caption: "**toEqual** for objects, **toHaveProperty**, **.rejects** for promises."
    code: |
      expect(applyCoupon(1650, " save10 ")).toEqual({ discount: 165 });
      expect(applyCoupon(1000, "FREE")).toHaveProperty("error");
      await expect(checkCoupon("FREE")).rejects.toThrow("Unknown coupon");
notes: |
  Run npm run test:watch, then break shippingFor (>= to >) and watch the boundary test go red.
```
@end

```slide
type: cards
title: "getBy, queryBy, findBy"
cards:
  - title: "getBy…"
    text: "Must be there now. Throws if missing."
    icon: "✓"
  - title: "queryBy…"
    text: "Returns null: for checking something is NOT there."
    icon: "∅"
    color: teal
  - title: "findBy…"
    text: "Waits for it to appear (async). Await it."
    icon: "◐"
  - title: "…AllBy…"
    text: "Every match, as an array."
    icon: "≡"
    color: teal
notes: |
  expect(screen.getByText("Sold out")).not.toBeInTheDocument() can never pass: getBy throws first. That's what
  queryBy is for.
```

```slide
type: cards
title: Which query? In this order
cards:
  - title: "ByRole + name"
    text: "getByRole(\"button\", { name: \"Add to cart\" })"
    icon: "A"
  - title: "ByLabelText"
    text: "Form fields: getByLabelText(\"Coupon code\")"
    icon: "B"
    color: teal
  - title: "ByText"
    text: "Visible text that isn't interactive."
    icon: "T"
  - title: "ByTestId"
    text: "Last resort: nothing a user perceives identifies it."
    icon: "#"
    color: teal
notes: |
  If getByRole can't find a button, a screen-reader user can't either. Fix the markup, not the test.
```

```slide
type: code
title: React Testing Library and user-event
lang: tsx
file: examples/02-components/ProductCard.test.tsx
steps:
  - caption: "**render**, then find with **screen** and **within**."
    code: |
      render(<ProductCard product={product("keyboard")} onAdd={() => {}} />);
      const card = screen.getByRole("article", { name: "KX-80 mechanical keyboard" });
      expect(within(card).getByRole("heading", { level: 3 })).toHaveTextContent("KX-80 mechanical keyboard");
      expect(within(card).getByText("1,600 EGP").tagName).toBe("DEL");
  - caption: "**user-event**: real interactions. Always await."
    code: |
      const user = userEvent.setup();
      await user.click(screen.getByRole("button", { name: "Increase quantity of Arc LED desk lamp" }));
      await user.click(screen.getByRole("button", { name: "Add to cart" }));
  - caption: "**jest-dom** matchers and **queryBy** for absence."
    code: |
      expect(screen.getByText("Sold out")).toBeInTheDocument();
      expect(screen.queryByRole("button", { name: "Add to cart" })).not.toBeInTheDocument();
      expect(plus).toBeDisabled();
notes: |
  Show screen.debug() and logRoles(container) when a query fails: they print the DOM and every role with its name.
```

```slide
type: section
title: Unit Testing Components
subtitle: Props in, behaviour out; mocks, timers and async
```

## Unit Testing Components

A **unit test** checks one piece in isolation. For a pure function, that's inputs and outputs. For a component, the
"inputs" are its **props** and the user's **interactions**, and the "outputs" are **what it renders** and **the
callbacks it calls**. Anything outside the unit (the network, the clock, other modules) is replaced with a controlled
stand-in.

### Props in, output out

```tsx
it("disables the buttons at the limits", () => {
  const { rerender } = render(<QuantityPicker value={1} max={5} onChange={() => {}} />);
  expect(screen.getByRole("button", { name: "Decrease quantity" })).toBeDisabled();
  rerender(<QuantityPicker value={5} max={5} onChange={() => {}} />);   // same component, new props
  expect(screen.getByRole("button", { name: "Increase quantity" })).toBeDisabled();
});
```

Test the **edges**: the first and last allowed values, empty lists, zero, sold-out products, the exact boundary of a
rule (1,000 EGP). Bugs live at boundaries.

### Mock functions

A **mock function** records every call so the test can check how a component used it, and can be told what to
return:

@only jest
```tsx
const onChange = jest.fn();
render(<QuantityPicker value={3} max={5} onChange={onChange} />);
await user.click(screen.getByRole("button", { name: "Increase quantity" }));

expect(onChange).toHaveBeenCalledWith(4);
expect(onChange).toHaveBeenCalledTimes(1);
expect(onChange.mock.calls).toEqual([[4]]);       // every call's arguments

const fetchName = jest.fn().mockReturnValue("Layla"); // or mockResolvedValue / mockRejectedValue for promises
```
@end
@only vitest
```tsx
const onChange = vi.fn();
render(<QuantityPicker value={3} max={5} onChange={onChange} />);
await user.click(screen.getByRole("button", { name: "Increase quantity" }));

expect(onChange).toHaveBeenCalledWith(4);
expect(onChange).toHaveBeenCalledTimes(1);
expect(onChange.mock.calls).toEqual([[4]]);       // every call's arguments

const fetchName = vi.fn().mockReturnValue("Layla"); // or mockResolvedValue / mockRejectedValue for promises
```
@end

### Async code

When something appears after a promise settles (a server answer, a state update in an effect), **wait for it**:

- **`await screen.findByRole(…)`** waits (up to 1 second by default) for an element to appear.
- **`await waitFor(() => expect(…))`** retries an assertion until it passes or times out. Put one assertion inside,
  and no side effects (it may run many times).
- `waitForElementToBeRemoved(() => screen.queryByText("Loading…"))` waits for something to go away.

A test that "works on my machine" but fails randomly in CI is usually missing a `findBy` or `await`.

### Module mocks

`CouponForm` calls `checkCoupon()` from the API client. A unit test of the form shouldn't depend on a server, so it
replaces the whole module with mock functions:

@only jest
```tsx
import { checkCoupon } from "../../src/api/client.ts";
import { ApiError } from "../../src/api/errors.ts";

jest.mock("../../src/api/client.ts");          // every export becomes a mock function (hoisted above the imports)
const mockCheck = jest.mocked(checkCoupon);    // the same function, typed as a mock

beforeEach(() => mockCheck.mockReset());

it("checks the code in capitals and reports the discount", async () => {
  mockCheck.mockResolvedValue({ code: "SAVE10", percent: 10 });
  render(<CouponForm onApply={onApply} />);
  await user.type(screen.getByLabelText("Coupon code"), " save10 ");
  await user.click(screen.getByRole("button", { name: "Apply" }));
  expect(mockCheck).toHaveBeenCalledWith("SAVE10");
  expect(await screen.findByRole("status")).toHaveTextContent("SAVE10 applied: 10% off.");
});

it("tells an unknown coupon from a server error", async () => {
  mockCheck.mockRejectedValueOnce(new ApiError(404, "Unknown coupon"))
           .mockRejectedValueOnce(new ApiError(500, "Boom"));
  …
});
```
@end
@only vitest
```tsx
import { checkCoupon } from "../../src/api/client.ts";
import { ApiError } from "../../src/api/errors.ts";

vi.mock("../../src/api/client.ts");          // every export becomes a mock function (hoisted above the imports)
const mockCheck = vi.mocked(checkCoupon);    // the same function, typed as a mock

beforeEach(() => mockCheck.mockReset());

it("checks the code in capitals and reports the discount", async () => {
  mockCheck.mockResolvedValue({ code: "SAVE10", percent: 10 });
  render(<CouponForm onApply={onApply} />);
  await user.type(screen.getByLabelText("Coupon code"), " save10 ");
  await user.click(screen.getByRole("button", { name: "Apply" }));
  expect(mockCheck).toHaveBeenCalledWith("SAVE10");
  expect(await screen.findByRole("status")).toHaveTextContent("SAVE10 applied: 10% off.");
});

it("tells an unknown coupon from a server error", async () => {
  mockCheck.mockRejectedValueOnce(new ApiError(404, "Unknown coupon"))
           .mockRejectedValueOnce(new ApiError(500, "Boom"));
  …
});
```
@end

@only jest
`jest.mock()` calls are **hoisted** above the imports by Babel (`babel-plugin-jest-hoist`, part of `babel-jest`), so the component imports the mocked module. Pass a factory to choose the mock yourself, keeping some real exports with `jest.requireActual`: `jest.mock(path, () => ({ ...jest.requireActual(path), checkCoupon: jest.fn() }))`. `jest.spyOn(object, "method")` wraps one method and `mockRestore()` puts it back; the `clearMocks`, `resetMocks` and `restoreMocks` config options do the resetting for every test.
@end
@only vitest
`vi.mock()` calls are **hoisted** above the imports by Vitest itself, so the component imports the mocked module. Pass a factory to choose the mock yourself, keeping some real exports: `vi.mock(path, async (importOriginal) => ({ ...(await importOriginal()), checkCoupon: vi.fn() }))`. Values a factory needs must be created with `vi.hoisted()`. `vi.spyOn(object, "method")` wraps one method and `mockRestore()` puts it back; the `clearMocks`, `mockReset` and `restoreMocks` options in the `test` config do the resetting for every test.
@end

Keep `ApiError` in its own module (`errors.ts`): mocking a module replaces classes too, and the test needs the real
one. To test **"while it's loading"** states, return a promise you resolve yourself (`new Promise((resolve) => {
finish = resolve; })`), check the pending UI, then call `finish(…)`.

### Fake timers

`SearchBox` waits 300 ms after the last keystroke before searching. Waiting for real time makes tests slow and flaky,
so take control of the clock:

@only jest
```tsx
beforeEach(() => {
  jest.useFakeTimers();       // setTimeout, setInterval and Date now follow a fake clock
});
afterEach(() => {
  jest.useRealTimers();
});

it("searches once, after the user stops typing", () => {
  const onSearch = jest.fn();
  render(<SearchBox onSearch={onSearch} />);
  const input = screen.getByRole("searchbox", { name: "Search products" });
  fireEvent.change(input, { target: { value: "lamp" } });
  act(() => {
    jest.advanceTimersByTime(299);
  });
  expect(onSearch).not.toHaveBeenCalled();
  act(() => {
    jest.advanceTimersByTime(1);  // wrap timer jumps in act(): they cause state updates
  });
  expect(onSearch).toHaveBeenCalledWith("lamp");
});
```
@end
@only vitest
```tsx
beforeEach(() => {
  vi.useFakeTimers();       // setTimeout, setInterval and Date now follow a fake clock
});
afterEach(() => {
  vi.useRealTimers();
});

it("searches once, after the user stops typing", () => {
  const onSearch = vi.fn();
  render(<SearchBox onSearch={onSearch} />);
  const input = screen.getByRole("searchbox", { name: "Search products" });
  fireEvent.change(input, { target: { value: "lamp" } });
  act(() => {
    vi.advanceTimersByTime(299);
  });
  expect(onSearch).not.toHaveBeenCalled();
  act(() => {
    vi.advanceTimersByTime(1);  // wrap timer jumps in act(): they cause state updates
  });
  expect(onSearch).toHaveBeenCalledWith("lamp");
});
```
@end

@only jest
Jest's fake timers also provide `jest.runAllTimers()`, `jest.runOnlyPendingTimers()` and the async `jest.advanceTimersByTimeAsync()` (which lets promises settle in between). RTL's `waitFor` and `findBy` notice Jest's fake timers and advance them for you. With user-event, pass the clock: `userEvent.setup({ advanceTimers: jest.advanceTimersByTime })`. This guide uses `fireEvent.change` in timer tests, which is synchronous and behaves the same in both runners.
@end
@only vitest
Vitest's fake timers also provide `vi.runAllTimers()`, `vi.runOnlyPendingTimers()` and the async `vi.advanceTimersByTimeAsync()` (which lets promises settle in between). Unlike with Jest, RTL's async utilities don't advance Vitest's fake timers, so `findBy` or user-event can wait forever on a frozen clock: either create the timers with `vi.useFakeTimers({ shouldAdvanceTime: true })`, or use the synchronous `fireEvent`, as this guide does.
@end

### Snapshot tests

A **snapshot test** saves a component's rendered output in a file the first time, and fails when it changes:

```tsx
expect(container.firstChild).toMatchSnapshot();                    // __snapshots__/*.snap
expect(price.textContent).toMatchInlineSnapshot(`"650 EGP 750 EGP"`); // stored in the test file itself
```

They're quick to write but weak: they don't say what's **correct**, only that something **changed**, and large
snapshots get updated without being read (`-u`). Use them for small, stable output (a formatted string, a short
fragment); prefer explicit assertions for behaviour.

### Testing hooks

Custom hooks (Session 6) are tested through a component that uses them, or with **`renderHook`** from RTL:
`const { result } = renderHook(() => useCart()); act(() => result.current.add("lamp")); expect(result.current.count).toBe(1);`.

### How good are your tests? Coverage and mutants

**Coverage** (`npm run coverage`) reports which lines and branches ran during the tests. Low coverage shows untested
code; high coverage doesn't prove the tests check anything (a test with no `expect` covers lines too).

**Mutation testing** asks a better question: *if the code had a bug, would a test fail?* A tool makes small changes to
the code (`>=` to `>`, deleting a line, flipping a condition), called **mutants**, and runs the tests against each.
A mutant that makes a test fail is **caught** ("killed"); one that passes every test **survived**, which means no test
checks that behaviour. Stryker is the standard mutation-testing tool for JavaScript.

This session's tasks work the same way, with hand-made mutants: `npm run task <folder>` runs your tests on the real
code (they must pass), then on each file in the task's `mutants/` folder, and reports which bugs your tests caught.

```text
✓ caught    cart.m1.ts               applyCoupon is case-sensitive
✗ SURVIVED  cart.m2.ts               free shipping starts above 1,000 instead of at 1,000
```

A survivor is a hint: read what it changed, then write the test that would have caught it (here, `shippingFor(1000)`).

::: ar
الـ unit test يختبر جزءاً واحداً منفصلاً: للـ component المدخلات هي الـ props وتفاعلات المستخدم، والمخرجات هي ما يُعرض والدوال التي يستدعيها. نختبر الحدود مثل أول وآخر قيمة والقائمة الفارغة والحد الدقيق لقاعدة الشحن.
الـ mock function يسجّل كل استدعاء ويمكن تحديد ما يُرجعه. للكود غير المتزامن ننتظر بـ findBy أو waitFor. الـ module mock يستبدل وحدة كاملة مثل عميل الـ API بدوال وهمية. الـ fake timers تتحكم في الساعة بدل الانتظار الحقيقي، ونغلّف تقديم الوقت بـ act.
الـ snapshot tests سريعة لكنها ضعيفة. الـ coverage يبيّن الأسطر التي نُفّذت فقط، أما الـ mutation testing فيزرع أخطاء صغيرة ويتحقق أن اختباراً واحداً على الأقل يفشل مع كل منها، وهذا ما تفعله مهام هذه السيشن.
:::

@only jest
```slide
type: code
title: Mock functions and module mocks
lang: tsx
file: examples/03-async-mocks/CouponForm.test.tsx
steps:
  - caption: "A **mock function** records calls."
    code: |
      const onChange = jest.fn();
      render(<QuantityPicker value={3} max={5} onChange={onChange} />);
      await user.click(screen.getByRole("button", { name: "Increase quantity" }));
      expect(onChange).toHaveBeenCalledWith(4);
  - caption: "**Mock a module**: every export becomes a mock."
    code: |
      jest.mock("../../src/api/client.ts");
      const mockCheck = jest.mocked(checkCoupon);

      beforeEach(() => mockCheck.mockReset());
  - caption: "Decide the answer; **await findBy** for what appears later."
    code: |
      mockCheck.mockResolvedValue({ code: "SAVE10", percent: 10 });
      await user.type(screen.getByLabelText("Coupon code"), " save10 ");
      await user.click(screen.getByRole("button", { name: "Apply" }));
      expect(mockCheck).toHaveBeenCalledWith("SAVE10");
      expect(await screen.findByRole("status")).toHaveTextContent("SAVE10 applied: 10% off.");
  - caption: "**Errors** and **pending** states."
    code: |
      mockCheck.mockRejectedValueOnce(new ApiError(404, "Unknown coupon"));

      let finish!: (value: Coupon) => void;
      mockCheck.mockReturnValue(new Promise((resolve) => { finish = resolve; }));
      expect(screen.getByRole("button", { name: "Checking…" })).toBeDisabled();
      finish({ code: "EID20", percent: 20 });
notes: |
  Ask: why is ApiError in its own file? (The mock would replace it, and instanceof would stop working.)
```
@end
@only vitest
```slide
type: code
title: Mock functions and module mocks
lang: tsx
file: examples/03-async-mocks/CouponForm.test.tsx
steps:
  - caption: "A **mock function** records calls."
    code: |
      const onChange = vi.fn();
      render(<QuantityPicker value={3} max={5} onChange={onChange} />);
      await user.click(screen.getByRole("button", { name: "Increase quantity" }));
      expect(onChange).toHaveBeenCalledWith(4);
  - caption: "**Mock a module**: every export becomes a mock."
    code: |
      vi.mock("../../src/api/client.ts");
      const mockCheck = vi.mocked(checkCoupon);

      beforeEach(() => mockCheck.mockReset());
  - caption: "Decide the answer; **await findBy** for what appears later."
    code: |
      mockCheck.mockResolvedValue({ code: "SAVE10", percent: 10 });
      await user.type(screen.getByLabelText("Coupon code"), " save10 ");
      await user.click(screen.getByRole("button", { name: "Apply" }));
      expect(mockCheck).toHaveBeenCalledWith("SAVE10");
      expect(await screen.findByRole("status")).toHaveTextContent("SAVE10 applied: 10% off.");
  - caption: "**Errors** and **pending** states."
    code: |
      mockCheck.mockRejectedValueOnce(new ApiError(404, "Unknown coupon"));

      let finish!: (value: Coupon) => void;
      mockCheck.mockReturnValue(new Promise((resolve) => { finish = resolve; }));
      expect(screen.getByRole("button", { name: "Checking…" })).toBeDisabled();
      finish({ code: "EID20", percent: 20 });
notes: |
  Ask: why is ApiError in its own file? (The mock would replace it, and instanceof would stop working.)
```
@end

@only jest
```slide
type: code
title: Fake timers
lang: tsx
file: examples/03-async-mocks/SearchBox.test.tsx
steps:
  - caption: "**Fake** the clock for each test, **restore** it after."
    code: |
      beforeEach(() => {
        jest.useFakeTimers();
      });
      afterEach(() => {
        jest.useRealTimers();
      });
  - caption: "Type, then **move time** inside **act()**."
    code: |
      fireEvent.change(input, { target: { value: "lamp" } });
      act(() => {
        jest.advanceTimersByTime(299);
      });
      expect(onSearch).not.toHaveBeenCalled();
      act(() => {
        jest.advanceTimersByTime(1);
      });
      expect(onSearch).toHaveBeenCalledWith("lamp");
notes: |
  The test takes milliseconds and checks the exact debounce: not at 299 ms, exactly at 300 ms.
```
@end
@only vitest
```slide
type: code
title: Fake timers
lang: tsx
file: examples/03-async-mocks/SearchBox.test.tsx
steps:
  - caption: "**Fake** the clock for each test, **restore** it after."
    code: |
      beforeEach(() => {
        vi.useFakeTimers();
      });
      afterEach(() => {
        vi.useRealTimers();
      });
  - caption: "Type, then **move time** inside **act()**."
    code: |
      fireEvent.change(input, { target: { value: "lamp" } });
      act(() => {
        vi.advanceTimersByTime(299);
      });
      expect(onSearch).not.toHaveBeenCalled();
      act(() => {
        vi.advanceTimersByTime(1);
      });
      expect(onSearch).toHaveBeenCalledWith("lamp");
notes: |
  The test takes milliseconds and checks the exact debounce: not at 299 ms, exactly at 300 ms.
```
@end

```slide
type: diagram
title: Mutants check your tests
steps:
  - caption: "Your tests must **pass** on the real code."
    nodes:
      - { id: t, label: "Your tests", x: 0.6, y: 1.4, w: 2.8, h: 0.9, style: teal }
      - { id: c, label: "src/lib/cart.ts", x: 4.6, y: 1.4, w: 3.2, h: 0.9, style: mist }
      - { id: r, label: "✓ all pass", x: 9.0, y: 1.4, w: 2.6, h: 0.9, style: teal }
    edges:
      - [t, c]
      - [c, r]
  - caption: "Then each **mutant** (one planted bug) must make a test **fail**."
    nodes:
      - { id: t2, label: "Your tests", x: 0.6, y: 1.4, w: 2.8, h: 0.9, style: teal }
      - { id: m, label: "cart.m2.ts: >= becomes >", x: 4.2, y: 1.4, w: 4.0, h: 0.9, style: accent }
      - { id: r2, label: "✗ a test fails = caught", x: 9.0, y: 1.4, w: 3.0, h: 0.9, style: teal }
    edges:
      - [t2, m]
      - [m, r2]
notes: |
  A survivor means no test checks that behaviour. That's more useful than a coverage percentage.
```

@only jest
```slide
type: lab
label: Task
title: "Task 01: unit tests"
goal: Tests for the cart rules and the quantity picker that catch five planted bugs.
tasks:
  - "Open `code/jest/tasks/01-unit-tests/`"
  - "Replace each it.todo in cart.test.ts with a real test"
  - "Then QuantityPicker.test.tsx: value, onChange, limits"
  - "npm run task tasks/01-unit-tests"
  - "Read any SURVIVED mutant and add the missing test"
starter: code/jest/tasks/01-unit-tests/
done:
  - "Your tests pass and all 5 mutants are caught"
notes: |
  The usual survivor is cart.m2 (free shipping at > 1,000): students test 999 and 2,300 but not exactly 1,000.
  Solution in solutions/01-unit-tests/.
```
@end
@only vitest
```slide
type: lab
label: Task
title: "Task 01: unit tests"
goal: Tests for the cart rules and the quantity picker that catch five planted bugs.
tasks:
  - "Open `code/vitest/tasks/01-unit-tests/`"
  - "Replace each it.todo in cart.test.ts with a real test"
  - "Then QuantityPicker.test.tsx: value, onChange, limits"
  - "npm run task tasks/01-unit-tests"
  - "Read any SURVIVED mutant and add the missing test"
starter: code/vitest/tasks/01-unit-tests/
done:
  - "Your tests pass and all 5 mutants are caught"
notes: |
  The usual survivor is cart.m2 (free shipping at > 1,000): students test 999 and 2,300 but not exactly 1,000.
  Solution in solutions/01-unit-tests/.
```
@end

::: task Task 01: Unit tests
In `tasks/01-unit-tests/`, write the tests listed as `it.todo` in `cart.test.ts` (for `subtotal`, `shippingFor` and
`applyCoupon`) and in `QuantityPicker.test.tsx` (the value shown, `onChange` with value + 1 and value − 1, and the
disabled buttons at `min` and `max`). `npm run task tasks/01-unit-tests` checks that they pass and that each of the five
mutants in `mutants/` makes at least one of them fail.
:::

::: solution
@only jest
```ts
// cart.test.ts
describe("shippingFor", () => {
  it("charges 60 EGP below 1,000 EGP", () => {
    expect(shippingFor(350)).toBe(60);
    expect(shippingFor(999)).toBe(60);
  });
  it("is free from exactly 1,000 EGP", () => {
    expect(shippingFor(1000)).toBe(0); // the boundary is where bugs hide
  });
});

describe("applyCoupon", () => {
  it("takes 10% off with SAVE10, in any case and with spaces", () => {
    expect(applyCoupon(1650, "  save10 ")).toEqual({ discount: 165 });
  });
  it("reports an unknown code", () => {
    expect(applyCoupon(1000, "FREE")).toEqual({ discount: 0, error: "Unknown coupon" });
  });
});
// subtotal: [{ id: "lamp", qty: 2 }, { id: "hub", qty: 1 }] is 2 × 650 + 900; [] is 0
```

```tsx
// QuantityPicker.test.tsx
it("calls onChange with value + 1 and value - 1", async () => {
  const user = userEvent.setup();
  const onChange = jest.fn();
  render(<QuantityPicker value={4} max={8} onChange={onChange} />);
  await user.click(screen.getByRole("button", { name: "Increase quantity" }));
  await user.click(screen.getByRole("button", { name: "Decrease quantity" }));
  expect(onChange.mock.calls).toEqual([[5], [3]]);
});

it("disables Decrease at min and Increase at max", () => {
  const { rerender } = render(<QuantityPicker value={2} min={2} max={8} onChange={() => {}} />);
  expect(screen.getByRole("button", { name: "Decrease quantity" })).toBeDisabled();
  rerender(<QuantityPicker value={8} max={8} onChange={() => {}} />);
  expect(screen.getByRole("button", { name: "Increase quantity" })).toBeDisabled();
});
```
@end
@only vitest
```ts
// cart.test.ts
describe("shippingFor", () => {
  it("charges 60 EGP below 1,000 EGP", () => {
    expect(shippingFor(350)).toBe(60);
    expect(shippingFor(999)).toBe(60);
  });
  it("is free from exactly 1,000 EGP", () => {
    expect(shippingFor(1000)).toBe(0); // the boundary is where bugs hide
  });
});

describe("applyCoupon", () => {
  it("takes 10% off with SAVE10, in any case and with spaces", () => {
    expect(applyCoupon(1650, "  save10 ")).toEqual({ discount: 165 });
  });
  it("reports an unknown code", () => {
    expect(applyCoupon(1000, "FREE")).toEqual({ discount: 0, error: "Unknown coupon" });
  });
});
// subtotal: [{ id: "lamp", qty: 2 }, { id: "hub", qty: 1 }] is 2 × 650 + 900; [] is 0
```

```tsx
// QuantityPicker.test.tsx
it("calls onChange with value + 1 and value - 1", async () => {
  const user = userEvent.setup();
  const onChange = vi.fn();
  render(<QuantityPicker value={4} max={8} onChange={onChange} />);
  await user.click(screen.getByRole("button", { name: "Increase quantity" }));
  await user.click(screen.getByRole("button", { name: "Decrease quantity" }));
  expect(onChange.mock.calls).toEqual([[5], [3]]);
});

it("disables Decrease at min and Increase at max", () => {
  const { rerender } = render(<QuantityPicker value={2} min={2} max={8} onChange={() => {}} />);
  expect(screen.getByRole("button", { name: "Decrease quantity" })).toBeDisabled();
  rerender(<QuantityPicker value={8} max={8} onChange={() => {}} />);
  expect(screen.getByRole("button", { name: "Increase quantity" })).toBeDisabled();
});
```
@end

Each mutant is caught by one specific test: `shippingFor(1000)` catches `>`, `"  save10 "` catches the case-sensitive
coupon, a quantity of 2 catches the subtotal that ignores quantities, and the `mock.calls` check catches a Decrease
button that adds one.
:::

@only jest
```slide
type: lab
label: Task
title: "Task 02: mocks and fake timers"
goal: Test async components without a server and without waiting.
tasks:
  - "Open `code/jest/tasks/02-async-mocks/`"
  - "CouponForm: mock the API module; success, pending, 404"
  - "SearchBox: fake timers; once after 300 ms, never before; trimmed"
  - "npm run task tasks/02-async-mocks"
starter: code/jest/tasks/02-async-mocks/
done:
  - "Your tests pass and all 5 mutants are caught"
notes: |
  The pending-state mutant survives unless the test controls when the promise resolves. Solution in
  solutions/02-async-mocks/.
```
@end
@only vitest
```slide
type: lab
label: Task
title: "Task 02: mocks and fake timers"
goal: Test async components without a server and without waiting.
tasks:
  - "Open `code/vitest/tasks/02-async-mocks/`"
  - "CouponForm: mock the API module; success, pending, 404"
  - "SearchBox: fake timers; once after 300 ms, never before; trimmed"
  - "npm run task tasks/02-async-mocks"
starter: code/vitest/tasks/02-async-mocks/
done:
  - "Your tests pass and all 5 mutants are caught"
notes: |
  The pending-state mutant survives unless the test controls when the promise resolves. Solution in
  solutions/02-async-mocks/.
```
@end

::: task Task 02: Async code, mocks and fake timers
In `tasks/02-async-mocks/`, test `CouponForm` with the API module mocked (the code sent trimmed and in capitals with
the discount shown and `onApply` called, the disabled button while the check runs, and the message for a 404), and
`SearchBox` with fake timers (one search exactly 300 ms after the last keystroke, none before, with the query
trimmed).
:::

::: solution
@only jest
```tsx
// CouponForm.test.tsx
jest.mock("../../src/api/client.ts");
const mockCheck = jest.mocked(checkCoupon);
beforeEach(() => {
  mockCheck.mockReset();
});

it("disables the button while the check is running", async () => {
  const user = userEvent.setup();
  let finish!: (value: { code: string; percent: number }) => void;
  mockCheck.mockReturnValue(new Promise((resolve) => { finish = resolve; }));
  render(<CouponForm onApply={() => {}} />);
  await user.type(screen.getByLabelText("Coupon code"), "SAVE10");
  await user.click(screen.getByRole("button", { name: "Apply" }));
  expect(screen.getByRole("button", { name: "Checking…" })).toBeDisabled();
  finish({ code: "SAVE10", percent: 10 });
  expect(await screen.findByRole("button", { name: "Apply" })).toBeEnabled();
});

it("says the coupon isn't valid when the server answers 404", async () => {
  const user = userEvent.setup();
  mockCheck.mockRejectedValue(new ApiError(404, "Unknown coupon"));
  render(<CouponForm onApply={() => {}} />);
  await user.type(screen.getByLabelText("Coupon code"), "free");
  await user.click(screen.getByRole("button", { name: "Apply" }));
  expect(await screen.findByRole("alert")).toHaveTextContent("“FREE” isn't a valid coupon.");
});

// SearchBox.test.tsx
it("calls onSearch once, 300 ms after the last keystroke, not before", () => {
  const { onSearch, type, wait } = setup(); // fireEvent.change + act(() => { jest.advanceTimersByTime(ms); })
  type("h");
  wait(200);
  type("hub");
  wait(299);
  expect(onSearch).not.toHaveBeenCalled();
  wait(1);
  expect(onSearch.mock.calls).toEqual([["hub"]]);
});
```
@end
@only vitest
```tsx
// CouponForm.test.tsx
vi.mock("../../src/api/client.ts");
const mockCheck = vi.mocked(checkCoupon);
beforeEach(() => {
  mockCheck.mockReset();
});

it("disables the button while the check is running", async () => {
  const user = userEvent.setup();
  let finish!: (value: { code: string; percent: number }) => void;
  mockCheck.mockReturnValue(new Promise((resolve) => { finish = resolve; }));
  render(<CouponForm onApply={() => {}} />);
  await user.type(screen.getByLabelText("Coupon code"), "SAVE10");
  await user.click(screen.getByRole("button", { name: "Apply" }));
  expect(screen.getByRole("button", { name: "Checking…" })).toBeDisabled();
  finish({ code: "SAVE10", percent: 10 });
  expect(await screen.findByRole("button", { name: "Apply" })).toBeEnabled();
});

it("says the coupon isn't valid when the server answers 404", async () => {
  const user = userEvent.setup();
  mockCheck.mockRejectedValue(new ApiError(404, "Unknown coupon"));
  render(<CouponForm onApply={() => {}} />);
  await user.type(screen.getByLabelText("Coupon code"), "free");
  await user.click(screen.getByRole("button", { name: "Apply" }));
  expect(await screen.findByRole("alert")).toHaveTextContent("“FREE” isn't a valid coupon.");
});

// SearchBox.test.tsx
it("calls onSearch once, 300 ms after the last keystroke, not before", () => {
  const { onSearch, type, wait } = setup(); // fireEvent.change + act(() => { vi.advanceTimersByTime(ms); })
  type("h");
  wait(200);
  type("hub");
  wait(299);
  expect(onSearch).not.toHaveBeenCalled();
  wait(1);
  expect(onSearch.mock.calls).toEqual([["hub"]]);
});
```
@end

Typing "h", waiting 200 ms and then "hub" proves the timer restarts on every keystroke; the mutant with no debounce
searches straight away and fails `not.toHaveBeenCalled()`.
:::

```slide
type: section
title: Integration Testing
subtitle: The real pieces together, with a pretend server
```

## Integration Testing

An **integration test** renders a real slice of the app (components, the Redux store, the router, the API client)
and drives it like a customer would, checking the result across all of them. Only what's truly outside the app is
replaced: here, the **network**.

### A custom render

Integration tests need the same providers as the app. Wrap them once in a helper:

```tsx
// examples/04-integration/test-utils.tsx
export function renderApp(path = "/") {
  const store = makeStore();                 // a fresh store for every test: no state leaks between tests
  const user = userEvent.setup();
  const view = render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[path]}>
        <AppRoutes />
      </MemoryRouter>
    </Provider>,
  );
  return { store, user, ...view };
}
```

### MSW: a pretend server

Mocking the API module works for unit tests, but an integration test should run the real client code too: the URL
it builds, the headers, the JSON parsing, the error handling. **Mock Service Worker** intercepts requests at the
network level and answers them with **handlers**:

```ts
// src/mocks/handlers.ts
import { delay, http, HttpResponse } from "msw";

export const handlers = [
  http.get("*/api/products", async () => {
    await delay(20);
    return HttpResponse.json(PRODUCTS);
  }),
  http.get("*/api/coupons/:code", ({ params }) => {
    const percent = COUPONS[String(params.code)];
    return percent
      ? HttpResponse.json({ code: params.code, percent })
      : HttpResponse.json({ message: "Unknown coupon" }, { status: 404 });
  }),
];

// src/mocks/server.ts
export const server = setupServer(...handlers);   // from "msw/node"
```

The setup file starts the server before the tests, resets it after each one and stops it at the end; with
`onUnhandledFrame: "error"`, a request nobody handles fails the test instead of silently hanging. A test that needs a
different answer adds a handler for itself with **`server.use()`**:

```ts
server.use(http.get("*/api/products", () => HttpResponse.json(null, { status: 500 }), { once: true }));
```

The same handlers can run in the browser (`setupWorker` from `msw/browser`) to develop the front end before the API
exists. MSW 3 needs Node 20 or later and the `fetch` globals.

### Testing a flow

```tsx
it("adds to the cart and shows it in the header and on the cart page", async () => {
  const { user } = renderApp();
  const lamp = await screen.findByRole("article", { name: "Arc LED desk lamp" });   // wait for the API
  await user.click(within(lamp).getByRole("button", { name: /Increase/ }));
  await user.click(within(lamp).getByRole("button", { name: "Add to cart" }));
  await user.click(screen.getByRole("link", { name: "Cart (2)" }));                  // the header read the store
  expect(within(screen.getByRole("list", { name: "Cart" })).getByRole("listitem"))
    .toHaveTextContent("Arc LED desk lamp × 2 · 1,300 EGP");
});
```

Good integration tests:

- **Follow a user goal** ("buy two lamps with a coupon"), not a component.
- **Wait for the network** with `findBy…` or `waitFor`; never `setTimeout` in a test.
- **Test the unhappy paths**: the server down, a 404, an empty result, a slow response (`delay()` in a handler).
- **Check the right thing**, not just "something": after removing the mouse, assert the *lamp* is the line left, not
  only that one line is left (task 03 has a mutant that keeps the wrong line).
- Stay independent: a fresh store per test, handlers reset after each test.

End-to-end tests (Playwright, Cypress) go one step further, with a real browser and a real server, and are worth it
for a few critical flows such as checkout. They're slower and need a running back end, so they're not part of this
session.

::: deprecated Mocking `fetch` by hand, and MSW 1's `rest` handlers → MSW `http` handlers
#### What it is
Tests used to replace `window.fetch` with a mock (a mock function returning `Promise.resolve({ json: () => … })`),
or mock libraries such as axios with `jest-mock-axios`. MSW 1 used `rest.get(url, (req, res, ctx) =>
res(ctx.json(data)))`.

#### Why it's deprecated
Hand-made `fetch` mocks have to imitate `Response` objects, differ for every HTTP library, and skip the real request
code, so bugs in URLs, headers and error handling go untested. MSW 1's `res(ctx…)` API was replaced in MSW 2 (2023) to
use the standard Fetch API `Request` and `Response`.

#### What replaced it
MSW's `http.get/post…` handlers returning `HttpResponse.json()`, which work with any HTTP client, in Node and in the
browser. MSW 3 (2026) renamed `onUnhandledRequest` to **`onUnhandledFrame`** (it covers WebSockets too).

#### When you'll still see it
In older test suites, and in MSW 1 tutorials (`rest`, `ctx.status`, `ctx.json`).
:::

::: ar
الـ integration test يرسم جزءاً حقيقياً من التطبيق مع الـ store والـ router وعميل الـ API ويتحكم فيه كالمستخدم، ونستبدل فقط الشبكة. نكتب دالة renderApp تغلّف التطبيق بالـ providers مع store جديد لكل اختبار.
MSW يعترض الطلبات على مستوى الشبكة ويجيب عنها بـ handlers مثل http.get و HttpResponse.json، فيعمل كود العميل الحقيقي. ملف الـ setup يشغّل الخادم ويعيد ضبطه بعد كل اختبار، و server.use يضيف استجابة خاصة لاختبار واحد مثل خطأ 500. في MSW 3 الخيار اسمه onUnhandledFrame.
الاختبار الجيد يتبع هدف المستخدم، وينتظر الشبكة بـ findBy، ويختبر حالات الفشل، ويتحقق من الشيء الصحيح وليس أي شيء. اختبارات end-to-end بـ Playwright للتدفقات الحرجة فقط.
:::

```slide
type: diagram
title: What an integration test uses
steps:
  - caption: "The **real** app: components, store, router, API client."
    nodes:
      - { id: t, label: "Test: user.click(…)", x: 0.4, y: 1.4, w: 3.0, h: 0.9, style: teal }
      - { id: ui, label: "Components + Redux + Router", x: 4.0, y: 1.4, w: 4.2, h: 0.9, style: accent }
      - { id: api, label: "client.ts: fetch()", x: 8.8, y: 1.4, w: 3.0, h: 0.9, style: accent }
    edges:
      - [t, ui]
      - [ui, api]
  - caption: "Only the **network** is fake: MSW answers the requests."
    nodes:
      - { id: api2, label: "fetch(\"/api/products\")", x: 0.8, y: 1.4, w: 3.6, h: 0.9, style: accent }
      - { id: msw, label: "MSW handler", x: 5.2, y: 1.4, w: 2.8, h: 0.9, style: teal }
      - { id: res, label: "HttpResponse.json(PRODUCTS)", x: 8.6, y: 1.4, w: 3.4, h: 0.9, style: mist }
    edges:
      - [api2, msw]
      - [msw, res]
notes: |
  Compare with the CouponForm unit test, where the whole client module was mocked: here the real URL, headers and
  error handling all run.
```

```slide
type: code
title: Integration tests with MSW
lang: tsx
file: examples/04-integration/shop.test.tsx
steps:
  - caption: "**Handlers**: the pretend server."
    code: |
      export const handlers = [
        http.get("*/api/products", async () => {
          await delay(20);
          return HttpResponse.json(PRODUCTS);
        }),
      ];
      export const server = setupServer(...handlers);
  - caption: "A **custom render** with the real store and a memory router."
    code: |
      export function renderApp(path = "/") {
        const store = makeStore();
        const user = userEvent.setup();
        const view = render(
          <Provider store={store}>
            <MemoryRouter initialEntries={[path]}><AppRoutes /></MemoryRouter>
          </Provider>,
        );
        return { store, user, ...view };
      }
  - caption: "A **user flow**: wait for the API, act, check across pages."
    code: |
      const { user } = renderApp();
      const lamp = await screen.findByRole("article", { name: "Arc LED desk lamp" });
      await user.click(within(lamp).getByRole("button", { name: "Add to cart" }));
      await user.click(screen.getByRole("link", { name: "Cart (1)" }));
      expect(screen.getByRole("heading", { name: "Your cart" })).toBeInTheDocument();
  - caption: "**server.use()** for one test: the server is down."
    code: |
      server.use(http.get("*/api/products", () => HttpResponse.json(null, { status: 500 }), { once: true }));
      const { user } = renderApp();
      expect(await screen.findByRole("alert")).toHaveTextContent("We couldn't load the products.");
      await user.click(screen.getByRole("button", { name: "Try again" }));
notes: |
  Run the integration tests, then break the header's selector (count lines instead of quantities): the Cart (2) link
  disappears and the test fails with the DOM printed.
```

@only jest
```slide
type: lab
label: Task
title: "Task 03: integration tests"
goal: Test whole flows through the real app.
tasks:
  - "Open `code/jest/tasks/03-integration/app.test.tsx`"
  - "Search (any case) and the no-results message"
  - "Add the same product twice: the quantities add up"
  - "Remove a line: the header and the RIGHT line"
  - "The products fail to load (server.use)"
starter: code/jest/tasks/03-integration/
done:
  - "Your tests pass and all 5 mutants are caught"
notes: |
  Two mutants catch weak assertions: searching with the exact case ("USB") and only counting the lines left after a
  remove. Solution in solutions/03-integration/.
```
@end
@only vitest
```slide
type: lab
label: Task
title: "Task 03: integration tests"
goal: Test whole flows through the real app.
tasks:
  - "Open `code/vitest/tasks/03-integration/app.test.tsx`"
  - "Search (any case) and the no-results message"
  - "Add the same product twice: the quantities add up"
  - "Remove a line: the header and the RIGHT line"
  - "The products fail to load (server.use)"
starter: code/vitest/tasks/03-integration/
done:
  - "Your tests pass and all 5 mutants are caught"
notes: |
  Two mutants catch weak assertions: searching with the exact case ("USB") and only counting the lines left after a
  remove. Solution in solutions/03-integration/.
```
@end

::: task Task 03: Integration tests
In `tasks/03-integration/app.test.tsx`, use `renderApp()` to test four flows through the whole app: searching
(ignoring case, and the "No products match" message), adding the same product twice (the header and the cart page add
up the quantities), removing a line (the header updates and the right line is left), and the products failing to
load (with `server.use()`).
:::

::: solution
```tsx
it("searching filters the products (any case), and says when nothing matches", async () => {
  const { user } = renderApp();
  const search = await screen.findByRole("searchbox", { name: "Search products" });
  await user.type(search, "usb");
  await waitFor(() => expect(articles()).toEqual(["7-in-1 USB-C hub"]));
  await user.clear(search);
  await user.type(search, "Sofa");
  expect(await screen.findByText("No products match “Sofa”.")).toBeInTheDocument();
});

it("adding the same product twice adds up the quantities", async () => {
  const { user } = renderApp();
  const hub = await screen.findByRole("article", { name: "7-in-1 USB-C hub" });
  await user.click(within(hub).getByRole("button", { name: "Add to cart" }));
  await user.click(within(hub).getByRole("button", { name: /Increase/ }));
  await user.click(within(hub).getByRole("button", { name: "Add to cart" }));
  await user.click(screen.getByRole("link", { name: "Cart (3)" }));
  const lines = within(screen.getByRole("list", { name: "Cart" })).getAllByRole("listitem");
  expect(lines).toHaveLength(1);
  expect(lines[0]).toHaveTextContent("7-in-1 USB-C hub × 3 · 2,700 EGP");
});

it("removing a line from the cart updates the header", async () => {
  // add the mouse and the lamp, open Cart (2), remove the mouse…
  expect(screen.getByRole("link", { name: "Cart (1)" })).toBeInTheDocument();
  expect(lines[0]).toHaveTextContent("Arc LED desk lamp"); // the right line is left
});

it("shows an error message when the products can't be loaded", async () => {
  server.use(http.get("*/api/products", () => HttpResponse.json({ message: "down" }, { status: 503 })));
  renderApp();
  expect(await screen.findByRole("alert")).toHaveTextContent("We couldn't load the products.");
});
```

`waitFor` is needed for the search because the list is already on the page: `findAllByRole("article")` would return
the six cards straight away, before the debounced search runs.
:::

## Jest vs Vitest

Both runners use the same API (`describe`, `it`, `expect`, mocks, fake timers, snapshots) and work with React Testing
Library, user-event, jest-dom and MSW. Moving between them is mostly changing imports and configuration.

| | Jest 30 | Vitest 5 |
|---|---|---|
| Made by | Meta, now the OpenJS Foundation (2014) | The Vite team (2021) |
| Mock and timer API | `jest.fn()`, `jest.mock()`, `jest.mocked()`, `jest.useFakeTimers()` | `vi.fn()`, `vi.mock()`, `vi.mocked()`, `vi.useFakeTimers()` |
| Globals | `describe`, `expect`… are global; or import them from `@jest/globals` | Imported from `"vitest"` (or `globals: true` in the config) |
| Configuration | `jest.config.js`, plus a transformer for TypeScript and JSX (Babel, ts-jest or @swc/jest) | The `test` section of `vite.config.ts`: the app's own Vite pipeline |
| TypeScript, JSX, ESM | Compiled to CommonJS by the transformer; ESM-only packages need `transformIgnorePatterns`, and `import.meta` needs help | Native: TypeScript, JSX and ESM work as in the app |
| DOM environment | `jest-environment-jsdom` (`jest-fixed-jsdom` adds the `fetch` globals) | `environment: "jsdom"` or `"happy-dom"`; a real-browser mode too |
| jest-dom setup | `@testing-library/jest-dom/jest-globals` | `@testing-library/jest-dom/vitest` |
| Speed | Good; slower start-up for TypeScript projects | Fast start and watch mode, reusing Vite's transforms |
| Coverage | Built in (Istanbul or V8) | `@vitest/coverage-v8` or `-istanbul` |
| Snapshot names | `"suite test 1"` | `"suite > test 1"` |
| Ecosystem | The largest; React Native (Expo) uses Jest by default | The default for Vite projects; growing fast |

**Choose Vitest** for a Vite project, which most new React single-page apps are: no second build pipeline, ESM and
TypeScript just work. **Choose Jest** when the project already uses it, for React Native (Session 11), or when a tool
you depend on only supports Jest. This session's two `code/` folders are the same app and the same tests; compare
`jest/jest.config.js` and `jest/babel.config.json` with `vitest/vite.config.ts` to see the whole difference.

::: ar
Jest و Vitest لهما نفس الواجهة تقريباً ويعملان مع React Testing Library و user-event و jest-dom و MSW. الفرق الأساسي: Jest يحتاج محوّلاً مثل Babel لتحويل TypeScript و JSX إلى CommonJS، والحزم التي تدعم ESM فقط تحتاج إعداداً إضافياً، بينما Vitest يستخدم نفس خط Vite فيعمل TypeScript و ESM مباشرة ويبدأ أسرع. نختار Vitest لمشاريع Vite، و Jest للمشاريع التي تستخدمه أصلاً أو لـ React Native.
:::

```slide
type: compare
title: Jest or Vitest?
left:
  label: "Jest 30"
  color: accent
  title: Jest
  items:
    - "jest.fn(), jest.mock(); globals"
    - "Babel or ts-jest; ESM needs config"
    - "React Native; existing projects"
right:
  label: "Vitest 5"
  color: teal
  title: Vitest
  items:
    - "vi.fn(), vi.mock(); import from vitest"
    - "Uses Vite: TS, JSX, ESM just work"
    - "The default for Vite apps"
notes: |
  Open both config folders side by side. Everything else in the two projects is identical.
```

## Homework Five

Homework five tests ShopLite's **checkout form** (`src/components/CheckoutForm.tsx`) in
`assignments/homework-five/CheckoutForm.test.tsx`, with the network answered by MSW: the validation errors (and that
nothing is sent), mobile numbers with a wrong prefix, the order sent with the phone's spaces removed, the disabled
button while placing, the order number and `onPlaced`, and the server's error message. `npm run task
assignments/homework-five` checks the tests against six mutants.

Rubric (10 points): all tests pass and every mutant is caught (6); queries by role and label, `findBy`/`waitFor`
instead of fixed delays, and no implementation details (2); each test checks one behaviour and reads like a sentence,
with `server.use()` for the special cases (2).

::: mistakes
- Testing implementation details: state values, internal function names, CSS classes.
- `getBy…` to check that something is absent (it throws first): use `queryBy…`.
- Forgetting `await` on user-event calls or `findBy…`, so the test finishes before the page updates.
- `waitFor` with side effects inside, or with several unrelated assertions.
- Fixed delays (`setTimeout`, `sleep`) instead of `findBy` and `waitFor`; real timers for debounces.
- Not restoring real timers or resetting mocks, so one test changes the next.
- Sharing one store (or module-level state) between tests.
- `data-testid` everywhere instead of roles and labels.
- Mocking so much that the test checks the mocks, not the app.
- Assertions that are too weak ("one line is left") or missing (`expect` never called).
- Huge snapshots updated with `-u` without reading them.
- `it.only` committed by accident, so the rest of the suite silently stops running.
- Chasing a coverage number instead of asking which bugs the tests would catch.
:::

::: discussion
1. Which ShopLite features deserve unit tests, which integration tests, and which an end-to-end test?
2. A test breaks every time a designer renames a CSS class. What does that tell you about the test?
3. When is mocking a module better than MSW, and when is MSW better?
4. Your project has 95% coverage but bugs still reach production. How can that be?
5. A mutant survives. Is the fix always a new test? When might the mutant be harmless?
6. Your team starts a new Vite + React project. Jest or Vitest? What would change your answer?
:::

::: quiz
1. Name three benefits of automated tests.
2. What do unit, integration and end-to-end tests each check?
3. What does the testing trophy suggest about where to spend effort?
4. Why test behaviour instead of implementation details? Give an example of each.
5. What are the three steps of a test?
6. What does jsdom provide, and why do component tests need it?
7. What is the difference between `toBe` and `toEqual`?
8. What does `it.each` do?
9. What is the difference between `getBy`, `queryBy` and `findBy`?
10. Which query should you try first, and why?
11. Why is user-event preferred to `fireEvent`?
12. What does a mock function record, and how do you check it?
13. What does mocking the module `../../src/api/client.ts` do?
14. Why keep `ApiError` out of the mocked module?
15. How do you test a "loading" state that only lasts until a promise resolves?
16. Why use fake timers, and why wrap `advanceTimersByTime` in `act()`?
17. What are snapshot tests good and bad at?
18. What does coverage tell you, and what doesn't it?
19. What is a mutant, and what does it mean when one survives?
20. What does MSW do, and why is it a better fit for integration tests than mocking the client module?
21. What does `server.use()` do, and why are handlers reset after each test?
22. Name two differences between Jest and Vitest.
:::

::: answers
1. Any three: confidence to change code, fewer bugs reaching users, living documentation, better design.
2. Unit: one function or component alone; integration: several pieces together (components, store, router, API client); end-to-end: the real app in a real browser against a real server.
3. A base of static checks, some unit tests, most tests at the integration level, and a few end-to-end tests.
4. Behaviour tests survive refactoring and match what users experience; implementation: "the qty state is 2"; behaviour: "the quantity shows 2".
5. Arrange, act, assert.
6. A browser-like DOM in Node, so components can render and be queried without a real browser.
7. `toBe` checks the same value with `Object.is` (same object for objects); `toEqual` compares the structure recursively.
8. Runs the same test once for every row of a table of inputs and expected outputs.
9. `getBy` throws when nothing matches; `queryBy` returns `null`, for checking absence; `findBy` returns a promise that waits for the element to appear.
10. `getByRole` with a name: it finds elements the way assistive technology does, so it also checks accessibility.
11. It simulates the whole interaction (focus, keydown, input, keyup, click) like a real user, not a single event.
12. Every call with its arguments (and results); check with `toHaveBeenCalledWith`, `toHaveBeenCalledTimes` or `.mock.calls`.
13. Replaces every export of that module with a mock function, for every file that imports it in that test file.
14. Mocking the module would replace the class too, so `instanceof ApiError` and `error.status` would stop working.
15. Make the mock return a promise you resolve yourself, check the pending UI, then resolve it and check the result.
16. To control time instead of waiting for it (fast, exact tests); moving time runs timers that update state, and `act` makes React apply those updates before the assertions.
17. Quick to write for small, stable output; bad at saying what's correct, and large snapshots get updated without being read.
18. Which lines and branches ran; not whether the tests check that they behave correctly.
19. A copy of the code with one small planted bug; if it survives, no test checks that behaviour.
20. It intercepts network requests and answers them with handlers, so the real client code (URLs, headers, parsing, errors) runs too.
21. Adds handlers for the current test (such as a 500 error); resetting keeps each test independent of the others.
22. Any two: `jest.*` vs `vi.*`; Jest's globals vs imports from `vitest`; Jest needs a transformer and ESM configuration while Vitest uses Vite's pipeline; configuration files; snapshot naming; React Native uses Jest.
:::

```slide
type: quiz
question: "You want to check that \"Sold out\" is NOT on the page. Which query?"
options:
  - "getByText"
  - "queryByText"
  - "findByText"
  - "getAllByText"
answer: 1
explain: "getBy throws before the assertion runs; queryBy returns null, so .not.toBeInTheDocument() can pass."
```

```slide
type: quiz
question: "Your tests pass on cart.m2.ts (free shipping at > 1,000). What's missing?"
options:
  - "A snapshot"
  - "A test of shippingFor(1000)"
  - "Higher coverage"
  - "Nothing: the mutant is harmless"
answer: 1
explain: "The bug is at the boundary. A test of exactly 1,000 EGP catches it."
```

```slide
type: quiz
question: "An integration test needs the products request to fail once. How?"
options:
  - "Edit handlers.ts"
  - "server.use(http.get(…, () => HttpResponse.json(null, { status: 500 })))"
  - "Mock fetch with a global function"
  - "Unplug the network"
answer: 1
explain: "server.use adds a handler for this test only; the setup file resets handlers afterwards."
```

@only jest
```slide
type: quiz
question: "Which call makes every export of the API client a mock in Jest?"
options:
  - "jest.fn(client)"
  - "jest.mock(\"../../src/api/client.ts\")"
  - "jest.spyOn(window, \"fetch\")"
  - "server.use(client)"
answer: 1
explain: "jest.mock replaces the module (hoisted above the imports); jest.mocked gives it a mock's type."
```
@end
@only vitest
```slide
type: quiz
question: "Which call makes every export of the API client a mock in Vitest?"
options:
  - "vi.fn(client)"
  - "vi.mock(\"../../src/api/client.ts\")"
  - "vi.spyOn(window, \"fetch\")"
  - "server.use(client)"
answer: 1
explain: "vi.mock replaces the module (hoisted above the imports); vi.mocked gives it a mock's type."
```
@end

```slide
type: recap
items:
  - "Test behaviour, not implementation; mostly integration tests"
  - "describe, it, expect; matchers; hooks to reset"
  - "Query by role and label; getBy, queryBy, findBy; user-event"
  - "Mocks for callbacks and modules; fake timers; await findBy"
  - "Integration: the real app, MSW for the network"
  - "Judge tests by the bugs they catch: mutants"
notes: |
  Next session: React hooks in depth, from useState and useEffect to custom hooks, and how to test them.
```
