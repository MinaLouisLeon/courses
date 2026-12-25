---
track: React Track
course: TypeScript
courseShort: TS
courseNo: "06"
session: 1
title: Introduction to TypeScript
subtitle: Types that catch bugs before the code runs
glyph: "TS"
version: "1.0"
objectives:
  - Explain what TypeScript is, what it adds to JavaScript, and what happens to the types when the code runs
  - Describe the benefits and costs of TypeScript, and why most React projects use it
  - Set up TypeScript with npm and a tsconfig.json, run .ts files with Node.js, and create a Vite + React + TypeScript project
  - Annotate variables, functions, arrays, tuples and objects, and know when inference is enough
  - Model data with type aliases, optional and readonly properties, unions and literal types
  - Narrow unions safely, and choose between any, unknown, assertions and satisfies
prerequisites:
  - "The JavaScript Fundamentals course (Course 5)"
  - "Node.js 22.18 or newer (Node.js 26 LTS recommended) and VS Code"
materials:
  - "`slides.pptx`: presentation deck"
  - "`code/examples/`: why TypeScript, basic types, unions and narrowing, any vs unknown, inference, a typed receipt, a Vite + React + TS project, legacy enums"
  - "`code/tasks/` and `code/solutions/`: add the types, find the bugs, unions and narrowing (checked by tsc and node --test)"
  - "`code/assignments/homework-one/`: typed ShopLite models"
outline:
  - Overview of TypeScript
  - Setting Up TypeScript Environment
  - Basic Syntax and Types
flow:
  - "What TypeScript is, and the same bug in JavaScript and TypeScript"
  - "Benefits, costs, and TypeScript 6 and 7"
  - "Setup: npm, tsc, tsconfig.json, running .ts in Node.js"
  - "A Vite + React + TypeScript project"
  - "Basic types: primitives, inference, arrays, tuples, objects, aliases"
  - "Task: add the types"
  - "Unions, literal types and narrowing"
  - "Task: find the bugs"
  - "any, unknown, assertions, satisfies; task: unions; quiz and homework one"
titleNotes: |
  Start with a question from the JavaScript course: how many bugs did students find only after running their code?
  A misspelt property, "650" + 60, a find() that returned undefined. TypeScript's job is to report all of those in the
  editor, before anything runs. Show examples/01-why-typescript side by side: why.js runs and prints 135060, why.ts
  underlines the same mistakes in red.
agendaNotes: |
  Three parts: what TypeScript is and why teams use it, setting it up (plain Node.js and Vite + React), and the core
  of the type system. Every task is marked by tsc itself, plus unit tests.
---

# Introduction to TypeScript

JavaScript lets you write anything and finds out at run time whether it made sense. TypeScript adds a layer of
**types** on top of JavaScript: you describe the shape of your data (a product has a numeric `price`, an order status
is one of five words), and the TypeScript compiler checks every line against those descriptions **before the code
runs**. Mistakes that used to show up as wrong totals or crashes in the browser show up as red underlines in the editor.

Almost every new React project, and most professional front-end teams, use TypeScript. React's own documentation, Vite,
Next.js and the Redux Toolkit all treat it as the default. This course teaches the language, then (Session 3) how it
fits into React.

::: tip
Keep VS Code open next to the slides. TypeScript is best learned by hovering: hover a variable to see its type, and read
the red underline's message before running anything. VS Code ships with TypeScript support built in.
:::

::: ar
الـ JavaScript تسمح بكتابة أي شيء وتكتشف الأخطاء وقت التشغيل فقط، أما TypeScript فتضيف أنواعاً (types) تصف شكل البيانات، والـ compiler يفحص كل سطر قبل التشغيل.
الأخطاء التي كانت تظهر كنتائج خاطئة أو crash في المتصفح تظهر الآن كخط أحمر في المحرر.
أغلب مشاريع React الجديدة والفرق المحترفة تستخدم TypeScript، و Vite و Next.js و Redux Toolkit تعتبرها الاختيار الافتراضي.
علّم الطلاب أن يمرروا الماوس فوق المتغيرات لرؤية أنواعها، وأن يقرؤوا رسالة الخطأ قبل التشغيل.
:::

```slide
type: section
title: Overview of TypeScript
subtitle: JavaScript with a type checker
```

## Overview of TypeScript

### What TypeScript is

TypeScript is **JavaScript plus type annotations**, made by Microsoft and open source since 2012.

- Every JavaScript program is (almost) a valid TypeScript program: TypeScript is a **superset**.
- You add types with a colon: `let price: number = 650;` and `function deliveryFee(subtotal: number): number`.
- A **type checker** (the TypeScript compiler, `tsc`, or your editor using it in the background) reads the code and
  reports places where values don't match their types.
- The types are then **removed**. What runs in the browser or in Node.js is plain JavaScript: there are no types at run
  time, no extra speed and no extra checks.

```ts
// TypeScript
function lineTotal(price: number, qty: number): number {
  return price * qty;
}

// What actually runs: the same code with the types erased
function lineTotal(price, qty) {
  return price * qty;
}
```

That last point matters: **TypeScript checks your code, not your data**. If a server sends `"650"` where your type
says `number`, nothing stops it at run time. Session 4 covers checking outside data.

```slide
type: statement
text: "TypeScript checks your code, not your data."
sub: "The types are gone when the program runs. Values from outside still need checking."
notes: |
  Come back to this sentence in Session 4 when validating products.json.
```

```slide
type: diagram
title: What happens to the types
steps:
  - caption: "You write **TypeScript**: JavaScript with type annotations."
    nodes:
      - { id: ts, label: "cart.ts · price: number", x: 0, y: 1.8, w: 3.4, h: 1.0, style: accent }
    edges: []
  - caption: "The **type checker** reports mismatches, in the editor and in tsc."
    nodes:
      - { id: ts, label: "cart.ts · price: number", x: 0, y: 1.8, w: 3.4, h: 1.0, style: accent }
      - { id: tc, label: "type checker (tsc)", x: 4.5, y: 1.8, w: 3.2, h: 1.0, style: teal }
      - { id: err, label: "errors in the editor", x: 4.5, y: 3.5, w: 3.2, h: 0.9, style: mist }
    edges:
      - [ts, tc]
      - [tc, err]
  - caption: "The types are **erased**. Plain JavaScript runs: no types at run time."
    nodes:
      - { id: ts, label: "cart.ts · price: number", x: 0, y: 1.8, w: 3.4, h: 1.0, style: accent }
      - { id: tc, label: "type checker (tsc)", x: 4.5, y: 1.8, w: 3.2, h: 1.0, style: teal }
      - { id: err, label: "errors in the editor", x: 4.5, y: 3.5, w: 3.2, h: 0.9, style: mist }
      - { id: js, label: "cart.js · runs anywhere", x: 8.8, y: 1.8, w: 3.4, h: 1.0, style: mist }
    edges:
      - [ts, tc]
      - [tc, err]
      - [tc, js]
notes: |
  Stress the last step: types are a development tool. A wrong type annotation doesn't make the program slower or
  crash; it just means the checker trusted something false.
```

