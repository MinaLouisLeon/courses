---
track: React Track
course: TypeScript
courseShort: TS
courseNo: "06"
session: 2
title: Advanced TypeScript Features
subtitle: Functions, interfaces, classes, generics and modules
glyph: "TS"
version: "1.0"
objectives:
  - Type functions fully, including optional, default and rest parameters, function types, callbacks, overloads and type predicates
  - Describe objects with interfaces, extend them, and choose between an interface and a type alias
  - Write classes with typed fields, access modifiers, readonly members, getters, setters and static members
  - Build class hierarchies with extends, super, abstract classes, override and implements, and use them polymorphically
  - Write generic functions, types and classes with constraints and keyof, and use the built-in utility types
  - Organise code into ES modules with import type, barrels and declaration files
prerequisites:
  - "Session 1: basic types, unions and narrowing"
  - "`npm install` in `code/`"
materials:
  - "`slides.pptx`: presentation deck"
  - "`code/examples/`: functions, interfaces, classes, inheritance, generics, modules and .d.ts files, legacy namespaces"
  - "`code/tasks/` and `code/solutions/`: functions and interfaces, payment classes, generics (checked by tsc and node --test)"
  - "`code/assignments/homework-two/`: a generic repository and an order service in modules"
outline:
  - Functions and Interfaces
  - Classes and Inheritance
  - Generics and Modules
flow:
  - "Functions: optional, default and rest parameters, function types, callbacks"
  - "Overloads and type predicates"
  - "Interfaces: extends, methods, index signatures; interface vs type"
  - "Task: functions and interfaces"
  - "Classes: fields, modifiers, getters, static"
  - "Inheritance: extends, abstract, override, implements, polymorphism"
  - "Task: payment classes"
  - "Generics: functions, constraints, keyof, types, classes, utility types"
  - "Modules: import type, barrels, .d.ts; task: generics; quiz and homework two"
titleNotes: |
  Session 1 typed values. Today is about typing the building blocks programs are made of: functions, object shapes,
  classes, and reusable generic code. Generics are the big new idea: by the end, students will understand the types
  behind Array<T>, Promise<T> and React's useState<T>.
agendaNotes: |
  Three parts, one per outline topic, each with a task. The homework puts everything together across several modules.
---

# Advanced TypeScript Features

Session 1 covered the types of values. Real programs are built from **functions**, **object shapes**, **classes** and
**modules**, and much of their code is reusable across types (a list of products, a list of orders). This session types
all of these, and introduces **generics**: types with parameters, which are how TypeScript describes `Array<T>`,
`Promise<T>`, `Map<K, V>` and React's `useState<T>`.

::: tip
Run each example with `node examples/<folder>/<file>.ts`, then hover the variables in VS Code. Generics in particular
become clear when students watch `T` turn into `number` or `Product` at each call.
:::

::: ar
السيشن الأولى غطت أنواع القيم، واليوم نغطي مكونات البرنامج: الـ functions وأشكال الـ objects والـ classes والـ modules.
والفكرة الجديدة الكبيرة هي الـ generics: أنواع لها parameters، وهي التي تصف Array<T> و Promise<T> و useState<T> في React.
شغّل كل مثال ومرّر الماوس على المتغيرات لترى T تتحول إلى number أو Product في كل استدعاء.
:::

```slide
type: section
title: Functions and Interfaces
subtitle: Typing behaviour and object shapes
```

## Functions and Interfaces

### Parameters: optional, default and rest

```ts
function orderLine(name: string, price: number, qty = 1, note?: string): string {
  const base = `${qty} × ${name} = ${price * qty} EGP`;
  return note === undefined ? base : `${base} (${note})`;
}

function sum(...amounts: number[]): number {
  return amounts.reduce((total, a) => total + a, 0);
}
```

- **Optional** (`note?: string`): may be left out; inside the function its type is `string | undefined`.
- **Default** (`qty = 1`): the type is inferred from the default; callers may leave it out.
- Optional and default parameters come **after** the required ones.
- **Rest** (`...amounts: number[]`): any number of arguments, as a typed array.
- Calling with too few, too many or wrongly typed arguments is an error: unlike JavaScript, TypeScript counts.

```slide
type: code
title: Optional, default and rest parameters
lang: ts
file: functions.ts
steps:
  - caption: "**Optional** parameter: string | undefined inside the function."
    code: |
      function orderLine(name: string, price: number, note?: string) {
        return note === undefined ? name : `${name} (${note})`;
      }
  - caption: "**Default**: the type comes from the value, and callers can skip it."
    highlight: "1"
    code: |
      function orderLine(name: string, price: number, qty = 1, note?: string) {
        return `${qty} × ${name} = ${price * qty} EGP`;
      }
      orderLine("Glide M2", 350);
  - caption: "**Rest**: any number of arguments, as a typed array."
    highlight: "6-8"
    code: |
      function orderLine(name: string, price: number, qty = 1, note?: string) {
        return `${qty} × ${name} = ${price * qty} EGP`;
      }
      orderLine("Glide M2", 350);

      function sum(...amounts: number[]): number {
        return amounts.reduce((total, a) => total + a, 0);
      }
notes: |
  Try orderLine("Glide M2") in the editor: Expected 2-4 arguments, but got 1. JavaScript would have run it with
  price undefined and printed NaN.
```

### Function types and callbacks

A **function type** describes a function's shape. Use it for callbacks and for variables that hold functions:

```ts
type Discount = (subtotal: number) => number;

const tenPercent: Discount = (subtotal) => Math.round(subtotal * 0.1);   // subtotal: number, from Discount

function applyDiscounts(subtotal: number, discounts: Discount[]): number {
  return discounts.reduce((total, discount) => total - discount(total), subtotal);
}
```

- The parameter names in a function type are documentation; the types and order are what matter.
- A callback typed to return `void` may return anything, and the caller ignores it: `forEach((p) => list.push(p))`
  is fine even though `push` returns a number.
- A function with **fewer** parameters fits a function type with more (callbacks often ignore the index).

```slide
type: code
title: Function types and callbacks
lang: ts
file: functions.ts
steps:
  - caption: "A **function type** names a function's shape."
    code: |
      type Discount = (subtotal: number) => number;
  - caption: "Functions of that type get their parameter types **for free**."
    highlight: "3-4"
    code: |
      type Discount = (subtotal: number) => number;

      const tenPercent: Discount = (subtotal) => Math.round(subtotal * 0.1);
      const flat200: Discount = (subtotal) => (subtotal >= 1000 ? 200 : 0);
  - caption: "A **callback** parameter: pass any Discount in."
    highlight: "6-8"
    code: |
      type Discount = (subtotal: number) => number;

      const tenPercent: Discount = (subtotal) => Math.round(subtotal * 0.1);
      const flat200: Discount = (subtotal) => (subtotal >= 1000 ? 200 : 0);

      function applyDiscounts(subtotal: number, discounts: Discount[]) {
        return discounts.reduce((t, d) => t - d(t), subtotal);
      }
notes: |
  React event handler props are function types too: onAdd: (id: string) => void.
```

### Overloads

When the **return type depends on the arguments**, write several signatures, then one implementation:

```ts
function format(amount: number): string;
function format(amounts: number[]): string[];
function format(input: number | number[]): string | string[] {
  const one = (n: number) => `${n.toLocaleString("en-US")} EGP`;
  return Array.isArray(input) ? input.map(one) : one(input);
}

const a = format(1450);          // string
const b = format([350, 650]);    // string[]
```

Callers only see the overload signatures, not the implementation's. If one signature with a union parameter would do,
prefer that: overloads are for cases like this one, where a union return type would force every caller to narrow.

```slide
type: code
title: Overloads
lang: ts
file: functions.ts
steps:
  - caption: "Two **signatures** callers can use."
    code: |
      function format(amount: number): string;
      function format(amounts: number[]): string[];
  - caption: "One **implementation** that handles both (callers don't see it)."
    highlight: "3-6"
    code: |
      function format(amount: number): string;
      function format(amounts: number[]): string[];
      function format(input: number | number[]): string | string[] {
        const one = (n: number) => `${n.toLocaleString("en-US")} EGP`;
        return Array.isArray(input) ? input.map(one) : one(input);
      }
  - caption: "The **return type follows the argument**."
    highlight: "8-9"
    code: |
      function format(amount: number): string;
      function format(amounts: number[]): string[];
      function format(input: number | number[]): string | string[] {
        const one = (n: number) => `${n.toLocaleString("en-US")} EGP`;
        return Array.isArray(input) ? input.map(one) : one(input);
      }

      format(1450);          // string
      format([350, 650]);    // string[]
notes: |
  Without overloads the return type would be string | string[] and every caller would need to narrow.
```

### Type predicates

A function that returns `value is Type` tells TypeScript what a `true` result means, so it can narrow:

```ts
type SaleProduct = Product & { was: number };      // & is an intersection: both at once

function isOnSale(product: Product): product is SaleProduct {
  return product.was !== null && product.was > product.price;
}

const onSale = products.filter(isOnSale);          // SaleProduct[]: was is a number
```

Predicates are how you write your own narrowing checks, and how you validate unknown data (Session 4). TypeScript
trusts the predicate, so it must be correct.

```slide
type: code
title: Type predicates
lang: ts
file: functions.ts
steps:
  - caption: "**& (intersection)**: a Product whose was is definitely a number."
    code: |
      type SaleProduct = Product & { was: number };
  - caption: "**product is SaleProduct**: what a true result means."
    highlight: "3-5"
    code: |
      type SaleProduct = Product & { was: number };

      function isOnSale(product: Product): product is SaleProduct {
        return product.was !== null && product.was > product.price;
      }
  - caption: "**filter** uses it to narrow the whole array."
    highlight: "7-8"
    code: |
      type SaleProduct = Product & { was: number };

      function isOnSale(product: Product): product is SaleProduct {
        return product.was !== null && product.was > product.price;
      }

      const onSale = products.filter(isOnSale);   // SaleProduct[]
      onSale.map((p) => p.was - p.price);          // was: number
notes: |
  If the predicate returned true for the wrong products, TypeScript would believe it anyway. Test predicates carefully.
```

```slide
type: cards
title: Typing functions
cards:
  - title: "qty = 1, note?"
    text: "Defaults and optional parameters, after the required ones."
    icon: "="
  - title: "type Discount = (n: number) => number"
    text: "Function types for callbacks and stored functions."
    icon: "→"
    color: teal
  - title: Overloads
    text: "When the return type depends on the input."
    icon: "≡"
  - title: "x is SaleProduct"
    text: "Type predicates: your own narrowing checks."
    icon: "✓"
notes: |
  Run examples/01-functions/functions.ts. Hover single and many to show the overloads choosing the return type.
```

### Interfaces

An **interface** describes an object's shape, like a type alias:

```ts
interface Product {
  readonly id: string;
  name: string;
  price: number;
  was: number | null;
  tags?: string[];
}
```

Interfaces can **extend** one or more other interfaces, and describe methods and index signatures:

```ts
interface DigitalProduct extends Product {
  downloadUrl: string;
}

interface PriceFormatter {
  currency: string;
  format(amount: number): string;                    // a method
  formatRange: (min: number, max: number) => string;  // a property that holds a function
}

interface Specs {
  [name: string]: string;           // any key, string values (the same as Record<string, string>)
}
```

```slide
type: code
title: Interfaces
lang: ts
file: interfaces.ts
steps:
  - caption: "An **interface** names an object shape."
    code: |
      interface Product {
        readonly id: string;
        name: string;
        price: number;
      }
  - caption: "**extends** adds to another interface."
    highlight: "7-9"
    code: |
      interface Product {
        readonly id: string;
        name: string;
        price: number;
      }

      interface DigitalProduct extends Product {
        downloadUrl: string;
      }
  - caption: "**Methods** and **index signatures** for open-ended keys."
    highlight: "11-16"
    code: |
      interface Product {
        readonly id: string;
        name: string;
        price: number;
      }

      interface DigitalProduct extends Product {
        downloadUrl: string;
      }

      interface PriceFormatter {
        format(amount: number): string;
      }
      interface Specs {
        [name: string]: string;
      }
notes: |
  Run examples/02-interfaces/interfaces.ts. An ebook needs every Product field plus downloadUrl.
```

### Interface or type alias?

Both describe objects, and for most object shapes either works. The differences:

| | `interface` | `type` |
|---|---|---|
| Object shapes | Yes | Yes |
| Unions, literal types, tuples, function types | No | Yes |
| Extending | `extends` | Intersection `&` |
| Declaration merging (two declarations combine) | Yes: libraries use it so you can add fields | No |
| Error messages | Show the interface's name | Sometimes show the whole expanded type |

A common team rule, and the one this course uses: **`interface` for object shapes** (especially ones that are extended or
implemented by classes), **`type` for everything else** (unions, function types, types built from other types). Being
consistent matters more than which rule you pick.

```slide
type: compare
title: interface or type?
left:
  label: interface
  color: accent
  title: Object shapes
  items:
    - "**extends** other interfaces"
    - "Classes **implement** them"
    - "Merging: libraries can be extended"
right:
  label: type
  color: teal
  title: Everything else
  items:
    - "Unions and literal types"
    - "Function types and tuples"
    - "Types built from other types"
notes: |
  Don't let this become a long debate. Pick a rule, write it in the project's style guide, move on.
```

::: ar
الـ parameters الاختيارية (?) نوعها داخل الـ function يشمل undefined، والـ default يأخذ نوعه من القيمة، والـ rest مصفوفة لها نوع.
الـ function type يصف شكل الـ function ويُستخدم للـ callbacks، والـ overloads تُستخدم عندما يعتمد نوع الإرجاع على المدخل.
الـ type predicate (x is Type) يجعل دالتك تقوم بالـ narrowing، و TypeScript تثق بها فلازم تكون صحيحة.
الـ interface يصف شكل object، ويقبل extends و methods و index signatures.
القاعدة في الكورس: interface لأشكال الـ objects، و type للـ unions والـ function types وغيرها، والأهم الالتزام بقاعدة واحدة.
:::

