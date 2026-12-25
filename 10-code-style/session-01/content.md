---
track: React Track
course: "Code Style, Patterns and Best Practices"
courseShort: CS
courseNo: "10"
session: 1
title: Code Style, Patterns and Best Practices
subtitle: Formatting and linting a team agrees on, components with one job, state in the right place, and speed you can measure
glyph: "{}"
version: "1.0"
objectives:
  - Set up EditorConfig, Prettier and ESLint 10 (typescript-eslint, React Hooks rules) so style is automatic, not debated
  - Name, type and comment code so that a teammate can read it without asking
  - Organize a React codebase by feature, and split large components into hooks and focused components
  - Use composition, compound components and custom hooks instead of prop drilling and copy-paste
  - Choose where each piece of state lives (local, derived, reducer, context, store, server cache, URL) and why
  - Measure before optimizing, then fix renders with colocation, stable props, memo or the React Compiler, keys, code splitting and deferred updates
  - Review a pull request with specific, kind, labelled comments
prerequisites:
  - "Course 08 (React): components, hooks, context, Redux Toolkit, RTK Query, testing"
  - "TypeScript from Course 06; ShopLite milestone 7"
materials:
  - "`slides.pptx`: presentation deck"
  - "`code/`: `npm install`, then `npm run dev` (every example in the browser) and `npm run check`"
  - "`code/examples/`: four examples, each with tests that measure its point (`npm run example 01` to `04`)"
  - "`code/tasks/` and `code/solutions/`: four refactoring tasks, checked like a pull request (`npm run task`)"
  - "`code/homework/`: a style kit for ShopLite, and a pull request to review"
outline:
  - Code Style and Formatting
  - Component Structure and Organization
  - State Management Patterns
  - Best Practices and Performance Optimization
flow:
  - "Why style matters; formatting vs linting; EditorConfig, Prettier, ESLint 10 flat config; oxlint and Biome; naming and TypeScript conventions; hooks and CI; example 01; task 01"
  - "Folders by feature; one job per component; logic in hooks; composition and compound components; props design; example 02; task 02"
  - "Kinds of state and where each lives; derived state; reducers; context; stores and selectors; server and URL state; example 03; task 03"
  - "Measure first; colocation, stable props, memo and the React Compiler; keys; lists; code splitting; transitions; effects; bundle; reviews; example 04; task 04"
titleNotes: |
  This session is about code that other people read: teammates, reviewers, and you in six months. Most of it is
  automated (formatters, linters, hooks), so the team spends its review time on what tools can't judge: structure,
  state and behaviour. Everything is shown on React and TypeScript, and on ShopLite's own patterns.
agendaNotes: |
  Four topics, each with an example that measures its point and a refactoring task checked like a pull request
  (Prettier, ESLint, tsc, tests). Leave time for the review homework: it's the skill students use every day at work.
---

# Code Style, Patterns and Best Practices

Code is read far more often than it's written. A teammate reviews it, someone fixes a bug in it next year, and you
come back to it after a holiday. Code that is consistent, well organized and predictable is cheaper to change, easier
to review and less likely to hide bugs.

This session has four parts. **Style and formatting**: the tools that make style automatic, so nobody argues about
semicolons again. **Component structure**: how to organize a React codebase and split components so each has one job.
**State management patterns**: where each piece of state belongs, and why most bugs come from state in the wrong
place. **Best practices and performance**: measuring first, then rendering less, loading less and waiting less. Every
example comes with tests that measure its point, and every task is a refactoring checked the way a pull request would
be.

::: ar
الكود يُقرأ أكثر بكثير مما يُكتب: يراجعه زميلك، ويصلح أحدهم خطأً فيه بعد عام، وتعود أنت إليه بعد إجازة. والكود المتسق والمنظم والمتوقَّع أرخص في التعديل وأسهل في المراجعة وأقل إخفاءً للأخطاء. تتكون الجلسة من أربعة أجزاء: أسلوب الكود وتنسيقه بأدوات تجعل ذلك تلقائياً، وبنية المكونات وتنظيم مشروع React بحيث يكون لكل مكون مهمة واحدة، وأنماط إدارة الحالة (state) ومكان كل جزء منها، ثم أفضل الممارسات والأداء بالقياس أولاً. لكل مثال اختبارات تقيس فكرته، ولكل مهمة إعادة هيكلة (refactoring) تُفحص كما يُفحص طلب الدمج (pull request).
:::

```slide
type: cards
title: "Today: code other people can read"
cards:
  - title: "Style"
    text: "Prettier formats, ESLint finds bugs, hooks and CI enforce."
    icon: "✎"
  - title: "Structure"
    text: "Features in folders, logic in hooks, one job per component."
    icon: "▤"
    color: teal
  - title: "State"
    text: "Every value in one place: derived, local, shared, server, URL."
    icon: "◎"
  - title: "Performance"
    text: "Measure, then render less, load less, wait less."
    icon: "⚡"
    color: teal
notes: |
  Run npm run dev in code/ now: the playground has every example. npm run check is what CI would run.
```

```slide
type: section
title: Code Style and Formatting
subtitle: Formatting is automatic, linting finds bugs, and the team writes its conventions down once
```

## Code Style and Formatting

### Why style matters

A **style guide** is a set of decisions a team makes once so it doesn't make them in every review: how code is laid
out, how things are named, which language features to use or avoid. The benefit isn't beauty, it's **consistency**:
when every file looks the same, a reader sees what's different (the logic) instead of what's merely unfamiliar
(the layout), and diffs show real changes only.

Most of a style guide can be enforced by tools. The rest (names, structure, comments) is written down in a short
`CONTRIBUTING.md` and checked in review.

| Tool | Decides | Examples |
|---|---|---|
| **EditorConfig** | Basics every editor applies while you type | Indentation, line endings, final newline |
| **Formatter** (Prettier) | Layout only; never changes behaviour | Line breaks, quotes, semicolons, trailing commas |
| **Linter** (ESLint, oxlint) | Code that is likely wrong, risky or against team rules | Unused variables, missing hook dependencies, `==`, floating promises |
| **Type checker** (tsc) | Code that is inconsistent with its types | Calling a method that doesn't exist |
| **Review** (people) | What tools can't judge | Names, structure, state, behaviour, tests |

### EditorConfig

`.editorconfig` is read by VS Code (with the EditorConfig extension), JetBrains IDEs and most editors, so even files
the formatter doesn't touch (Markdown, YAML) get the same basics:

```ini
root = true

[*]
charset = utf-8
end_of_line = lf
indent_style = space
indent_size = 2
insert_final_newline = true
trim_trailing_whitespace = true
```

`end_of_line = lf` matters in teams with Windows and macOS machines: without it, Git diffs show every line changed.

### Prettier: formatting nobody argues about

**Prettier** parses the code and prints it again in one consistent layout. It's deliberately **opinionated**: it has
few options, so there's little to configure and nothing to debate. It formats TypeScript, JSX, CSS, SCSS, JSON,
Markdown, YAML and HTML.

```json
{
  "printWidth": 100,
  "singleQuote": false,
  "trailingComma": "all"
}
```

```bash
npx prettier --write .     # format everything (npm run format)
npx prettier --check .     # report unformatted files, change nothing (npm run format:check, for CI)
```

Turn on **format on save** in the editor (VS Code: the Prettier extension as the default formatter, and
`"editor.formatOnSave": true`) and formatting stops being something you do. `.prettierignore` lists files to leave
alone (generated code, lockfiles); `.gitignore`'s entries are skipped too.

Adopting Prettier in an existing project: format everything in **one commit** of its own ("Format with Prettier"),
with no other change, and list that commit in `.git-blame-ignore-revs` so `git blame` (and GitHub's blame view)
skip it. Otherwise the formatting change buries every real change in the history.

### ESLint 10: finding bugs, not arguing about spaces

**ESLint** analyzes code for patterns that are bugs or traps: a variable used before it's set, a Hook called
conditionally, a promise nobody awaits. Since ESLint 9 the configuration is a **flat config**: one
`eslint.config.js` that exports an array of config objects, applied in order (later ones win). ESLint 10 removed the
old `.eslintrc` format entirely.

```js
// eslint.config.js
import js from "@eslint/js";
import tseslint from "typescript-eslint";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import prettier from "eslint-config-prettier";

export default tseslint.config(
  { ignores: ["dist/**", "coverage/**"] },
  js.configs.recommended,                          // JavaScript's recommended rules
  tseslint.configs.recommendedTypeChecked,         // TypeScript's, with type information
  { languageOptions: { parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname } } },
  reactHooks.configs.flat["recommended-latest"],   // Rules of Hooks + the React Compiler's rules
  reactRefresh.configs.vite,                       // files with components export only components
  {
    rules: {                                       // the team's own choices
      eqeqeq: ["error", "always"],
      "@typescript-eslint/consistent-type-imports": "error",
      "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
    },
  },
  { files: ["**/*.test.tsx"], rules: { "@typescript-eslint/no-non-null-assertion": "off" } },
  prettier,                                        // last: turn off rules that only argue about layout
);
```

What each layer catches, from `examples/01-style/lint-findings.tsx`:

| Rule | Catches |
|---|---|
| `react-hooks/rules-of-hooks` | A Hook after an early `return`: it runs on some renders and not others, and React's state gets mixed up |
| `react-hooks/exhaustive-deps` | An effect that uses `orderId` but doesn't list it: the badge keeps showing the first order |
| `react-hooks/set-state-in-effect` | State copied from props in an effect: an extra render and a moment of wrong output |
| `@typescript-eslint/no-floating-promises` | A `fetch` nobody awaits or catches: errors disappear (needs type information) |
| `@typescript-eslint/no-unused-vars` | Dead code, or a typo that means something else is used |
| `eqeqeq` | `==` with its surprising conversions (`0 == ""` is `true`) |

**Type-aware rules** (the `TypeChecked` configs) ask TypeScript about types, so they can see that a value is a
promise or might be `undefined`. They're slower, and they're worth it.

**eslint-plugin-react-hooks 7** includes the **React Compiler's rules** (`purity`, `refs`, `immutability`,
`set-state-in-effect`, `static-components`…). They flag code that breaks React's rules even if you never turn the
compiler on, and they're what makes the compiler safe to turn on later.