### The same bug, twice


```js
// cart.js: runs, and prints the wrong total without complaining
const delivery = "60";                     // read from a form field
console.log(subtotal(cart) + delivery);    // "135060"
line.name.toUppercase();                   // crashes at run time: not a function
```

```ts
// cart.ts: the type checker stops both before anything runs
const delivery: number = "60";             // Error: Type 'string' is not assignable to type 'number'.
line.name.toUppercase();                   // Error: Property 'toUppercase' does not exist on type 'string'.
                                           //        Did you mean 'toUpperCase'?
```

```slide
type: compare
title: The same cart in JavaScript and TypeScript
left:
  label: JavaScript
  color: danger
  title: why.js
  items:
    - "Runs and prints **135060** for the total"
    - "A typo in a method name **crashes** at run time"
    - "You find out when a customer does"
right:
  label: TypeScript
  color: teal
  title: why.ts
  items:
    - "\"650\" for a price: **red underline** at once"
    - "Typo: \"Did you mean toUpperCase?\""
    - "You find out while typing"
notes: |
  Run node examples/01-why-typescript/why.js, then open why.ts in VS Code. Delete one @ts-expect-error comment and show
  the real error message.
```

### Benefits

- **Bugs caught early**: misspelt properties, missing arguments, `undefined` values, wrong types, unhandled cases.
- **Editor help**: autocomplete that knows every property, inline documentation, "go to definition", and safe
  automatic renaming across the whole project.
- **Confident refactoring**: change a type, and the checker lists every place that needs updating.
- **Living documentation**: `function checkout(order: Order): Receipt` says what it needs and returns, and can't go out
  of date like a comment.
- **Team scale**: in a big codebase, nobody remembers every object's shape. The types do.
- **Hiring**: TypeScript is expected for most React jobs.

### Costs

- Something to learn, and some extra typing (inference keeps this small).
- A build or check step: `tsc`, or a bundler that strips the types.
- Types can lie: an `any` or a wrong assertion (`as`) switches checking off, and outside data is never checked
  automatically.
- Complex types (generics, conditional types) can be hard to read. Keep them simple.

```slide
type: cards
title: Why teams choose TypeScript
cards:
  - title: Early bugs
    text: "Typos, wrong types and undefined values, found in the editor."
    icon: "!"
    color: danger
  - title: Autocomplete
    text: "The editor knows every property and parameter."
    icon: "⇥"
  - title: Refactoring
    text: "Rename or change a type: every affected line is listed."
    icon: "↻"
    color: teal
  - title: Documentation
    text: "Signatures say what a function needs and returns."
    icon: "≡"
notes: |
  Ask students which of the JavaScript course's homework bugs each card would have caught.
```

### Where TypeScript is today

- **TypeScript 7.0** (July 2026) is a rewrite of the compiler in the Go language. It checks the same code with the same
  rules, typically **8–12 times faster**, and it is what `npm install typescript` installs.
- **TypeScript 6.0** (March 2026) was the bridge release. It changed the defaults to match modern projects: **`strict`
  mode is on by default**, the default target is the current ECMAScript version, and old options (ES5 output, `baseUrl`,
  AMD modules) are deprecated. TypeScript 7 removed them.
- **Node.js runs `.ts` files directly** since Node 22.18 and Node 23.6, by stripping the types ("type stripping").
- The **Vite** React template, **Next.js** and **Expo** create TypeScript projects by default.


```slide
type: bullets
title: TypeScript in November 2026
items:
  - "**TypeScript 7** (July 2026): the compiler rewritten in Go, 8–12× faster"
  - "**TypeScript 6** (March 2026): **strict** on by default, old options deprecated"
  - "**Node.js** runs .ts files directly (22.18+, 26 LTS)"
  - "**Vite**, Next.js and Expo start TypeScript projects by default"
visual:
  callout: "TypeScript 7.0"
notes: |
  Same language, same rules: TypeScript 7 is a performance release. Anything taught here works in 6 and 7.
```

### TypeScript and JavaScript proposals

Some features TypeScript added long ago (classes, modules, optional chaining) came before JavaScript had them; they
are now plain JavaScript. A JavaScript proposal, "type annotations", would let browsers ignore TypeScript-style types
natively one day; it is still at an early stage. Today, types are always removed before the code runs.

::: ar
TypeScript هي JavaScript مع type annotations، وكل كود JavaScript تقريباً هو كود TypeScript صالح.
الـ type checker (أي tsc أو المحرر) يفحص الكود ويبلغ عن الأخطاء، ثم تُحذف الأنواع ويشتغل JavaScript عادي، فلا توجد types وقت التشغيل.
لذلك TypeScript تفحص الكود وليس البيانات: لو السيرفر أرسل "650" بدل رقم فلن يمنعه شيء وقت التشغيل.
الفوائد: اكتشاف الأخطاء مبكراً، و autocomplete، و refactoring آمن، وتوثيق لا يقدم. والتكلفة: التعلم وخطوة الفحص، و any أو as تلغي الفحص.
TypeScript 7 (يوليو 2026) مكتوبة بلغة Go وأسرع من 8 إلى 12 مرة، و TypeScript 6 جعلت strict هو الافتراضي، و Node.js تشغّل ملفات ts مباشرة.
:::

```slide
type: section
title: Setting Up TypeScript
subtitle: npm, tsc, tsconfig.json, Node.js and Vite
```

## Setting Up TypeScript Environment

### Install TypeScript in the project

Install TypeScript as a **development dependency** of each project, not globally. Every teammate (and the CI server)
then uses the same version:

```bash
npm init -y
npm install --save-dev typescript @types/node
npx tsc --version        # Version 7.0.2
```