```slide
type: lab
label: Task
title: "Task: functions and interfaces"
goal: Interfaces and fully typed functions for the cart.
tasks:
  - "Open `tasks/01-functions/functions.ts`"
  - "Interfaces Product and CartLine"
  - "A PriceFormatter function type with an optional currency"
  - "addItem: readonly input, default qty"
  - "total with a rest parameter; getProduct overloads"
  - "inStock as a type predicate; `npm test`"
starter: code/tasks/01-functions/
done:
  - "No type errors, no any"
  - "All 5 tests pass"
notes: |
  types.check.ts checks the exact function types and that the overloads return Product | undefined and Product[].
  Solution in code/solutions/01-functions/.
```

::: task Task: Functions and interfaces
Open `code/tasks/01-functions/functions.ts`. Write the `Product` and `CartLine` interfaces, a `PriceFormatter` function
type with an optional currency, `addItem` (a `readonly` input and a default `qty`), `total` with a rest parameter of
discounts, two overloads for `getProduct`, and `inStock` as a type predicate. Run `npm test`.
:::

::: solution
```ts
export interface Product {
  readonly id: string;
  name: string;
  price: number;
  was: number | null;
  stock: number;
}

export interface CartLine {
  readonly id: string;
  qty: number;
}

export type PriceFormatter = (amount: number, currency?: "EGP" | "USD") => string;
export const formatPrice: PriceFormatter = (amount, currency = "EGP") => `${amount.toLocaleString("en-US")} ${currency}`;

export function addItem(cart: readonly CartLine[], id: string, qty = 1): CartLine[] {
  const existing = cart.find((line) => line.id === id);
  if (existing) return cart.map((line) => (line.id === id ? { ...line, qty: line.qty + qty } : line));
  return [...cart, { id, qty }];
}

export function total(cart: readonly CartLine[], products: readonly Product[], ...discounts: number[]): number {
  const subtotal = cart.reduce((sum, line) => sum + (products.find((p) => p.id === line.id)?.price ?? 0) * line.qty, 0);
  return Math.max(0, subtotal - discounts.reduce((sum, d) => sum + d, 0));
}

export function getProduct(products: readonly Product[], id: string): Product | undefined;
export function getProduct(products: readonly Product[], ids: string[]): Product[];
export function getProduct(products: readonly Product[], idOrIds: string | string[]): Product | Product[] | undefined {
  if (typeof idOrIds === "string") return products.find((p) => p.id === idOrIds);
  return idOrIds.flatMap((id) => products.filter((p) => p.id === id));
}

export type InStockProduct = Product & { stock: number };
export function inStock(product: Product): product is InStockProduct {
  return product.stock > 0;
}
```
:::

```slide
type: section
title: Classes and Inheritance
subtitle: Object-oriented programming with types
```

## Classes and Inheritance

### Classes with types

JavaScript classes (ES2015) get typed fields, access modifiers and checks:

```ts
class Cart {
  readonly id: string;                                      // must be set in the constructor, never changed
  private lines: { productId: string; qty: number }[] = []; // only code inside Cart
  #coupon = "";                                              // JavaScript private: hidden at run time too
  static readonly MAX_QTY = 5;                               // one value for the class, not per cart

  constructor(id: string) {
    this.id = id;
  }

  add(productId: string, qty = 1): void { /* ... */ }

  get count(): number {                                      // read like a property: cart.count
    return this.lines.reduce((sum, l) => sum + l.qty, 0);
  }

  set coupon(code: string) {                                 // cart.coupon = " welcome10 "
    this.#coupon = code.trim().toUpperCase();
  }
}
```

| Modifier | Who can use the member |
|---|---|
| `public` (the default) | Anyone |
| `protected` | The class and its subclasses |
| `private` | Only the class. Checked by TypeScript only: the value is still visible at run time |
| `#name` | Only the class. **JavaScript** private: enforced at run time too |
| `readonly` | Set once (in the declaration or the constructor), then read-only |
| `static` | Belongs to the class itself: `Cart.MAX_QTY` |


```slide
type: code
title: A typed class
lang: ts
file: classes.ts
steps:
  - caption: "**Typed fields**: readonly, private, and #private."
    code: |
      class Cart {
        readonly id: string;
        private lines: CartLine[] = [];
        #coupon = "";
      }
  - caption: "The **constructor** sets what wasn't initialised."
    highlight: "6-8"
    code: |
      class Cart {
        readonly id: string;
        private lines: CartLine[] = [];
        #coupon = "";

        constructor(id: string) {
          this.id = id;
        }
      }
  - caption: "**Getters**, **static** members, and errors from outside."
    highlight: "10-15"
    code: |
      class Cart {
        readonly id: string;
        private lines: CartLine[] = [];
        #coupon = "";

        constructor(id: string) {
          this.id = id;
        }

        get count(): number { return this.lines.length; }
        static readonly MAX_QTY = 5;
      }

      new Cart("C-1").lines;   // Error: 'lines' is private
      new Cart("C-1").id = "x"; // Error: read-only
notes: |
  Run examples/03-classes/classes.ts. Point out that cart.count has no parentheses: getters look like properties.
```

```slide
type: cards
title: Who can see a member?
cards:
  - title: "public"
    text: "Anyone. The default."
    icon: "○"
  - title: "protected"
    text: "The class and its subclasses."
    icon: "◐"
  - title: "private"
    text: "Only the class. Checked by TypeScript, visible at run time."
    icon: "●"
    color: teal
  - title: "#name"
    text: "Only the class. Enforced by JavaScript at run time."
    icon: "#"
    color: danger
notes: |
  console.log(cart) shows private fields but not #private ones. That's the run-time difference.
```

### Parameter properties (and why this course doesn't use them)

TypeScript has a shortcut that declares and assigns a field from a constructor parameter:

```ts
class Card {
  constructor(private readonly last4: string) {}    // a field "last4", set automatically
}
```

It's neat, but it's one of the few TypeScript features that **generates code**, so `erasableSyntaxOnly` (Node.js type
stripping and the Vite template) rejects it. Write the field and the assignment instead. You'll see the shortcut a lot in
Angular and NestJS code.

```slide
type: compare
title: Parameter properties
left:
  label: Shortcut
  color: accent
  title: "constructor(private last4: string) {}"
  items:
    - "Declares and assigns in one line"
    - "Generates code: not erasable"
    - "Common in Angular and NestJS"
right:
  label: This course
  color: teal
  title: Field + assignment
  items:
    - "`readonly #last4: string;`"
    - "`this.#last4 = last4;` in the constructor"
    - "Works with Node.js and Vite stripping"
notes: |
  erasableSyntaxOnly reports: This syntax is not allowed when 'erasableSyntaxOnly' is enabled.
```

### Inheritance

A class can **extend** another and inherit its members. TypeScript adds `abstract` classes and the `override` keyword:

```ts
abstract class PaymentMethod {
  abstract readonly label: string;          // every subclass must provide this
  abstract fee(total: number): number;

  canPay(total: number): boolean {           // inherited as it is, or overridden
    return total > 0;
  }
}