**eslint-config-prettier** goes **last**: it switches off every rule that only argues about formatting, so ESLint
and Prettier never fight. Prettier formats; ESLint judges.

### TypeScript 7 and typescript-eslint

TypeScript 7 is the native (Go) compiler, about ten times faster. typescript-eslint reads types through TypeScript's
JavaScript API, which TypeScript 7 doesn't offer in the same form, so typescript-eslint still needs TypeScript 6. The
TypeScript team's recommended setup installs both, under two names:

```json
"devDependencies": {
  "@typescript/native": "npm:typescript@^7.1.2",
  "typescript": "npm:@typescript/typescript6@^6.0.2"
}
```

`npx tsc` runs TypeScript 7 (fast type checking for you and CI); tools that `import "typescript"`, like ESLint, get
TypeScript 6. When typescript-eslint supports 7, delete the alias. A useful habit: when a tool's peer dependency
doesn't allow a new major version, read its issue tracker before forcing the install.

### Faster linters: oxlint and Biome

| | ESLint 10 | oxlint 1 | Biome 2 |
|---|---|---|---|
| Written in | JavaScript | Rust (part of the Oxc project) | Rust |
| Does | Linting, any rule via plugins | Linting: nearly 900 rules ported from ESLint and popular plugins | Formatting **and** linting in one tool |
| Speed | Baseline | 50–100× faster | Similar to oxlint |
| Plugins | Thousands | Built in, switched on in the config: react, jsx-a11y, import, unicorn, vitest… | Its own rules and GritQL plugins |
| Type-aware rules | Yes (typescript-eslint) | Yes: `--type-aware`, with `oxlint-tsgolint` (built on TypeScript 7) | Its own type inference |
| Use when | You need a specific plugin or custom rules | Speed in large repos, or next to ESLint as a fast first pass | One tool, one config, for a new project |

ShopLite uses oxlint; this session's code uses ESLint (the most common setup at work) with oxlint as
`npm run lint:fast`. oxlint's `jsx-a11y` rules are a good reason to keep it: at the time of writing,
eslint-plugin-jsx-a11y doesn't yet list ESLint 10 as supported.

### Naming

Names are the documentation people actually read. A good name says what something **is** or **does**, in the
domain's words.

| Kind | Convention | Examples |
|---|---|---|
| Components, types, interfaces | `PascalCase` nouns | `OrderSummary`, `CartLine`, `OrderSummaryProps` |
| Variables, functions | `camelCase`; functions are verbs | `subtotal`, `deliveryFee()`, `applyCoupon()` |
| Booleans | Reads as a yes/no question | `isOpen`, `hasDiscount`, `canEdit`, `showDetails` |
| Event handler props / handlers | `onX` / `handleX` | `onPack`, `handleSubmit` |
| Hooks | `useX` (required: the linter relies on it) | `useCheckout`, `useDisclosure` |
| Constants that are settings | `UPPER_CASE` | `MAX_QTY`, `FREE_DELIVERY_FROM` |
| Component files | The component's name | `OrderSummary.tsx`, `OrderSummary.test.tsx` |
| Other files | camelCase, by what they hold | `pricing.ts`, `useCheckout.ts`, `cartReducer.ts` |

Avoid abbreviations nobody else uses (`del`, `disc`, `t`), numbered names (`data2`) and names that lie (a
`getUser` that also saves).

### TypeScript conventions

- **No `any`.** Use the real type, `unknown` for "I don't know yet" (and narrow it), or generics.
- **Props as a named interface** next to the component: `interface OrderSummaryProps { … }`.
- **`readonly` arrays** for props and parameters the function doesn't change: `lines: readonly CartLine[]`.
- **Unions over booleans and strings**: `status: "pending" | "packed" | "shipped"`, not `isPacked` + `isShipped`.
- **`import type`** for types (`verbatimModuleSyntax` requires it): the import disappears from the JavaScript.
- **Named exports** (`export function OrderSummary`): one name everywhere, safe renames, better auto-imports.
  Default exports only where a tool needs them (`React.lazy`, some framework files).
- `interface` for object shapes, `type` for unions and the rest; pick one rule and keep it.

### Magic numbers and comments

A number in the middle of logic (`if (t >= 1500)`) hides a business rule. Name it once:
`const FREE_DELIVERY_FROM = 1500; // EGP`. Then the rule can be found, changed in one place, and tested.

Comments say **why**, not what: the code already says what. Good comments explain a decision, a constraint, a
workaround or a link to the rule's source. Delete commented-out code; Git remembers it.

```ts
// ✘ add 1 to count
count++;

// ✔ Render's free services have no fixed IP, so Atlas must allow 0.0.0.0/0; the password is the protection
```

### Making it automatic: editor, hooks and CI

| Where | What runs | Why |
|---|---|---|
| Editor | Format on save; ESLint errors underlined | Fix it while you type |
| Pre-commit hook | `lint-staged` runs Prettier and ESLint on **staged files only** (`husky` installs the hook) | Nothing unformatted gets committed, and it takes seconds |
| CI on every pull request | `npm run check`: `format:check`, `lint`, `typecheck`, `test` | The final gate: nobody's local setup can skip it |

```json
// package.json
"lint-staged": {
  "*.{ts,tsx}": ["prettier --write", "eslint --max-warnings 0"],
  "*.{css,json,md}": "prettier --write"
}
```

Warnings that nobody fixes become noise: treat lint warnings as errors in CI (`--max-warnings 0`), and when a rule
doesn't fit the team, turn it off in the config **with a comment saying why**, rather than ignoring it line by line.
When a single line must break a rule, use `// eslint-disable-next-line rule-name -- reason`.

::: deprecated `.eslintrc`, the Airbnb config and `eslint-plugin-prettier` → flat config and `eslint-config-prettier`
#### What it is
`.eslintrc.json` files with `extends: ["airbnb", "plugin:prettier/recommended"]`: the Airbnb style guide's ESLint
config, and Prettier run as an ESLint rule that reported every formatting difference as a lint error.

#### Why it's deprecated
ESLint 9 made flat config the default and ESLint 10 removed `.eslintrc` support. The Airbnb config never moved to
flat config and enforces many layout rules Prettier now owns. Running Prettier inside ESLint is slow and fills the
editor with red squiggles for spaces.

#### What replaced it
`eslint.config.js` (flat config) with `@eslint/js`, `typescript-eslint` and the React plugins' recommended configs;
Prettier run on its own (editor, hook, CI); `eslint-config-prettier` last to switch off conflicting rules.

#### When you'll still see it
In most projects started before 2024. ESLint's migration tool (`npx @eslint/migrate-config .eslintrc.json`) converts
the file as a first step.
:::

::: deprecated TSLint → typescript-eslint
#### What it is
TSLint, the original linter for TypeScript, configured with `tslint.json`.

#### Why it's deprecated
Its authors deprecated it in 2019 in favour of a single linter for JavaScript and TypeScript.

#### What replaced it
typescript-eslint: TypeScript's parser and rules for ESLint, including type-aware rules.

#### When you'll still see it
Angular projects created before Angular 11, when `ng lint` still ran TSLint.
:::

::: task Task 01: a style clean-up
`tasks/01-style-cleanup/OrderSummary.tsx` works (its tests pass) but would not get through a review. Make
`npm run task tasks/01-style-cleanup` pass: Prettier, ESLint with no warnings, tsc, and the unchanged tests. Fix
the names, the `any`, the magic numbers, the nested ternaries (move the rules into `pricing.ts`), `var`, `==`, the
unused import, the `console.log` and the index key.
:::

::: solution
```ts
// pricing.ts: the rules, named and testable
const FREE_DELIVERY_FROM = 1500;
const NEAR_DELIVERY_FEE = 50;
const FAR_DELIVERY_FEE = 85;
const NEAR_GOVERNORATES: ReadonlySet<string> = new Set(["Cairo", "Giza"]);

export function discountFor(coupon: CouponCode | undefined, subtotal: number): number {
  if (coupon === "SAVE10") return Math.round(subtotal * SAVE10_RATE);
  if (coupon === "EID50" && subtotal >= EID50_MINIMUM) return EID50_AMOUNT;
  return 0;
}

export function deliveryFee(governorate: string, amount: number): number {
  if (amount >= FREE_DELIVERY_FROM) return 0;
  return NEAR_GOVERNORATES.has(governorate) ? NEAR_DELIVERY_FEE : FAR_DELIVERY_FEE;
}
```

```tsx
// OrderSummary.tsx: only the component
export function OrderSummary({ lines, coupon, governorate }: OrderSummaryProps) {
  const [showItems, setShowItems] = useState(true);
  const subtotal = subtotalOf(lines);
  const discount = discountFor(coupon, subtotal);
  const delivery = deliveryFee(governorate, subtotal - discount);
  const total = subtotal - discount + delivery;
  // …markup: key={line.id}, {showItems && …}, formatEGP(…)
}
```

Order of work that keeps it safe: run Prettier first (layout only, tests still pass), then fix lint errors one rule
at a time, running the tests after each. `fmt` had to move too: a component file that also exports a function breaks
Fast Refresh (`react-refresh/only-export-components`).
:::