- `typescript` gives you `tsc`, the compiler and checker.
- `@types/node` holds the types for Node.js's own APIs (`node:fs`, `process`, `node:test`). Many libraries ship their own
  types; others have a community package called `@types/<library>` (React's are `@types/react`).
- VS Code already includes TypeScript for the editor. To use the project's version, open a `.ts` file and choose
  **TypeScript: Select TypeScript Version → Use Workspace Version** from the command palette.

### `tsconfig.json`

`tsc` reads its settings from `tsconfig.json` in the project folder. `npx tsc --init` writes one with comments. The
settings you need to know first:

| Option | Meaning |
|---|---|
| `target` | Which JavaScript version to output (`es2023`) |
| `lib` | Which built-in APIs exist (`ES2023`, and `DOM` for the browser) |
| `module`, `moduleResolution` | How `import` works: `nodenext` for Node.js, `esnext` + `bundler` for Vite |
| `strict` | Turns on all the strict checks (`null` checks, no implicit `any`, …). **On by default** since TypeScript 6 |
| `noEmit` | Only check; don't write `.js` files (when Node.js or Vite runs the code) |
| `outDir`, `rootDir` | Where compiled `.js` files go, and where the sources are |
| `types` | Which `@types` packages to load (`["node"]`; since TypeScript 6, none are loaded unless listed) |
| `include`, `exclude` | Which files belong to the project |
| `erasableSyntaxOnly` | Only allow syntax that can be stripped (no enums or namespaces): needed for Node.js type stripping |
| `verbatimModuleSyntax` | Imports of types must say `import type` |

```slide
type: code
title: A tsconfig.json for Node.js
lang: json
file: tsconfig.json
steps:
  - caption: "**target** and **module**: which JavaScript to produce, how imports work."
    code: |
      {
        "compilerOptions": {
          "target": "es2023",
          "module": "nodenext"
        }
      }
  - caption: "**strict** (the default now) and **types** for Node.js's APIs."
    highlight: "5-6"
    code: |
      {
        "compilerOptions": {
          "target": "es2023",
          "module": "nodenext",
          "strict": true,
          "types": ["node"]
        }
      }
  - caption: "Node.js runs the .ts files, so tsc only **checks**: noEmit, erasable syntax only."
    highlight: "7-9"
    code: |
      {
        "compilerOptions": {
          "target": "es2023",
          "module": "nodenext",
          "strict": true,
          "types": ["node"],
          "noEmit": true,
          "allowImportingTsExtensions": true,
          "erasableSyntaxOnly": true
        }
      }
notes: |
  Open code/tsconfig.base.json: it's exactly this, and every task's tsconfig.json extends it. Point out that tsconfig
  allows comments, unlike normal JSON.
```

### Two ways to run TypeScript

**1. Let Node.js strip the types** (Node 22.18+): fast and simple, for scripts, tools, tests and servers.

```bash
node cart.ts              # runs directly: the types are replaced with spaces, then the JavaScript runs
npx tsc --noEmit          # type-check separately (Node.js does NOT check types)
```

Imports use the real file name: `import { formatEGP } from "./money.ts";`.

**2. Compile with `tsc`** into `.js` files, for code that must run where TypeScript can't (an older runtime, a library you
publish, a static site like ShopLite in milestone 4):

```bash
npx tsc                   # reads tsconfig.json, writes .js files to outDir
node dist/cart.js
```

In both cases, **running is not checking**. Node.js and Vite remove the types without looking at them, so always run
`tsc` (or let the editor show errors) as well: in a `check` script, before every commit, and in the build.

```slide
type: compare
title: Running vs checking
left:
  label: Runs
  color: accent
  title: node cart.ts · vite dev
  items:
    - "**Removes** the types and runs the code"
    - "Very fast, no build folder"
    - "Ignores type errors completely"
right:
  label: Checks
  color: teal
  title: tsc --noEmit · tsc -b
  items:
    - "**Checks** every file against its types"
    - "Fails if there's any error"
    - "Run it in the editor, before commits, in builds"
notes: |
  Demo: put a type error in examples/02-basic-types/types.ts, run node on it (it works), then npx tsc -p examples
  (it fails). This is the most common misunderstanding in the first week.
```


```slide
type: code
title: Install, run, check
lang: bash
file: terminal
steps:
  - caption: "Install TypeScript and Node.js's types **in the project**."
    code: |
      npm install --save-dev typescript @types/node
      npx tsc --version          # Version 7.0.2
  - caption: "**Run**: Node.js strips the types."
    highlight: "4"
    code: |
      npm install --save-dev typescript @types/node
      npx tsc --version          # Version 7.0.2

      node cart.ts
  - caption: "**Check**: tsc reads tsconfig.json and reports errors."
    highlight: "5"
    code: |
      npm install --save-dev typescript @types/node
      npx tsc --version          # Version 7.0.2

      node cart.ts
      npx tsc --noEmit           # no output = no errors
notes: |
  In the course code, npm install once in code/, then npm test in each task: it runs tsc first, then node --test.
```

```slide
type: compare
title: Running TypeScript, then and now
left:
  label: Before
  color: danger
  title: tsc && node dist/ · ts-node
  items:
    - "Compile to a dist folder first"
    - "Or ts-node: slow, tricky with modules"
    - "An extra tool for every script"
right:
  label: Now
  color: teal
  title: node cart.ts
  items:
    - "Node.js strips the types itself"
    - "No flag, no package (22.18+)"
    - "Type-check separately with tsc"
notes: |
  The Deprecated → Modern box in the guide. Node can't strip enums, namespaces or decorators: those still need tsc or tsx.
```

::: deprecated Compile-then-run and `ts-node` → Node.js type stripping
#### What it is
To run a TypeScript file, you used to compile it first, or use a helper such as `ts-node`, which compiled each file in
memory as Node.js loaded it:

```bash
npx tsc && node dist/cart.js
npx ts-node cart.ts
```

#### Why it's deprecated
Compiling first means a build folder and an extra step for every small script. `ts-node` type-checked as it ran, which
was slow, and it needed careful configuration for ES modules. Both feel heavy next to running a `.js` file.

#### What replaced it
Node.js itself: since Node 22.18 and 23.6, `node cart.ts` strips the types and runs the file, with no flag and no
package. Type checking is a separate, explicit step (`tsc --noEmit`, usually in an npm script). For syntax Node.js can't
strip (enums, namespaces, decorators), tools like `tsx` still help, or you compile with `tsc`.

```bash
node cart.ts
npx tsc --noEmit
```

#### When you'll still see it
In older projects, tutorials and Stack Overflow answers, in projects on Node.js 20 or earlier, and wherever code uses
TypeScript-only syntax. Compiling with `tsc` is still the right choice when you need `.js` output.
:::

### A Vite + React + TypeScript project

For React, use **Vite** with the `react-ts` template. It's what the React course uses:

```bash
npm create vite@latest shoplite-react -- --template react-ts
cd shoplite-react
npm install
npm run dev               # development server with instant reloads
npm run build             # tsc -b (type check), then vite build
```

The project it creates (November 2026: Vite 8, React 19, TypeScript 7):

| File | Purpose |
|---|---|
| `src/main.tsx`, `src/App.tsx` | Components. `.tsx` is TypeScript with JSX |
| `tsconfig.json` | Points to the two configs below (project references) |
| `tsconfig.app.json` | Settings for `src/`: `lib` includes `DOM`, `jsx: react-jsx`, `moduleResolution: bundler`, `noEmit` |
| `tsconfig.node.json` | Settings for `vite.config.ts`, which runs in Node.js |
| `.oxlintrc.json` | The linter (oxlint, with React and TypeScript rules) |

Vite **doesn't type-check** while you develop (it strips the types, like Node.js). Errors appear in VS Code, and
`npm run build` refuses to build while there are any.


```slide
type: bullets
title: A Vite + React + TypeScript project
items:
  - "`npm create vite@latest shop -- --template react-ts`"
  - "**.tsx** files: TypeScript with JSX"
  - "**tsconfig.app.json** for src/, **tsconfig.node.json** for vite.config.ts"
  - "`npm run dev`: strips types, no checking"
  - "`npm run build`: **tsc -b** first, then the bundle"
visual:
  code: |
    shop/
      src/main.tsx
      src/App.tsx
      tsconfig.json
      tsconfig.app.json
      tsconfig.node.json
      vite.config.ts
  lang: text
  file: project
notes: |
  Open examples/07-vite-react-ts and walk through each file. The React course starts from this template.
```