class CashOnDelivery extends PaymentMethod {
  readonly label = "Cash on delivery";
  fee(): number {
    return 10;
  }
  override canPay(total: number): boolean {
    return super.canPay(total) && total <= 5000;   // super: the parent's version
  }
}

class Card extends PaymentMethod {
  readonly label: string;
  constructor(last4: string) {
    super();                                 // a subclass constructor must call super() first
    this.label = `Card ending ${last4}`;
  }
  fee(): number {
    return 0;
  }
}
```

- An **abstract class** can't be created with `new`; it's a base for subclasses. **Abstract members** have no body and
  must be implemented.
- **`override`** marks a method that replaces a parent's. With `noImplicitOverride` on, it's required, which catches
  typos (a "new" method you meant as an override) and methods removed from the parent.
- **`super.method()`** calls the parent's version; **`super()`** must come first in a subclass constructor.

```slide
type: diagram
title: An abstract base class
steps:
  - caption: "**PaymentMethod** is abstract: it defines what every method must have."
    nodes:
      - { id: p, label: "abstract PaymentMethod · label, fee(), canPay()", x: 2.8, y: 0.3, w: 6.6, h: 1.0, style: accent }
    edges: []
  - caption: "Three subclasses **extend** it and fill in label and fee."
    nodes:
      - { id: p, label: "abstract PaymentMethod · label, fee(), canPay()", x: 2.8, y: 0.3, w: 6.6, h: 1.0, style: accent }
      - { id: c, label: "CashOnDelivery · fee 10", x: 0.2, y: 2.4, w: 3.6, h: 0.9, style: mist }
      - { id: k, label: "Card · fee 0", x: 4.3, y: 2.4, w: 3.6, h: 0.9, style: mist }
      - { id: w, label: "Wallet · fee 1%", x: 8.4, y: 2.4, w: 3.6, h: 0.9, style: mist }
    edges:
      - [c, p]
      - [k, p]
      - [w, p]
  - caption: "**checkout(total, method: PaymentMethod)** works with all of them: polymorphism."
    nodes:
      - { id: p, label: "abstract PaymentMethod · label, fee(), canPay()", x: 2.8, y: 0.3, w: 6.6, h: 1.0, style: accent }
      - { id: c, label: "CashOnDelivery · fee 10", x: 0.2, y: 2.4, w: 3.6, h: 0.9, style: mist }
      - { id: k, label: "Card · fee 0", x: 4.3, y: 2.4, w: 3.6, h: 0.9, style: mist }
      - { id: w, label: "Wallet · fee 1%", x: 8.4, y: 2.4, w: 3.6, h: 0.9, style: mist }
      - { id: f, label: "checkout(total, method)", x: 4.1, y: 3.8, w: 4.0, h: 0.8, style: teal }
    edges:
      - [c, p]
      - [k, p]
      - [w, p]
      - [f, k]
notes: |
  Run examples/04-inheritance/inheritance.ts: the same loop prints three different totals and descriptions.
```

### Interfaces and `implements`

A class can promise to match an interface with `implements`. The class must then have every member the interface lists:

```ts
interface Describable {
  describe(): string;
}

abstract class PaymentMethod implements Describable {
  describe(): string {
    return `${this.label} (fee on 1,000 EGP: ${this.fee(1000)} EGP)`;
  }
}
```

`implements` only **checks** the class; it doesn't add anything to it. A class can implement several interfaces but extend
only one class.

### Polymorphism and `instanceof`

Code written against the **base type** works with every subclass, and each one behaves in its own way:

```ts
function checkout(total: number, method: PaymentMethod): string {
  if (!method.canPay(total)) return `${method.label} isn't available`;
  return `${total + method.fee(total)} EGP with ${method.label}`;
}

if (method instanceof Card) {
  method.matches("4417");                    // narrowed to Card
}
```

Adding a fourth payment method means writing one new class; `checkout` doesn't change.

```slide
type: code
title: Polymorphism
lang: ts
file: inheritance.ts
steps:
  - caption: "Write code against the **base type**."
    code: |
      function checkout(total: number, method: PaymentMethod): string {
        if (!method.canPay(total)) return `${method.label} isn't available`;
        return `${total + method.fee(total)} EGP with ${method.label}`;
      }
  - caption: "Each subclass answers **in its own way**."
    highlight: "6-8"
    code: |
      function checkout(total: number, method: PaymentMethod): string {
        if (!method.canPay(total)) return `${method.label} isn't available`;
        return `${total + method.fee(total)} EGP with ${method.label}`;
      }

      checkout(1450, new CashOnDelivery());   // 1460 EGP with Cash on delivery
      checkout(1450, new Card("4417"));      // 1450 EGP with Card ending 4417
      checkout(7250, new CashOnDelivery());   // isn't available
  - caption: "**instanceof** narrows to one class when you need its extras."
    highlight: "10-12"
    code: |
      function checkout(total: number, method: PaymentMethod): string {
        if (!method.canPay(total)) return `${method.label} isn't available`;
        return `${total + method.fee(total)} EGP with ${method.label}`;
      }

      checkout(1450, new CashOnDelivery());   // 1460 EGP with Cash on delivery
      checkout(1450, new Card("4417"));      // 1450 EGP with Card ending 4417
      checkout(7250, new CashOnDelivery());   // isn't available

      if (method instanceof Card) {
        method.matches("4417");
      }
notes: |
  Run examples/04-inheritance/inheritance.ts.
```

### When to use classes

Classes suit things with **state and behaviour together** (a store with subscribers, an inventory, a payment provider) and
families of related types. For data, plain objects and types are simpler, and React code is almost entirely functions.
Keep hierarchies shallow: one level of subclasses is usually enough, and composition (an object that **has** a
`PaymentMethod`) is often clearer than inheritance (an object that **is** one).

```slide
type: cards
title: Class building blocks
cards:
  - title: "abstract"
    text: "A base that can't be created; abstract members must be implemented."
    icon: "A"
  - title: "override · super"
    text: "Replace a parent method; call the parent's version."
    icon: "↑"
    color: teal
  - title: "implements"
    text: "The class promises to match an interface."
    icon: "✓"
  - title: "instanceof"
    text: "Narrow a value to a specific class."
    icon: "?"
notes: |
  Ask students what changes in checkout when an "InstaPay" class is added. Nothing: that's the point of polymorphism.
```

::: ar
الـ classes في TypeScript لها fields بأنواع، و public و protected و private، و #name خاص فعلياً وقت التشغيل، و readonly و static.
الـ parameter properties مثل constructor(private x) تولّد كوداً فلا تعمل مع erasableSyntaxOnly، فاكتب الـ field والإسناد بنفسك.
الـ abstract class لا يُنشأ منها object مباشرة، والـ abstract members لازم تكتبها الـ subclasses، و override تعني استبدال method الأب، و super تستدعي نسخة الأب.
implements تفحص أن الـ class تطابق interface، و instanceof تقوم بالـ narrowing لـ class معينة.
الـ polymorphism: كود مكتوب للنوع الأساسي يعمل مع كل الـ subclasses. استخدم الـ classes للحالة مع السلوك، وخلي الوراثة مستوى واحداً.
:::

```slide
type: lab
label: Task
title: "Task: payment classes"
goal: An abstract payment method, three subclasses, an inventory.
tasks:
  - "Open `tasks/02-classes/classes.ts`"
  - "Abstract PaymentMethod: label, fee(), canPay(), summary()"
  - "CashOnDelivery (override canPay), Card (#last4), Wallet"
  - "Inventory: private Map, getter, static LOW_STOCK"
  - "checkout: the first method that can pay"
  - "`npm test`"