::: ar
دليل الأسلوب (style guide) مجموعة قرارات يتخذها الفريق مرة واحدة حتى لا يتجادل فيها في كل مراجعة، وفائدته الاتساق: عندما تبدو كل الملفات متشابهة يرى القارئ المنطق المختلف لا الشكل غير المألوف. معظمه تطبّقه الأدوات: EditorConfig للأساسيات، و Prettier للتنسيق فقط دون تغيير السلوك، و ESLint لاكتشاف الأخطاء مثل الـ Hook بعد return مبكر أو dependency ناقصة أو promise لا يُنتظر، و tsc للأنواع، ويبقى للمراجعة ما لا تحكم عليه الأدوات. يستخدم ESLint 10 ملف flat config واحداً، ونضع eslint-config-prettier في آخره حتى لا يتعارض مع Prettier. ولأن typescript-eslint يحتاج TypeScript 6 نثبّت النسختين باسمين مختلفين. وهناك بدائل أسرع مثل oxlint و Biome. نسمي الأشياء بما هي عليه، ونتجنب any والأرقام السحرية، ونكتب التعليقات لتشرح لماذا لا ماذا، ونجعل كل ذلك تلقائياً عند الحفظ وقبل الـ commit وفي CI.
:::

```slide
type: diagram
title: Who decides what
steps:
  - caption: "Tools take every decision they can, so review time goes to what only people can judge."
    nodes:
      - { id: ec, label: "EditorConfig: basics", x: 0.2, y: 0.5, w: 2.9, h: 0.9, style: mist }
      - { id: pr, label: "Prettier: layout", x: 3.4, y: 0.5, w: 2.6, h: 0.9, style: accent }
      - { id: es, label: "ESLint: likely bugs", x: 6.3, y: 0.5, w: 2.8, h: 0.9, style: accent }
      - { id: ts, label: "tsc: types", x: 9.4, y: 0.5, w: 2.3, h: 0.9, style: mist }
      - { id: rv, label: "Review: names, structure, state, behaviour", x: 2.4, y: 2.2, w: 7.0, h: 0.9, style: teal }
    edges:
      - [ec, pr]
      - [pr, es]
      - [es, ts]
      - [ts, rv]
notes: |
  Ask: what did your last code review argue about? If it was formatting, a tool should have decided.
```

```slide
type: code
title: "ESLint 10: a flat config in layers"
lang: js
file: eslint.config.js
steps:
  - caption: "**Correctness**: JavaScript's and TypeScript's rules, with **type information**."
    code: |
      export default tseslint.config(
        { ignores: ["dist/**", "coverage/**"] },
        js.configs.recommended,
        tseslint.configs.recommendedTypeChecked,
        { languageOptions: { parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname } } },
  - caption: "**React**: the Rules of Hooks and the React Compiler's rules; components-only files."
    code: |
      // …
      reactHooks.configs.flat["recommended-latest"],
      reactRefresh.configs.vite,
  - caption: "**The team's choices**, then **Prettier last** to switch off layout rules."
    code: |
      // …
      { rules: { eqeqeq: ["error", "always"], "@typescript-eslint/consistent-type-imports": "error" } },
      { files: ["**/*.test.tsx"], rules: { "@typescript-eslint/no-non-null-assertion": "off" } },
      prettier,
      );
notes: |
  Run npx eslint --no-ignore examples/01-style/lint-findings.tsx: six findings, each a real bug.
```

```slide
type: compare
title: Before and after a style pass
left:
  label: "messy.tsx"
  color: accent
  title: It works, but read it
  items:
    - "props: any, var, ==, nested ternaries"
    - "t, fee, x, comp: names that say nothing"
    - "1500, 50, 60, 85 in the middle of the logic"
right:
  label: "DeliveryNote.tsx + delivery.ts"
  color: teal
  title: Same behaviour, readable
  items:
    - "Typed props, named constants"
    - "deliveryFee(): a rule you can test"
    - "Prettier's layout, one named export"
notes: |
  The test in examples/01-style renders both and compares the HTML: identical before and after a click.
```

```slide
type: compare
title: "Two TypeScripts, for now"
left:
  label: "TypeScript 7"
  color: teal
  title: "npx tsc"
  items:
    - "The native compiler, about 10× faster"
    - "\"@typescript/native\": \"npm:typescript@^7.1.2\""
    - "Type checking in the editor and CI"
right:
  label: "TypeScript 6"
  color: accent
  title: "import \"typescript\""
  items:
    - "The JavaScript API typescript-eslint needs"
    - "\"typescript\": \"npm:@typescript/typescript6@^6.0.2\""
    - "Remove the alias once typescript-eslint supports 7"
notes: |
  This is the TypeScript team's own recommendation from the 7.0 announcement. A good lesson in reading peer-dependency errors.
```

```slide
type: cards
title: Naming that documents itself
cards:
  - title: "PascalCase"
    text: "Components and types: OrderSummary, CartLine."
    icon: "A"
  - title: "camelCase"
    text: "Values and verbs: subtotal, deliveryFee(), applyCoupon()."
    icon: "a"
    color: teal
  - title: "Questions"
    text: "Booleans: isOpen, hasDiscount, canEdit."
    icon: "?"
  - title: "UPPER_CASE"
    text: "Settings: MAX_QTY, PAGE_SIZE."
    icon: "#"
    color: teal
notes: |
  Bad names from real code: data2, del, disc, t, comp. Ask students to rename three from their own ShopLite.
```

```slide
type: diagram
title: Make it automatic
steps:
  - caption: "Format on **save**, check staged files on **commit**, everything on every **pull request**."
    nodes:
      - { id: ed, label: "Editor: format on save", x: 0.3, y: 1.2, w: 3.3, h: 0.9, style: mist }
      - { id: hk, label: "Pre-commit: lint-staged", x: 4.2, y: 1.2, w: 3.4, h: 0.9, style: accent }
      - { id: ci, label: "CI: npm run check", x: 8.2, y: 1.2, w: 3.4, h: 0.9, style: teal }
    edges:
      - [ed, hk]
      - [hk, ci]
notes: |
  CI is the only gate nobody can skip; hooks only make CI failures rarer. Treat warnings as errors there.
```

```slide
type: lab
label: Task
title: "Task 01: a style clean-up"
goal: Make working but messy code pass review without changing what it does.
tasks:
  - "Open `code/tasks/01-style-cleanup/`"
  - "npx prettier --write (layout first)"
  - "Fix ESLint findings one rule at a time"
  - "Rules into pricing.ts; names, types, constants"
  - "npm run task tasks/01-style-cleanup"
starter: code/tasks/01-style-cleanup/
done:
  - "All 4 checks pass; tests unchanged"
notes: |
  The tests pass from the start: the point is to keep them passing. Solution in solutions/01-style-cleanup/.
```

```slide
type: section
title: Component Structure
subtitle: Folders by feature, logic in hooks, one job per component, composition over configuration
```

## Component Structure and Organization

### Folders by feature

Small apps can group files by **type** (`components/`, `hooks/`, `utils/`). As an app grows, a change to one
feature then touches five folders. Grouping by **feature** keeps what changes together in one place:

```text
src/
  app/               store, api, routes, layout: what wires the app together
  components/        shared, generic pieces: Navbar, Modal, Price, Icon
  features/
    cart/            cartSlice.ts, CartPage.tsx, CartLine.tsx, cart.test.tsx
    checkout/        CheckoutPage.tsx, useCheckout.ts, CouponForm.tsx, Totals.tsx
    orders/          OrderPage.tsx, status.ts, orders.test.tsx
  lib/               pure rules with no React: money, delivery, validation
  pages/             pages that aren't a feature: home, about, 404
```

This is ShopLite's layout. Rules that keep it healthy:

- A feature may use `components/` and `lib/`, and another feature's **public** pieces; `lib/` never imports React or
  a feature. Dependencies point one way.
- **Colocate**: a component's test, styles and small helpers sit next to it, and move or get deleted with it.
- **One component per file**, named after it; a file with components exports **only** components (Fast Refresh
  needs this, and `react-refresh/only-export-components` checks it). Rules and constants go in a `.ts` file beside it.
- Prefer **direct imports** (`./features/cart/CartPage.tsx`) over barrel files (`index.ts` re-exporting a folder).
  Barrels hide where things live, slow down tests and builds, and make import cycles easy.

### One job per component

A component that fetches data, holds form state, applies business rules and renders four sections is hard to read,
review, reuse and test. Signs it's time to split: it's longer than a screen, it has more than a few `useState`
calls, you scroll to find where a value is set, or its name needs "And".

Split along these lines:

| Piece | Holds | Example |
|---|---|---|
| **Rules** (`.ts`) | Pure functions: no React | `deliveryFee()`, `discountFor()`, `cartReducer()` |
| **Custom hook** (`useX.ts`) | State, effects, and calls to the rules; returns what the UI needs | `useCheckout(lines)` → `{ lines, changeQty, applyCoupon, totals }` |
| **Presentational components** | Markup for one part; data in props, events out | `CartLines`, `CouponForm`, `Totals` |
| **The feature component** | Connects the hook to the pieces | `CheckoutPanel` |

Splitting this way is the modern form of the old **container / presentational** pattern: the "container" became a
custom hook. Each piece is testable alone: the hook with `renderHook`, the components with plain props, the rules
with no React at all.

### Custom hooks

A custom hook is a function whose name starts with `use` and that calls other hooks. It shares **logic**, not state:
two components calling `useDisclosure()` each get their own `isOpen`.

```ts
export function useDisclosure(initiallyOpen = false) {
  const [isOpen, setIsOpen] = useState(initiallyOpen);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);
  const toggle = useCallback(() => setIsOpen((current) => !current), []);
  return { isOpen, open, close, toggle };
}
```