```slide
type: code
title: A typed React component
lang: tsx
file: ProductCard.tsx
steps:
  - caption: "A type for the **props** the component receives."
    code: |
      type ProductCardProps = {
        product: Product;
        onAdd: (id: string) => void;
      };
  - caption: "Destructure the props with their type. The editor now knows **product.price**."
    highlight: "6-8"
    code: |
      type ProductCardProps = {
        product: Product;
        onAdd: (id: string) => void;
      };

      export function ProductCard({ product, onAdd }: ProductCardProps) {
        return <button onClick={() => onAdd(product.id)}>{product.name}</button>;
      }
  - caption: "Using it wrong is an **error**: a missing prop, or the wrong type."
    highlight: "10-11"
    code: |
      type ProductCardProps = {
        product: Product;
        onAdd: (id: string) => void;
      };

      export function ProductCard({ product, onAdd }: ProductCardProps) {
        return <button onClick={() => onAdd(product.id)}>{product.name}</button>;
      }

      <ProductCard product={lamp} />
      // Error: Property 'onAdd' is missing
notes: |
  Run examples/07-vite-react-ts (npm install, npm run dev). Remove the onAdd prop in App.tsx and show the error in the
  editor while the dev server keeps working. Session 3 covers React typing properly.
```

::: ar
ثبّت TypeScript كـ devDependency في كل مشروع بـ npm install --save-dev typescript @types/node حتى يستخدم الفريق كله نفس النسخة.
ملف tsconfig.json فيه الإعدادات: target و module و strict (افتراضي الآن) و noEmit و types و erasableSyntaxOnly.
طريقتان للتشغيل: Node.js تشيل الأنواع وتشغّل الملف مباشرة بـ node cart.ts، أو tsc يترجم إلى ملفات js.
مهم جداً: التشغيل ليس فحصاً، Node و Vite لا يفحصان الأنواع، فشغّل tsc --noEmit دائماً.
لمشاريع React استخدم Vite بقالب react-ts، و npm run build يفحص الأنواع قبل البناء.
ts-node والترجمة قبل التشغيل أصبحت قديمة بعد دعم Node.js المباشر.
:::

```slide
type: section
title: Basic Syntax and Types
subtitle: Annotations, inference and the core types
```

## Basic Syntax and Types

### Annotations and inference

Write a type after a colon. Most of the time you don't have to, because TypeScript **infers** the type from the value:

```ts
const shopName: string = "ShopLite";   // annotated
let qty = 2;                           // inferred: number
qty = "two";                           // Error: Type 'string' is not assignable to type 'number'.
const currency = "EGP";                // inferred: the literal type "EGP" (a const never changes)
```

Annotate where TypeScript can't know, or where a clear contract helps:

- **Function parameters**: always (strict mode reports "implicitly has an 'any' type").
- **Return types** of exported functions: the function's contract, and clearer errors.
- **Empty arrays and values that start as `null`**: `const cart: string[] = [];`, `let selected: string | null = null;`.

Everywhere else, let inference work: hover to see what it decided.

### The primitive types

| Type | Values |
|---|---|
| `string` | Text: `"ShopLite"`, `` `Total: ${t}` `` |
| `number` | All numbers: `650`, `0.14`, `NaN` |
| `boolean` | `true`, `false` |
| `bigint` | Big integers: `9_007_199_254_740_993n` |
| `symbol` | Unique identifiers |
| `null`, `undefined` | "No value". Not allowed in other types unless you say so (strict mode) |

Use the lowercase names. `String`, `Number` and `Boolean` (capital letters) are the wrapper objects, almost never what you
mean.

```slide
type: code
title: Annotations and inference
lang: ts
file: types.ts
steps:
  - caption: "Annotate with **: type**."
    code: |
      const shopName: string = "ShopLite";
      const price: number = 650;
      const inStock: boolean = true;
  - caption: "Or let TypeScript **infer** it from the value. Same safety."
    highlight: "5-6"
    code: |
      const shopName: string = "ShopLite";
      const price: number = 650;
      const inStock: boolean = true;

      let qty = 2;          // number
      qty = "two";          // Error
  - caption: "Parameters always need types; return types are a good habit."
    highlight: "8-10"
    code: |
      const shopName: string = "ShopLite";
      const price: number = 650;
      const inStock: boolean = true;

      let qty = 2;          // number
      qty = "two";          // Error

      function lineTotal(price: number, qty: number): number {
        return price * qty;
      }
notes: |
  Hover each variable in examples/02-basic-types/types.ts. currency shows "EGP", not string: a first look at literal
  types.
```

### Arrays and tuples

```ts
const prices: number[] = [350, 1450, 900];
const names: Array<string> = ["Glide M2", "KX-80"];      // the same thing, generic spelling
const governorates: readonly string[] = ["Cairo", "Giza"]; // no push, pop or index assignment

const pair: [string, number] = ["lamp", 650];             // a tuple: fixed length, a type per position
const [id, cost] = pair;                                   // id: string, cost: number
```

React's `useState` returns a tuple: `[value, setValue]`.


```slide
type: bullets
title: Arrays and tuples
items:
  - "`number[]` or `Array<number>`: a list of one type"
  - "`readonly string[]`: no push, pop or index assignment"
  - "`[string, number]`: a tuple, fixed length and order"
  - "React's useState returns a tuple"
visual:
  code: |
    const prices: number[] =
      [350, 1450];
    const near: readonly string[] =
      ["Cairo"];
    const pair: [string, number] =
      ["lamp", 650];
  lang: ts
  file: types.ts
notes: |
  Try near.push("Giza") in the editor: Property 'push' does not exist on type 'readonly string[]'.
```

### Object types and type aliases

Describe an object's shape inline, or give the shape a name with `type`:

```ts
type Product = {
  readonly id: string;     // can't be changed after creation
  name: string;
  price: number;
  was: number | null;      // the old price, or null when not on sale
  tags?: string[];         // optional: may be missing (string[] | undefined)
};

const mouse: Product = { id: "mouse", name: "Glide M2 wireless mouse", price: 350, was: null };
mouse.price = 320;         // fine
mouse.id = "m2";           // Error: Cannot assign to 'id' because it is a read-only property.
const bad: Product = { id: "x", name: "X" };   // Error: properties 'price' and 'was' are missing
```

- An object literal with an **extra** property is an error too (`{ ..., colour: "black" }`): usually a typo.
- **Optional** (`?`) means "may be absent"; `number | null` means "always present, maybe empty". Choose the one that
  matches the data: ShopLite's JSON always has `was`, sometimes `null`.
- TypeScript compares types by **shape** (structural typing): any object with the right properties fits, whatever it was
  called. There's no need to say "this is a Product" when creating it.