starter: code/tasks/02-classes/
done:
  - "No type errors"
  - "All 3 tests pass"
notes: |
  No parameter properties: erasableSyntaxOnly rejects them. types.check.ts checks that PaymentMethod is abstract and
  that stock is private. Solution in code/solutions/02-classes/.
```

::: task Task: Payment classes
Open `code/tasks/02-classes/classes.ts`. Write an abstract `PaymentMethod` with `label`, `fee()`, `canPay()` and
`summary()`; three subclasses (`CashOnDelivery` overrides `canPay` with `super`, `Card` keeps `last4` in a `#private`
field, `Wallet` has two read-only fields); an `Inventory` class with a private `Map`, a getter and a static constant; and
`checkout`, which picks the first method that can pay. Run `npm test`.
:::

::: solution
```ts
const egp = (n: number) => n.toLocaleString("en-US");

export abstract class PaymentMethod {
  abstract readonly label: string;
  abstract fee(total: number): number;
  canPay(total: number): boolean {
    return total > 0;
  }
  summary(total: number): string {
    return `${this.label}: ${egp(total)} EGP + ${egp(this.fee(total))} EGP fee`;
  }
}

export class CashOnDelivery extends PaymentMethod {
  readonly label = "Cash on delivery";
  fee(): number {
    return 10;
  }
  override canPay(total: number): boolean {
    return super.canPay(total) && total <= 5000;
  }
}

export class Card extends PaymentMethod {
  readonly label: string;
  readonly #last4: string;
  constructor(last4: string) {
    super();
    this.#last4 = last4;
    this.label = `Card ending ${last4}`;
  }
  fee(): number {
    return 0;
  }
  matches(last4: string): boolean {
    return this.#last4 === last4;
  }
}

export class Wallet extends PaymentMethod {
  readonly provider: "Vodafone Cash" | "InstaPay";
  readonly phone: string;
  readonly label: string;
  constructor(provider: "Vodafone Cash" | "InstaPay", phone: string) {
    super();
    this.provider = provider;
    this.phone = phone;
    this.label = `${provider} (${phone})`;
  }
  fee(total: number): number {
    return Math.ceil(total * 0.01);
  }
}

export class Inventory {
  static readonly LOW_STOCK = 10;
  private stock: Map<string, number>;
  constructor(stock: Record<string, number>) {
    this.stock = new Map(Object.entries(stock));
  }
  get totalUnits(): number {
    let sum = 0;
    for (const units of this.stock.values()) sum += units;
    return sum;
  }
  available(id: string): number {
    return this.stock.get(id) ?? 0;
  }
  reserve(id: string, qty: number): boolean {
    const units = this.available(id);
    if (qty <= 0 || qty > units) return false;
    this.stock.set(id, units - qty);
    return true;
  }
  lowStock(): string[] {
    return [...this.stock].filter(([, u]) => u > 0 && u < Inventory.LOW_STOCK).map(([id]) => id);
  }
}

export function checkout(total: number, methods: PaymentMethod[]): string {
  const method = methods.find((m) => m.canPay(total));
  return method ? method.summary(total) : "No payment method available";
}
```
:::

```slide
type: section
title: Generics and Modules
subtitle: Reusable types, organised code
```

## Generics and Modules

### Generic functions

Some functions work the same way for any type: the first item of a list, a lookup by id. Without generics you'd write
`any` and lose the type; with a **type parameter** the type flows through:

```ts
function first<T>(items: readonly T[]): T | undefined {
  return items[0];
}

const price = first([350, 650]);          // T is number  → number | undefined
const name = first(["lamp", "mouse"]);    // T is string  → string | undefined
```

`T` is a placeholder filled in at each call, usually inferred from the arguments. You can pass it explicitly when
inference can't work it out: `first<Product>([])`.

### Constraints and `keyof`

`extends` limits what `T` can be, so the function can use its properties:

```ts
function byId<T extends { id: string }>(items: readonly T[], id: string): T | undefined {
  return items.find((item) => item.id === id);      // allowed: every T has an id
}

function pluck<T, K extends keyof T>(items: readonly T[], key: K): T[K][] {
  return items.map((item) => item[key]);
}

pluck(products, "price");      // number[]
pluck(products, "name");       // string[]
pluck(products, "colour");     // Error: '"colour"' is not assignable to '"id" | "name" | "price" | "stock"'
```

- `keyof T` is the union of `T`'s property names.
- `T[K]` (an **indexed access type**) is the type of property `K`.

```slide
type: code
title: Generic functions
lang: ts
file: generics.ts
steps:
  - caption: "**T** is a type parameter, inferred at each call."
    code: |
      function first<T>(items: readonly T[]): T | undefined {
        return items[0];
      }
      first([350, 650]);        // number | undefined
  - caption: "**extends** constrains T, so its properties can be used."
    highlight: "6-8"
    code: |
      function first<T>(items: readonly T[]): T | undefined {
        return items[0];
      }
      first([350, 650]);        // number | undefined

      function byId<T extends { id: string }>(items: T[], id: string) {
        return items.find((item) => item.id === id);
      }
  - caption: "**keyof** and **T[K]**: a property name and its type."
    highlight: "10-13"
    code: |
      function first<T>(items: readonly T[]): T | undefined {
        return items[0];
      }
      first([350, 650]);        // number | undefined

      function byId<T extends { id: string }>(items: T[], id: string) {
        return items.find((item) => item.id === id);
      }

      function pluck<T, K extends keyof T>(items: T[], key: K): T[K][] {
        return items.map((item) => item[key]);
      }
      pluck(products, "price"); // number[]
notes: |
  Run examples/05-generics/generics.ts. Hover each call to see T and K filled in.
```

### Generic types and classes

Types and classes can have parameters too:

```ts
type ApiResponse<T> = { data: T; fetchedAt: string };
type Result<T, E = string> = { ok: true; value: T } | { ok: false; error: E };   // E defaults to string

class Store<T> {
  #state: T;
  constructor(initial: T) {
    this.#state = initial;
  }
  get(): T {
    return this.#state;
  }
  set(next: T): void {
    this.#state = next;
  }
}

const count = new Store(0);      // Store<number>
count.set("4");                  // Error: 'string' is not assignable to 'number'
```

You already use generics every day: `Array<T>`, `Promise<T>`, `Map<K, V>`, `Set<T>`, and in React `useState<T>`,
`useRef<T>` and `createContext<T>`.