Good hooks have one purpose, a name that says it (`useProductSearch`, not `useData`), return what the component needs
(an object when there are several values), and don't render anything. Extract a hook when logic repeats, or when it
makes a component readable, not for every two lines.

### Composition: children instead of props

When a component needs many props just to pass them down, or grows a prop for every variation, **pass elements
instead**. `children` (and named "slots" like `header`, `actions`) let the parent decide what goes inside, and solve
most prop drilling without context:

```tsx
// ✘ A prop for every part, passed through layers that don't use them
<ProductCard product={p} showWishlist wishlistLabel="Save" onWishlist={save} badge="New" badgeColor="teal" />

// ✔ The card lays out; the page decides what goes in
<ProductCard product={p} badge={<Badge tone="teal">New</Badge>}>
  <WishlistButton productId={p.id} />
</ProductCard>
```

### Compound components

Components that only make sense together (tabs, accordions, menus, selects) share state through a private context,
and the page composes them freely. The `Tabs` in `examples/02-structure` keeps the roles, ids and arrow-key handling
in one place:

```tsx
import * as Tabs from "./Tabs.tsx";

<Tabs.Root defaultValue="specs">
  <Tabs.List label="Product details">
    <Tabs.Tab value="specs">Specifications</Tabs.Tab>
    <Tabs.Tab value="reviews">Reviews</Tabs.Tab>
  </Tabs.List>
  <Tabs.Panel value="specs">…</Tabs.Panel>
  <Tabs.Panel value="reviews">…</Tabs.Panel>
</Tabs.Root>
```

Each part reads the context through a small hook that throws a clear error outside `<Tabs.Root>`. Exporting the parts
as named components and importing them as a namespace is how Radix and similar libraries do it, and keeps Fast
Refresh working (an `Object.assign(Tabs, { List, Tab })` export doesn't).

### Designing props

- **Few, meaningful props.** Five booleans (`primary`, `small`, `outline`…) allow 32 combinations, most of them
  meaningless; a union says what's allowed: `variant: "primary" | "secondary"`, `size: "sm" | "md"`.
- **Events out, data in**: `onPack(id)`, `onApply(code)`. The child reports; the parent decides.
- **Controlled or uncontrolled, on purpose**: a form field either takes `value` + `onChange` (the parent owns it) or
  keeps its own state (`defaultValue`). Don't switch between them.
- **Pass through what you don't use**: `...rest` onto the underlying element, so `aria-*`, `id` and `className`
  work. In React 19, `ref` is an ordinary prop.
- **Required by default**; optional props get defaults in the parameter list (`size = "md"`).

::: deprecated Default exports and `index.ts` barrels everywhere → named exports and direct imports
#### What it is
`export default function` in every file, and an `index.ts` in every folder re-exporting it, so imports read
`import Button from "components"`.

#### Why it's deprecated
A default export can be imported under any name, so the same component has different names in different files and
renames miss some. Barrels make tools load whole folders to use one file (slower tests, dev server and builds), hide
where code lives, and cause import cycles.

#### What replaced it
Named exports (`export function Button`), imported from the file itself. Default exports only where a tool requires
them (`React.lazy`, some framework route files).

#### When you'll still see it
Create React App templates, many tutorials, and published libraries, where one `index.ts` as the package's entry
point is fine.
:::

::: task Task 02: split a component
`tasks/02-split-component/CheckoutPanel.tsx` is a 110-line function. Split it into `useCheckout.ts` (all state and
rules), `CartLines.tsx`, `CouponForm.tsx` and `Totals.tsx`, with `CheckoutPanel` putting them together. For this task
ESLint allows at most 90 lines per file and 50 per function. The behaviour tests pass now and must keep passing; the
structure tests pass once the files exist.
:::

::: solution
```ts
// useCheckout.ts: state and rules, no markup
export function useCheckout(initialLines: readonly CartLine[]) {
  const [lines, setLines] = useState<CartLine[]>([...initialLines]);
  const [coupon, setCoupon] = useState<string | null>(null);
  const [governorate, setGovernorate] = useState<Governorate | "">("");

  function applyCoupon(input: string): string | null {
    const code = input.trim().toUpperCase();
    if (code === "") return "Enter a coupon code";
    if (!(code in COUPONS)) return `"${code}" isn't a valid coupon`;
    setCoupon(code);
    return null;
  }
  // changeQty…, then the totals, derived during render
  return { lines, changeQty, coupon, applyCoupon, governorate, setGovernorate, totals: { subtotal, discount, delivery, total } };
}
```

```tsx
// CheckoutPanel.tsx: puts the pieces together
const checkout = useCheckout(initialLines);
// …
<CartLines lines={checkout.lines} onChangeQty={checkout.changeQty} />
<CouponForm applied={checkout.coupon} onApply={checkout.applyCoupon} />
<Totals {...checkout.totals} />
```

The interesting decision is the coupon: what's **typed** is `CouponForm`'s own state (nobody else needs it), while
whether a code is **valid** is the hook's rule, returned as an error message. Work in small steps: move the logic into
the hook first while the panel still renders everything, run the tests, then move one piece of markup at a time.
:::

::: ar
عندما يكبر التطبيق نجمع الملفات حسب الميزة (feature) لا حسب النوع، كما في ShopLite: app و components و features و lib و pages، مع اتجاه واحد للاعتماديات، ووضع الاختبار بجانب المكون، ومكون واحد في كل ملف، واستيراد مباشر بدل ملفات index (barrels). لكل مكون مهمة واحدة، وعلامة الحاجة إلى التقسيم أن يطول عن شاشة أو تكثر فيه useState. نقسمه إلى قواعد في ملف ‎.ts، وhook مخصص يحمل الحالة والمنطق، ومكونات عرض تأخذ البيانات في props وترسل الأحداث، ومكون يجمعها. ونستخدم التركيب (composition) عبر children بدل تمرير props كثيرة، والمكونات المركبة (compound components) مثل Tabs التي تتشارك الحالة عبر context خاص. ونصمم props قليلة وواضحة باستخدام union بدل booleans كثيرة.
:::

```slide
type: diagram
title: Split along the seams
steps:
  - caption: "**Before**: one function holds state, rules and four sections of markup."
    nodes:
      - { id: god, label: "CheckoutPanel: 110 lines", x: 3.6, y: 1.2, w: 4.6, h: 1.0, style: accent }
  - caption: "**After**: a hook for the logic, focused components for the markup, a panel that connects them."
    nodes:
      - { id: hook, label: "useCheckout()", x: 0.3, y: 0.4, w: 2.8, h: 0.9, style: teal }
      - { id: panel, label: "CheckoutPanel", x: 4.5, y: 0.4, w: 2.8, h: 0.9, style: accent }
      - { id: lines, label: "CartLines", x: 1.6, y: 2.2, w: 2.4, h: 0.9, style: mist }
      - { id: coupon, label: "CouponForm", x: 4.7, y: 2.2, w: 2.4, h: 0.9, style: mist }
      - { id: totals, label: "Totals", x: 7.8, y: 2.2, w: 2.4, h: 0.9, style: mist }
    edges:
      - [hook, panel]
      - [panel, lines]
      - [panel, coupon]
      - [panel, totals]
notes: |
  Each box is testable alone: renderHook for the hook, plain props for the components.
```

```slide
type: cards
title: Organize by feature
cards:
  - title: "features/"
    text: "cart, checkout, orders: what changes together, lives together."
    icon: "▤"
  - title: "components/"
    text: "Shared and generic: Navbar, Modal, Price."
    icon: "◫"
    color: teal
  - title: "lib/"
    text: "Pure rules, no React: delivery, money, validation."
    icon: "ƒ"
  - title: "Colocate"
    text: "Tests and helpers next to their component; no barrels."
    icon: "⇲"
    color: teal
notes: |
  Open ShopLite's src/ next to this slide. Ask: where would a "recently viewed" feature go?
```

```slide
type: code
title: Compound components
lang: tsx
file: examples/02-structure/Tabs.tsx
steps:
  - caption: "**The page composes**: markup and order are its choice."
    code: |
      import * as Tabs from "./Tabs.tsx";

      <Tabs.Root defaultValue="specs">
        <Tabs.List label="Product details">
          <Tabs.Tab value="specs">Specifications</Tabs.Tab>
          <Tabs.Tab value="reviews">Reviews</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="specs">…</Tabs.Panel>
      </Tabs.Root>
  - caption: "**The parts share a private context**, with a clear error when misused."
    code: |
      const TabsContext = createContext<TabsState | null>(null);

      function useTabs(part: string) {
        const tabs = use(TabsContext);
        if (!tabs) throw new Error(`<Tabs.${part}> must be inside <Tabs.Root>`);
        return tabs;
      }
notes: |
  Try the tabs in npm run dev: arrow keys, Home, End. The behaviour lives in one file; every page gets it free.
```

```slide
type: compare
title: Props that say what's allowed
left:
  label: "Many booleans"
  color: accent
  title: 32 combinations
  items:
    - "<Button primary outline small danger block />"
    - "Which wins: primary or danger?"
    - "A new prop for every variation"
right:
  label: "Unions and children"
  color: teal
  title: Only valid states
  items:
    - "<Button variant=\"danger\" size=\"sm\" />"
    - "badge={<Badge>New</Badge>}, children"
    - "Events out: onPack(id), onApply(code)"
notes: |
  TypeScript rejects variant="primry" at compile time. Booleans can't do that.