```slide
type: code
title: Object types
lang: ts
file: types.ts
steps:
  - caption: "A **type alias** names the shape."
    code: |
      type Product = {
        id: string;
        name: string;
        price: number;
      };
  - caption: "**readonly**, a **union with null**, an **optional** property."
    highlight: "2,5-6"
    code: |
      type Product = {
        readonly id: string;
        name: string;
        price: number;
        was: number | null;
        tags?: string[];
      };
  - caption: "Missing or wrong properties are **errors**."
    highlight: "9-10"
    code: |
      type Product = {
        readonly id: string;
        name: string;
        price: number;
        was: number | null;
        tags?: string[];
      };

      const bad: Product = { id: "x", name: "X" };
      // Error: properties 'price' and 'was' are missing
notes: |
  Also show an extra property ({ ..., colour: "black" }): object literals with unknown properties are errors, which
  catches typos like "prcie".
```

```slide
type: cards
title: Describing objects
cards:
  - title: "type Product = {...}"
    text: "A name for a shape, reused everywhere."
    icon: "T"
  - title: "readonly id"
    text: "Can be read, never reassigned."
    icon: "ro"
    color: teal
  - title: "tags?: string[]"
    text: "Optional: the property may be missing."
    icon: "?"
  - title: "was: number | null"
    text: "Always there, sometimes empty."
    icon: "∅"
notes: |
  Structural typing surprises people from Java or C#: two types with the same properties are interchangeable.
```

### Functions

```ts
function deliveryFee(governorate: Governorate, subtotal: number): number {
  if (subtotal >= 1000) return 0;
  return NEAR.includes(governorate) ? 60 : 85;
}

const formatEGP = (amount: number): string => `${amount.toLocaleString("en-US")} EGP`;

function log(message: string): void {    // void: returns nothing useful
  console.log(message);
}
```

Calling a function with the wrong number or type of arguments is an error. Session 2 covers optional and default
parameters, function types and overloads.

::: ar
اكتب النوع بعد النقطتين، لكن غالباً TypeScript تستنتج النوع من القيمة (inference)، فاكتب الأنواع للـ parameters ولقيم الإرجاع وللـ arrays الفارغة فقط.
الأنواع الأساسية: string و number و boolean و bigint و symbol و null و undefined، بحروف صغيرة.
الـ arrays تُكتب number[] و readonly لمنع التعديل، والـ tuple طوله ثابت ولكل مكان نوع.
type Product يعطي اسماً لشكل الـ object، و readonly تمنع التعديل، و ? تعني خاصية اختيارية، و number | null تعني موجودة دائماً لكن قد تكون فارغة.
TypeScript تقارن الأنواع بالشكل (structural typing) وليس بالاسم.
:::

```slide
type: lab
label: Task
title: "Task: add the types"
goal: Make untyped code pass strict mode.
tasks:
  - "`cd code && npm install` once"
  - "Open `tasks/01-annotate/annotate.ts`"
  - "Type the constants: string, number, readonly Governorate[]"
  - "Type every parameter and return value"
  - "Write a Line type alias and use it"
  - "`npm test` until tsc and the tests pass"
starter: code/tasks/01-annotate/
done:
  - "No type errors, no any"
  - "types.check.ts compiles"
notes: |
  types.check.ts checks the exact types with Expect<Equal<...>> and @ts-expect-error lines, so annotating everything as
  any fails. Solution in code/solutions/01-annotate/.
```

::: task Task: Add the types
After `npm install` in the `code` folder, open `code/tasks/01-annotate/annotate.ts`. Strict mode reports every untyped
parameter. Add the types the comments describe (including a `readonly Governorate[]` and a `Line` type alias) without
changing what the functions do, and run `npm test` until there are no type errors and the tests pass.
:::

::: solution
```ts
export type Governorate = "Cairo" | "Alexandria" | "Giza" | "Gharbia" | "Aswan";

export const SHOP_NAME: string = "ShopLite";
export const FREE_FROM: number = 1000;
export const NEAR: readonly Governorate[] = ["Cairo", "Alexandria", "Giza"];

export function deliveryFee(governorate: Governorate, subtotal: number): number {
  if (subtotal >= FREE_FROM) return 0;
  return NEAR.includes(governorate) ? 60 : 85;
}

export const formatEGP = (amount: number): string => `${amount.toLocaleString("en-US")} EGP`;

export type Line = { name: string; price: number; qty: number };

export function subtotal(lines: Line[]): number {
  let sum = 0;
  for (const line of lines) sum += line.price * line.qty;
  return sum;
}

export function couponLabel(coupon: string | undefined): string {
  return coupon === undefined ? "No coupon" : `Coupon: ${coupon.toUpperCase()}`;
}
```
:::

### Union and literal types

A **union** (`A | B`) is a value that can be one of several types. A **literal type** is one exact value. Together they
describe a lot of real data precisely:

```ts
type OrderStatus = "pending" | "packed" | "shipped" | "delivered" | "cancelled";
type Price = number | string;          // 650, or "650 EGP" typed by an admin
let status: OrderStatus = "pending";
status = "lost";                       // Error: Type '"lost"' is not assignable to type 'OrderStatus'.
```

Autocomplete now suggests the five statuses, and a typo like `"canceled"` is caught everywhere.

### Narrowing

With a union, TypeScript only allows what's valid for **every** member. Check which member you have, and inside that
branch the type is **narrowed**:

```ts
function toNumber(price: number | string): number {
  if (typeof price === "number") {
    return price;                       // price: number
  }
  return Number.parseFloat(price);      // price: string
}
```

| Check | Narrows by |
|---|---|
| `typeof x === "string"` | Primitive type |
| `x === null`, `x !== undefined`, `if (x)` | Equality and truthiness |
| `Array.isArray(x)` | Arrays |
| `"permissions" in user` | Whether a property exists |
| `x instanceof Date` | Class (Session 2) |
| `switch (payment.kind)` | A shared literal property (discriminated unions) |

```slide
type: code
title: Narrowing a union
lang: ts
file: unions.ts
steps:
  - caption: "A union: the value is one of these types."
    code: |
      function toNumber(price: number | string): number {
      }
  - caption: "**typeof** checks which one. Inside the branch, price is a number."
    highlight: "2-4"
    code: |
      function toNumber(price: number | string): number {
        if (typeof price === "number") {
          return price;               // price: number
        }
      }
  - caption: "After the return, only string is left."
    highlight: "5"
    code: |
      function toNumber(price: number | string): number {
        if (typeof price === "number") {
          return price;               // price: number
        }
        return Number.parseFloat(price);   // price: string
      }
notes: |
  Hover price on each line in VS Code to watch the type change. TypeScript follows returns, ifs and switches.
```

### Discriminated unions

When each member of a union has a **shared literal property** (often `kind` or `type`), checking it narrows to that member.
This is how you model "one of several kinds, each with its own data":

```ts
type Payment =
  | { kind: "cash" }
  | { kind: "card"; last4: string }
  | { kind: "wallet"; phone: string };

function describe(payment: Payment): string {
  switch (payment.kind) {
    case "cash":
      return "Cash on delivery";
    case "card":
      return `Card ending ${payment.last4}`;     // last4 exists only here
    case "wallet":
      return `Mobile wallet ${payment.phone}`;
    default: {
      const unreachable: never = payment;        // an error if a new kind isn't handled
      return unreachable;
    }
  }
}
```