```slide
type: code
title: A generic class
lang: ts
file: generics.ts
steps:
  - caption: "**Store<T>** keeps one value of any type."
    code: |
      class Store<T> {
        #state: T;
        constructor(initial: T) {
          this.#state = initial;
        }
      }
  - caption: "Every method uses the **same T**."
    highlight: "6-7"
    code: |
      class Store<T> {
        #state: T;
        constructor(initial: T) {
          this.#state = initial;
        }
        get(): T { return this.#state; }
        set(next: T): void { this.#state = next; }
      }
  - caption: "T is **inferred** from the initial value, then enforced."
    highlight: "10-12"
    code: |
      class Store<T> {
        #state: T;
        constructor(initial: T) {
          this.#state = initial;
        }
        get(): T { return this.#state; }
        set(next: T): void { this.#state = next; }
      }

      const count = new Store(0);     // Store<number>
      count.set(3);
      count.set("4");                 // Error
notes: |
  This is the idea behind React's useState<T>: the state's type comes from the initial value, and setState only accepts
  that type.
```

### `Result<T, E>`: errors as values

`Result` is a useful pattern: a function returns either a value or an error, and the caller **must** check `ok` before
using either (narrowing on a discriminated union). Session 4 compares it with throwing exceptions.

```ts
function parseQty(text: string): Result<number> {
  const qty = Number(text);
  return Number.isInteger(qty) && qty > 0 ? { ok: true, value: qty } : { ok: false, error: `Not a quantity: ${text}` };
}
const r = parseQty(input);
if (r.ok) addToCart(r.value); else showError(r.error);
```


```slide
type: bullets
title: "Result<T, E>: errors as values"
items:
  - "A discriminated union on **ok**"
  - "The caller **must** check before using value or error"
  - "E defaults to string"
  - "No hidden exceptions: the type shows what can fail"
visual:
  code: |
    type Result<T, E = string> =
      | { ok: true; value: T }
      | { ok: false; error: E };

    const r = parseQty("2");
    if (r.ok) add(r.value);
    else show(r.error);
  lang: ts
  file: generics.ts
notes: |
  Session 4 compares Result with throwing exceptions. The homework's OrderService returns Results.
```

### Utility types

TypeScript ships generic types that build new types from existing ones, so you don't repeat yourself:

| Utility type | Result |
|---|---|
| `Partial<Product>` | Every property optional (a patch or update) |
| `Required<T>` | Every property required |
| `Readonly<Product>` | Every property `readonly` |
| `Pick<Product, "id" \| "price">` | Only those properties |
| `Omit<Product, "id">` | Everything except those (a new product before it has an id) |
| `Record<"Cairo" \| "Giza", number>` | An object with those keys and that value type |
| `ReturnType<typeof f>`, `Parameters<typeof f>` | A function's return type, or its parameter types as a tuple |
| `NonNullable<T>` | `T` without `null` and `undefined` |
| `Awaited<Promise<T>>` | What a promise resolves to |


```slide
type: code
title: Utility types
lang: ts
file: generics.ts
steps:
  - caption: "Start from **one** Product type."
    code: |
      type Product = { id: string; name: string; price: number; stock: number };
  - caption: "**Partial**, **Pick**, **Omit**: new types without copying."
    highlight: "3-5"
    code: |
      type Product = { id: string; name: string; price: number; stock: number };

      type ProductPatch = Partial<Product>;                  // all optional
      type ProductCard = Pick<Product, "id" | "name" | "price">;
      type NewProduct = Omit<Product, "id">;
  - caption: "**Record** for lookup tables; **ReturnType** reuses a function's type."
    highlight: "7-8"
    code: |
      type Product = { id: string; name: string; price: number; stock: number };

      type ProductPatch = Partial<Product>;                  // all optional
      type ProductCard = Pick<Product, "id" | "name" | "price">;
      type NewProduct = Omit<Product, "id">;

      type Fees = Record<"Cairo" | "Giza", number>;
      type Parsed = ReturnType<typeof parseQty>;
notes: |
  Change Product (add a field) and every derived type updates. That's the point: one source of truth.
```

```slide
type: cards
title: Utility types
cards:
  - title: "Partial<T>"
    text: "Everything optional: updates and patches."
    icon: "?"
  - title: "Pick · Omit"
    text: "Keep or drop properties: views, new records."
    icon: "−"
    color: teal
  - title: "Record<K, V>"
    text: "Objects as lookup tables: fees by governorate."
    icon: "{}"
  - title: "ReturnType"
    text: "Reuse a function's type instead of copying it."
    icon: "R"
notes: |
  The homework's Repository.update uses Partial<Omit<T, "id">>: any fields except the id. Show it on the board.
```

### Modules

Every file with an `import` or `export` is an **ES module** (Course 5, Session 2). TypeScript adds two things:

**Type-only imports and exports.** Types disappear when the code runs. With `verbatimModuleSyntax` on (the Vite
template and this course), imports of types must be marked, so it's obvious which imports vanish:

```ts
import { formatEGP } from "./money.ts";              // a value: stays in the JavaScript
import type { CartLine, Product } from "./types.ts"; // types only: removed entirely
import { addItem, type CartLine } from "./cart.ts";  // a mix
export type { Product } from "./types.ts";           // re-export a type
```

**Barrels.** An `index.ts` that re-exports a folder's public parts, so other code imports from one place:

```ts
// cart/index.ts
export { addItem, cartTotal } from "./cart.ts";
export type { CartLine } from "./types.ts";
```

Barrels keep imports tidy; don't overdo them (huge barrels slow down tools and can create circular imports).

```slide
type: code
title: Modules with types
lang: ts
file: cart.ts
steps:
  - caption: "**import** for values; they stay in the JavaScript."
    code: |
      import { formatEGP } from "./money.ts";
  - caption: "**import type** for types; erased completely."
    highlight: "2"
    code: |
      import { formatEGP } from "./money.ts";
      import type { CartLine, Product } from "./types.ts";
  - caption: "Export as usual. A **barrel** (index.ts) re-exports the folder."
    highlight: "4-9"
    code: |
      import { formatEGP } from "./money.ts";
      import type { CartLine, Product } from "./types.ts";

      export function cartTotal(cart: readonly CartLine[], products: readonly Product[]) { /* ... */ }

      // index.ts
      export { cartTotal } from "./cart.ts";
      export { formatEGP } from "./money.ts";
      export type { CartLine, Product } from "./types.ts";
notes: |
  Run examples/06-modules/main.ts. Remove "type" from an import in cart.ts and show the verbatimModuleSyntax error.
```


### Import paths