```

```slide
type: lab
label: Task
title: "Task 02: split a component"
goal: Turn a 110-line component into a hook and three focused components.
tasks:
  - "Open `code/tasks/02-split-component/`"
  - "Move all state and rules into useCheckout.ts"
  - "Extract CartLines, CouponForm, Totals"
  - "CheckoutPanel connects them"
  - "npm run task tasks/02-split-component"
starter: code/tasks/02-split-component/
done:
  - "Behaviour and structure tests pass"
  - "No file over 90 lines, no function over 50"
notes: |
  Small steps, tests after each. Solution in solutions/02-split-component/.
```

```slide
type: section
title: State Management Patterns
subtitle: Every value has one home; everything else is derived from it
```

## State Management Patterns

### Kinds of state

Most state bugs are state in the wrong place: copied into two places that drift apart, or stored when it could be
worked out. Start by naming what kind of state a value is:

| Kind | Examples | Where it lives |
|---|---|---|
| **Derived** | Totals, counts, filtered lists, "is the form valid?" | Nowhere: calculated during render |
| **Local UI** | Is the menu open? What's typed in the search box? | `useState` in the component that uses it |
| **Shared UI / client** | The cart, the wishlist, the signed-in user | Lifted to a common parent; context; or a store (Redux Toolkit, Zustand) |
| **Server** | Products, orders, reviews | A server cache: RTK Query or TanStack Query, not hand-written `useEffect` + `useState` |
| **URL** | Filters, sort, page, the selected tab of a shareable view | The address: `useSearchParams` |
| **Form** | Field values while editing, errors | The form (uncontrolled with `FormData`, or controlled state); a form library for big forms |

ShopLite follows this table (its README has the same one): products and orders in RTK Query, the cart and session in
Redux slices, filters in the address, menus in component state.

### Derived state: calculate, don't store

If a value can be worked out from props or other state, **don't put it in state**. Copying it with an effect means
an extra render after every change, a moment where the screen shows the old value, and two places that can disagree
(`examples/03-state/Derived.tsx` measures the extra render):

```tsx
// ✘ Stored and synced
const [total, setTotal] = useState(0);
useEffect(() => setTotal(qty * price), [qty, price]); // react-hooks/set-state-in-effect

// ✔ Derived
const total = qty * price;
```

If the calculation is genuinely expensive (measure first), `useMemo` it; it's still derived.

### Lift up, or move down

When two siblings need the same state, **lift it** to their closest common parent and pass it down. When only one
component uses a piece of state, **move it down** into that component: the rest of the tree stops re-rendering when
it changes (the colocation example in the next topic).

### Reducers for related state

When several values change together, or the same change happens from several places, describe the changes as
**actions** and handle them in a **reducer**: a pure function `(state, action) → newState`.

```ts
export type CartAction =
  | { type: "added"; product: Omit<CartLine, "qty">; qty?: number }
  | { type: "qtyChanged"; id: string; qty: number }
  | { type: "removed"; id: string }
  | { type: "couponApplied"; code: string }
  | { type: "cleared" };

export function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "added": { /* … */ }
    case "removed": {
      const lines = state.lines.filter((line) => line.id !== action.id);
      return { lines, coupon: lines.length === 0 ? null : state.coupon }; // the rule lives in one place
    }
    // …
    default: {
      const unhandled: never = action; // a new action type that isn't handled stops compiling
      return unhandled;
    }
  }
}
```

Benefits: every change the state can go through is listed in one type (a **discriminated union**); rules live in one
place; the reducer is tested without React; and `dispatch` always works on the latest state, so two dispatches in
one click both count. Name actions as **events** ("added", "couponApplied"), not setters ("setLines").

Always return **new objects**; never change the state you were given. React compares by reference, so a mutated
object looks unchanged. (Redux Toolkit's `createSlice` lets you write "mutating" code because Immer turns it into
copies.)

### Context: sharing without passing props

Context makes a value available to a whole subtree. It's the right tool for values many components need and that
change rarely: the theme, the signed-in user, a compound component's state. Two habits:

- **Split state and dispatch** into two contexts. Components that only change things (every "Add" button) read the
  dispatch context, which never changes, so they don't re-render when the state does
  (`examples/03-state` measures it).
- **Wrap each context in a hook** (`useCart()`, `useCartDispatch()`) that throws a clear error outside its provider.
  Components never touch the context object.

Every component that reads a context re-renders when its value changes, so one big context for "everything" makes
the whole app re-render on every change. For frequently changing shared state, use a store with selectors.

### Stores and selectors

A **store** keeps state outside React; components **subscribe** to the part they select and re-render only when
that part changes. `examples/03-state/createStore.ts` builds one in 30 lines with `useSyncExternalStore`: this is
what Redux, Zustand and Jotai do underneath.

| | Redux Toolkit | Zustand | Jotai |
|---|---|---|---|
| Model | One store, slices, actions, reducers | One store per feature, plain functions | Many small atoms |
| Size and ceremony | More structure; DevTools with time travel; RTK Query included | Very little code | Very little code |
| Fits | Large apps, many developers, complex flows | Small to medium apps | State that's naturally many independent pieces |

Pick one per app. The pattern is the same: **select the smallest value you need** (`useSelector((s) => s.cart.count)`
rather than the whole cart), and keep derived values in selectors, not in the store.

### Server state is a cache

Products, orders and reviews belong to the server; the app holds a **copy**. Server-cache libraries (RTK Query,
TanStack Query) handle what hand-written `useEffect` fetching gets wrong: loading and error states, caching,
de-duplicating requests, refetching after a change (tags), cancelling stale requests, and race conditions. In
ShopLite, `useGetProductsQuery()` replaces a dozen lines of effects, and placing an order invalidates the products it
changed.

### URL state

Anything a user might want to share, bookmark, or come back to with Back belongs in the address:
`/products?category=Audio&sort=price`. ShopLite's filters do this with `useSearchParams`; the address is the
state, so there's nothing to keep in sync.

::: deprecated "Put everything in Redux" → a server cache, local state and a small store
#### What it is
Apps where every piece of state, including fetched data and form fields, went through a global Redux store with
action-type constants, thunks for every request and hand-written loading flags.

#### Why it's deprecated
Most of that state was server data (now handled better by RTK Query or TanStack Query) or local UI state (simpler in
the component). The boilerplate made simple features slow to build, and every keystroke went through the whole store.

#### What replaced it
State by kind: a server cache for server data, component state for local UI, the URL for shareable state, and a store
(Redux Toolkit, Zustand) only for genuinely shared client state like the cart.

#### When you'll still see it
In many Redux codebases from before 2020. Redux Toolkit's slices and RTK Query let them modernize one feature at a time.
:::

::: task Task 03: state that can't go out of sync
`tasks/03-state-refactor/BundleBuilder.tsx` keeps five pieces of state and copies them with an effect. Three tests
fail: "Add two" adds one (a stale closure), and the 10% discount arrives and leaves one item late (the effect reads
the previous `count`). Write `bundleReducer.ts` (`emptyBundle`, `bundleReducer`, `summary`), use it with
`useReducer`, and remove the effect and the copied state.
:::

::: solution
```ts
export function bundleReducer(state: BundleState, action: BundleAction): BundleState {
  switch (action.type) {
    case "added": {
      const product = PRODUCTS.find((p) => p.id === action.productId);
      if (!product || state.items.length >= MAX_ITEMS) return state; // unchanged: same object
      const item = { key: `item-${state.nextKey}`, product };
      return { items: [...state.items, item], nextKey: state.nextKey + 1 };
    }
    case "removed":
      return { ...state, items: state.items.filter((item) => item.key !== action.key) };
    default: {
      const unhandled: never = action;
      return unhandled;
    }
  }
}

export function summary(state: BundleState) {
  const count = state.items.length;
  const subtotal = state.items.reduce((sum, item) => sum + item.product.price, 0);
  const discount = count >= DISCOUNT_FROM ? Math.round(subtotal * DISCOUNT_RATE) : 0;
  return { count, subtotal, discount, total: subtotal - discount, isFull: count >= MAX_ITEMS };
}
```

```tsx
const [bundle, dispatch] = useReducer(bundleReducer, emptyBundle);
const { count, subtotal, discount, total, isFull } = summary(bundle); // derived every render
```

Both bugs disappear because their causes do: `dispatch` queues actions on the latest state (no stale `items`), and
the discount is worked out from the current items, so it can't be late. The items get their own `key`, because the
same product can be in the bundle twice and an index key would mix up their rows.
:::

::: ar
معظم أخطاء الحالة سببها وجودها في المكان الخطأ: نسختان تختلفان، أو قيمة مخزنة يمكن حسابها. القيم المشتقة مثل المجاميع تُحسب أثناء الـ render ولا تُخزن، وحالة الواجهة المحلية في المكون الذي يستخدمها، والحالة المشتركة تُرفع إلى أب مشترك أو توضع في context أو store، وبيانات الخادم في cache مثل RTK Query، والفلاتر القابلة للمشاركة في الرابط. عندما تتغير قيم مترابطة معاً نستخدم reducer، وهو دالة نقية تصف كل التغييرات كأحداث في union واحد، مع switch شامل بنوع never، ونعيد كائنات جديدة دائماً. ونقسم الـ context إلى حالة و dispatch حتى لا يعاد رسم الأزرار، ونغلفه في hook. وفي الـ store يختار كل مكون أصغر قيمة يحتاجها.
:::

```slide
type: cards
title: Every value has one home
cards:
  - title: "Derived"
    text: "Totals, counts, filters: calculated during render."
    icon: "ƒ"
    color: teal
  - title: "Local"
    text: "useState where it's used; lift up only when shared."
    icon: "◎"
  - title: "Shared client"
    text: "Context for rare changes; a store with selectors for frequent ones."
    icon: "⇄"
    color: teal
  - title: "Server and URL"
    text: "A server cache (RTK Query); shareable state in the address."
    icon: "☁"
