---
track: React Track
course: TypeScript
courseShort: TS
courseNo: "06"
session: 4
title: Practical Applications and Best Practices
subtitle: Errors, debugging, code quality, refactoring and a real conversion
glyph: "TS"
version: "1.0"
objectives:
  - Handle errors in TypeScript, including unknown catch variables, custom error classes, cause, and choosing between throwing and returning a Result
  - Validate data from outside the program with type guards and assertion functions
  - Debug TypeScript with the editor, the VS Code debugger and source maps, and read compiler errors quickly
  - Raise code quality with extra strict flags, a linter, and rules against any and @ts-ignore
  - Refactor code safely in small, typed, tested steps
  - Convert a JavaScript React app to TypeScript, one file at a time, and use the compiler to find its bugs
prerequisites:
  - "Sessions 1 to 3"
  - "`npm install` in `code/`"
  - "VS Code, with the `code` folder opened as the workspace (for the debugger configuration)"
materials:
  - "`slides.pptx`: presentation deck"
  - "`code/examples/`: errors, Result vs throw, validation, debugging, strict flags, refactoring before and after, migrating JavaScript"
  - "`code/tasks/` and `code/solutions/`: error handling, validation, refactoring a checkout (checked by tsc and Vitest)"
  - "`code/hands-on/starter/`: a JavaScript React cart with five bugs to convert to TypeScript"
  - "`../project/`: the course project, ShopLite milestone 4 (typed models)"
outline:
  - Error Handling and Debugging
  - Code Quality and Refactoring
  - Hands-on Projects
flow:
  - "Errors: unknown in catch, custom errors, cause, finally"
  - "Throw or return a Result; validating outside data; task 01"
  - "Type guards and assertion functions; task 02"
  - "Debugging: reading errors, the VS Code debugger, source maps; @ts-ignore"
  - "Code quality: strict flags, linting, no any; TSLint"
  - "Refactoring in small steps; task 03"
  - "Migrating JavaScript: allowJs, @ts-check, JSDoc"
  - "Hands-on: convert the cart app; the course project; quiz"
titleNotes: |
  The last TypeScript session is about using it well in real projects: what to do when things fail, how to find bugs,
  how to keep code clean, and how to bring TypeScript into an existing JavaScript app. The hands-on conversion is the
  centrepiece: students watch the compiler find five real bugs.
agendaNotes: |
  Three parts. Errors and debugging, with two tasks. Code quality and refactoring, with one task. Then the hands-on
  conversion, and the course project brief (ShopLite milestone 4).
---

# Practical Applications and Best Practices

The first three sessions taught the language and how it fits React. This one is about **using it well**: handling the
failures every real program meets, finding bugs quickly, keeping code clean as it grows, changing it safely, and bringing
TypeScript into code that started as JavaScript. Most teams adopt TypeScript into an existing project rather than starting
fresh, so the last part of the session is a hands-on conversion of a small JavaScript React app with five real bugs.

::: tip
Open the `code` folder itself in VS Code (File → Open Folder), not the course folder: the debugger configuration in
`.vscode/launch.json` is found relative to the opened folder.
:::

::: ar
هذه السيشن عن استخدام TypeScript بشكل جيد في المشاريع الحقيقية: التعامل مع الأخطاء، وإيجاد الـ bugs بسرعة، والحفاظ على جودة الكود، وتغييره بأمان، وإدخال TypeScript في مشروع بدأ بـ JavaScript.
أغلب الفرق تضيف TypeScript إلى مشروع موجود، ولذلك الجزء الأخير تمرين عملي: تحويل تطبيق React صغير بـ JavaScript فيه خمسة bugs حقيقية.
افتح مجلد code نفسه في VS Code حتى يعمل إعداد الـ debugger.
:::

```slide
type: section
title: Error Handling and Debugging
subtitle: When things fail, and how to find out why
```

## Error Handling and Debugging

### Catch variables are `unknown`

JavaScript lets you `throw` anything: an `Error`, a string, a number, an object. So TypeScript can't know what a `catch`
receives. With `strict` on (which turns on `useUnknownInCatchVariables`), the catch variable is **`unknown`**, and you
must narrow it before reading `.message`:

```ts
try {
  JSON.parse(saved);
} catch (error) {
  // error: unknown
  console.log(error.message);                              // error: 'error' is of type 'unknown'
  if (error instanceof SyntaxError) console.log(error.message);   // fine: narrowed
}
```

A small helper turns any thrown value into an `Error`, so the rest of the code can rely on `.message`:

```ts
export function toError(value: unknown): Error {
  if (value instanceof Error) return value;
  if (typeof value === "string") return new Error(value);
  return new Error(JSON.stringify(value));
}
```

- `instanceof Error` can fail for errors created in another realm (an iframe, a worker). **`Error.isError(value)`**, new
  in ES2026, checks reliably; it's in recent browsers and Node.js 24+, but not Node.js 22, so the examples use
  `instanceof`.
- Promise rejections are `unknown` too: type the `.catch((error: unknown) => ...)` parameter explicitly, as the
  `ServicesDemo` did in Session 3.

```slide
type: bullets
title: "catch (error): unknown"
items:
  - "JavaScript can **throw anything**, not just Errors"
  - "Strict mode: the catch variable is **unknown**"
  - "Narrow with **instanceof** before using it"
  - "A **toError** helper: one place to turn values into Errors"
  - "Promise .catch: type the parameter as unknown"
visual:
  code: |
    try {
      JSON.parse(saved);
    } catch (error) {
      // error: unknown
      if (error instanceof
          SyntaxError) {
        show(error.message);
      }
    }
  lang: ts
  file: examples/01-errors/errors.ts
notes: |
  Run node examples/01-errors/errors.ts. Line 3 of the output comes from throw "a string, not an Error": legal, and the
  reason catch can't assume an Error.
```

### Custom error classes

A custom error class gives each kind of failure a **name**, **extra data**, and a type you can check with `instanceof`:

```ts
export class ValidationError extends Error {
  override name = "ValidationError";
  readonly field: string;

  constructor(field: string, message: string, options?: ErrorOptions) {
    super(message, options);
    this.field = field;
  }
}

export class HttpError extends Error {
  override name = "HttpError";
  readonly status: number;

  constructor(status: number, url: string) {
    super(`${url}: HTTP ${status}`);
    this.status = status;
  }
}
```

- Set `name`, so logs and stack traces say `ValidationError: ...` instead of `Error: ...`.
- `override` is required on `name` with `noImplicitOverride`, because `Error` already has one.
- Write the field and its assignment rather than a parameter property, which `erasableSyntaxOnly` rejects (Session 2).
- **Wrap** low-level errors in meaningful ones and keep the original as the **`cause`**:
  `throw new Error("Saved settings are damaged", { cause: error })`. Logs and the debugger show both.
- **`finally`** runs whether or not something was thrown: use it to hide a spinner or release a resource.

One function can then turn any error into a message for the user:

```ts
export function describeError(error: unknown): string {
  if (error instanceof ValidationError) return `${error.field}: ${error.message}`;
  if (error instanceof HttpError) return error.status >= 500 ? "The server had a problem. Try again." : "We couldn't find that.";
  return "Something went wrong.";
}
```

Never show raw technical messages (`Cannot read properties of undefined`) to customers: log them, and show something
they can act on.

```slide
type: code
title: Custom error classes
lang: ts
file: examples/01-errors/errors.ts
steps:
  - caption: "A **name** and **extra data**; the options pass `cause` through."
    code: |
      export class ValidationError extends Error {
        override name = "ValidationError";
        readonly field: string;

        constructor(field: string, message: string, options?: ErrorOptions) {
          super(message, options);
          this.field = field;
        }
      }
  - caption: "**Wrap** a low-level error, keeping it as the **cause**."
    code: |
      function loadSettings(json: string) {
        try {
          return JSON.parse(json) as Settings;
        } catch (error) {
          throw new Error("Saved settings are damaged", { cause: error });
        }
      }
  - caption: "**instanceof** picks the right message for the user."
    code: |
      export function describeError(error: unknown): string {
        if (error instanceof ValidationError)
          return `${error.field}: ${error.message}`;
        if (error instanceof HttpError)
          return error.status >= 500 ? "The server had a problem. Try again." : "We couldn't find that.";
        return "Something went wrong.";
      }
notes: |
  The "as Settings" in step 2 is a trust gap, like Session 3's JSON.parse. Validation, coming up next, closes it.
```