- **Node.js type stripping** (this course's tasks): import the real file, `./money.ts`, with `allowImportingTsExtensions`.
  When `tsc` compiles to `.js`, `rewriteRelativeImportExtensions` changes `.ts` to `.js` in the output (ShopLite
  milestone 4 uses this).
- **Vite** (`moduleResolution: bundler`): `./money.ts`, `./money` or a folder's `index.ts` all work.

### Declaration files (`.d.ts`)

A `.d.ts` file contains **only types**: it describes JavaScript that exists somewhere else.

```ts
// legacy-lib.d.ts — types for legacy-lib.js, which stays plain JavaScript
export declare function slugify(text: string): string;
```

- Libraries written in TypeScript publish `.d.ts` files alongside their JavaScript.
- For libraries written in JavaScript, the community publishes `@types/<name>` packages (`@types/react`, `@types/node`).
- `tsc` can generate `.d.ts` files from your own code with `declaration: true`.


```slide
type: bullets
title: Declaration files
items:
  - "A **.d.ts** file has only types: it describes JavaScript elsewhere"
  - "TypeScript libraries ship their own .d.ts files"
  - "JavaScript libraries: **@types/name** packages"
  - "`declaration: true` makes tsc write them for your code"
visual:
  code: |
    // legacy-lib.d.ts
    export declare function
      slugify(text: string):
        string;

    // main.ts
    import { slugify }
      from "./legacy-lib.js";
  lang: ts
  file: legacy-lib.d.ts
notes: |
  Open node_modules/@types/react/index.d.ts briefly: it's thousands of lines describing React's JavaScript API.
```

```slide
type: compare
title: Namespaces vs ES modules
left:
  label: Old
  color: danger
  title: namespace ShopLite.Money
  items:
    - "One global name, files joined with outFile"
    - "/// <reference path> to order the files"
    - "Generates code: not erasable"
right:
  label: Modern
  color: teal
  title: export / import
  items:
    - "One module per file, standard JavaScript"
    - "Browsers, Node.js and bundlers understand it"
    - "outFile is gone in TypeScript 7"
notes: |
  The Deprecated → Modern box. examples/legacy/namespaces.ts needs tsc to run.
```

::: deprecated Namespaces and `/// <reference>` → ES modules
#### What it is
Before JavaScript had modules, TypeScript offered **namespaces** to group code under one global name, and
**triple-slash references** to tell the compiler which other files to include. The files were then joined into one script
with `--outFile`:

```ts
/// <reference path="money.ts" />
namespace ShopLite.Money {
  export function formatEGP(amount: number): string {
    return `${amount.toLocaleString("en-US")} EGP`;
  }
}
ShopLite.Money.formatEGP(1450);
```

#### Why it's deprecated
ES modules (2015) do the same job in standard JavaScript, understood by browsers, Node.js and every bundler. Namespaces
generate code, so Node.js type stripping and `erasableSyntaxOnly` reject them, and `--outFile` was deprecated in
TypeScript 6 and removed in TypeScript 7. The TypeScript handbook recommends modules for new code.

#### What replaced it
ES modules: one module per file, `export` what other files need, `import` it where it's used, and let a bundler (Vite)
produce the final files.

```ts
// money.ts
export function formatEGP(amount: number): string { /* ... */ }
// main.ts
import { formatEGP } from "./money.ts";
```

#### When you'll still see it
In older codebases and type definitions (some `@types` packages declare `namespace`s to describe global libraries), and in
`/// <reference types="vite/client" />` lines, which are still used in `.d.ts` files to load a package's types.
`examples/legacy/namespaces.ts` shows a namespace (it needs `tsc` to run).
:::

::: ar
الـ generics: دوال وأنواع لها type parameter مثل T يُستنتج في كل استدعاء، فينتقل النوع بدلاً من استخدام any.
extends تحدد ما يمكن أن يكون T، و keyof T هي أسماء خصائص T، و T[K] نوع الخاصية K.
الأنواع والـ classes يمكن أن تكون generic أيضاً مثل Result<T, E> و Store<T>، وأنت تستخدمها يومياً: Array<T> و Promise<T> و useState<T>.
الـ utility types مثل Partial و Pick و Omit و Record و ReturnType تبني أنواعاً جديدة من الموجودة.
في الـ modules استخدم import type للأنواع، والـ barrel (index.ts) يعيد تصدير محتوى المجلد، وملفات .d.ts تصف أنواع كود JavaScript موجود.
الـ namespaces و /// <reference> قديمة، واستبدلتها الـ ES modules.
:::

```slide
type: lab
label: Task
title: "Task: generics"
goal: Generic helpers, a Result type and a generic Store.
tasks:
  - "Open `tasks/03-generics/generics.ts`"
  - "last<T> and pluck<T, K extends keyof T>"
  - "groupBy<T, K extends PropertyKey>"
  - "Result<T, E = string> with ok() and err(); parseQty"
  - "class Store<T> with update and subscribe"
  - "`npm test`"
starter: code/tasks/03-generics/
done:
  - "types.check.ts passes: exact types, no any"
  - "All 4 tests pass"
notes: |
  The check file asserts, for example, that pluck(products, "name") is string[] and that pluck(products, "colour") is an
  error. Solution in code/solutions/03-generics/.
```

::: task Task: Generics
Open `code/tasks/03-generics/generics.ts` and replace each `unknown` placeholder with a generic signature: `last<T>`,
`pluck<T, K extends keyof T>`, `groupBy<T, K extends PropertyKey>` returning `Record<K, T[]>`, a `Result<T, E = string>`
union with `ok` and `err` helpers, `parseQty`, and a generic `Store<T>` class with `update` and `subscribe`. Run
`npm test`.
:::

::: solution
```ts
export function last<T>(items: readonly T[]): T | undefined {
  return items.at(-1);
}

export function pluck<T, K extends keyof T>(items: readonly T[], key: K): T[K][] {
  return items.map((item) => item[key]);
}

export function groupBy<T, K extends PropertyKey>(items: readonly T[], keyOf: (item: T) => K): Record<K, T[]> {
  const groups = {} as Record<K, T[]>;
  for (const item of items) (groups[keyOf(item)] ??= []).push(item);
  return groups;
}

export type Result<T, E = string> = { ok: true; value: T } | { ok: false; error: E };
export const ok = <T>(value: T): Result<T, never> => ({ ok: true, value });
export const err = <E>(error: E): Result<never, E> => ({ ok: false, error });

export function parseQty(text: string): Result<number> {
  const qty = Number(text);
  if (!Number.isInteger(qty) || qty < 1 || qty > 5) return err("Quantity must be a whole number from 1 to 5");
  return ok(qty);
}

export class Store<T> {
  #state: T;
  #listeners: ((state: T) => void)[] = [];
  constructor(initial: T) {
    this.#state = initial;
  }
  get(): T {
    return this.#state;
  }
  set(next: T): void {
    this.#state = next;
    for (const listener of this.#listeners) listener(next);
  }
  update(change: (current: T) => T): void {
    this.set(change(this.#state));
  }
  subscribe(listener: (state: T) => void): () => void {
    this.#listeners.push(listener);
    return () => {
      this.#listeners = this.#listeners.filter((l) => l !== listener);
    };
  }
}
```
:::

## Homework Two

Students build ShopLite's order handling across four modules in `code/assignments/homework-two/` (`types.ts` is given):

- `repository.ts`: a generic `Repository<T extends Entity>` stored in a private `Map`, with `add`, `get`, `update` (taking
  `Partial<Omit<T, "id">>`, so the id can't change), `remove`, `all` (returns a copy) and `where(predicate)`.
- `orders.ts`: `orderTotal`, and an `OrderService` that places orders (`SL-1001`, `SL-1002`, …), advances them through
  pending → packed → shipped → delivered, and cancels them before shipping. Every method returns a `Result` instead of
  throwing.
- `index.ts`: a barrel that re-exports the public API, with `export type` for the types.

The tests import only from `index.ts`; `types.check.ts` checks the exact types. The rubric (15 points) is in the README.

```slide
type: lab
label: Homework
title: "Homework two: orders in modules"
goal: A generic repository and an order service, across four modules.
tasks:
  - "repository.ts: Repository<T extends Entity>"
  - "update(id, patch: Partial<Omit<T, \"id\">>)"
  - "orders.ts: OrderService with place, advance, cancel"
  - "Return Result values, don't throw"
  - "index.ts: a barrel with export type; `npm test`"
starter: code/assignments/homework-two/
done:
  - "No type errors, all 4 tests pass"
  - "No any; import type for types"
notes: |
  Rubric in the README. A typical mistake: all() returning the internal array (or Map values) directly, so callers can
  change the repository. The test checks that all() returns a copy.
```

::: ar
الواجب: نظام طلبات ShopLite في أربعة modules: Repository عام لأي شيء له id، و OrderService لإنشاء الطلبات وتقديم حالتها وإلغائها، وكل الدوال ترجع Result بدل رمي الأخطاء.
و index.ts يعيد تصدير الـ API العام مع export type للأنواع. التقييم من 15 درجة في الـ README.
:::

::: mistakes
- Putting an optional parameter before a required one.
- Writing overloads where one union parameter would do; or forgetting that callers can't see the implementation signature.
- A type predicate that isn't actually correct: TypeScript trusts it.
- Using parameter properties or enums in code that Node.js or Vite strips.
- Thinking `private` hides a value at run time (use `#name` for that).
- Forgetting `super()` in a subclass constructor, or calling it after using `this`.
- Overriding a method without `override` (and misspelling it, so it's a new method instead).
- Deep inheritance chains where composition would be simpler.
- Generics that don't connect anything: a `T` used only once is just `unknown` with extra steps.
- Using `any` instead of a type parameter, and losing the type at the call site.
- Forgetting `import type` with `verbatimModuleSyntax`, or importing a value with `import type`.
- Huge barrel files that import everything, causing slow tools and circular imports.
:::

::: discussion
1. When would you choose a class over a plain object and some functions? Where does React fit in?
2. Is `private` (TypeScript) or `#private` (JavaScript) better? When does the difference matter?
3. Abstract class or interface: when would you use each for the payment methods?
4. Why is `Result<T, E>` safer than returning `null` on error? What does it cost?
5. Which utility types would help you avoid duplicating ShopLite's `Product` type?
6. Why do the TypeScript team and the Vite template push towards erasable syntax?
:::

::: quiz
1. What's the type of an optional parameter `note?: string` inside the function?
2. Where must optional and default parameters go?
3. Write a function type for a discount that takes a subtotal and returns an amount.
4. When are overloads better than a union parameter?
5. What does a type predicate like `product is SaleProduct` do?
6. Name two things a `type` alias can do that an `interface` can't, and one thing only an interface can do.
7. What's the difference between `private` and `#private`?
8. What does `readonly` mean on a class field?
9. Why doesn't this course use parameter properties?
10. What is an abstract class, and what is an abstract method?
11. What does `override` do, and why turn on `noImplicitOverride`?
12. What does `implements` check?
13. What is polymorphism? Give a ShopLite example.
14. What is a type parameter, and how is it usually filled in?
15. What do `T extends { id: string }` and `K extends keyof T` mean?
16. Name four utility types and what they produce.
17. Why use `import type`?
18. What is a `.d.ts` file, and where do `@types` packages come from?
:::

::: answers
1. `string | undefined`.
2. After all the required parameters.
3. `type Discount = (subtotal: number) => number;`
4. When the return type depends on the argument type (a number in, a string out; an array in, an array out).
5. It tells TypeScript that a `true` result means the value has that type, so it narrows (for example in `filter`).
6. A `type` can be a union or literal type, a tuple, or a function type; only an `interface` supports declaration merging.
7. `private` is checked only by TypeScript and is visible at run time; `#private` is JavaScript and enforced at run time.
8. It can be set once (in its declaration or the constructor) and never reassigned.
9. They generate code, so `erasableSyntaxOnly` (Node.js type stripping, the Vite template) rejects them.
10. A class that can't be created with `new`, only extended; an abstract method has no body and must be implemented by subclasses.
11. It marks a method that replaces a parent's; `noImplicitOverride` makes it required, catching typos and removed parent methods.
12. That the class has every member the interface describes; it adds nothing.
13. Code written for a base type works with any subclass, each behaving its own way: `checkout(total, method: PaymentMethod)` works with cash, card and wallet.
14. A placeholder type like `T`, usually inferred from the arguments at each call (or passed explicitly, `first<Product>(...)`).
15. `T` must have a string `id`; `K` must be one of `T`'s property names.
16. Any four of `Partial`, `Required`, `Readonly`, `Pick`, `Omit`, `Record`, `ReturnType`, `Parameters`, `NonNullable`, `Awaited`, with their results.
17. It marks imports that are types only, so they're removed when the types are stripped (required by `verbatimModuleSyntax`).
18. A file that contains only types describing JavaScript elsewhere. `@types` packages are community-written `.d.ts` files for JavaScript libraries.
:::

```slide
type: quiz
question: "function f(name: string, qty = 1, note?: string)  Which call is an error?"
options:
  - "f(\"lamp\")"
  - "f(\"lamp\", 2)"
  - "f(\"lamp\", 2, \"gift\")"
  - "f(2, \"lamp\")"
answer: 3
explain: "The first argument must be a string. qty has a default and note is optional, so the other calls are fine."
```

```slide
type: quiz
question: "abstract class PaymentMethod { abstract fee(t: number): number }  What does new PaymentMethod() give?"
options:
  - "An object with no fee method"
  - "A compile error: abstract classes can't be created"
  - "A run-time error only"
  - "A PaymentMethod with fee returning 0"
answer: 1
explain: "Abstract classes are only bases for subclasses. new is a compile error."
```

```slide
type: quiz
question: "function pluck<T, K extends keyof T>(items: T[], key: K): T[K][]  What is pluck(products, \"price\")?"
options:
  - "any[]"
  - "Product[]"
  - "number[]"
  - "string[]"
answer: 2
explain: "K is \"price\" and T[K] is Product[\"price\"], which is number."
```

```slide
type: quiz
question: "Which type describes a patch that can change any Product field except id?"
options:
  - "Partial<Product>"
  - "Omit<Product, \"id\">"
  - "Partial<Omit<Product, \"id\">>"
  - "Pick<Product, \"id\">"
answer: 2
explain: "Omit removes id, then Partial makes every remaining field optional."
```

```slide
type: recap
items:
  - "Optional, default and rest parameters; function types; overloads; predicates"
  - "Interfaces for object shapes, types for the rest"
  - "Classes: modifiers, #private, readonly, getters, static"
  - "abstract, extends, super, override, implements, polymorphism"
  - "Generics: T, extends, keyof, Result<T, E>, Store<T>, utility types"
  - "Modules: import type, barrels, .d.ts; namespaces are legacy"
notes: |
  Next session: TypeScript with React. Props, state, events, refs, hooks, context and generic components.
```