notes: |
  Go through ShopLite: where do products, the cart, the session, filters and the open menu live, and why?
```

```slide
type: compare
title: Derived, not synced
left:
  label: "Copied by an effect"
  color: accent
  title: 2 renders per change
  items:
    - "useState(total) + useEffect(setTotal…)"
    - "A moment with the old total on screen"
    - "react-hooks/set-state-in-effect"
right:
  label: "Calculated"
  color: teal
  title: 1 render, always right
  items:
    - "const total = qty * price;"
    - "Nothing to keep in sync"
    - "useMemo only if it's measurably slow"
notes: |
  npm run example 03 shows the counts: 2 renders against 1.
```

```slide
type: code
title: A reducer for related state
lang: ts
file: examples/03-state/cartReducer.ts
steps:
  - caption: "**Every change** the cart can go through, in one type, named as events."
    code: |
      export type CartAction =
        | { type: "added"; product: Omit<CartLine, "qty">; qty?: number }
        | { type: "qtyChanged"; id: string; qty: number }
        | { type: "removed"; id: string }
        | { type: "couponApplied"; code: string }
        | { type: "cleared" };
  - caption: "**Rules in one place**, new objects out, and `never` catches a forgotten case."
    code: |
      case "removed": {
        const lines = state.lines.filter((line) => line.id !== action.id);
        return { lines, coupon: lines.length === 0 ? null : state.coupon };
      }
      default: {
        const unhandled: never = action;
        return unhandled;
      }
notes: |
  The reducer's tests need no React at all. Selectors (itemCount, subtotal) derive the rest.
```

```slide
type: diagram
title: Context split, store with selectors
steps:
  - caption: "**Two contexts**: buttons read dispatch (never changes) and don't re-render when the cart does."
    nodes:
      - { id: p, label: "CartProvider", x: 4.4, y: 0.3, w: 3.0, h: 0.9, style: accent }
      - { id: d, label: "dispatch context", x: 1.0, y: 1.8, w: 3.2, h: 0.9, style: teal }
      - { id: s, label: "state context", x: 7.6, y: 1.8, w: 3.2, h: 0.9, style: mist }
      - { id: b, label: "Add buttons: 1 render", x: 1.0, y: 3.2, w: 3.2, h: 0.8, style: mist }
      - { id: c, label: "Cart badge: re-renders", x: 7.6, y: 3.2, w: 3.2, h: 0.8, style: mist }
    edges:
      - [p, d]
      - [p, s]
      - [d, b]
      - [s, c]
  - caption: "**A store**: each component subscribes to the value it selects, and nothing else."
    nodes:
      - { id: st, label: "store { user, cartCount }", x: 3.9, y: 0.4, w: 4.0, h: 0.9, style: accent }
      - { id: g, label: "useStore(s => s.user)", x: 0.8, y: 2.2, w: 3.8, h: 0.9, style: mist }
      - { id: bd, label: "useStore(s => s.cartCount)", x: 7.2, y: 2.2, w: 4.0, h: 0.9, style: teal }
    edges:
      - [st, g]
      - [st, bd]
notes: |
  createStore.ts is 30 lines with useSyncExternalStore: the core of Redux's and Zustand's React bindings.
```

```slide
type: lab
label: Task
title: "Task 03: state that can't go out of sync"
goal: Replace copied state and an effect with a reducer and derived values.
tasks:
  - "Open `code/tasks/03-state-refactor/`"
  - "Read ESLint's findings: they explain both bugs"
  - "Write bundleReducer.ts: emptyBundle, bundleReducer, summary"
  - "useReducer in BundleBuilder; no effect, keys from items"
  - "npm run task tasks/03-state-refactor"
starter: code/tasks/03-state-refactor/
done:
  - "All 4 checks pass"
  - "The 3 failing tests now pass"
notes: |
  Fix the design, not the symptoms: functional updates would fix "Add two" but leave the late discount.
```

```slide
type: section
title: Best Practices and Performance
subtitle: Measure first; then render less, load less and wait less
```

## Best Practices and Performance Optimization

### Measure first

React is fast by default; most apps are slow in a few specific places. Guessing leads to `useMemo` everywhere and
code that's harder to read and no faster. Measure, fix the biggest cost, measure again.

| Tool | Answers |
|---|---|
| **React DevTools Profiler** | Which components rendered, why, and how long each took. Turn on "Highlight updates when components render" to see re-renders live |
| **Chrome DevTools Performance panel** | Where the main thread's time goes: scripting, layout, painting; long tasks |
| **Core Web Vitals** (Lighthouse, PageSpeed Insights, the `web-vitals` library) | **LCP** (main content shown), **INP** (response to input), **CLS** (layout stability), measured for real users |
| **Bundle analysis** (`vite build` + `rollup-plugin-visualizer`, or `npx vite-bundle-visualizer`) | Which dependencies make the JavaScript big |

Test with throttling (a mid-range phone, "Fast 4G") and a production build (`npm run build && npm run preview`):
development mode is much slower and does extra checks.

### Render less

A component re-renders when its state changes, its parent re-renders, or a context it reads changes. Re-renders are
usually cheap; they matter when a big tree re-renders often (every keystroke, every scroll). In order of preference:

1. **Move state down** (colocate). If typing in a note re-renders the whole product grid, the note's state is too
   high: give the input its own component. No memo needed (`PageBefore` renders the grid on every key, `PageAfter`
   never).
2. **Pass children instead of rendering them**: a component that receives `children` doesn't re-render them when its
   own state changes.
3. **`memo` with stable props**: `memo(Row)` skips a re-render when every prop is the same (`Object.is`). That only
   works if props are stable: a new arrow function or object literal every render defeats it. Use `useCallback` for
   functions (with an updater, `setX((current) => …)`, so it needn't depend on state) and pass primitives or
   stable objects.

```tsx
const MemoRow = memo(Row);

export function Rows({ items }: { items: readonly Item[] }) {
  const [favourites, setFavourites] = useState<ReadonlySet<string>>(new Set());
  const toggle = useCallback((id: string) => setFavourites((set) => toggled(set, id)), []);
  return items.map((item) => (
    <MemoRow key={item.id} item={item} isFavourite={favourites.has(item.id)} onToggle={toggle} />
  ));
}
// Toggling one favourite: 1 row renders instead of 50
```

### The React Compiler

**React Compiler 1.0** (stable since October 2025) is a build-time plugin that adds this memoization automatically:
it works out which values and JSX can be reused and caches them, more precisely than hand-written `useMemo` and
`useCallback`. In Vite:

```ts
// vite.config.ts   (npm install -D @rolldown/plugin-babel @babel/core babel-plugin-react-compiler)
import babel from "@rolldown/plugin-babel";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";

export default defineConfig({ plugins: [react(), babel({ presets: [reactCompilerPreset()] })] });
```

It relies on components following React's rules (pure rendering, no mutation of props or state), which is exactly
what `eslint-plugin-react-hooks` 7 checks: fix those lint errors first, then turn the compiler on. New code can then
skip most manual `memo`, `useMemo` and `useCallback`. Knowing what they do still matters: for code the compiler skips,
for existing codebases, and for reading the Profiler.

### Keys

Keys tell React which item is which between renders. Use a **stable id from the data**. With the index as the key,
reordering, inserting or removing items moves the names but not each row's state: a typed quantity, a checked box or
an open state ends up on the wrong product (`examples/04-performance/Keys.tsx`). Don't generate keys during render
(`Math.random()`): every render then creates new elements.

### Long lists

Rendering 10,000 rows creates 10,000 DOM elements, however fast React is. **Virtualize**: render only the rows in
view (plus a few) with `@tanstack/react-virtual` or `react-window`. Or paginate (ShopLite's admin order list) or load
more as the user scrolls. For very long pages, the CSS property `content-visibility: auto` lets the browser skip
off-screen work.

### Load less

- **Code splitting**: `lazy(() => import("./SalesReport.tsx"))` with `<Suspense>` downloads a component (and its
  dependencies) only when it's rendered. Split by route first (React Router's `lazy`), then by heavy, rarely used
  pieces (charts, editors, maps).
- **Check dependencies** before adding them: a date library for one format call can cost more than the whole app.
  `Intl.DateTimeFormat` and `Intl.NumberFormat` are built in.
- **Images**: the right size (`srcset`, `sizes`), modern formats (AVIF, WebP), `loading="lazy"` below the fold,
  `width` and `height` to prevent layout shift, and `fetchpriority="high"` for the main image.

### Wait less: transitions and deferred values

When an update is slow (filtering 20,000 items), React can keep the page responsive by treating it as **non-urgent**:

- `useDeferredValue(query)` gives a copy of a value that lags behind during fast changes; the input updates
  immediately, the slow list catches up, and its render can be interrupted by the next keystroke.
- `useTransition()` marks a state update as a transition (`startTransition(() => setTab("reviews"))`) and gives
  `isPending` to show that something is happening.

Both improve **INP**: the time between an input and the next paint.

### Effects: the most common source of bugs

An effect synchronizes a component with something **outside** React: a subscription, a timer, the DOM, a non-React
widget. Most other uses are bugs waiting to happen:

| Instead of an effect that… | Do this |
|---|---|
| Copies props or state into state | Calculate it during render |
| Resets state when a prop changes | Give the component a `key` (`<Profile key={userId} />`) |
| Responds to a click by setting state, then acts in an effect | Do it in the event handler |
| Fetches data | A server cache (RTK Query, TanStack Query) or the router's loader |
| Notifies the parent of a change | Call the parent's callback in the same event handler |

When you do need an effect, return a **cleanup** (unsubscribe, clear the timer, abort the request), and list every
dependency: the lint rule is right.

### Errors, accessibility and security are part of quality

- **Error boundaries** around independent parts of the page (React Router's `errorElement`, or a boundary
  component): one broken widget shouldn't blank the whole app.
- **Accessibility**: native elements first (`<button>`, `<a>`, `<dialog>`, labels for inputs); visible focus; check
  with the keyboard and a screen reader. oxlint's `jsx-a11y` rules catch the obvious mistakes.
- **Security**: never render untrusted HTML (`dangerouslySetInnerHTML`); never put secrets in front-end code
  (`VITE_` variables are public); validate on the server too.

### Code review

A good pull request is **small** (a few hundred lines at most, one purpose), passes CI before review, and says
what it does and how to test it. A good review:

- starts with what the change does well, and says clearly whether it's approved;
- labels each comment: **blocking**, **suggestion**, **nit**, **question**, **praise**;
- explains why, and suggests a fix ("use `<Link>` here so it works with the keyboard"), commenting on the code, not
  the person;
- leaves formatting to the tools: if a review argues about layout, add the rule.

::: deprecated `useMemo` and `useCallback` on everything → measure, colocate, and let the React Compiler memoize
#### What it is
Wrapping every value in `useMemo`, every function in `useCallback` and every component in `memo`, "just in case".

#### Why it's deprecated
Memoization has a cost (memory, comparisons, dependency lists to keep right) and only helps when it actually prevents
expensive work. Done everywhere, it makes code harder to read and rarely faster; a wrong dependency list makes it
buggy.

#### What replaced it
Measure with the Profiler; fix structure first (colocate state, pass children); memoize where it measurably helps;
and in new code, the React Compiler, which memoizes automatically and correctly.

#### When you'll still see it
Many codebases written in 2019–2024, and library code that must work without the compiler.
:::

::: task Task 04: a faster order board
`tasks/04-performance/OrderBoard.tsx` re-renders all 40 order rows on every key typed in the courier note and on
every "Mark packed", and keys rows by index, so a selected checkbox jumps to another order after "Newest first".
Fix it in order: keys by id, colocate the note's state, then `memo` the row with a stable `onPack` and no new style
object. The tests count the row's renders.
:::

::: solution
```tsx
const OrderRow = memo(function OrderRow({ order, onPack }: OrderRowProps) {
  useRenderCount("OrderRow");
  return <li style={{ opacity: order.packed ? 0.5 : 1 }}>{/* … */}</li>; // the style is built inside the row
});