### Throw, or return a Result?

Session 2 introduced `Result<T, E>`. Both styles have a place:

```ts
// Throw: the signature doesn't say it can fail, and callers can forget try/catch
function parseQtyOrThrow(text: string): number;

// Result: failure is in the type, and the caller must check ok before using value
function parseQty(text: string): Result<number>;
```

- **Return a `Result`** for failures that are **expected** and that the caller should handle: invalid input, a coupon
  that doesn't exist, an order that can't be cancelled. The type forces the check.
- **Throw** for failures that are **unexpected** or that the immediate caller can't do anything about: a bug, a missing
  configuration, a network that's down. Something higher up (an error boundary, a request handler) catches them.
- At the edge of code you don't control (a library that throws), an `attempt(fn)` helper converts a throw into a
  `Result`.
- React's **error boundaries** catch errors thrown while rendering, so one broken component doesn't blank the page; the
  React course covers them.

```slide
type: compare
title: Throw or return a Result?
left:
  label: Throw
  color: accent
  title: Unexpected failures
  items:
    - "Bugs, missing config, network down"
    - "Caught higher up: boundary, handler"
    - "The type doesn't show it can fail"
right:
  label: Result
  color: teal
  title: Expected failures
  items:
    - "Invalid input, unknown coupon"
    - "The caller must check ok"
    - "Failure is part of the type"
notes: |
  Run node examples/02-result-or-throw/result.ts. Ask students which ShopLite functions should return Results:
  parsing a quantity, applying a coupon, cancelling an order. Loading the product list should throw.
```

```slide
type: code
title: Two ways to report a failure
lang: ts
file: examples/02-result-or-throw/result.ts
steps:
  - caption: "**Throw**: the signature hides the failure."
    code: |
      export function parseQtyOrThrow(text: string): number {
        const qty = Number(text);
        if (!Number.isInteger(qty) || qty < 1 || qty > 5)
          throw new ValidationError("qty", "Choose a quantity from 1 to 5");
        return qty;
      }
  - caption: "**Result**: failure is in the type; the caller must check `ok`."
    code: |
      export function parseQty(text: string): Result<number> {
        const qty = Number(text);
        if (!Number.isInteger(qty) || qty < 1 || qty > 5)
          return { ok: false, error: "Choose a quantity from 1 to 5" };
        return { ok: true, value: qty };
      }

      const r = parseQty(input);
      if (r.ok) add(r.value); else show(r.error);
notes: |
  attempt(fn) in the same file converts a throwing call into a Result: attempt(() => JSON.parse(text)).
```


::: ar
في TypeScript المتغير في catch نوعه unknown لأن JavaScript تسمح برمي أي شيء، فيجب الفحص بـ instanceof قبل استخدام message، ودالة مثل toError تحوّل أي قيمة إلى Error.
الـ custom error classes تعطي كل نوع من الأخطاء اسماً وبيانات إضافية، و cause يحفظ الخطأ الأصلي عند تغليفه بخطأ أوضح، و finally تعمل دائماً.
اعرض للعميل رسالة مفهومة وليس الرسالة التقنية.
استخدم Result للأخطاء المتوقعة التي يجب أن يتعامل معها من يستدعي الدالة، واستخدم throw للأخطاء غير المتوقعة التي يمسكها مستوى أعلى مثل error boundary.
:::

```slide
type: lab
label: Task
title: "Task 01: error handling"
goal: Two error classes, helpers for unknown errors, and messages for customers.
tasks:
  - "Open `tasks/01-errors/errors.ts`"
  - "ValidationError and HttpError with name and extra fields"
  - "toError(value: unknown): Error"
  - "parseQuantity throws a ValidationError"
  - "describeError, and loadCart with a cause"
  - "`npm run task tasks/01-errors`"
starter: code/tasks/01-errors/
done:
  - "No type errors, including types.check.ts"
  - "All 6 tests pass"
notes: |
  A common slip: parseQuantity("") returns 0 from Number(""), which is not an integer from 1 to 5, so it's rejected,
  but students who check isNaN only will accept it. The test includes "".
```

::: task Task 01: Error handling
Open `code/tasks/01-errors/errors.ts`. Write `ValidationError` (with a `field`) and `HttpError` (with a `status`), each
with a `name`; `toError`, which turns any value into an `Error`; `parseQuantity`, which throws a `ValidationError` unless
the text is a whole number from 1 to 5; `describeError`, which turns any error into the customer messages in the
comments; and `loadCart`, which wraps a JSON parse error in `new Error("Saved cart is damaged", { cause })`. Run
`npm run task tasks/01-errors`.
:::

::: solution
```ts
export class ValidationError extends Error {
  override name = "ValidationError";
  readonly field: string;
  constructor(field: string, message: string, options?: ErrorOptions) {
    super(message, options);
    this.field = field;
  }
}

export class HttpError extends Error {
  override name = "HttpError";
  readonly status: number;
  constructor(status: number, url: string) {
    super(`${url}: HTTP ${status}`);
    this.status = status;
  }
}

export function toError(value: unknown): Error {
  if (value instanceof Error) return value;
  if (typeof value === "string") return new Error(value);
  return new Error(JSON.stringify(value));
}

export function parseQuantity(text: string): number {
  const qty = Number(text);
  if (text.trim() === "" || !Number.isInteger(qty) || qty < 1 || qty > 5) {
    throw new ValidationError("qty", "Choose a quantity from 1 to 5");
  }
  return qty;
}

export function describeError(error: unknown): string {
  if (error instanceof ValidationError) return `${error.field}: ${error.message}`;
  if (error instanceof HttpError) {
    if (error.status === 404) return "We couldn't find that.";
    if (error.status >= 500) return "The server had a problem. Try again.";
    return `Something went wrong (HTTP ${error.status}).`;
  }
  return "Something went wrong.";
}

export function loadCart(json: string | null): unknown {
  if (json === null) return [];
  try {
    return JSON.parse(json) as unknown;
  } catch (error) {
    throw new Error("Saved cart is damaged", { cause: error });
  }
}
```
:::

### Validating data from outside

Session 3's rule: **types end at the edges** of the program. Network responses, `localStorage`, URL parameters, form
data and files all arrive without types. Two tools check them:

```ts
// A type guard returns a boolean: use it in if, filter and find
export function isGovernorate(value: unknown): value is Governorate {
  return typeof value === "string" && (GOVERNORATES as readonly string[]).includes(value);
}

// An assertion function throws instead; after the call, TypeScript knows the type
export function assertProduct(value: unknown, position: number): asserts value is Product {
  if (!isRecord(value)) throw new ValidationError(`Product ${position}`, "is not an object");
  if (typeof value.id !== "string" || value.id === "") throw new ValidationError(`Product ${position}`, "needs an id");
  if (typeof value.price !== "number" || value.price <= 0) throw new ValidationError(`Product ${position}`, "needs a positive price");
  // ...
}

assertProduct(item, 1);
item.price;            // item: Product from here on
```

A tolerant parser keeps the good items and reports the bad ones, so one broken product doesn't blank the shop:

```ts
export function parseProducts(data: unknown): { products: Product[]; issues: string[] } {
  if (!Array.isArray(data)) return { products: [], issues: ["Expected a list of products"] };
  const products: Product[] = [];
  const issues: string[] = [];
  data.forEach((item: unknown, i) => {
    try {
      assertProduct(item, i + 1);
      products.push(item);
    } catch (error) {
      if (!(error instanceof ValidationError)) throw error;   // a real bug: don't hide it
      issues.push(`${error.field} ${error.message}`);
    }
  });
  return { products, issues };
}
```