The `never` check in `default` makes the switch **exhaustive**: add `{ kind: "instapay" }` to `Payment` and every switch
that doesn't handle it becomes a compile error. React reducers (Course 8) use exactly this pattern for actions.

```slide
type: diagram
title: A discriminated union
steps:
  - caption: "One type, three members, each with its own data."
    nodes:
      - { id: p, label: "Payment", x: 4.6, y: 0.2, w: 3.0, h: 0.9, style: accent }
      - { id: a, label: "kind: \"cash\"", x: 0.4, y: 2.0, w: 3.4, h: 0.9, style: mist }
      - { id: b, label: "kind: \"card\" · last4", x: 4.4, y: 2.0, w: 3.4, h: 0.9, style: mist }
      - { id: c, label: "kind: \"wallet\" · phone", x: 8.4, y: 2.0, w: 3.6, h: 0.9, style: mist }
    edges:
      - [p, a]
      - [p, b]
      - [p, c]
  - caption: "**switch (payment.kind)** narrows to one member: only its properties are allowed."
    nodes:
      - { id: p, label: "Payment", x: 4.6, y: 0.2, w: 3.0, h: 0.9, style: accent }
      - { id: a, label: "kind: \"cash\"", x: 0.4, y: 2.0, w: 3.4, h: 0.9, style: mist }
      - { id: b, label: "kind: \"card\" · last4", x: 4.4, y: 2.0, w: 3.4, h: 0.9, style: teal }
      - { id: c, label: "kind: \"wallet\" · phone", x: 8.4, y: 2.0, w: 3.6, h: 0.9, style: mist }
      - { id: d, label: "case \"card\": payment.last4 ✓", x: 4.0, y: 3.6, w: 4.2, h: 0.9, style: teal }
    edges:
      - [p, a]
      - [p, b]
      - [p, c]
      - [b, d]
notes: |
  Run examples/03-unions-and-narrowing/unions.ts. Then add a fourth member to Payment and watch the never line light up.
```

### `as const`

```ts
const GOVERNORATES = ["Cairo", "Alexandria", "Giza"] as const;
type NearGovernorate = (typeof GOVERNORATES)[number];   // "Cairo" | "Alexandria" | "Giza"
```

`as const` makes a value as narrow as possible and read-only: the array's type is the three exact strings, not
`string[]`. Combined with `typeof` and `[number]` (the type of an element), you write the list **once** and get both
the runtime array (for a `<select>`) and the type (for checking). The homework uses this for all 27 governorates.


```slide
type: code
title: One list, a value and a type
lang: ts
file: unions.ts
steps:
  - caption: "**as const**: exact, read-only values instead of string[]."
    code: |
      const GOVERNORATES = ["Cairo", "Alexandria", "Giza"] as const;
  - caption: "**typeof** + **[number]**: the union of the elements."
    highlight: "2"
    code: |
      const GOVERNORATES = ["Cairo", "Alexandria", "Giza"] as const;
      type Governorate = (typeof GOVERNORATES)[number];
  - caption: "The array fills a select; the type checks every value."
    highlight: "4-5"
    code: |
      const GOVERNORATES = ["Cairo", "Alexandria", "Giza"] as const;
      type Governorate = (typeof GOVERNORATES)[number];

      const ok: Governorate = "Giza";
      const bad: Governorate = "Tanta";   // Error
notes: |
  Hover Governorate: "Cairo" | "Alexandria" | "Giza". Add a fourth name to the array and the type updates by itself.
```

```slide
type: compare
title: Enums vs literal unions
left:
  label: Old
  color: danger
  title: enum OrderStatus { ... }
  items:
    - "Generates a JavaScript object"
    - "Node.js and erasableSyntaxOnly reject it"
    - "Numeric values show as 0, 1 in logs"
right:
  label: Modern
  color: teal
  title: "\"pending\" | \"shipped\""
  items:
    - "Pure types: erased completely"
    - "Readable values everywhere"
    - "as const object for named constants"
notes: |
  The Deprecated → Modern box. examples/legacy/enums.ts shows the old way; it needs tsc to run.
```

::: deprecated Enums → literal unions and `as const` objects
#### What it is
An `enum` names a set of constants. TypeScript turns it into a real JavaScript object:

```ts
enum OrderStatus {
  Pending,      // 0
  Shipped,      // 1
}
const status = OrderStatus.Shipped;     // 1
```

#### Why it's deprecated
Enums are one of the few TypeScript features that generate code, so they can't simply be erased. Node.js type
stripping refuses them, and the `erasableSyntaxOnly` option (used by the Vite template) reports them as errors. Numeric
enums show as `1` in logs and JSON, and have surprising rules (reverse mappings; any number was assignable before
TypeScript 5.0). They aren't formally deprecated, but modern style guides and templates avoid them.

#### What replaced it
A union of string literals, or an `as const` object when you also want named constants at run time:

```ts
type OrderStatus = "pending" | "shipped";

const ORDER_STATUS = { Pending: "pending", Shipped: "shipped" } as const;
type Status = (typeof ORDER_STATUS)[keyof typeof ORDER_STATUS];   // "pending" | "shipped"
```

#### When you'll still see it
In older codebases, in Angular and NestJS projects, and in libraries' type definitions. `examples/legacy/enums.ts` shows
one (it needs `tsc` to run). Recognise them; don't add new ones.
:::

::: ar
الـ union (A | B) قيمة من أكثر من نوع، والـ literal type قيمة واحدة بالضبط مثل "pending"، ومعاً يصفان البيانات بدقة.
الـ narrowing: افحص النوع بـ typeof أو === أو in أو Array.isArray، وداخل الفرع تعرف TypeScript النوع بالضبط.
الـ discriminated union فيه خاصية مشتركة مثل kind، والـ switch عليها يحدد العضو، و never في default يجعل الـ switch شاملاً.
as const تجعل القيمة ضيقة جداً و readonly، فتكتب القائمة مرة واحدة وتحصل على الـ array والنوع معاً.
الـ enums تولّد كوداً ولا تشتغل مع Node type stripping، فاستخدم union من النصوص أو object مع as const.
:::

```slide
type: lab
label: Task
title: "Task: find the bugs"
goal: Five tsc errors, five real bugs.
tasks:
  - "Open `tasks/02-find-the-bugs/find-the-bugs.ts`"
  - "Run `npm test` and read the five errors"
  - "find() may return undefined; a misspelt property"
  - "A status that can never match; \"60\" + a number"
  - "An optional coupon used as if always there"
  - "Fix the code, not the types; no any, as or !"
starter: code/tasks/02-find-the-bugs/
done:
  - "No type errors"
  - "All 4 tests pass"
notes: |
  Every error is a bug the JavaScript version really had. Ask students to explain what the JavaScript version did
  wrong for each one before fixing it. Solution in code/solutions/02-find-the-bugs/.
```

::: task Task: Find the bugs
Open `code/tasks/02-find-the-bugs/find-the-bugs.ts`, converted from JavaScript, and run `npm test`. `tsc` reports five
errors, each one a bug the JavaScript version already had. Read each message, fix the code (not `types.ts`), and don't
silence anything with `any`, `as` or `!`.
:::