function CourierNote() {
  const [note, setNote] = useState(""); // typing re-renders only this
  return <label>Note for the courier <input value={note} onChange={(e) => setNote(e.target.value)} /></label>;
}

export function OrderBoard({ initialOrders }: { initialOrders: readonly Order[] }) {
  const [orders, setOrders] = useState<readonly Order[]>(initialOrders);
  const [newestFirst, setNewestFirst] = useState(false);
  const pack = useCallback((id: string) => {
    setOrders((current) => current.map((o) => (o.id === id ? { ...o, packed: true } : o)));
  }, []); // one function for the board's whole life
  const shown = newestFirst ? orders.toReversed() : orders;
  // …
  {shown.map((order) => <OrderRow key={order.id} order={order} onPack={pack} />)}
}
```

Each fix answers one test. Colocating the note needed no memo at all, which is why it comes before memo. The updater
form in `pack` is what makes `useCallback` work with an empty dependency list; without it, `pack` would depend on
`orders` and change after every packing. Packing one order now changes one `order` object, so only that row's props
differ.
:::

::: ar
نقيس أولاً ثم نصلح الأكبر ثم نقيس مرة أخرى، بأدوات مثل React DevTools Profiler ولوحة الأداء في Chrome ومقاييس Core Web Vitals (LCP و INP و CLS) وتحليل حجم الحزمة، وعلى نسخة الإنتاج. لتقليل إعادة الرسم ننقل الحالة إلى أسفل أولاً، ثم نمرر children، ثم نستخدم memo مع props ثابتة عبر useCallback. ويضيف React Compiler 1.0 هذا التخزين تلقائياً إذا اتبع الكود قواعد React التي يفحصها eslint-plugin-react-hooks. نستخدم مفاتيح ثابتة من البيانات لا الفهرس، ونعرض القوائم الطويلة جزئياً (virtualization)، ونقسم الكود بـ lazy، ونستخدم useDeferredValue و useTransition للتحديثات البطيئة. ونتجنب الـ effects إلا للتزامن مع شيء خارج React. والجودة تشمل حدود الأخطاء وإمكانية الوصول والأمان، ومراجعة الكود بتعليقات محددة ومصنفة ولطيفة.
:::

```slide
type: diagram
title: Render less, in this order
steps:
  - caption: "**1 Colocate**: state that one part uses lives in that part."
    nodes:
      - { id: pg, label: "Page", x: 4.5, y: 0.3, w: 2.8, h: 0.8, style: mist }
      - { id: nt, label: "GiftNote (owns its state)", x: 0.8, y: 2.0, w: 4.4, h: 0.9, style: teal }
      - { id: gr, label: "ProductGrid: 0 renders", x: 6.6, y: 2.0, w: 4.4, h: 0.9, style: mist }
    edges:
      - [pg, nt]
      - [pg, gr]
  - caption: "**2 Stable props**, then **3 memo** (or the React Compiler): one row renders, not fifty."
    nodes:
      - { id: ls, label: "Rows: useCallback(toggle)", x: 3.9, y: 0.3, w: 4.0, h: 0.8, style: accent }
      - { id: r1, label: "MemoRow (changed)", x: 0.6, y: 2.0, w: 3.4, h: 0.9, style: teal }
      - { id: r2, label: "MemoRow (skipped)", x: 4.2, y: 2.0, w: 3.4, h: 0.9, style: mist }
      - { id: r3, label: "MemoRow (skipped)", x: 7.8, y: 2.0, w: 3.4, h: 0.9, style: mist }
    edges:
      - [ls, r1]
      - [ls, r2]
      - [ls, r3]
notes: |
  npm run example 04: grid renders 6 vs 1; rows 100 vs 51. Then show the same in the Profiler with npm run dev.
```

```slide
type: cards
title: Measure first
cards:
  - title: "React Profiler"
    text: "What rendered, why, and how long it took."
    icon: "⏱"
  - title: "Performance panel"
    text: "Long tasks on the main thread."
    icon: "▦"
    color: teal
  - title: "Core Web Vitals"
    text: "LCP, INP, CLS: what real users feel."
    icon: "♥"
  - title: "Bundle analysis"
    text: "Which dependency makes the JavaScript big."
    icon: "◰"
    color: teal
notes: |
  Always measure a production build with CPU throttling. Development mode is several times slower.
```

```slide
type: code
title: The React Compiler
lang: ts
file: vite.config.ts
steps:
  - caption: "**Turn it on** in Vite with the Babel preset."
    code: |
      import babel from "@rolldown/plugin-babel";
      import react, { reactCompilerPreset } from "@vitejs/plugin-react";

      export default defineConfig({
        plugins: [react(), babel({ presets: [reactCompilerPreset()] })],
      });
  - caption: "**Before you do**: fix the rules it relies on. eslint-plugin-react-hooks 7 checks them."
    lang: text
    code: |
      react-hooks/purity             rendering has no side effects
      react-hooks/immutability       props and state are never mutated
      react-hooks/refs               refs aren't read during render
      react-hooks/set-state-in-render, set-state-in-effect …
notes: |
  Stable since October 2025. New code can skip most manual memo; knowing why memo works still matters.
```

```slide
type: compare
title: Keys from the data
left:
  label: "key={index}"
  color: accent
  title: State stays behind
  items:
    - "Sort the list: names move, inputs don't"
    - "The quantity typed for Stand 3 now belongs to Cable 1"
    - "Selections jump to the wrong order"
right:
  label: "key={item.id}"
  color: teal
  title: State moves with its item
  items:
    - "React matches rows by id"
    - "Each row keeps its own input and checkbox"
    - "Never Math.random() during render"
notes: |
  Try it in npm run dev: type a quantity, then press "Cheapest first" in both lists.
```

```slide
type: cards
title: Load less, wait less
cards:
  - title: "lazy + Suspense"
    text: "Download the report when it's opened, not before."
    icon: "⇣"
  - title: "Virtualize"
    text: "10,000 rows: render the 20 in view."
    icon: "≡"
    color: teal
  - title: "useDeferredValue"
    text: "The input stays instant; the list catches up."
    icon: "⏳"
  - title: "Fewer effects"
    text: "Derive, use events, use a server cache."
    icon: "✂"
    color: teal
notes: |
  The deferred search in npm run dev filters 20,000 items: compare typing with CPU throttling on.
```

```slide
type: lab
label: Task
title: "Task 04: a faster order board"
goal: Make one change re-render one row, and keep selections with their orders.
tasks:
  - "Open `code/tasks/04-performance/`"
  - "Key the rows by order id"
  - "Move the courier note's state into its own component"
  - "memo the row; stable onPack with an updater; no new style object"
  - "npm run task tasks/04-performance"
starter: code/tasks/04-performance/
done:
  - "All 4 checks pass"
  - "Typing: 0 row renders; packing: 1"
notes: |
  Extra: render 2,000 orders and record before/after in the React Profiler.
```

```slide
type: lab
label: Homework
title: "Homework: a style kit and a code review"
goal: Give your ShopLite the team setup, then review a teammate's pull request.
tasks:
  - "EditorConfig, Prettier: one formatting commit"
  - "ESLint 10 flat config (TypeScript 6 alias), zero warnings"
  - "husky + lint-staged; CONTRIBUTING.md"
  - "Review homework/pull-request.diff: 10+ labelled comments"