- An assertion function must be declared with a full type (a `function` declaration, or a variable with an explicit
  type); TypeScript can't use one that's only inferred.
- Guards and assertions are trusted: if the check is wrong, the type is wrong. Test them (Task 02 does).
- **Schema libraries** (Zod, Valibot, ArkType) describe the shape once and give both the check and the type
  (`type Product = z.infer<typeof ProductSchema>`). They're worth it in larger apps; hand-written guards are fine for a few
  types and show what the libraries do.

```slide
type: code
title: Type guards and assertion functions
lang: ts
file: examples/03-validation/validate.ts
steps:
  - caption: "A **type guard** returns a boolean."
    code: |
      export function isGovernorate(value: unknown): value is Governorate {
        return typeof value === "string"
          && (GOVERNORATES as readonly string[]).includes(value);
      }

      if (isGovernorate(saved)) setGovernorate(saved);
  - caption: "An **assertion function** throws; after it, the type is known."
    code: |
      export function assertProduct(value: unknown, n: number): asserts value is Product {
        if (!isRecord(value)) throw new ValidationError(`Product ${n}`, "is not an object");
        if (typeof value.id !== "string") throw new ValidationError(`Product ${n}`, "needs an id");
        if (typeof value.price !== "number") throw new ValidationError(`Product ${n}`, "needs a price");
      }

      assertProduct(item, 1);
      item.price;   // item: Product
  - caption: "**Keep the good, report the bad**; rethrow real bugs."
    code: |
      data.forEach((item: unknown, i) => {
        try {
          assertProduct(item, i + 1);
          products.push(item);
        } catch (error) {
          if (!(error instanceof ValidationError)) throw error;
          issues.push(`${error.field} ${error.message}`);
        }
      });
notes: |
  Run node examples/03-validation/validate.ts. The products.json next to it has three bad items: a string price, a
  missing id, and a stock of 2.5. Two products load, three issues are reported.
```

```slide
type: compare
title: Type guard or assertion function?
left:
  label: Type guard
  color: teal
  title: "value is T"
  items:
    - "Returns true or false"
    - "Narrows inside an if, filter or find"
    - "For checking many items, choosing a branch"
right:
  label: Assertion
  color: accent
  title: "asserts value is T"
  items:
    - "Returns nothing, or throws"
    - "Narrows the rest of the scope"
    - "For must-be-valid data, with a reason"
notes: |
  parseCart in Task 02 uses a guard with filter (bad lines are dropped quietly); parseProducts uses the assertion (bad
  products are reported with a reason).
```

```slide
type: bullets
title: Schema libraries
items:
  - "Describe the shape **once**: check and type together"
  - "**Zod**, Valibot, ArkType"
  - "Worth it when there are many types to check"
  - "Hand-written guards show what they do inside"
visual:
  code: |
    const ProductSchema = z.object({
      id: z.string().min(1),
      price: z.number().positive(),
      was: z.number().nullable(),
    });
    type Product =
      z.infer<typeof ProductSchema>;
  lang: ts
  file: an illustration (Zod)
notes: |
  Not installed in this session's code: it's for comparison. The React course may use a schema library with forms.
```


```slide
type: statement
text: "A check you don't test is a type you can't trust."
sub: "TypeScript believes every type guard and assertion. If the check is wrong, so is the type."
notes: |
  Callback to Session 2's type predicates. Task 02's tests try every way a product can be wrong.
```

```slide
type: lab
label: Task
title: "Task 02: validate data from outside"
goal: Guards, an assertion, and parsers that never trust their input.
tasks:
  - "Open `tasks/02-validate/validate.ts`"
  - "isGovernorate: a type guard"
  - "assertProduct: asserts value is Product, with exact messages"
  - "parseProducts: keep the good items, list the issues"
  - "parseCart: never throws, keeps valid lines"
  - "`npm run task tasks/02-validate`"
starter: code/tasks/02-validate/
done:
  - "No type errors, and no as casts on the data"
  - "All 13 tests pass"
notes: |
  types.check.ts proves the assertion narrows: after assertProduct(value, 1), value.price is a number. Solution in
  code/solutions/02-validate/.
```

::: task Task 02: Validate data from outside
Open `code/tasks/02-validate/validate.ts`. Write `isGovernorate` (a type guard), `assertProduct` (an assertion function
that throws a `ValidationError` with the messages in the comments), `parseProducts` (which keeps the valid products and
collects the problems), and `parseCart`, which reads the cart from a `localStorage` string and never throws. Don't cast
the data with `as`: the checks must prove the types. Run `npm run task tasks/02-validate`.
:::

::: solution
```ts
const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null;

export function isGovernorate(value: unknown): value is Governorate {
  return typeof value === "string" && (GOVERNORATES as readonly string[]).includes(value);
}

export function assertProduct(value: unknown, position: number): asserts value is Product {
  const fail = (problem: string) => new ValidationError(`Product ${position}: ${problem}`);
  if (!isRecord(value)) throw fail("is not an object");
  if (typeof value.id !== "string" || value.id === "") throw fail("needs an id");
  if (typeof value.name !== "string") throw fail("needs a name");
  if (typeof value.price !== "number" || !(value.price > 0)) throw fail("needs a positive price");
  if (value.was !== null && typeof value.was !== "number") throw fail("was must be a number or null");
  if (typeof value.stock !== "number" || !Number.isInteger(value.stock) || value.stock < 0) throw fail("stock must be a whole number");
}

export function parseProducts(data: unknown): { products: Product[]; issues: string[] } {
  if (!Array.isArray(data)) return { products: [], issues: ["Expected a list of products"] };
  const products: Product[] = [];
  const issues: string[] = [];
  data.forEach((item: unknown, i) => {
    try {
      assertProduct(item, i + 1);
      products.push(item);
    } catch (error) {
      if (!(error instanceof ValidationError)) throw error;
      issues.push(error.message);
    }
  });
  return { products, issues };
}

const isCartLine = (value: unknown): value is CartLine =>
  isRecord(value) && typeof value.id === "string" && Number.isInteger(value.qty) && (value.qty as number) >= 1 && (value.qty as number) <= 5;

export function parseCart(json: string | null): CartLine[] {
  if (json === null) return [];
  let data: unknown;
  try {
    data = JSON.parse(json);
  } catch {
    return [];
  }
  return Array.isArray(data) ? data.filter(isCartLine) : [];
}
```