::: solution
```ts
export function orderTotal(order: Order): number {
  let total = 0;
  for (const line of order.lines) {
    const product = PRODUCTS.find((p) => p.id === line.productId);
    if (product === undefined) continue;      // 1. find() can return undefined
    total += product.price * line.qty;        // 2. qty, not quantity
  }
  return total;
}

export function isActive(order: Order): boolean {
  return order.status !== "cancelled";        // 3. "canceled" could never match
}

export function withDelivery(order: Order): number {
  const fee = orderTotal(order) >= 1000 ? 0 : 60;   // 4. "60" would join strings
  return orderTotal(order) + fee;
}

export function couponCode(order: Order): string {
  return order.coupon?.trim().toUpperCase() ?? "";  // 5. coupon is optional
}
```
:::

### `any` and `unknown`

`any` turns type checking **off** for a value: everything is allowed, so mistakes slip through, and `any` spreads to
everything it touches. `unknown` means "could be anything, so **check before using it**":

```ts
const a: any = JSON.parse('{"price": "650"}');
a.price.toFixed(2);              // no error from tsc, crashes at run time

const u: unknown = JSON.parse('{"price": 650}');
u.price;                         // Error: 'u' is of type 'unknown'.
if (typeof u === "object" && u !== null && "price" in u && typeof u.price === "number") {
  u.price.toFixed(2);            // fine: checked
}
```

Use `unknown` for anything from outside the program (JSON, user input, `catch` errors); avoid `any`. In strict mode, a
parameter without a type would be `any`, which is why it's reported.

```slide
type: compare
title: any vs unknown
left:
  label: Avoid
  color: danger
  title: any
  items:
    - "Type checking **off**"
    - "Every property and call allowed"
    - "Spreads to everything it touches"
right:
  label: Prefer
  color: teal
  title: unknown
  items:
    - "\"Could be anything\""
    - "Nothing allowed until you **check**"
    - "For JSON, input and errors"
notes: |
  Run examples/04-any-unknown/any-unknown.ts: the any line crashes, the unknown line had to be checked first.
```

### Assertions, `!` and `satisfies`

| Syntax | Meaning | Use |
|---|---|---|
| `value as Product` | "Trust me, it's a Product." No check happens | Rarely: when you really know more than the compiler |
| `map.get("lamp")!` | "This isn't `null` or `undefined`." | Rarely: prefer a check or `?? default` |
| `obj satisfies Fees` | "Check this matches `Fees`, but keep its exact type." | Configuration objects, lookup tables |
| `never` | A value that can't exist | Exhaustive checks; functions that always throw |

Assertions don't change the value: if you're wrong, the program fails at run time exactly as JavaScript would. Each `as`
and `!` is a place where you switched the checker off, so keep them rare and obvious.


```slide
type: cards
title: Escape hatches
cards:
  - title: "as Product"
    text: "Trust me. Nothing is checked."
    icon: "as"
    color: danger
  - title: "value!"
    text: "Not null. Nothing is checked."
    icon: "!"
    color: danger
  - title: "satisfies Fees"
    text: "Checked, and the exact type is kept."
    icon: "✓"
    color: teal
  - title: "never"
    text: "Can't happen: exhaustive switches."
    icon: "∅"
notes: |
  Count the as and ! in a codebase: each one is a place the checker was told to look away.
```

::: ar
any تلغي فحص الأنواع تماماً فتمر الأخطاء، وتنتشر لكل ما تلمسه، أما unknown فتعني "ممكن تكون أي شيء" ولا يُسمح بشيء قبل الفحص.
استخدم unknown لأي بيانات من خارج البرنامج مثل JSON والمدخلات والأخطاء.
as و ! تقولان للـ compiler "ثق بي" بدون أي فحص، فإن كنت مخطئاً ينهار البرنامج وقت التشغيل، فاستخدمهما نادراً.
satisfies تفحص أن القيمة تطابق النوع مع الحفاظ على نوعها الدقيق.
:::

```slide
type: lab
label: Task
title: "Task: unions and narrowing"
goal: Literal types, typeof, a discriminated union and never.
tasks:
  - "Open `tasks/03-unions/unions.ts`"
  - "statusLabel: a switch with a never check"
  - "parsePrice: number | string → number | null"
  - "describePayment: switch on kind"
  - "paymentFee: cash 10, card 0, wallet 1% rounded up"
  - "`npm test`"
starter: code/tasks/03-unions/
done:
  - "No type errors"
  - "All 4 tests pass"
notes: |
  types.check.ts includes @ts-expect-error lines for an invalid status and a card without last4. Solution in
  code/solutions/03-unions/.
```

::: task Task: Unions and narrowing
Open `code/tasks/03-unions/unions.ts` and write four functions: `statusLabel` (a `switch` with an exhaustive `never`
check), `parsePrice` (accepts `650`, `"1,450"` or `" 900 EGP "`, returns `null` when there's no number), and
`describePayment` and `paymentFee` for a discriminated union of cash, card and wallet payments. Run `npm test`.
:::

::: solution
```ts
export function statusLabel(status: OrderStatus): string {
  switch (status) {
    case "pending": return "Order received";
    case "packed": return "Packed";
    case "shipped": return "On its way";
    case "delivered": return "Delivered";
    case "cancelled": return "Cancelled";
    default: {
      const unhandled: never = status;
      throw new Error(`Unknown status: ${String(unhandled)}`);
    }
  }
}

export function parsePrice(input: number | string): number | null {
  if (typeof input === "number") return Number.isFinite(input) ? input : null;
  const cleaned = input.replaceAll(",", "").replace("EGP", "").trim();
  if (cleaned === "") return null;
  const value = Number(cleaned);
  return Number.isFinite(value) ? value : null;
}

export function describePayment(payment: Payment): string {
  switch (payment.kind) {
    case "cash": return "Cash on delivery";
    case "card": return `Card ending ${payment.last4}`;
    case "wallet": return `${payment.provider} (${payment.phone})`;
  }
}

export function paymentFee(payment: Payment, total: number): number {
  if (payment.kind === "cash") return 10;
  if (payment.kind === "card") return 0;
  return Math.ceil(total * 0.01);
}
```
:::

## Homework One

Students write the types for ShopLite's data in `code/assignments/homework-one/models.ts`: `Category` (a union of the
four categories), `Product` (every field in `products.json`, with a read-only `id` and `was: number | null`),
`GOVERNORATES` (all 27, `as const`) and `Governorate` derived from it, and `CartLine`. Then four functions:
`isOnSale`, `percentOff`, `parseGovernorate` (returns `Governorate | null`) and `cartLines` with an explicit, named return
type.

`npm test` runs `tsc` and the unit tests; `types.check.ts` also checks that the real `products.json` fits the `Product`
type. These types become ShopLite's `types.ts` in milestone 4. The rubric (15 points) is in the README.