starter: code/homework/
done:
  - "format:check, lint, typecheck, test pass"
  - "REVIEW.md with a decision"
notes: |
  Model review in solutions/homework/REVIEW.md: 14 comments, 5 blocking. Share it after students hand in.
```

## Homework

Two parts, both in `code/homework/`.

**Part A: a style kit for your ShopLite.** Add EditorConfig and Prettier, and format the whole project in one commit
listed in `.git-blame-ignore-revs`. Add ESLint 10 with a flat config (`@eslint/js`, `typescript-eslint` type-checked
with the TypeScript 6 alias, `eslint-plugin-react-hooks` `recommended-latest`, `eslint-plugin-react-refresh`,
`eslint-config-prettier` last), and fix every finding or turn the rule off with a comment saying why. Add a pre-commit
hook (`husky` + `lint-staged`) and a one-page `CONTRIBUTING.md` with your naming, folder, state and review conventions.
Hand in the repository with `format:check`, `lint`, `typecheck` and `test` passing.

**Part B: review a pull request.** `pull-request.diff` adds "Recently viewed products" to ShopLite. Copy
`REVIEW-TEMPLATE.md` to `REVIEW.md` and write at least ten labelled comments (blocking, suggestion, nit, question,
praise) covering style, structure, state, performance, accessibility and security, each with what, why and a
suggested fix, and a decision. The model review (`solutions/homework/REVIEW.md`) finds fourteen issues, five of them
blocking: HTML injection through `dangerouslySetInnerHTML`, a crash on a first visit, a side effect during render, a
hard-coded `localhost` URL that bypasses RTK Query, and a clickable `div` that keyboards can't reach.

::: mistakes
- Arguing about formatting in reviews instead of letting Prettier decide; formatting and logic changes in one commit.
- Running Prettier as an ESLint rule, or leaving `eslint-config-prettier` out (or not last).
- Turning off a rule on every line it fires (`eslint-disable`) instead of fixing the code or the config, with a reason.
- Lint warnings that nobody fixes; CI that doesn't fail on them.
- Forcing an install past a peer-dependency error instead of reading why (TypeScript 7 and typescript-eslint).
- `any`, abbreviations, numbered names, magic numbers, comments that repeat the code, commented-out code.
- Files that export components and helpers together; default exports and barrels everywhere.
- Components that do everything; props for every variation; prop drilling where `children` would do.
- Storing derived values; copying props into state with an effect; two copies of the same data.
- One giant context for the whole app; selecting the whole store instead of the value needed.
- Fetching with `useEffect` + `useState` by hand, without cleanup, races or errors handled.
- `useMemo` everywhere without measuring; `useCallback` that depends on the state it updates.
- Index keys on lists that change order; `Math.random()` keys.
- Optimizing in development mode, without the Profiler, on a fast laptop.
:::

::: discussion
1. Your team can't agree on tabs or spaces. How do you end the argument for good?
2. When is it right to turn off a lint rule for the whole project, and how do you record that decision?
3. Feature folders or type folders for a 10-page app? For a 200-page app? Where does a component used by two features go?
4. A component takes 14 props. What questions would you ask before splitting it?
5. Which ShopLite state would you move if the app had to work offline? What about if two tabs could edit the cart?
6. With the React Compiler on, do you still need to understand `memo` and `useCallback`? Why?
7. What makes a code review comment useful rather than hurtful? Rewrite "this is wrong" three better ways.
:::

::: quiz
1. What's the difference between what a formatter and a linter decide?
2. Why does `eslint-config-prettier` go last in the flat config?
3. Why does a project using TypeScript 7 also install TypeScript 6 under the name `typescript`?
4. What does `react-hooks/exhaustive-deps` protect against? Give an example.
5. Why should a file with React components export only components?
6. Give a better name for each: `data2`, `del`, a boolean `open`, a function `user()` that fetches a user.
7. What's wrong with `if (total >= 1500)` in the middle of a component, and how do you fix it?
8. Why format an existing project in one separate commit, and what is `.git-blame-ignore-revs` for?
9. What are the four pieces you split a large component into, and what does each hold?
10. When do `children` and composition solve prop drilling without context?
11. What is a compound component? Name two UI components that fit the pattern.
12. Why should a boolean-heavy props API become unions?
13. Name four kinds of state and where each lives.
14. Why is copying props into state with an effect a problem? What should you do instead?
15. What are three benefits of a reducer with a discriminated union of actions?
16. Why split a context into a state context and a dispatch context?
17. Why does selecting the whole store re-render a component more often than selecting one value?
18. List three things to try, in order, when a list re-renders too often.
19. What does the React Compiler do, and what must code follow for it to work?
20. Why are index keys a bug when a list can be reordered?
21. What do `useDeferredValue` and `useTransition` improve, and which Web Vital measures it?
22. Name three labels for review comments and what each means.
:::

::: answers
1. A formatter decides layout only (line breaks, quotes, spacing) and never changes behaviour; a linter reports code that is likely wrong, risky or against team rules.
2. It turns off rules that only concern formatting; later entries override earlier ones, so it must come after every config that might turn them on.
3. `tsc` from TypeScript 7 is used for type checking, but typescript-eslint needs TypeScript 6's JavaScript API, which it imports as `typescript`.
4. Effects and memoized values that use a value without listing it, so they keep using an old value: an effect that fetches `orderId` with `[]` keeps showing the first order.
5. So Fast Refresh can update the components while keeping their state; a file that also exports helpers or constants makes it reload instead.
6. Examples: `recentProducts`, `deliveryFee`, `isOpen`, `fetchUser` or `loadUser`.
7. The number hides a business rule; name it once (`const FREE_DELIVERY_FROM = 1500;`) and move the rule into a function such as `deliveryFee()`.
8. So the formatting change doesn't hide or mix with real changes; `.git-blame-ignore-revs` tells `git blame` and GitHub to skip that commit.
9. Rules (pure functions in `.ts`), a custom hook (state and logic), presentational components (markup from props, events out), and a feature component that connects them.
10. When a component only passes props through to its children: the parent can pass the finished elements as `children` or slots instead.
11. Components that share state through a private context and are composed by the page, like `Tabs.Root`, `Tabs.List`, `Tabs.Tab`, `Tabs.Panel`; tabs, accordions, menus, selects.
12. Booleans allow many meaningless combinations; a union lists only the valid values, and TypeScript rejects anything else.
13. Any four: derived (calculated during render), local UI (`useState` where used), shared client (lifted, context or a store), server (a server cache), URL (`useSearchParams`), form (the form).
14. It costs an extra render, briefly shows the old value, and creates two copies that can disagree; calculate the value during render instead.
15. Any three: every change is listed in one type; rules live in one place; it's a pure function tested without React; `dispatch` always uses the latest state; a `never` check catches unhandled actions.
16. Components that only dispatch read a context whose value never changes, so they don't re-render when the state changes.
17. The whole store object changes on every update, so the component re-renders after any change; one selected value changes only when that value does.
18. Colocate state (move it down), pass children instead of rendering them, then `memo` the rows with stable props (`useCallback`, no new objects), or enable the React Compiler.
19. It memoizes components, values and functions automatically at build time; code must follow React's rules: pure rendering, no mutation of props, state or values used in render.
20. Rows keep their state (inputs, checkboxes) by key; after a reorder the same index refers to a different item, so the state appears on the wrong item.
21. They keep the page responsive while slow updates render; INP (Interaction to Next Paint).
22. Any three: blocking (must change before merging), suggestion (worth doing, can wait), nit (small, optional), question (asking to understand), praise (done well).
:::

```slide
type: quiz
question: "Prettier and ESLint disagree about a line break. What's the right setup?"
options:
  - "Run Prettier as an ESLint rule"
  - "Turn off Prettier for that file"
  - "eslint-config-prettier last in the flat config"
  - "Fix it by hand in review"
answer: 2
explain: "eslint-config-prettier switches off ESLint's layout rules; Prettier alone decides formatting."
```

```slide
type: quiz
question: "The cart's total is in useState and kept in sync by an effect. The fix?"
options:
  - "Calculate it during render"
  - "Add the missing dependency"
  - "Move it into context"
  - "Wrap it in useCallback"
answer: 0
explain: "Derived values aren't state: calculating them removes the extra render and the chance to disagree."
```

```slide
type: quiz
question: "Typing in a note re-renders a 500-item grid. What do you try first?"
options:
  - "memo on the grid"
  - "useMemo on the items"
  - "Virtualize the grid"
  - "Move the note's state into its own component"
answer: 3
explain: "Colocate first: if the grid's parent doesn't re-render, nothing needs memoizing."
```

```slide
type: quiz
question: "Which review comment is most useful?"
options:
  - "This is wrong."
  - "blocking: a div with onClick can't be used with the keyboard; use <Link to=…> like ProductCard"
  - "nit: I'd write this differently"
  - "Please fix the formatting"
answer: 1
explain: "Labelled, explains why, and suggests a specific fix. Formatting should be a tool's job."
```

```slide
type: recap
items:
  - "Tools decide style: EditorConfig, Prettier, ESLint 10 (+ oxlint), in the editor, the hook and CI"
  - "Names, types and constants that explain the code; comments that say why"
  - "Feature folders; rules, hooks and focused components; composition and compound components"
  - "Every value has one home: derive, colocate, reduce, share with care, cache server data"
  - "Measure, then colocate, stabilize, memo or compile; real keys; split, defer, fewer effects"
  - "Reviews: small PRs, labelled comments, a clear decision"
notes: |
  Next course: Docker. ShopLite gets its whole stack (MongoDB, the API, the shop) in Docker Compose.
```