(The `as number` in `isCartLine` comes after `Number.isInteger` has checked the value; `Number.isInteger` isn't a type
guard, so TypeScript can't see that.)
:::

### Reading compiler errors

TypeScript's errors look long, but they follow a pattern. Read them **from the bottom up**: the last line is usually the
specific problem, and the lines above it explain how TypeScript got there.

```text
Type '{ id: string; name: string; price: string; }' is not assignable to type 'Product'.
  Types of property 'price' are incompatible.
    Type 'string' is not assignable to type 'number'.
```

| Message | Usually means |
|---|---|
| `Property 'x' does not exist on type 'Y'` | A typo, or the value is a different type than you think (hover it) |
| `Object is possibly 'undefined'` (TS18048) | A `find`, an index, or an optional value: check it first |
| `Argument of type 'A' is not assignable to parameter of type 'B'` | Wrong argument; read the nested lines for which property |
| `Type 'string' is not assignable to type '"card" \| "cod"'` | A literal widened to `string`: use `as const` or annotate |
| `'x' is of type 'unknown'` | Narrow it first (catch variables, JSON) |
| `Cannot find module './x' or its corresponding type declarations` | A wrong path or extension, or a JavaScript library without types (`@types/x`) |
| `This comparison appears to be unintentional because the types '"a"' and '"b"' have no overlap` | A typo in a string literal |

- Every error has a number (`TS2322`). Searching for it finds explanations quickly.
- **Hover** over values to see what TypeScript thinks they are. Most confusing errors come from a value being a different
  type than expected.
- Fix the **first** error first: later errors are often caused by it.

```slide
type: bullets
title: Reading compiler errors
items:
  - "Read **bottom up**: the last line is the specific problem"
  - "**Hover** the value: is it the type you think?"
  - "Fix the **first** error first"
  - "Search the number: **TS2322**, **TS18048**"
  - "possibly undefined → check it; unknown → narrow it"
visual:
  code: |
    Type '{ price: string; ... }'
      is not assignable to
      type 'Product'.
      Types of property 'price'
        are incompatible.
        Type 'string' is not
          assignable to 'number'.
  lang: text
  file: tsc
notes: |
  Live: break something in a task's solution and read the error together, bottom line first. The table in the guide
  covers the messages students will see most.
```

```slide
type: cards
title: Messages you'll see most
cards:
  - title: "does not exist on type"
    text: "A typo, or a different type than you think. Hover it."
    icon: "?"
  - title: "possibly 'undefined'"
    text: "find(), an index or an optional value. Check it first."
    icon: "∅"
    color: teal
  - title: "is not assignable to"
    text: "Read the nested lines: which property, which type."
    icon: "≡"
  - title: "have no overlap"
    text: "Comparing with a literal that can't match: a typo."
    icon: "!"
    color: danger
notes: |
  The full table is in the guide. "Cannot find module" is the other frequent one: a wrong path or extension, or a
  library without types.
```


### Debugging with VS Code

Types catch one class of bugs. Wrong logic, like a discount 100 times too big, passes the type checker. For those, use
the **debugger** instead of scattering `console.log`:

1. Open `code/examples/04-debugging/buggy-discount.ts`. Run it: the total is `-11700 EGP`, but should be `1170`.
2. Click in the gutter beside the `const discount = ...` line to set a **breakpoint** (or uncomment `debugger;`).
3. Press **F5** and choose **Debug current .ts file** (from `.vscode/launch.json`). Node.js runs the `.ts` file directly.
4. When it stops, hover `coupon.percent`: it's `10`, not `0.1`. The data stores percentages as whole numbers; the code
   treats them as fractions. Fix: `subtotal * coupon.percent / 100`.
5. Use **Step Over** (F10), **Step Into** (F11), the **Variables** and **Watch** panels, and the **Call Stack** to
   follow the code. A **conditional breakpoint** (right-click the gutter) stops only when an expression is true.

**Source maps** connect compiled JavaScript back to the TypeScript source, so the browser and debuggers show your `.ts`
lines. Vite creates them automatically in development; `tsc` creates them with `"sourceMap": true`. Node.js type stripping
replaces types with spaces, so line and column numbers already match and no source map is needed.

In the browser, the **Sources** panel of DevTools shows the original `.tsx` files from Vite, with breakpoints and the
same stepping controls. The **React Developer Tools** extension shows components, their props and their state.

```slide
type: diagram
title: Finding a logic bug with the debugger
steps:
  - caption: "The types are fine, but the **total is wrong**: -11700 EGP instead of 1170."
    nodes:
      - { id: r, label: "node buggy-discount.ts → -11700 EGP", x: 3.0, y: 0.3, w: 6.3, h: 0.9, style: danger }
    edges: []
  - caption: "**Breakpoint** on the discount line, then **F5**: Debug current .ts file."
    nodes:
      - { id: r, label: "node buggy-discount.ts → -11700 EGP", x: 3.0, y: 0.3, w: 6.3, h: 0.9, style: danger }
      - { id: b, label: "● const discount = subtotal * coupon.percent", x: 2.0, y: 1.9, w: 8.3, h: 0.9, style: accent }
    edges:
      - [r, b]
  - caption: "**Hover** coupon.percent: it's 10, not 0.1. Divide by 100."
    nodes:
      - { id: r, label: "node buggy-discount.ts → -11700 EGP", x: 3.0, y: 0.3, w: 6.3, h: 0.9, style: danger }
      - { id: b, label: "● const discount = subtotal * coupon.percent", x: 2.0, y: 1.9, w: 8.3, h: 0.9, style: accent }
      - { id: f, label: "subtotal * coupon.percent / 100 → 1170 EGP", x: 2.0, y: 3.5, w: 8.3, h: 0.9, style: teal }
    edges:
      - [r, b]
      - [b, f]
notes: |
  Do this live. Then ask: could a type have prevented it? Yes, partly: a branded Percent type, or storing 0.1, with a
  test. Types and tests catch different bugs.
```

```slide
type: cards
title: Debugging tools
cards:
  - title: "Breakpoints"
    text: "Click the gutter; conditional ones stop only when true."
    icon: "●"
  - title: "Step · Watch"
    text: "F10 over, F11 into; watch expressions and the call stack."
    icon: "↓"
    color: teal
  - title: "Source maps"
    text: "Compiled JavaScript mapped back to your .ts lines."
    icon: "⇄"
  - title: "Browser DevTools"
    text: "Sources panel with .tsx files; React DevTools for props."
    icon: "?"
    color: teal
notes: |
  The second launch configuration, "Debug Vitest tests in the current file", stops at breakpoints inside tests: useful
  when a task's test fails and the message isn't enough.
```

### Silencing errors: `@ts-expect-error`

Sometimes an error has to be silenced: a library's types are wrong, or a test deliberately passes bad data. Use
`@ts-expect-error` with a reason:

```ts
// @ts-expect-error -- the test passes a string on purpose, to check the run-time validation
assertProduct({ ...good, price: "650" }, 1);
```

If the next line ever stops being an error, `tsc` reports an **unused** `@ts-expect-error`, so the comment can't outlive
its reason. The tasks' `types.check.ts` files use it to prove that wrong code is rejected.

::: deprecated `@ts-ignore` → `@ts-expect-error` (with a description)
#### What it is
`// @ts-ignore` tells TypeScript to ignore any error on the next line. It was the only way to silence an error before
TypeScript 3.9.

#### Why it's deprecated
It hides errors silently and forever: if the code is fixed, or the line changes and a **different** error appears, the
comment keeps hiding it. typescript-eslint's and oxlint's `ban-ts-comment` rule reports it by default, and style guides
discourage it.

#### What replaced it
`// @ts-expect-error -- reason`. It fails the build when there's no longer an error to expect, and the description
explains why it's there. Better still, fix the cause: a type guard, a corrected type, or a `.d.ts` for a library.

#### When you'll still see it
In older code, in generated code, and in quick fixes that were never cleaned up. `examples/04-debugging/suppress.ts`
shows both comments; `@ts-nocheck` (a whole file) is even blunter and should be just as rare.
:::

```slide
type: compare
title: Silencing a type error
left:
  label: Old
  color: danger
  title: "@ts-ignore"
  items:
    - "Hides any error on the next line"
    - "Keeps hiding after the code changes"
    - "Linters report it"
right:
  label: Modern
  color: teal
  title: "@ts-expect-error -- reason"
  items:
    - "Fails if there's no error any more"
    - "The reason is written down"
    - "Best: fix the cause instead"
notes: |
  The Deprecated → Modern box. Run npm run check after deleting the bad line in suppress.ts: Unused '@ts-expect-error'
  directive.
```

::: ar
الـ type guard يرجع boolean، و assertion function ترمي خطأ وبعدها يعرف TypeScript النوع. والـ parser المتسامح يحتفظ بالعناصر الصحيحة ويسجّل المشاكل، ويعيد رمي الأخطاء الحقيقية.
TypeScript يثق في الـ guards، فإذا كان الفحص خاطئاً كان النوع خاطئاً، ولذلك يجب اختبارها.
اقرأ رسائل الأخطاء من أسفل لأعلى، ومرّر الماوس على القيمة لترى نوعها، وأصلح أول خطأ أولاً.
الـ bugs المنطقية تمر من فحص الأنواع، فاستخدم الـ debugger: breakpoint ثم F5 ثم راقب القيم. والـ source maps تربط الـ JavaScript بملفات .ts.
@ts-ignore قديم ويخفي الأخطاء للأبد، واستبدله @ts-expect-error مع سبب مكتوب.
:::

```slide
type: section
title: Code Quality and Refactoring
subtitle: Stricter checks, linting, and changing code safely
```

## Code Quality and Refactoring

### Stricter compiler settings

`strict` turns on a family of checks (`strictNullChecks`, `noImplicitAny`, `strictFunctionTypes` and others). A few
useful checks are **not** part of `strict`; this session's `tsconfig.base.json` turns them on:

```ts
// noUncheckedIndexedAccess: an array index or a Record key may be missing
const first = products[0];          // Product | undefined
const fee = fees["Aswan"];          // number | undefined
first?.name;                         // must be checked

// noImplicitOverride: a method replacing a parent's must say override
class CashOnDelivery extends Payment {
  override fee(): number { return 10; }
}

// noImplicitReturns: every code path returns a value
// noFallthroughCasesInSwitch: no case falls into the next by accident
```

`exactOptionalPropertyTypes` (on in the examples) goes further: `category?: string` means "may be missing", and setting
it to `undefined` explicitly is an error. It's precise but noisier, so many projects leave it off.

- `noUncheckedIndexedAccess` catches real crashes (`products[0].name` on an empty list) at the cost of more checks.
  Turn it on in new projects; in existing ones, expect some work.
- The Vite template's `noUnusedLocals` and `noUnusedParameters` keep dead code out.
- Raise strictness **one flag at a time** in an existing project, fixing errors before the next flag.

```slide
type: code
title: Checks beyond strict
lang: ts
file: examples/05-strict-flags/strict-flags.ts
steps:
  - caption: "**noUncheckedIndexedAccess**: an index may be missing."
    code: |
      const first = products[0];      // Product | undefined
      first?.name;

      const fee = fees["Aswan"];      // number | undefined
      fee ?? 85;
  - caption: "**noImplicitOverride**: replacing a parent's method says so."
    code: |
      class CashOnDelivery extends Payment {
        override fee(): number {
          return 10;
        }
      }
  - caption: "**noImplicitReturns**: every path returns."
    code: |
      function label(stock: number): string {
        if (stock === 0) return "Sold out";
        if (stock < 5) return `Only ${stock} left`;
        return "In stock";   // remove it: Not all code paths return a value
      }
notes: |
  Turn noUncheckedIndexedAccess off in tsconfig.base.json and show that products[0].name compiles again. Then put it
  back: an empty product list would crash there.
```

### Linting

The compiler checks **types**; a **linter** checks **patterns**: unused variables, hooks called conditionally,
`==` instead of `===`, floating promises, and rules a team agrees on. The Vite template ships **oxlint** (Session 1).
This session's `.oxlintrc.json` adds two rules that protect type safety:

```json
{
  "plugins": ["react", "typescript", "oxc"],
  "categories": { "correctness": "error", "suspicious": "warn" },
  "rules": {
    "typescript/no-explicit-any": "error",
    "typescript/ban-ts-comment": ["error", { "ts-expect-error": "allow-with-description" }],
    "react/rules-of-hooks": "error"
  }
}
```

- **typescript-eslint** (ESLint with TypeScript support) is the most widely used setup, with rules that use type
  information (`no-floating-promises`, `no-unsafe-assignment`). At the time of writing it supports TypeScript up to 6.0,
  so projects on TypeScript 7 use oxlint or wait for an update.
- Run the linter and `tsc` in CI (on every pull request) and before committing (with a Git hook, covered in the Git
  course), so problems never reach `main`.
- A **formatter** (Prettier, or Biome, or oxfmt) handles layout; the linter handles meaning. Don't argue about style in
  reviews: let the tools decide.

::: deprecated TSLint → typescript-eslint and oxlint
#### What it is
**TSLint** was the linter for TypeScript from 2015, with its own rules and a `tslint.json` config. Angular projects
included it by default until Angular 11.

#### Why it's deprecated
Its maintainers deprecated it in 2019 to join forces with ESLint: maintaining two linters split the community's effort,
and ESLint's plugin system was larger. TSLint has had no releases since 2020 and doesn't understand newer syntax.

#### What replaced it
**typescript-eslint**, which lets ESLint parse TypeScript and adds TypeScript-aware rules, and newer, faster linters such
as **oxlint** (used by the Vite template) and **Biome**, which run many of the same rules.

#### When you'll still see it
In older Angular and TypeScript projects (a `tslint.json` file, `// tslint:disable` comments). The migration tool
`tslint-to-eslint-config` converts the configuration.
:::

```slide
type: bullets
title: Linting TypeScript
items:
  - "tsc checks **types**; a linter checks **patterns**"
  - "**no-explicit-any** and **ban-ts-comment** protect type safety"
  - "oxlint (Vite template) or typescript-eslint"
  - "Run tsc and the linter in **CI** and before commits"
  - "A formatter handles layout"
visual:
  code: |
    "rules": {
      "typescript/no-explicit-any":
        "error",
      "typescript/ban-ts-comment":
        "error",
      "react/rules-of-hooks":
        "error"
    }
  lang: json
  file: .oxlintrc.json
notes: |
  Run npm run lint (clean), then add a function with an any parameter to an example and run it again.
```

```slide
type: compare
title: TSLint vs today's linters
left:
  label: Old
  color: danger
  title: TSLint
  items:
    - "tslint.json, its own rules"
    - "Deprecated in 2019, no releases since 2020"
    - "In old Angular projects"
right:
  label: Modern
  color: teal
  title: typescript-eslint · oxlint
  items:
    - "ESLint plugins with type-aware rules"
    - "oxlint: fast, in the Vite template"
    - "tslint-to-eslint-config to migrate"
notes: |
  The Deprecated → Modern box. If students see // tslint:disable in a codebase, the project needs its tooling updated.
```

### Clean, maintainable TypeScript

Habits that keep a codebase easy to read and change:

- **Model the domain with types first**: `Product`, `CartLine`, `Governorate`, `PaymentMethod`, `OrderStatus`. Good
  types make the code around them simpler.
- **Unions instead of magic strings and booleans**: `"card" | "cod" | "wallet"`, not `pay == "cod"` with any string.
- **Name the magic numbers**: `FREE_DELIVERY_FROM = 1000`, not `1000` in three places.
- **Small functions with one job**, typed at the boundaries: `deliveryFee(amount, governorate)` is easier to test and
  reuse than one `calc` that does everything.
- **Derive types instead of copying them**: `Pick<Product, "id" | "price">`, `(typeof GOVERNORATES)[number]`,
  `ReturnType<typeof orderSummary>`.
- **Make illegal states unrepresentable**: discriminated unions for request state, statuses and actions.
- **Readonly by default** for data you don't mean to change (`readonly CartLine[]` parameters).
- **Clear names**: `subtotal`, `discount`, `delivery`, not `t`, `d`, `del`.

```slide
type: cards
title: Habits of clean TypeScript
cards:
  - title: "Types first"
    text: "Model the domain; the code around it gets simpler."
    icon: "T"
  - title: "Unions, not strings"
    text: "\"card\" | \"cod\" | \"wallet\" instead of any string."
    icon: "≡"
    color: teal
  - title: "Derive, don't copy"
    text: "Pick, typeof, ReturnType: one source of truth."
    icon: "{}"
  - title: "Small functions"
    text: "One job each, typed at the boundaries."
    icon: "−"
    color: teal
notes: |
  Open examples/06-refactoring/before.ts and ask students to list everything wrong with it before showing after.ts.
```

### Refactoring safely

**Refactoring** changes the structure of code without changing what it does. TypeScript makes it much safer: rename a
property and every use that breaks is listed. The method:

1. **Have tests** for the current behaviour first. If there are none, write a few for the important cases.
2. **One small change at a time**: add a type, extract a function, rename a variable. Run `tsc` and the tests after
   each one.
3. **Let the editor do mechanical changes**: **F2** renames a symbol everywhere, **Refactor** (Ctrl+Shift+R) extracts a
   function or constant, **Move to a new file** moves code and fixes the imports.
4. **Replace `any` with real types early**: each one removed lets the compiler check more of the change.
5. **Keep the old API working** while callers move: make it a thin wrapper and mark it `/** @deprecated Use
   orderSummary. */`. Editors show deprecated functions crossed out.

```ts
// before: any, one long function, magic strings and numbers
export function calc(cart: any, products: any, gov: any, coupon: any, pay: any): any { /* 25 lines */ }

// after: small typed functions, and calc kept as a wrapper
export function subtotal(lines: readonly CartLine[], products: readonly Pick<Product, "id" | "price">[]): number;
export function discount(amount: number, code: CouponCode | null, governorate: Governorate): number;
export function deliveryFee(amount: number, governorate: Governorate): number;
export function paymentFee(amount: number, method: PaymentMethod): number;
export function orderSummary(/* ... */): OrderSummary;
```

```slide
type: code
title: "Refactoring: before and after"
lang: ts
file: examples/06-refactoring/
steps:
  - caption: "**Before**: any, short names, magic strings and numbers."
    code: |
      export function calc(cart: any, products: any, gov: any, coupon: any, pay: any): any {
        let t = 0;
        // ... 10 lines of loops and ifs
        let del = 0;
        if (t - d < 1000) {
          if (gov == "Cairo" || gov == "Giza" || gov == "Alexandria") del = 60;
          else del = 85;
        }
        // ...
        return { t: t, d: d, del: del, f: f, total: t - d + del + f };
      }
  - caption: "**Extract** one job, with real types and named numbers."
    code: |
      const FREE_DELIVERY_FROM = 1000;
      const NEAR: readonly Governorate[] = ["Cairo", "Giza", "Alexandria"];

      export function deliveryFee(amount: number, governorate: Governorate): number {
        if (amount >= FREE_DELIVERY_FROM) return 0;
        return NEAR.includes(governorate) ? 60 : 85;
      }
  - caption: "**Compose** the pieces; keep the old API as a deprecated wrapper."
    code: |
      export function orderSummary(lines, products, governorate, code, method): OrderSummary {
        const sub = subtotal(lines, products);
        const off = discount(sub, code, governorate);
        const delivery = deliveryFee(sub - off, governorate);
        const fee = paymentFee(sub - off + delivery, method);
        return { subtotal: sub, discount: off, delivery, paymentFee: fee, total: sub - off + delivery + fee };
      }

      /** @deprecated Use orderSummary. */
      export function calc(/* typed */) { /* calls orderSummary */ }
notes: |
  Step 3's orderSummary parameters are shortened on the slide; the real file types each one. Run before.ts and after.ts:
  identical totals. That's the definition of a refactoring.
```

```slide
type: diagram
title: The refactoring loop
steps:
  - caption: "Start from **passing tests**."
    nodes:
      - { id: t, label: "Tests pass", x: 4.6, y: 0.2, w: 3.1, h: 0.9, style: teal }
    edges: []
  - caption: "Make **one small change**, then run **tsc and the tests**. Repeat."
    nodes:
      - { id: t, label: "Tests pass", x: 4.6, y: 0.2, w: 3.1, h: 0.9, style: teal }
      - { id: c, label: "One small change", x: 8.4, y: 1.9, w: 3.6, h: 0.9, style: accent }
      - { id: k, label: "tsc + tests", x: 4.6, y: 3.5, w: 3.1, h: 0.9, style: mist }
      - { id: f, label: "Red? Fix or undo", x: 0.3, y: 1.9, w: 3.6, h: 0.9, style: danger }
    edges:
      - [t, c]
      - [c, k]
      - [k, f]
      - [f, t]
notes: |
  "Undo" is a real option: with small steps, git checkout of one file costs a minute. With big steps, it costs the day.
```

```slide
type: lab
label: Task
title: "Task 03: refactor the checkout"
goal: Same behaviour, small typed functions.
tasks:
  - "Open `tasks/03-refactor/checkout.ts`"
  - "Types: PaymentMethod, CouponCode, OrderSummary"
  - "Extract subtotal, discount, deliveryFee, paymentFee"
  - "orderSummary composes them; name the magic numbers"
  - "calc becomes a typed, @deprecated wrapper"
  - "`npm run task tasks/03-refactor` after every step"
starter: code/tasks/03-refactor/
done:
  - "calc's original tests still pass"
  - "All 6 tests pass, no type errors"
notes: |
  The calc tests pass on the starter: that's the safety net. types.check.ts then requires calc to reject "Paris" and
  "cheque", so the any parameters must go. Solution in code/solutions/03-refactor/.
```

::: task Task 03: Refactor the checkout
`code/tasks/03-refactor/checkout.ts` has one long `calc` function with `any` parameters, magic strings and numbers and
one-letter names. Without changing its results, add the `PaymentMethod`, `CouponCode` and `OrderSummary` types, extract
`subtotal`, `discount`, `deliveryFee` and `paymentFee`, compose them in `orderSummary`, name the magic numbers, and turn
`calc` into a typed wrapper marked `@deprecated`. Run `npm run task tasks/03-refactor` after every step.
:::

::: solution
The solution is `examples/06-refactoring/after.ts`, plus the wrapper:

```ts
export type PaymentMethod = "card" | "cod" | "wallet";
export type CouponCode = "WELCOME10" | "CAIRO15";
export interface OrderSummary { subtotal: number; discount: number; delivery: number; paymentFee: number; total: number }

const FREE_DELIVERY_FROM = 1000;
const NEAR: readonly Governorate[] = ["Cairo", "Giza", "Alexandria"];
const COUPONS: Record<CouponCode, { percent: number; only?: Governorate }> = {
  WELCOME10: { percent: 10 },
  CAIRO15: { percent: 15, only: "Cairo" },
};

export function discount(amount: number, code: CouponCode | null, governorate: Governorate): number {
  if (code === null) return 0;
  const coupon = COUPONS[code];
  if (coupon.only !== undefined && coupon.only !== governorate) return 0;
  return Math.round((amount * coupon.percent) / 100);
}

export function paymentFee(amount: number, method: PaymentMethod): number {
  switch (method) {
    case "card": return 0;
    case "cod": return 10;
    case "wallet": return Math.round(amount * 0.01);
  }
}

// subtotal, deliveryFee and orderSummary as on the slides

/** @deprecated Use orderSummary. */
export function calc(cart: readonly CartLine[], products: readonly Pick<Product, "id" | "price">[], gov: Governorate,
  coupon: CouponCode | null, pay: PaymentMethod): { t: number; d: number; del: number; f: number; total: number } {
  const s = orderSummary(cart, products, gov, coupon, pay);
  return { t: s.subtotal, d: s.discount, del: s.delivery, f: s.paymentFee, total: s.total };
}
```
:::

### Migrating JavaScript to TypeScript

Most teams bring TypeScript into an existing JavaScript project. It doesn't have to happen at once:

1. **Add TypeScript** with a `tsconfig.json` that has `"allowJs": true`: `.js` and `.ts` files can import each other.
2. **Check JavaScript gradually**: add `// @ts-check` at the top of a `.js` file, and describe types with **JSDoc**
   comments. The editor checks the file without renaming it.
3. **Rename one file at a time** to `.ts` or `.tsx`, starting with leaf modules (types, utilities, data), then the
   components that use them. Fix the errors in each file before moving on.
4. **Start loose, then tighten**: begin with `"strict": false` (or `"noImplicitAny": false`) if there are too many
   errors, and turn the strict flags on one at a time.
5. Add **`@types/...`** packages for JavaScript libraries that don't ship types, or a small `.d.ts` file for code that
   has none.

```js
// @ts-check
/** @typedef {import("../types.ts").CartLine} CartLine */

/**
 * @param {CartLine[]} lines
 * @param {string} id
 * @returns {CartLine[]}
 */
export function addOne(lines, id) { /* ... */ }
```

JSDoc types are real TypeScript checks in a JavaScript file: some projects (Svelte's own codebase, for example) stay in
JavaScript with JSDoc permanently, so they need no build step.

```slide
type: diagram
title: Migrating a JavaScript project
steps:
  - caption: "Start with **allowJs**: JavaScript and TypeScript side by side."
    nodes:
      - { id: a, label: "allowJs", x: 0.2, y: 1.8, w: 2.6, h: 0.9, style: accent }
    edges: []
  - caption: "Check files with **@ts-check**, **rename** them one at a time, then **tighten** the settings."
    nodes:
      - { id: a, label: "allowJs", x: 0.2, y: 1.8, w: 2.6, h: 0.9, style: accent }
      - { id: b, label: "// @ts-check + JSDoc", x: 3.3, y: 1.8, w: 2.8, h: 0.9, style: mist }
      - { id: c, label: "Rename .js → .ts", x: 6.6, y: 1.8, w: 2.6, h: 0.9, style: mist }
      - { id: d, label: "Strict flags", x: 9.7, y: 1.8, w: 2.4, h: 0.9, style: teal }
    edges:
      - [a, b]
      - [b, c]
      - [c, d]
notes: |
  Leaf modules (types, utilities, data) are renamed first, then the components that use them. The hands-on exercise
  follows exactly this order.
```

```slide
type: code
title: Migrating step by step
lang: ts
file: examples/07-migrating/
steps:
  - caption: "**allowJs**: JavaScript and TypeScript in one project; start loose."
    lang: json
    code: |
      {
        "compilerOptions": {
          "allowJs": true,
          "checkJs": false,
          "strict": false,
          "noImplicitAny": true
        }
      }
  - caption: "**// @ts-check** and **JSDoc**: checked JavaScript, no rename yet."
    lang: js
    code: |
      // @ts-check
      /** @typedef {import("../types.ts").CartLine} CartLine */

      /**
       * @param {CartLine[]} lines
       * @param {string} id
       * @returns {CartLine[]}
       */
      export function addOne(lines, id) { /* ... */ }
  - caption: "**Rename** to .ts and move the types into the code."
    code: |
      import type { CartLine } from "../types.ts";

      export function addOne(lines: readonly CartLine[], id: string): CartLine[] {
        /* ... */
      }
notes: |
  Uncomment addOne(lines, 42) in cart-legacy.js: the editor underlines 42 even though the file is JavaScript.
```

::: ar
خيارات أكثر صرامة من strict: noUncheckedIndexedAccess يجعل العنصر في index ممكن أن يكون undefined، و noImplicitOverride و noImplicitReturns و noFallthroughCasesInSwitch. شغّلها واحداً واحداً في المشاريع الموجودة.
tsc يفحص الأنواع والـ linter يفحص الأنماط، و no-explicit-any و ban-ts-comment تحميان الأنواع. شغّل tsc والـ linter في الـ CI وقبل الـ commit. و TSLint قديم واستبدله typescript-eslint و oxlint.
الكود النظيف: الأنواع أولاً، و unions بدل النصوص السحرية، وأسماء للأرقام، ودوال صغيرة، واشتقاق الأنواع بدل نسخها.
إعادة الهيكلة: اختبارات تنجح أولاً، ثم تغيير صغير واحد، ثم tsc والاختبارات، وأبقِ الـ API القديم كـ wrapper عليه @deprecated.
التحويل من JavaScript: allowJs، ثم // @ts-check و JSDoc، ثم تغيير اسم ملف واحد في كل مرة، ثم تشديد الإعدادات تدريجياً.
:::

```slide
type: section
title: Hands-on Projects
subtitle: Convert a JavaScript React app, then type ShopLite
```

## Hands-on Projects

### Convert the cart app

`code/hands-on/starter/` is a small ShopLite cart written in JavaScript React: a table of cart lines with a **+** button
and **Remove**, a coupon form, and a total. It has **five bugs**, and all five are the kind TypeScript finds before the
code runs. Students convert it file by file, following the steps in its README, and let the compiler find them:

1. **Run it first**: `npm run dev:hands-on` shows a white screen, and `npm run task hands-on/starter` fails all 4 tests.
2. **Types first**: `types.ts` with `Product`, `CartLine`, `CartRow` and `CouponCode`.
3. **Data and logic**: `products.js` and `cart.js` become `.ts`, with typed parameters and return values.
4. **Components**: each `.jsx` becomes `.tsx` with a props type, typed state (a union for the coupon status), typed
   events and callbacks.
5. **Strict settings**: remove the folder's `allowJs` and `"noImplicitAny": false`, so it uses the shared strict
   configuration. Fix what remains.

The five bugs, for the instructor (don't reveal them up front):

| Bug | Symptom | Found when |
|---|---|---|
| `PRODUCTS.find` returns `undefined` for a product no longer sold | White screen: `Cannot read properties of undefined` | Strict null checks (step 5, or step 3 with strict on) |
| `row.prize` instead of `row.price` | Total is `NaN EGP` | Typing the rows (step 3) |
| `CartRow` reads `onDelete`, `App` passes `onRemove` | Remove does nothing | The props type (step 4) |
| `row.qty + "1"` | Quantity 2 becomes `21` | `onQty: (id: string, qty: number) => void` (step 4) |
| `status === "sucess"` | No message after a valid coupon | A union for the status (step 4) |

The solution is in `code/solutions/hands-on/`, with comments at each fix. Run it with `npm run dev:hands-on-solution`.

```slide
type: statement
text: "Most teams adopt TypeScript into code that already exists."
sub: "Convert file by file, and let the compiler find the bugs JavaScript let through."
notes: |
  Ask students how many of them expect to start a new project from scratch in their first job. Few do.
```

```slide
type: diagram
title: Converting the cart app
steps:
  - caption: "**Types first**, then the **data and logic** modules."
    nodes:
      - { id: t, label: "types.ts", x: 0.2, y: 1.8, w: 2.6, h: 0.9, style: accent }
      - { id: l, label: "products.ts · cart.ts", x: 3.3, y: 1.8, w: 2.8, h: 0.9, style: mist }
    edges:
      - [t, l]
  - caption: "Then the **components**, and finally the **strict settings**. Run the tests after each step."
    nodes:
      - { id: t, label: "types.ts", x: 0.2, y: 1.8, w: 2.6, h: 0.9, style: accent }
      - { id: l, label: "products.ts · cart.ts", x: 3.3, y: 1.8, w: 2.8, h: 0.9, style: mist }
      - { id: c, label: "CartRow · CouponForm · App .tsx", x: 6.6, y: 1.8, w: 3.0, h: 0.9, style: mist }
      - { id: s, label: "Strict", x: 10.1, y: 1.8, w: 2.0, h: 0.9, style: teal }
      - { id: k, label: "npm run task hands-on/starter after every step", x: 2.2, y: 3.6, w: 7.9, h: 0.8, style: teal }
    edges:
      - [t, l]
      - [l, c]
      - [c, s]
notes: |
  Each arrow is a point where tsc may report a bug. Students note which step found which bug.
```

```slide
type: lab
label: Hands-on
title: Convert the cart app to TypeScript
goal: Five bugs, all found by the compiler.
tasks:
  - "`npm run dev:hands-on`: see what's broken"
  - "types.ts: Product, CartLine, CartRow, CouponCode"
  - "products.js and cart.js → .ts; fix what tsc reports"
  - "Each .jsx → .tsx: props, state union, events"
  - "Remove allowJs and noImplicitAny: false; fix the rest"
  - "`npm run task hands-on/starter`"
starter: code/hands-on/starter/
done:
  - "All 4 tests pass, no type errors"
  - "A list of the 5 bugs and the step that found each"
notes: |
  Pairs work well. Stop after step 3 and ask who has found a bug yet. Most find prize first. The white screen
  (undefined product) is the one that needs strict null checks.
```

```slide
type: cards
title: What the compiler found
cards:
  - title: "find() → undefined"
    text: "White screen. Found by strict null checks."
    icon: "∅"
    color: danger
  - title: "row.prize"
    text: "NaN EGP. Found by typing the rows."
    icon: "?"
  - title: "onDelete vs onRemove"
    text: "Remove did nothing. Found by the props type."
    icon: "→"
    color: teal
  - title: "qty + \"1\" · \"sucess\""
    text: "21 items; no coupon message. Found by number and union types."
    icon: "!"
notes: |
  Show this only after students finish. Ask: how long would each have taken to find in the browser? The props mismatch
  produces no error at all at run time.
```

### The course project: ShopLite milestone 4

The course project applies everything to **ShopLite**, the shop students have built since the HTML course. Milestone 4
converts its JavaScript (milestone 3) to TypeScript: typed models for products, the cart, checkout and orders; runtime
validation of `products.json` and the saved cart; typed DOM code; and tests that run on the `.ts` files. The brief,
starter notes and rubric are in `06-typescript/project/`.

```slide
type: lab
label: Project
title: "ShopLite milestone 4: typed models"
goal: Convert ShopLite's JavaScript to TypeScript.
tasks:
  - "src/lib/types.ts: Product, CartLine, Governorate, Order"
  - "Convert the lib modules and pages to .ts"
  - "Validate products.json and the saved cart"
  - "Typed DOM code: no any, guards for querySelector"
  - "tsc compiles src/ to js/; tests run on .ts"
starter: 06-typescript/project/
done:
  - "npm run typecheck and npm test pass"
  - "The site works exactly as before"
notes: |
  The brief in 06-typescript/project/README.md has the full requirements and a rubric. Milestone 3 is kept as
  05-javascript/project/reference-m3-js.zip.
```

::: ar
التمرين العملي: تطبيق سلة ShopLite بـ JavaScript فيه خمسة bugs، يحوّله الطلاب ملفاً ملفاً إلى TypeScript حسب خطوات الـ README، والـ compiler يجد الأخطاء الخمسة.
لا تكشف الأخطاء في البداية، واطلب من الطلاب تسجيل كل خطأ والخطوة التي وجدته.
مشروع الكورس: ShopLite المرحلة الرابعة، تحويل JavaScript الموقع إلى TypeScript مع أنواع للمنتجات والسلة والطلبات وفحص products.json والسلة المحفوظة. التفاصيل في مجلد 06-typescript/project.
:::

## Homework Four

The homework is the course project, **ShopLite milestone 4** (`06-typescript/project/README.md`): convert ShopLite's
JavaScript to TypeScript with typed models, validated data and typed DOM code, so `npm run typecheck`, `npm test` and
the site all work. Students who didn't finish the hands-on conversion in class finish it first: it's the same process on
a smaller app.

::: mistakes
- Reading `error.message` in a `catch` without narrowing; or assuming only `Error`s are thrown.
- Showing technical error messages to customers.
- Catching every error in a parser and hiding real bugs (rethrow anything that isn't a `ValidationError`).
- Throwing for expected failures that callers should handle, or returning `null` with no reason why.
- Casting outside data with `as` instead of checking it.
- A type guard or assertion that's wrong, and never tested.
- Reading only the first line of a long compiler error.
- Debugging logic bugs with dozens of `console.log` calls instead of a breakpoint.
- `@ts-ignore` (or `any`) to make an error go away.
- Turning on every strict flag at once in an old project, then giving up.
- Refactoring without tests, or in one giant step.
- Converting a whole JavaScript project at once instead of file by file.
:::

::: discussion
1. Should a function that loads products throw, or return a `Result`? What about one that applies a coupon?
2. Where in ShopLite does data enter without a type? How would you check each place?
3. Hand-written validators or a schema library like Zod: when would you switch?
4. Is `noUncheckedIndexedAccess` worth the extra checks? Find an example in ShopLite where it would prevent a crash.
5. What should run in CI on every pull request for a TypeScript project?
6. In the hands-on app, which bug would have taken longest to find without TypeScript, and why?
:::

::: quiz
1. Why is a catch variable `unknown` in strict mode?
2. How do you safely read `.message` from a caught value?
3. Why set `name` on a custom error class?
4. What is `cause` for?
5. When should a function return a `Result` instead of throwing?
6. What's the difference between a type guard and an assertion function?
7. Why must a tolerant parser rethrow errors that aren't validation errors?
8. In which order should you read a multi-line TypeScript error?
9. Why can't TypeScript find a bug like `subtotal * coupon.percent` (where percent is 10)? How do you find it?
10. What do source maps do?
11. Why is `@ts-expect-error` better than `@ts-ignore`?
12. What does `noUncheckedIndexedAccess` change?
13. What's the difference between what `tsc` checks and what a linter checks?
14. What replaced TSLint?
15. What is refactoring, and what makes it safe?
16. How do you keep an old function working while callers move to a new one?
17. What do `allowJs` and `// @ts-check` do?
18. In what order should files be converted when migrating to TypeScript?
:::

::: answers
1. JavaScript can throw any value, not just `Error`s, so TypeScript can't know what's caught.
2. Narrow it first: `if (error instanceof Error) error.message`, or a helper like `toError(error).message`.
3. So logs and stack traces show which kind of error it was (`ValidationError: ...`).
4. Keeping the original error when wrapping it in a more meaningful one, so logs and the debugger show both.
5. When the failure is expected and the caller should handle it (invalid input, an unknown coupon).
6. A type guard returns a boolean (`value is T`) and narrows in an `if`; an assertion function throws if the check fails (`asserts value is T`), and narrows the rest of the scope.
7. Because those errors are bugs in the code, not bad data; hiding them makes the bug invisible.
8. Bottom up: the last line is the specific problem; the lines above explain the path to it.
9. The types are correct; the logic is wrong. Use the debugger (a breakpoint, then inspect the values) and tests.
10. Map compiled JavaScript back to the original TypeScript lines, so debuggers and stack traces show the source.
11. It fails when there's no longer an error to expect, so it can't hide a different, new error; and it has a written reason.
12. Indexing an array or a `Record` gives `T | undefined`, so missing items must be handled.
13. `tsc` checks types; a linter checks patterns and team rules (hooks usage, `any`, unused code, `===`).
14. typescript-eslint, and faster linters such as oxlint and Biome.
15. Changing code's structure without changing its behaviour; tests, small steps, and the type checker make it safe.
16. Keep it as a thin wrapper around the new function and mark it `/** @deprecated Use ... */`.
17. `allowJs` lets `.js` files be part of a TypeScript project; `// @ts-check` turns on type checking for one `.js` file, with types from JSDoc.
18. Leaf modules first (types, utilities, data), then the code that uses them (components, pages).
:::

```slide
type: quiz
question: "try { ... } catch (error) { error.message }  What does strict TypeScript say?"
options:
  - "Nothing: error is an Error"
  - "'error' is of type 'unknown'"
  - "error is any, so it's fine"
  - "catch variables can't be used"
answer: 1
explain: "Anything can be thrown, so the catch variable is unknown. Narrow it with instanceof Error first."
```

```slide
type: quiz
question: "function check(v: unknown): asserts v is Product  What happens after check(item)?"
options:
  - "check returns true or false"
  - "item is Product from then on, or check threw"
  - "item is converted into a Product"
  - "Nothing: it's only a comment"
answer: 1
explain: "An assertion function either throws or returns normally; after it returns, TypeScript narrows item to Product."
```

```slide
type: quiz
question: "With noUncheckedIndexedAccess, what is the type of products[0]?"
options:
  - "Product"
  - "Product | undefined"
  - "Product | null"
  - "unknown"
answer: 1
explain: "The array might be empty, so the item might not exist: check it with ?. or an if."
```

```slide
type: quiz
question: "Which comment fails the build when the error it hides is fixed?"
options:
  - "// @ts-ignore"
  - "// @ts-nocheck"
  - "// @ts-expect-error"
  - "// eslint-disable-next-line"
answer: 2
explain: "An unused @ts-expect-error is itself an error, so it can't outlive its reason."
```

```slide
type: recap
items:
  - "catch is unknown; custom errors with name and cause"
  - "Result for expected failures, throw for unexpected ones"
  - "Type guards and assertion functions at the edges, tested"
  - "Read errors bottom up; debug logic with breakpoints"
  - "Stricter flags, a linter, no any, @ts-expect-error"
  - "Refactor in small tested steps; migrate file by file"
notes: |
  That's the TypeScript course. Next: Bootstrap. Remind students that the course project, ShopLite milestone 4, is due
  before the React course starts.
```