```slide
type: lab
label: Homework
title: "Homework one: typed ShopLite models"
goal: Types for products, governorates and the cart.
tasks:
  - "Category and Product, matching products.json"
  - "GOVERNORATES as const; Governorate derived from it"
  - "CartLine with a readonly id"
  - "isOnSale, percentOff, parseGovernorate, cartLines"
  - "`npm test`"
starter: code/assignments/homework-one/
done:
  - "No type errors, all tests pass"
  - "No any, as or !"
notes: |
  Rubric in the README. The key idea to look for: Governorate written as (typeof GOVERNORATES)[number], not a second
  list of 27 strings.
```

::: ar
الواجب: كتابة أنواع بيانات ShopLite: Category و Product و GOVERNORATES مع as const و Governorate مستنتجة منها و CartLine.
ثم أربع دوال، و types.check.ts يتأكد أن ملف products.json الحقيقي يطابق النوع. هذه الأنواع ستصبح types.ts في ShopLite milestone 4.
:::

::: mistakes
- Thinking Node.js or Vite check types: they only strip them. Run `tsc`.
- Installing TypeScript globally instead of per project.
- Using `String`, `Number`, `Boolean` (wrapper objects) instead of `string`, `number`, `boolean`.
- Annotating everything, even where inference already knows; or annotating nothing, so parameters become `any`.
- Using `any` to make an error go away.
- Using `as` or `!` where a check (`if`, `??`) is needed.
- Confusing optional (`?`) with `| null`.
- Forgetting `readonly` on data that shouldn't change.
- Writing a list of values twice (an array and a union) instead of `as const` + `typeof`.
- Leaving out the `never` check, so a new union member is silently unhandled.
- Using an enum in code that Node.js or Vite runs with `erasableSyntaxOnly`.
- Believing types check data from a server: they don't (Session 4).
:::

::: discussion
1. TypeScript removes all types before the code runs. What can it guarantee, and what can't it?
2. When is `any` acceptable, if ever? What would you use instead?
3. Strict mode is now the default. What would you lose by turning it off?
4. Should every variable have an annotation? Where do you draw the line?
5. Why does the Vite template avoid enums? What do you lose by not using them?
6. Which bugs from your JavaScript homework would TypeScript have caught, and which would it have missed?
:::

::: quiz
1. What does TypeScript add to JavaScript, and what happens to the types when the code runs?
2. Name three benefits and two costs of TypeScript.
3. What changed in TypeScript 7, and what did TypeScript 6 change about `strict`?
4. Why install TypeScript as a dev dependency rather than globally?
5. What do `noEmit` and `erasableSyntaxOnly` do?
6. What's the difference between running `node cart.ts` and running `tsc --noEmit`?
7. Which command creates a Vite + React + TypeScript project, and what does `npm run build` check?
8. When does TypeScript infer a literal type like `"EGP"` instead of `string`?
9. Where should you always write types yourself?
10. What's the difference between `string[]`, `readonly string[]` and `[string, number]`?
11. What's the difference between `tags?: string[]` and `was: number | null`?
12. What is structural typing?
13. What is a literal type? Give an example.
14. Name four ways to narrow a union.
15. What is a discriminated union, and what does a `never` check in its `switch` do?
16. What does `as const` do, and how do you get a union type from an `as const` array?
17. Why prefer `unknown` to `any`?
18. What do `as`, `!` and `satisfies` do, and which one actually checks something?
:::

::: answers
1. Type annotations and a type checker. The types are erased; plain JavaScript runs, with no types at run time.
2. Benefits: early bugs, autocomplete, safe refactoring, documentation, team scale. Costs: learning, a check/build step, types that can lie (`any`, `as`), unchecked outside data.
3. TypeScript 7 is the compiler rewritten in Go, typically 8–12 times faster with the same rules. TypeScript 6 made `strict` the default (and changed other defaults, deprecating old options).
4. So everyone (and CI) uses the same version, recorded in `package.json`.
5. `noEmit`: check only, write no `.js` files. `erasableSyntaxOnly`: only allow syntax that can be stripped (no enums, namespaces, parameter properties), so Node.js or a bundler can remove the types.
6. `node cart.ts` strips the types and runs the code without checking anything; `tsc --noEmit` checks the types and runs nothing.
7. `npm create vite@latest <name> -- --template react-ts`. `npm run build` runs `tsc -b` (a full type check) before `vite build`.
8. For a `const` (it can never change), or with `as const`.
9. Function parameters; also exported functions' return types, empty arrays and variables that start as `null`.
10. A list of strings; a list you can't change; a tuple with exactly a string then a number.
11. `tags?` may be missing entirely (`string[] | undefined`); `was` is always present but may be `null`.
12. Types are compatible when their shapes (properties) match, whatever they're called.
13. A type that allows one exact value, e.g. `"pending"`, used in unions like `"pending" | "shipped"`.
14. Any four of `typeof`, equality/truthiness, `Array.isArray`, `in`, `instanceof`, checking a discriminant property.
15. A union whose members share a literal property (like `kind`); switching on it narrows to one member. The `never` check makes the switch exhaustive: an unhandled member is a compile error.
16. It infers the narrowest, read-only type. `(typeof ARRAY)[number]` gives the union of its elements.
17. `unknown` forces you to check before using the value; `any` switches checking off and spreads.
18. `as` asserts a type, `!` asserts not null/undefined (neither checks anything); `satisfies` checks the value against a type while keeping its inferred type.
:::

```slide
type: quiz
question: "node cart.ts runs without errors. Does that mean cart.ts has no type errors?"
options:
  - "Yes: Node.js checks types before running"
  - "No: Node.js only strips the types; run tsc to check"
  - "Only if strict is on"
  - "Only for .tsx files"
answer: 1
explain: "Node.js (like Vite) removes the types without checking them. tsc --noEmit is the check."
```

```slide
type: quiz
question: "type Product = { price: number; was?: number };  Which object is NOT a valid Product?"
options:
  - "{ price: 650 }"
  - "{ price: 650, was: 750 }"
  - "{ price: \"650\" }"
  - "{ price: 650, was: undefined }"
answer: 2
explain: "price must be a number. was is optional, so it may be missing or undefined."
```

```slide
type: quiz
question: "function f(x: number | string) { if (typeof x === \"string\") return x.length; return x ... }  What is x's type after the if?"
options:
  - "number | string"
  - "string"
  - "number"
  - "unknown"
answer: 2
explain: "The string case returned, so only number is left: TypeScript narrows through the return."
```

```slide
type: quiz
question: "const data: unknown = JSON.parse(text);  What happens on data.price?"
options:
  - "It's allowed; data is any"
  - "A compile error until you check data's type"
  - "A run-time error always"
  - "price becomes undefined"
answer: 1
explain: "unknown allows nothing until it's narrowed with checks like typeof and in."
```

```slide
type: recap
items:
  - "TypeScript = JavaScript + types; the types are erased before running"
  - "Install per project; tsconfig.json; strict is the default"
  - "node file.ts runs, tsc checks; Vite react-ts for React"
  - "Inference first; annotate parameters, returns, empty values"
  - "Object types, readonly, optional, unions, literal types"
  - "Narrowing, discriminated unions with never; unknown over any"
notes: |
  Next session: functions in depth, interfaces, classes and generics.
```
