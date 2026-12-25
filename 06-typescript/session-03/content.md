---
track: React Track
course: TypeScript
courseShort: TS
courseNo: "06"
session: 3
title: TypeScript with React
subtitle: Typed components, hooks, services, and decorators
glyph: "TS"
version: "1.0"
objectives:
  - Set up and read a Vite React TypeScript project, and explain what Vite and tsc each do
  - Type props (including children, optional props with defaults, callbacks and extended element props), state, reducers, events and refs
  - Write type-safe custom hooks, a context with a guard hook, and generic components
  - Build a typed service layer that checks unknown data from the network, and model request state with a discriminated union
  - Explain what decorators and decorator metadata are, write method, class, field and accessor decorators, and recognise them in Angular and NestJS code
  - Replace legacy patterns (React.FC, PropTypes, defaultProps, forwardRef, experimentalDecorators) with their modern equivalents
prerequisites:
  - "Sessions 1 and 2: types, unions, narrowing, interfaces, classes and generics"
  - "Basic React (components, props, useState): the React course goes deeper"
  - "`npm install` in `code/`"
materials:
  - "`slides.pptx`: presentation deck"
  - "`code/examples/`: an examples gallery (`npm run dev`): props, state, events, refs, hooks, context, generic components, a typed service"
  - "`code/decorators/`: standard decorators and metadata (`npm run decorators`), and the legacy style"
  - "`code/tasks/` and `code/solutions/`: typed props; state, events and a reducer; context and generic components (checked by tsc and Vitest)"
  - "`code/assignments/homework-three/`: a typed product browser"
outline:
  - TypeScript in React
  - Type Safety in React Components
  - Decorators and Metadata
flow:
  - "The Vite React TypeScript project: .tsx, tsconfig, what Vite and tsc each do"
  - "Props: children, optional props, callbacks, extending element props; React.FC and PropTypes"
  - "State, reducers, events and refs; forwardRef; tasks 01 and 02"
  - "Custom hooks, context, generic components"
  - "Typed services: unknown data, type guards, request state as a union; task 03"
  - "Decorators: method, class, field, accessor, factories"
  - "Decorator metadata; decorators in Angular; experimentalDecorators"
  - "Quiz and homework three"
titleNotes: |
  This session joins the course to React. Students already know the TypeScript features; today they see where they
  appear in a React app: unions in props and state, generics in hooks and components, type guards at the network boundary.
  The last part covers decorators, which React doesn't use but Angular and NestJS do, so students can read that code.
agendaNotes: |
  Three parts, one per outline topic. The first two parts are React; each has hands-on tasks checked by tsc and Vitest.
  The third is decorators, run with Node.js. The homework is a small typed product browser.
---

# TypeScript with React

Sessions 1 and 2 covered the language. This session applies it to **React**, the library the rest of the track is built
on. Almost every idea from the earlier sessions has a place in a React app: object types for **props**, unions for
**state**, discriminated unions for **reducer actions** and **request state**, generics for **hooks** and **reusable
components**, and type guards where **data arrives from the network**. The session ends with **decorators**, a TypeScript
feature React doesn't use but Angular, NestJS and several libraries depend on.

The React course teaches React itself in depth. Here, the focus is on the types: students who know a little React
(components, props, `useState`) will be able to follow, and the examples are kept small.

::: tip
Start `npm run dev` in `code/` before the session: the examples gallery has one tab per topic. Keep VS Code open beside
it, and hover over props, state and event handlers to show the inferred types.
:::

::: ar
هذه السيشن تطبّق ما تعلمناه على React: الـ object types للـ props، والـ unions للـ state، والـ discriminated unions لأوامر الـ reducer ولحالة الطلبات، والـ generics للـ hooks والـ components، والـ type guards عند استقبال البيانات من الشبكة.
كورس React يشرح React نفسها بالتفصيل، والتركيز هنا على الأنواع. وفي النهاية نشرح الـ decorators التي تستخدمها Angular و NestJS.
شغّل npm run dev قبل السيشن، وافتح VS Code بجانبه لتُري الطلاب الأنواع بتمرير الماوس.
:::

```slide
type: section
title: TypeScript in React
subtitle: The project, props, state, events and refs
```

## TypeScript in React

### The project

`npm create vite@latest shop -- --template react-ts` creates a React project with TypeScript already set up (Session 1
walked through it). The parts that matter for typing:

- Files with JSX use **`.tsx`**; files without JSX use `.ts`. A component in a `.ts` file is a syntax error.
- `tsconfig.app.json` has `"jsx": "react-jsx"` (JSX turns into calls to React's JSX functions), `"moduleResolution":
  "bundler"`, `strict`, `erasableSyntaxOnly`, `verbatimModuleSyntax` and `"types": ["vite/client"]` (types for
  `import.meta.env` and for importing CSS and images).
- React's types come from **`@types/react`** and **`@types/react-dom`**: React itself is written in JavaScript.
- **Vite doesn't type-check.** In development it strips the types and serves the JavaScript, so the page runs even with
  type errors. The editor shows the errors, and `npm run build` runs `tsc -b` first, so a build with type errors fails.

```slide
type: bullets
title: A React TypeScript project
items:
  - "**.tsx** for files with JSX, **.ts** for everything else"
  - "`jsx: react-jsx`, strict, erasable syntax only"
  - "React's types: **@types/react** and **@types/react-dom**"
  - "`vite/client` types: import.meta.env, CSS and image imports"
visual:
  code: |
    npm create vite@latest shop \
      -- --template react-ts

    src/
      main.tsx
      App.tsx
      types.ts
    tsconfig.app.json
  lang: bash
  file: terminal
notes: |
  Open code/tsconfig.base.json: it's the same settings as the template's tsconfig.app.json, shared by every folder in
  this session's workspace.
```

```slide
type: diagram
title: Who checks the types?
steps:
  - caption: "In development, **Vite strips the types** and serves JavaScript. It never stops for a type error."
    nodes:
      - { id: s, label: "App.tsx", x: 0.3, y: 1.6, w: 2.6, h: 1.0, style: mist }
      - { id: v, label: "Vite · strips types", x: 4.4, y: 1.6, w: 3.4, h: 1.0, style: accent }
      - { id: b, label: "Browser", x: 9.3, y: 1.6, w: 2.7, h: 1.0, style: mist }
    edges:
      - [s, v]
      - [v, b]
  - caption: "**The editor** and **tsc** check the types: errors appear as you type, and `tsc -b` fails the build."
    nodes:
      - { id: s, label: "App.tsx", x: 0.3, y: 1.6, w: 2.6, h: 1.0, style: mist }
      - { id: v, label: "Vite · strips types", x: 4.4, y: 1.6, w: 3.4, h: 1.0, style: accent }
      - { id: b, label: "Browser", x: 9.3, y: 1.6, w: 2.7, h: 1.0, style: mist }
      - { id: e, label: "VS Code · errors while typing", x: 0.3, y: 3.4, w: 4.6, h: 0.9, style: teal }
      - { id: t, label: "npm run build · tsc -b, then vite build", x: 5.6, y: 3.4, w: 6.4, h: 0.9, style: teal }
    edges:
      - [s, v]
      - [v, b]
      - [s, e]
      - [s, t]
notes: |
  Demonstrate: add a type error to an example and save. The page still updates; VS Code shows the red underline.
  Then run npm run check (tsc) and show it fail.
```

### Typing props

A component is a function, and its props are its one parameter: an object. Give the props an object type and
destructure them in the parameter list:

```tsx
type BadgeProps = {
  variant: "sale" | "new" | "soldOut";   // only these three values
  children: ReactNode;                    // anything React can render
};

export function Badge({ variant, children }: BadgeProps) {
  return <span className={`badge badge--${variant}`}>{children}</span>;
}

type ProductCardProps = {
  product: Product;
  onAdd: (id: string) => void;            // a callback prop
  compact?: boolean;                      // optional
};

export function ProductCard({ product, onAdd, compact = false }: ProductCardProps) { /* ... */ }
```

- **Required props** must be passed: `<ProductCard product={p} />` is an error (`onAdd` is missing).
- **Optional props** (`compact?: boolean`) get a **default value** in the destructuring, so inside the component
  `compact` is a plain `boolean`.
- **Callback props** are function types. The parent's handler is checked against them, and the arguments the child
  passes are checked too.
- **Unions** make invalid props impossible: `<Badge variant="hot">` is an error, which a `string` type wouldn't catch.
- Use `type` or `interface` for props; teams usually pick one. The examples here use `type`.

```slide
type: code
title: Typing props
lang: tsx
file: examples/01-props/PropsDemo.tsx
steps:
  - caption: "A **props type**, destructured in the parameter list. A union for the variant."
    code: |
      type BadgeProps = {
        variant: "sale" | "new" | "soldOut";
        children: ReactNode;
      };

      function Badge({ variant, children }: BadgeProps) {
        return <span className={`badge badge--${variant}`}>{children}</span>;
      }
  - caption: "A **callback prop** and an **optional prop with a default**."
    highlight: "3-4,7"
    code: |
      type ProductCardProps = {
        product: Product;
        onAdd: (id: string) => void;
        compact?: boolean;
      };

      function ProductCard({ product, onAdd, compact = false }: ProductCardProps) {
        return (
          <article>
            <h3>{product.name}</h3>
            {!compact && <p>{product.short}</p>}
            <button onClick={() => onAdd(product.id)}>Add</button>
          </article>
        );
      }
  - caption: "Every use is checked: a missing prop or a wrong value is an error."
    highlight: "2-3"
    code: |
      <ProductCard product={lamp} onAdd={addToCart} />   // ✓
      <ProductCard product={lamp} />                     // onAdd is missing
      <Badge variant="hot">Hot</Badge>                   // "hot" isn't a variant
notes: |
  Show the error messages in VS Code: Property 'onAdd' is missing in type '{ product: Product; }'. And hover onAdd
  inside ProductCard: (id: string) => void.
```

### children, ReactNode and element props

- **`ReactNode`** is anything React can render: elements, strings, numbers, arrays, `null`, `undefined`, booleans. Use it
  for `children` and for any prop that holds content (`empty`, `icon`, `footer`).
- **`ReactElement`** (or `JSX.Element`) is only an element like `<p />`. It's rarely what you want for children, because
  it rejects plain text.
- **`ComponentProps<"button">`** is every prop a `<button>` accepts. Combine it with your own props to write a wrapper
  that passes everything else through:

```tsx
type IconButtonProps = ComponentProps<"button"> & { label: string };

export function IconButton({ label, children, ...rest }: IconButtonProps) {
  return (
    <button type="button" aria-label={label} title={label} {...rest}>
      {children}
    </button>
  );
}

<IconButton label="Add to cart" disabled={soldOut} onClick={add}>+</IconButton>
```

`ComponentProps<typeof ProductCard>` works for your own components too: it reads a component's props type without
exporting it.

```slide
type: cards
title: Prop types you'll use every day
cards:
  - title: "ReactNode"
    text: "Anything React can render: children and content props."
    icon: "○"
  - title: "compact = false"
    text: "Optional props get defaults in the destructuring."
    icon: "?"
    color: teal
  - title: "(id: string) => void"
    text: "Callback props: the parent's handler is checked."
    icon: "→"
  - title: "ComponentProps<\"button\">"
    text: "Every prop of a real element, for wrapper components."
    icon: "{}"
    color: teal
notes: |
  ComponentProps comes from "react": import type { ComponentProps } from "react". There's also ComponentPropsWithoutRef,
  which older code uses with forwardRef.
```

```slide
type: compare
title: "ReactNode or ReactElement?"
left:
  label: Use for children
  color: teal
  title: ReactNode
  items:
    - "Elements, text, numbers, arrays"
    - "null, undefined and booleans too"
    - "What children really can be"
right:
  label: Rarely needed
  color: accent
  title: ReactElement · JSX.Element
  items:
    - "Only elements like <p />"
    - "Rejects \"Hello\" and numbers"
    - "For props that must be one element"
notes: |
  A component's own return type is inferred; don't annotate it with JSX.Element. If students want an explicit type,
  ReactNode is accepted as a component's return type with TypeScript 5.1+ and current React types.
```

::: deprecated `React.FC`, `PropTypes` and `defaultProps` → typed props with default values
#### What it is
Three older ways to describe a component's props:

```tsx
// React.FC (FunctionComponent): types the whole component instead of its props
const ProductCard: React.FC<ProductCardProps> = ({ product, onAdd }) => { /* ... */ };

// PropTypes: run-time checks, written separately from the component
ProductCard.propTypes = { product: PropTypes.object.isRequired, onAdd: PropTypes.func.isRequired };

// defaultProps: default values on the component object
ProductCard.defaultProps = { compact: false };
```

#### Why it's deprecated
`React.FC` used to add a `children` prop to every component, whether it accepted children or not (React 18's types
removed that), and it makes generic components awkward. `PropTypes` checks props only at run time, in development, and
only shows console warnings; TypeScript checks every use before the code runs, so PropTypes duplicates the props type.
React 19 removed `propTypes` and `defaultProps` checking for function components: React ignores them silently.

#### What replaced it
A props type on the parameter, and default values in the destructuring:

```tsx
function ProductCard({ product, onAdd, compact = false }: ProductCardProps) { /* ... */ }
```

#### When you'll still see it
`React.FC` is still common in tutorials and older codebases, and still works (without the implicit `children`).
`PropTypes` and `defaultProps` appear in JavaScript projects from before TypeScript, in older component libraries, and in
class components, where `defaultProps` still works.
:::

```slide
type: compare
title: Typing a component, then and now
left:
  label: Old
  color: danger
  title: "React.FC · PropTypes · defaultProps"
  items:
    - "React.FC<Props> on the variable"
    - "PropTypes: warnings at run time only"
    - "defaultProps: ignored in React 19"
right:
  label: Modern
  color: teal
  title: Typed props, default values
  items:
    - "`({ product, onAdd }: Props)`"
    - "Checked before the code runs"
    - "`compact = false` in the destructuring"
notes: |
  The Deprecated → Modern box. If students paste a component from an old tutorial, these are the three things to change.
```

### Typing state

`useState` infers the state type from the initial value. Pass a type argument when the initial value doesn't show the
full type:

```tsx
const [count, setCount] = useState(0);                                  // number
const [selected, setSelected] = useState<Product | null>(null);         // starts as null
const [status, setStatus] = useState<"idle" | "saving" | "saved">("idle");
const [lines, setLines] = useState<CartLine[]>([]);                     // [] alone would be never[]
```

- `setCount("1")` is an error; `setCount((c) => c + 1)` is fine, and `c` is a `number`.
- When the state can be `null`, every use must handle `null`: `selected?.name`, or `if (selected)`.
- A **union of strings** for status is better than several booleans: `isSaving` and `isSaved` can both be `true` by
  mistake; one `status` can't.

```slide
type: code
title: "Typing state: useState"
lang: tsx
file: examples/02-state/StateDemo.tsx
steps:
  - caption: "**Inferred** from the initial value."
    code: |
      const [count, setCount] = useState(0);        // number
      setCount((c) => c + 1);                        // c: number
  - caption: "**Explicit** when the initial value doesn't show the whole type."
    highlight: "4-5"
    code: |
      const [count, setCount] = useState(0);        // number
      setCount((c) => c + 1);                        // c: number

      const [selected, setSelected] = useState<Product | null>(null);
      const [lines, setLines] = useState<CartLine[]>([]);
  - caption: "A **union** for status: one value, never two at once."
    highlight: "7"
    code: |
      const [count, setCount] = useState(0);        // number
      setCount((c) => c + 1);                        // c: number

      const [selected, setSelected] = useState<Product | null>(null);
      const [lines, setLines] = useState<CartLine[]>([]);

      const [status, setStatus] = useState<"idle" | "saving" | "saved">("idle");
notes: |
  Show what happens without the type argument: useState([]) gives never[], and pushing a CartLine is an error. And
  useState(null) gives a state that can only ever be null.
```

### Reducers with discriminated unions

`useReducer` suits state with several kinds of changes. Describe the **actions** as a discriminated union on `type`, and
the reducer's `switch` narrows each case:

```tsx
type CartAction =
  | { type: "add"; id: string }
  | { type: "remove"; id: string }
  | { type: "clear" };

function cartReducer(state: CartLine[], action: CartAction): CartLine[] {
  switch (action.type) {
    case "add":    /* action.id exists here */
    case "remove": /* and here */
    case "clear":  return [];
    default: {
      const unhandled: never = action;   // a new action type must be handled
      return unhandled;
    }
  }
}

const [cart, dispatch] = useReducer(cartReducer, []);
dispatch({ type: "add", id: "lamp" });   // ✓
dispatch({ type: "add" });               // error: "add" needs an id
```

The `never` check (Session 1) makes adding an action safe: TypeScript lists every reducer that doesn't handle it yet.

```slide
type: code
title: A reducer with a union of actions
lang: tsx
file: examples/02-state/StateDemo.tsx
steps:
  - caption: "The actions: a **discriminated union** on `type`."
    code: |
      type CartAction =
        | { type: "add"; id: string }
        | { type: "remove"; id: string }
        | { type: "clear" };
  - caption: "The `switch` **narrows** each case; `never` catches a missing one."
    highlight: "6-14"
    code: |
      type CartAction =
        | { type: "add"; id: string }
        | { type: "remove"; id: string }
        | { type: "clear" };

      function cartReducer(state: CartLine[], action: CartAction): CartLine[] {
        switch (action.type) {
          case "add": return addLine(state, action.id);
          case "remove": return state.filter((l) => l.id !== action.id);
          case "clear": return [];
          default: {
            const unhandled: never = action;
            return unhandled;
          }
        }
      }
  - caption: "`dispatch` only accepts **valid actions**."
    highlight: "8-9"
    code: |
      type CartAction =
        | { type: "add"; id: string }
        | { type: "remove"; id: string }
        | { type: "clear" };

      const [cart, dispatch] = useReducer(cartReducer, []);

      dispatch({ type: "add", id: "lamp" });   // ✓
      dispatch({ type: "add" });               // error: id is missing
notes: |
  Add { type: "setQty"; id: string; qty: number } to the union live and show the error in the default branch. That's
  exactly Task 02.
```

### Typing events

Inline handlers need no annotations: TypeScript knows the `onChange` prop of an `<input>` and types the event for you. A
handler written as a **separate function** needs the event type spelled out:

```tsx
function handleChange(event: ChangeEvent<HTMLInputElement>) {
  setEmail(event.target.value);              // target: HTMLInputElement
}

function handleSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
}

function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
  if (event.key === "Escape") setEmail("");
}

const handleClick: MouseEventHandler<HTMLButtonElement> = (event) => { /* event: MouseEvent<HTMLButtonElement> */ };

<select onChange={(event) => setGovernorate(event.target.value)} />   // inline: inferred
```

- The pattern is `XxxEvent<ElementType>`: `ChangeEvent`, `FormEvent`, `MouseEvent`, `KeyboardEvent`, `FocusEvent`.
  Import them from `"react"` (they're React's events, not the DOM's).
- Or type the whole handler: `ChangeEventHandler<HTMLInputElement>`, `MouseEventHandler<HTMLButtonElement>`.
- **Not sure of the type?** Write the handler inline first and hover over `event`: VS Code shows the exact type to copy.
- `event.target` is the element the event happened on; `event.currentTarget` is the element the handler is on (the form,
  in `onSubmit`).

```slide
type: code
title: Typing events
lang: tsx
file: examples/03-events/EventsDemo.tsx
steps:
  - caption: "**Inline** handlers are typed from the prop: no annotation."
    code: |
      <select onChange={(event) => setGovernorate(event.target.value)}>
  - caption: "A **separate function** needs `XxxEvent<Element>`."
    highlight: "3-10"
    code: |
      <select onChange={(event) => setGovernorate(event.target.value)}>

      function handleChange(event: ChangeEvent<HTMLInputElement>) {
        setEmail(event.target.value);
      }

      function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
      }
  - caption: "Or type the **handler** itself with `XxxEventHandler`."
    highlight: "12-14"
    code: |
      <select onChange={(event) => setGovernorate(event.target.value)}>

      function handleChange(event: ChangeEvent<HTMLInputElement>) {
        setEmail(event.target.value);
      }

      function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
      }

      const handleClick: MouseEventHandler<HTMLButtonElement> = (event) => {
        log(event.clientX, event.clientY);
      };
notes: |
  The hover trick is the most useful thing on this slide: write it inline, hover event, copy the type.
```

```slide
type: cards
title: Event types
cards:
  - title: "ChangeEvent"
    text: "Inputs, selects and textareas: event.target.value."
    icon: "T"
  - title: "FormEvent"
    text: "onSubmit on a form: preventDefault, FormData."
    icon: "≡"
    color: teal
  - title: "Mouse · Keyboard"
    text: "Clicks and keys: clientX, key, shiftKey."
    icon: "↓"
  - title: "...EventHandler"
    text: "Type the whole handler instead of the event."
    icon: "→"
    color: teal
notes: |
  All of these are imported as types from "react". The DOM has types with the same names (MouseEvent, KeyboardEvent);
  if a handler gets a mysterious error, check which one was imported.
```

### Typing refs

`useRef` has two uses, and they're typed differently:

```tsx
const searchRef = useRef<HTMLInputElement>(null);      // a DOM element: starts null, React fills it in
<input ref={searchRef} />
searchRef.current?.focus();                            // current: HTMLInputElement | null

const timerRef = useRef<number | null>(null);          // a value kept between renders
timerRef.current = window.setInterval(tick, 1000);
```

- For a **DOM ref**, pass the element type and `null`. `current` is `HTMLInputElement | null`, because the element doesn't
  exist before the first render (or after it's removed). Check it with `?.` or `if`.
- For a **value ref**, the type argument is whatever you store. Changing `current` doesn't re-render.
- In **React 19**, `ref` is a normal prop for function components. Type it with `Ref<HTMLInputElement>`:

```tsx
type SearchBoxProps = { ref?: Ref<HTMLInputElement>; onSearch: (query: string) => void };

function SearchBox({ ref, onSearch }: SearchBoxProps) {
  return <input ref={ref} type="search" onChange={(e) => onSearch(e.target.value)} />;
}
```

```slide
type: code
title: Typing refs
lang: tsx
file: examples/04-refs/RefsDemo.tsx
steps:
  - caption: "A **DOM ref**: the element type, starting as `null`."
    code: |
      const searchRef = useRef<HTMLInputElement>(null);

      <input ref={searchRef} />
      <button onClick={() => searchRef.current?.focus()}>Focus</button>
  - caption: "A **value ref**: keeps a value between renders without re-rendering."
    highlight: "6-7"
    code: |
      const searchRef = useRef<HTMLInputElement>(null);

      <input ref={searchRef} />
      <button onClick={() => searchRef.current?.focus()}>Focus</button>

      const timerRef = useRef<number | null>(null);
      timerRef.current = window.setInterval(tick, 1000);
  - caption: "React 19: **ref is a prop**. Type it with `Ref<Element>`."
    code: |
      type SearchBoxProps = {
        ref?: Ref<HTMLInputElement>;
        onSearch: (query: string) => void;
      };

      function SearchBox({ ref, onSearch }: SearchBoxProps) {
        return <input ref={ref} onChange={(e) => onSearch(e.target.value)} />;
      }
notes: |
  Why window.setInterval and not setInterval? With Node.js types loaded, setInterval returns a NodeJS.Timeout; window's
  version returns a number. The examples only load browser types, but students hit this in mixed projects.
```

::: deprecated `forwardRef` → `ref` as a prop (React 19)
#### What it is
Before React 19, a function component couldn't receive `ref` as a prop. To let a parent reach the `<input>` inside
`SearchBox`, the component had to be wrapped in `forwardRef`, with the ref as a second argument:

```tsx
const SearchBox = forwardRef<HTMLInputElement, { onSearch: (q: string) => void }>(function SearchBox({ onSearch }, ref) {
  return <input ref={ref} onChange={(e) => onSearch(e.target.value)} />;
});
```

#### Why it's deprecated
It's an extra wrapper with its own generic order (ref type first, props second, the reverse of the parameters), and it
breaks generic components. React 19 passes `ref` to function components as an ordinary prop, and the React team has
said `forwardRef` will be deprecated in a future version.

#### What replaced it
Declare `ref` in the props type with `Ref<HTMLInputElement>` and pass it to the element.

#### When you'll still see it
In every codebase and component library written for React 18 or earlier (many UI libraries still use it to support both
versions), and in older types such as `ComponentPropsWithRef` and `ForwardedRef`. It still works in React 19.
:::

```slide
type: compare
title: Passing a ref to a child
left:
  label: Old
  color: danger
  title: forwardRef
  items:
    - "`forwardRef<HTMLInputElement, Props>(...)`"
    - "ref as a second argument"
    - "Generic order reversed; awkward with generics"
right:
  label: React 19
  color: teal
  title: ref is a prop
  items:
    - "`ref?: Ref<HTMLInputElement>` in the props"
    - "Destructure it like any other prop"
    - "forwardRef still works, but isn't needed"
notes: |
  The Deprecated → Modern box. Library code will keep forwardRef for years, so students need to read it.
```

::: ar
في مشروع React بـ TypeScript تكون الملفات التي فيها JSX بامتداد .tsx، و Vite يحذف الأنواع ولا يتوقف عند أخطاء الأنواع، أما المحرر و tsc -b (في npm run build) فهما من يفحصانها.
للـ props نوع على الـ parameter، والـ optional props لها قيمة افتراضية في الـ destructuring، والـ callbacks لها function types، و ReactNode لأي محتوى، و ComponentProps<"button"> لكل خصائص الزر.
useState يستنتج النوع من القيمة الأولى، واكتب النوع عندما تكون القيمة الأولى null أو []. وأوامر الـ reducer تكون discriminated union مع never check.
الـ events: اكتبها inline بلا نوع، أو استخدم ChangeEvent<HTMLInputElement> و FormEvent<HTMLFormElement> للدوال المنفصلة. والـ DOM ref يبدأ بقيمة null فيلزم استخدام ?.
React.FC و PropTypes و defaultProps قديمة، و forwardRef استُبدل بأن ref أصبح prop عادياً في React 19.
:::

```slide
type: lab
label: Task
title: "Task 01: type the props"
goal: Four working components, no types yet.
tasks:
  - "Open `tasks/01-props/ProductCard.tsx`"
  - "BadgeProps: a variant union and ReactNode children"
  - "PriceTagProps: an optional `was` with a default"
  - "IconButtonProps: ComponentProps<\"button\"> plus label"
  - "ProductCardProps: product, onAdd callback, compact"
  - "`npm run task tasks/01-props`"
starter: code/tasks/01-props/
done:
  - "No type errors, including types.check.tsx"
  - "All 4 tests pass"
notes: |
  The starter has 21 type errors. types.check.tsx asserts the exact props types and that wrong JSX (a missing onAdd, a
  "hot" badge) is an error. Solution in code/solutions/01-props/.
```

::: task Task 01: Type the props
`code/tasks/01-props/ProductCard.tsx` has four working components (`Badge`, `PriceTag`, `IconButton`, `ProductCard`) with
untyped props. Write each props type as the comments describe and use it in the component: a union for the badge
variant, `ReactNode` children, an optional `was` with a default of `null`, `ComponentProps<"button">` plus a required
`label`, and a `ProductCard` with a callback prop and an optional `compact`. Run `npm run task tasks/01-props`.
:::

::: solution
```tsx
export type BadgeProps = {
  variant: "sale" | "new" | "soldOut";
  children: ReactNode;
};
export function Badge({ variant, children }: BadgeProps) { /* unchanged */ }

export type PriceTagProps = {
  amount: number;
  was?: number | null;
};
export function PriceTag({ amount, was = null }: PriceTagProps) { /* unchanged */ }

export type IconButtonProps = ComponentProps<"button"> & { label: string };
export function IconButton({ label, children, ...rest }: IconButtonProps) { /* unchanged */ }

export type ProductCardProps = {
  product: Product;
  onAdd: (id: string) => void;
  compact?: boolean;
};
export function ProductCard({ product, onAdd, compact = false }: ProductCardProps) { /* unchanged */ }
```
:::

```slide
type: lab
label: Task
title: "Task 02: state, events, refs and a reducer"
goal: Type a cart reducer, a coupon form and a quantity stepper.
tasks:
  - "Open `tasks/02-state-events/CartWidgets.tsx`"
  - "CartAction: a union of four actions; type the reducer"
  - "Add the missing \"clear\" case and a never check"
  - "CouponForm: a status union, change and submit events, an input ref"
  - "QtyStepper: typed props and a keyboard event"
  - "`npm run task tasks/02-state-events`"
starter: code/tasks/02-state-events/
done:
  - "No type errors, including types.check.tsx"
  - "All 5 tests pass"
notes: |
  The ref is the classic trap: useRef(null) without a type argument gives a ref whose current is always null, so
  inputRef.current.focus() is an error. Solution in code/solutions/02-state-events/.
```

::: task Task 02: State, events, refs and a reducer
Open `code/tasks/02-state-events/CartWidgets.tsx`. Write the `CartAction` union (`add`, `remove`, `setQty` with a `qty`,
`clear`), type `cartReducer`, and add the missing `clear` case and a `never` check. In `CouponForm`, type the status as
`"idle" | "applied" | "invalid"`, the change and submit events, and the input ref (and use `?.` to focus it). Type
`QtyStepper`'s props (`max` optional, default 5) and its keyboard event. Run `npm run task tasks/02-state-events`.
:::

::: solution
```tsx
export type CartAction =
  | { type: "add"; id: string }
  | { type: "remove"; id: string }
  | { type: "setQty"; id: string; qty: number }
  | { type: "clear" };

export function cartReducer(state: CartLine[], action: CartAction): CartLine[] {
  switch (action.type) {
    // add, remove and setQty unchanged
    case "clear":
      return [];
    default: {
      const unhandled: never = action;
      return unhandled;
    }
  }
}

// CouponForm
const [status, setStatus] = useState<"idle" | "applied" | "invalid">("idle");
const inputRef = useRef<HTMLInputElement>(null);
function handleChange(event: ChangeEvent<HTMLInputElement>) { /* ... */ }
function handleSubmit(event: FormEvent<HTMLFormElement>) {
  // ...
  inputRef.current?.focus();
}

// QtyStepper
type QtyStepperProps = { value: number; onChange: (qty: number) => void; max?: number };
export function QtyStepper({ value, onChange, max = 5 }: QtyStepperProps) {
  const set = (qty: number) => onChange(Math.min(max, Math.max(1, qty)));
  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) { /* ... */ }
  // ...
}
```
:::

```slide
type: section
title: Type Safety in React Components
subtitle: Hooks, context, generic components and services
```

## Type Safety in React Components

### Custom hooks

Built-in hooks infer their types. A **custom hook** is a function, so it's typed like one, and often generic:

```ts
export function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    const saved = localStorage.getItem(key);
    return saved === null ? initial : (JSON.parse(saved) as T);
  });
  useEffect(() => localStorage.setItem(key, JSON.stringify(value)), [key, value]);
  return [value, setValue] as const;
}

const [governorate, setGovernorate] = useLocalStorage("governorate", "Cairo");   // T is string
const [favourites, setFavourites] = useLocalStorage<string[]>("favourites", []); // T given explicitly
```

- **`as const`** on the returned array makes it a tuple, `readonly [T, Dispatch<...>]`. Without it, the type would be
  `(T | Dispatch<...>)[]`, and both values would need narrowing.
- An **explicit return type** documents a hook's API: `function useToggle(initial = false): [on: boolean, toggle: () =>
  void]`. Tuple labels (`on:`, `toggle:`) show up in the editor.
- `JSON.parse(saved) as T` trusts what's in storage. That's a gap: Session 4 shows how to validate stored data instead.

```slide
type: code
title: A generic custom hook
lang: ts
file: examples/05-hooks/useLocalStorage.ts
steps:
  - caption: "A **type parameter** for the stored value."
    code: |
      export function useLocalStorage<T>(key: string, initial: T) {
        const [value, setValue] = useState<T>(() => {
          const saved = localStorage.getItem(key);
          return saved === null ? initial : (JSON.parse(saved) as T);
        });
        useEffect(() => localStorage.setItem(key, JSON.stringify(value)), [key, value]);
        return [value, setValue] as const;
      }
  - caption: "**as const** returns a tuple, so each value keeps its own type."
    highlight: "7"
    code: |
      export function useLocalStorage<T>(key: string, initial: T) {
        const [value, setValue] = useState<T>(() => {
          const saved = localStorage.getItem(key);
          return saved === null ? initial : (JSON.parse(saved) as T);
        });
        useEffect(() => localStorage.setItem(key, JSON.stringify(value)), [key, value]);
        return [value, setValue] as const;
      }
  - caption: "**T is inferred** from the initial value, or given explicitly."
    code: |
      const [governorate, setGovernorate] = useLocalStorage("governorate", "Cairo");
      //     string        (value: SetStateAction<string>) => void

      const [favourites, setFavourites] = useLocalStorage<string[]>("favourites", []);
notes: |
  Remove "as const" live and hover governorate: string | Dispatch<SetStateAction<string>>. Then put it back.
```

### Context

`createContext` needs a default value for components rendered outside a provider. Use `null`, then hide the `null`
check in a hook so components never deal with it:

```tsx
type CartContextValue = { lines: CartLine[]; count: number; add: (id: string) => void };

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  // ...
  return <CartContext value={{ lines, count, add }}>{children}</CartContext>;
}

export function useCart(): CartContextValue {
  const value = useContext(CartContext);
  if (value === null) throw new Error("useCart must be used inside <CartProvider>");
  return value;                                   // narrowed: CartContextValue
}
```

- Components call `useCart()` and get a `CartContextValue`, never `null`.
- Forgetting the provider gives a clear error message instead of `Cannot read properties of null`.
- **React 19** renders `<CartContext value={...}>` directly. Before, it was `<CartContext.Provider value={...}>`, which
  still works.
- Avoid `createContext({} as CartContextValue)`: it lies to TypeScript, and a missing provider fails later with a
  confusing error.

```slide
type: code
title: A typed context
lang: tsx
file: examples/06-context/CartContext.tsx
steps:
  - caption: "The value's type, and **null** as the default."
    code: |
      type CartContextValue = {
        lines: CartLine[];
        count: number;
        add: (id: string) => void;
      };

      const CartContext = createContext<CartContextValue | null>(null);
  - caption: "The **provider**. React 19: `<CartContext value>`."
    code: |
      export function CartProvider({ children }: { children: ReactNode }) {
        const [lines, setLines] = useState<CartLine[]>([]);
        const add = (id: string) => setLines((ls) => addLine(ls, id));
        const count = lines.reduce((sum, l) => sum + l.qty, 0);
        return <CartContext value={{ lines, count, add }}>{children}</CartContext>;
      }
  - caption: "A **guard hook**: the null check lives in one place."
    code: |
      export function useCart(): CartContextValue {
        const value = useContext(CartContext);
        if (value === null) throw new Error("useCart must be used inside <CartProvider>");
        return value;
      }

      const { count, add } = useCart();   // no null check in components
notes: |
  The examples gallery's Context tab shows two components sharing the cart through useCart.
```

### Generic components

A component can have a type parameter, just like a function. A generic `List<T>` works for products, orders or strings,
and `renderItem` gets the right type each time:

```tsx
type ListProps<T> = {
  items: readonly T[];
  getKey: (item: T) => Key;
  renderItem: (item: T) => ReactNode;
  empty?: ReactNode;
};

export function List<T>({ items, getKey, renderItem, empty = "Nothing here yet." }: ListProps<T>) {
  if (items.length === 0) return <p>{empty}</p>;
  return <ul>{items.map((item) => <li key={getKey(item)}>{renderItem(item)}</li>)}</ul>;
}

<List items={products} getKey={(p) => p.id} renderItem={(p) => p.name} />   // p: Product
<List items={["Cairo", "Giza"]} getKey={(g) => g} renderItem={(g) => g} />   // g: string
```

A **constrained** generic select passes back exactly the option type, so `onChange={setSort}` type-checks when `setSort`
only accepts `"featured" | "price-asc" | "price-desc"`:

```tsx
type SelectProps<T extends string> = {
  label: string;
  value: T;
  options: readonly { value: T; label: string }[];
  onChange: (value: T) => void;
};

export function Select<T extends string>({ label, value, options, onChange }: SelectProps<T>) {
  return (
    <label>
      {label}{" "}
      <select value={value} onChange={(e) => onChange(e.target.value as T)}>
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </label>
  );
}
```

The `as T` is safe here because the `<select>` can only produce one of the options' values. It's the one place the
component needs to tell TypeScript something it can't see.

In a `.tsx` file, a generic **arrow** function needs `<T,>` (with a comma), because `<T>` alone looks like a JSX tag.
Function declarations, as above, don't have that problem.

```slide
type: code
title: Generic components
lang: tsx
file: examples/07-generics/
steps:
  - caption: "A **type parameter** on the component and its props."
    code: |
      type ListProps<T> = {
        items: readonly T[];
        getKey: (item: T) => Key;
        renderItem: (item: T) => ReactNode;
      };

      function List<T>({ items, getKey, renderItem }: ListProps<T>) {
        return <ul>{items.map((i) => <li key={getKey(i)}>{renderItem(i)}</li>)}</ul>;
      }
  - caption: "**T is inferred** from items, and renderItem's parameter is typed."
    highlight: "11-12"
    code: |
      type ListProps<T> = {
        items: readonly T[];
        getKey: (item: T) => Key;
        renderItem: (item: T) => ReactNode;
      };

      function List<T>({ items, getKey, renderItem }: ListProps<T>) {
        return <ul>{items.map((i) => <li key={getKey(i)}>{renderItem(i)}</li>)}</ul>;
      }

      <List items={products} getKey={(p) => p.id} renderItem={(p) => p.name} />
      <List items={["Cairo", "Giza"]} getKey={(g) => g} renderItem={(g) => g} />
  - caption: "**Constrained**: `onChange` receives exactly the option type."
    code: |
      function Select<T extends string>(props: {
        value: T;
        options: readonly { value: T; label: string }[];
        onChange: (value: T) => void;
      }) { /* ... */ }

      const [sort, setSort] = useState<"featured" | "price-asc">("featured");
      <Select value={sort} options={SORTS} onChange={setSort} />
notes: |
  Ask: what would renderItem's parameter be if List took items: unknown[]? Unknown, and every renderItem would need a
  check. That's what the type parameter saves.
```

### Typed services: checking data from the network

**Types end at the network.** `response.json()` returns `any`: TypeScript has no idea what the server sent, and an
`any` silently becomes whatever type you assign it to. A type-safe service treats incoming data as `unknown` and checks
it before handing it to the app:

```ts
export function isProduct(value: unknown): value is Product {
  if (typeof value !== "object" || value === null) return false;
  const p = value as Record<string, unknown>;
  return typeof p.id === "string" && typeof p.name === "string" && typeof p.price === "number" /* && ... */;
}

export async function getJSON<T>(url: string, check: (data: unknown) => data is T, signal?: AbortSignal): Promise<T> {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
  const data: unknown = await response.json();
  if (!check(data)) throw new Error(`${url}: the data doesn't have the expected shape`);
  return data;                                       // narrowed to T by the type guard
}

const isProductList = (data: unknown): data is Product[] => Array.isArray(data) && data.every(isProduct);

export const productService = {
  list: (signal?: AbortSignal) => getJSON("/products.json", isProductList, signal),   // Promise<Product[]>
};
```

- Components call `productService.list()` and get real `Product` objects or an error: no `any` leaks into the app.
- Keeping `fetch` inside a **service** module means one place to add headers, base URLs and error handling, and the
  components are easy to test with a fake service.
- `const data = (await response.json()) as Product[]` compiles, but checks nothing: if the server changes, the app breaks
  somewhere far from the cause.
- Writing guards by hand gets long. Libraries such as **Zod** and **Valibot** describe the shape once and give both the
  check and the type; Session 4 compares the approaches.

```slide
type: statement
text: "Types end at the network."
sub: "response.json() returns any. Check data as unknown before the app trusts it."
notes: |
  Callback to Session 1: TypeScript checks your code, not your data. This is where that matters most in a React app.
```

```slide
type: code
title: A type-safe service
lang: ts
file: examples/08-services/api.ts
steps:
  - caption: "A **type guard** checks one unknown value."
    code: |
      export function isProduct(value: unknown): value is Product {
        if (typeof value !== "object" || value === null) return false;
        const p = value as Record<string, unknown>;
        return typeof p.id === "string" && typeof p.price === "number" /* ... */;
      }
  - caption: "A **generic** GET: the caller says what it expects and how to check it."
    code: |
      export async function getJSON<T>(url: string, check: (data: unknown) => data is T) {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
        const data: unknown = await response.json();
        if (!check(data)) throw new Error(`${url}: unexpected data`);
        return data;   // T
      }
  - caption: "The **service**: the app gets real Products, or an error."
    code: |
      const isProductList = (data: unknown): data is Product[] =>
        Array.isArray(data) && data.every(isProduct);

      export const productService = {
        list: (signal?: AbortSignal) =>
          getJSON("/products.json", isProductList, signal),   // Promise<Product[]>
      };
notes: |
  Edit public/products.json to make one price a string, reload the Services tab, and show the error message. Then put it
  back. That's the guard doing its job.
```

### Request state as a discriminated union

Loading data has three states, and each has different data. Model them as one union instead of separate booleans:

```tsx
type State =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "ready"; products: Product[] };

const [state, setState] = useState<State>({ status: "loading" });

useEffect(() => {
  const controller = new AbortController();
  productService
    .list(controller.signal)
    .then((products) => setState({ status: "ready", products }))
    .catch((error: unknown) => {
      if (controller.signal.aborted) return;
      setState({ status: "error", message: error instanceof Error ? error.message : String(error) });
    });
  return () => controller.abort();
}, []);

if (state.status === "loading") return <p>Loading products…</p>;
if (state.status === "error") return <p role="alert">{state.message}</p>;
return <ProductGrid products={state.products} />;     // products exists only here
```

- With `isLoading`, `error` and `products` as three separate states, "loading with an error and stale products" is
  possible, and every use must guess what to show. The union makes impossible states impossible to write.
- The `catch` parameter is `unknown` (strict mode turns on `useUnknownInCatchVariables`): anything can be thrown, so narrow
  it with `instanceof Error`.
- The `AbortController` cancels the request when the component unmounts (or, in development, when StrictMode runs the
  effect twice), so a late response doesn't update a component that's gone.
- In real apps, libraries such as **TanStack Query** manage request state; their types follow the same idea (`status:
  "pending" | "error" | "success"`). The React course covers them.

```slide
type: compare
title: Modelling request state
left:
  label: Booleans
  color: danger
  title: "isLoading, error, products"
  items:
    - "Three independent states: 8 combinations"
    - "Loading and error at once is possible"
    - "Every use guesses what to show"
right:
  label: One union
  color: teal
  title: "status: loading | error | ready"
  items:
    - "Exactly three possible states"
    - "message exists only on error"
    - "products exists only when ready"
notes: |
  Draw the eight combinations of three booleans on the board, and ask which ones make sense. Three do.
```

```slide
type: bullets
title: Each branch sees only its own data
items:
  - "**loading**: nothing to show yet"
  - "**error**: a message"
  - "**ready**: the products"
  - "`catch (error: unknown)`: narrow with instanceof Error"
  - "**AbortController**: cancel when the component unmounts"
visual:
  code: |
    if (state.status === "loading")
      return <p>Loading…</p>;
    if (state.status === "error")
      return <p role="alert">
        {state.message}</p>;
    return <Grid products=
      {state.products} />;
  lang: tsx
  file: ServicesDemo.tsx
notes: |
  Try state.products in the loading branch: Property 'products' does not exist on type '{ status: "loading"; }'.
```

### Type-safety habits in React code

- **No `any`**. Use `unknown` for data you haven't checked, and a type parameter for code that works with many types.
- **Unions over booleans** for status, variants and modes; **discriminated unions** for actions and request state.
- **Check at the edges**: network responses, `localStorage`, URL parameters and form data are `unknown` until checked.
- **Avoid `!` and `as`** except where you know something TypeScript can't (the `#root` element exists; a select returns
  one of its options). Each one is a place where a bug can hide.
- **`satisfies`** checks a value against a type without widening it: `const SORTS = [...] as const satisfies readonly
  Option[]` keeps the literal values and still catches a typo.
- **Let inference work**: annotate props, state that starts empty, and function boundaries; don't annotate everything.
- Type-level checks such as the tasks' `types.check.tsx` (`Expect<Equal<...>>` and `@ts-expect-error`) can be part of
  a project's tests. Vitest and Testing Library, used to test the tasks' components, are covered in the React and testing
  courses.

```slide
type: cards
title: Type-safety habits
cards:
  - title: "No any"
    text: "unknown for unchecked data; generics for flexible code."
    icon: "∅"
    color: danger
  - title: "Unions over booleans"
    text: "One status that can only be one thing."
    icon: "≡"
  - title: "Check at the edges"
    text: "Network, storage, URL and form data start as unknown."
    icon: "!"
    color: teal
  - title: "! and as: rarely"
    text: "Only where you know what TypeScript can't."
    icon: "?"
notes: |
  Search the examples folder for "!" and " as " with students: the root element, the Select, the type guard's Record
  and useLocalStorage's JSON.parse. Discuss which are safe and which (JSON.parse) are a real gap.
```

::: ar
الـ custom hooks دوال عادية وغالباً generic، و as const تُرجع tuple فتحتفظ كل قيمة بنوعها.
الـ context: نوع القيمة | null كقيمة افتراضية، و hook مثل useCart يرمي خطأ إذا لم يوجد provider، فلا تتعامل الـ components مع null أبداً. وفي React 19 نكتب <CartContext value> مباشرة.
الـ generic components مثل List<T> و Select<T extends string> تعمل مع أي نوع وتعطي renderItem و onChange النوع الصحيح.
الأنواع تنتهي عند الشبكة: response.json() ترجع any، فاحفظ النتيجة كـ unknown وافحصها بـ type guard داخل service قبل أن يثق بها التطبيق.
حالة الطلب union واحد (loading / error / ready) بدلاً من عدة booleans، ونوع متغير الـ catch هو unknown، و AbortController يلغي الطلب عند اختفاء الـ component.
:::

```slide
type: lab
label: Task
title: "Task 03: context and generic components"
goal: A typed cart context, a generic List and a generic Select.
tasks:
  - "Open `tasks/03-context-generics/Shared.tsx`"
  - "CartContextValue and createContext with a null default"
  - "CartProvider, and useCart that throws outside it"
  - "List<T>: items, getKey, renderItem, empty"
  - "Select<T extends string>: onChange gets the option type"
  - "`npm run task tasks/03-context-generics`"
starter: code/tasks/03-context-generics/
done:
  - "No type errors, including types.check.tsx"
  - "All 4 tests pass"
notes: |
  types.check.tsx checks that renderItem's parameter is a number for a list of numbers (so n.toUpperCase() is an error),
  and that a value outside the options is an error. Solution in code/solutions/03-context-generics/.
```

::: task Task 03: Context and generic components
Open `code/tasks/03-context-generics/Shared.tsx`. Write `CartContextValue`, create the context with a `null` default, write
`CartProvider` (lines in state, a count, an `add` function) and `useCart`, which throws
`"useCart must be used inside <CartProvider>"` outside the provider. Then write a generic `List<T>` (with an `empty`
message defaulting to `"Nothing here yet."`) and a generic `Select<T extends string>` that takes an array of options and
calls `onChange` with the selected option. Run `npm run task tasks/03-context-generics`.
:::

::: solution
```tsx
export type CartContextValue = { lines: CartLine[]; count: number; add: (id: string) => void };

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const add = (id: string) =>
    setLines((ls) => (ls.some((l) => l.id === id) ? ls.map((l) => (l.id === id ? { ...l, qty: l.qty + 1 } : l)) : [...ls, { id, qty: 1 }]));
  const count = lines.reduce((sum, l) => sum + l.qty, 0);
  return <CartContext value={{ lines, count, add }}>{children}</CartContext>;
}

export function useCart(): CartContextValue {
  const value = useContext(CartContext);
  if (value === null) throw new Error("useCart must be used inside <CartProvider>");
  return value;
}

type ListProps<T> = { items: readonly T[]; getKey: (item: T) => Key; renderItem: (item: T) => ReactNode; empty?: ReactNode };

export function List<T>({ items, getKey, renderItem, empty = "Nothing here yet." }: ListProps<T>) {
  if (items.length === 0) return <p>{empty}</p>;
  return <ul>{items.map((item) => <li key={getKey(item)}>{renderItem(item)}</li>)}</ul>;
}

type SelectProps<T extends string> = { label: string; value: T; options: readonly T[]; onChange: (value: T) => void };

export function Select<T extends string>({ label, value, options, onChange }: SelectProps<T>) {
  return (
    <label>
      {label}{" "}
      <select value={value} onChange={(event) => onChange(event.target.value as T)}>
        {options.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
    </label>
  );
}
```
:::

```slide
type: section
title: Decorators and Metadata
subtitle: How Angular, NestJS and others annotate classes
```

## Decorators and Metadata

### What a decorator is

A **decorator** is a function applied to a class or a class member with `@` syntax. It runs when the class is defined,
and can wrap, replace or record information about what it decorates:

```ts
class Cart {
  @logged                       // logged(add, context) runs once, when the class is defined
  add(price: number, qty: number) { /* ... */ }
}
```

- Decorators work on **classes** and their **methods**, **fields**, **getters and setters**, and **auto-accessors**. Not
  on plain functions or variables.
- They're a **TypeScript** feature (since 5.0, following the JavaScript proposal at stage 3). TypeScript compiles them
  into ordinary JavaScript calls.
- **React doesn't use decorators**: its components are functions. But much of the JavaScript world does: **Angular**
  (`@Component`, `@Injectable`, `@Input`), **NestJS** (`@Controller`, `@Get`), **TypeORM** (`@Entity`, `@Column`),
  **MobX** (`@observable`) and **Lit** (`@customElement`, `@property`). Developers in this track will meet them in back
  ends (NestJS) and when reading other teams' code.
- Decorators **generate code**, so they aren't erasable: Node.js type stripping and Vite's default setup won't run them.
  The examples in `code/decorators/` are compiled with `tsc`, then run with Node.js (`npm run decorators`).

```slide
type: bullets
title: What a decorator is
items:
  - "A function applied with **@** to a class or class member"
  - "Runs **once**, when the class is defined"
  - "Can wrap, replace or record information"
  - "TypeScript 5+: the JavaScript **standard** design"
  - "Not erasable: compiled by tsc"
visual:
  code: |
    class Cart {
      @logged
      add(price: number,
          qty: number) {
        // ...
      }
    }
  lang: ts
  file: decorators/method.ts
notes: |
  Run npm run decorators now, so students see the output before the code: the registered classes print before anything
  else, because class decorators run as soon as the module loads.
```

```slide
type: cards
title: Where you'll meet decorators
cards:
  - title: "Angular"
    text: "@Component, @Injectable, @Input: the whole framework."
    icon: "A"
  - title: "NestJS"
    text: "@Controller, @Get, @Body: Node.js back ends."
    icon: "#"
    color: teal
  - title: "TypeORM · MobX"
    text: "@Entity, @Column; @observable, @action."
    icon: "{}"
  - title: "Not React"
    text: "Components are functions, so no decorators."
    icon: "∅"
    color: danger
notes: |
  The original course outline taught decorators for Angular. This track uses React, but the backend course and many
  job codebases use NestJS or Angular, so reading decorators is still a useful skill.
```

### Method decorators

A method decorator receives the **original method** and a **context** object (with the method's `name`, whether it's
`static` or `private`, `addInitializer`, and `metadata`). Whatever function it returns **replaces** the method:

```ts
export function logged<This, Args extends unknown[], Return>(
  target: (this: This, ...args: Args) => Return,
  context: ClassMethodDecoratorContext<This, (this: This, ...args: Args) => Return>,
) {
  const name = String(context.name);
  return function (this: This, ...args: Args): Return {
    console.log(`→ ${name}(${args.join(", ")})`);
    const result = target.call(this, ...args);
    console.log(`← ${name} returned ${result}`);
    return result;
  };
}

class Cart {
  total = 0;
  @logged add(price: number, qty: number) { return (this.total += price * qty); }
}

new Cart().add(650, 2);   // → add(650, 2)   ← add returned 1300
```

The generics (`This`, `Args`, `Return`) keep the replacement method's type identical to the original, so callers still
get `add(price: number, qty: number): number`. Typical uses: logging, timing, caching results, checking permissions,
retrying, and binding `this`.

```slide
type: code
title: A method decorator
lang: ts
file: decorators/method.ts
steps:
  - caption: "It receives the **original method** and a **context**."
    code: |
      function logged<This, Args extends unknown[], Return>(
        target: (this: This, ...args: Args) => Return,
        context: ClassMethodDecoratorContext<This, (this: This, ...args: Args) => Return>,
      ) {
        // ...
      }
  - caption: "It returns a **replacement** that wraps the original."
    highlight: "5-11"
    code: |
      function logged<This, Args extends unknown[], Return>(
        target: (this: This, ...args: Args) => Return,
        context: ClassMethodDecoratorContext<This, (this: This, ...args: Args) => Return>,
      ) {
        const name = String(context.name);
        return function (this: This, ...args: Args): Return {
          console.log(`→ ${name}(${args.join(", ")})`);
          const result = target.call(this, ...args);
          console.log(`← ${name} returned ${result}`);
          return result;
        };
      }
  - caption: "Applied with **@**: the method keeps its type."
    code: |
      class Cart {
        total = 0;

        @logged
        add(price: number, qty: number): number {
          return (this.total += price * qty);
        }
      }

      new Cart().add(650, 2);   // → add(650, 2)   ← add returned 1300
notes: |
  target.call(this, ...args) matters: calling target(...args) would lose this, and this.total would fail.
```

### Class decorators and decorator factories

A **class decorator** receives the class itself. It can return a replacement class, but more often it records the class
somewhere or runs setup through `context.addInitializer`.

A **decorator factory** is a function that **returns** a decorator, so the decorator can take arguments:
`@register("cash")` calls `register("cash")`, and the result decorates the class. Most decorators in Angular and NestJS
are factories: `@Component({ selector: "app-cart" })`, `@Get(":id")`.

```ts
export const registry = new Map<string, new () => unknown>();

export function register(name: string) {                       // the factory
  return function <C extends new () => unknown>(target: C, context: ClassDecoratorContext<C>) {
    registry.set(name, target);                                 // the decorator
    context.addInitializer(() => console.log(`registered ${String(context.name)} as "${name}"`));
  };
}

@register("cash") export class CashOnDelivery { fee = 10; }
@register("card") export class Card { fee = 0; }

registry.keys();   // "cash", "card"
```

Several decorators can be stacked on one declaration. They're evaluated top to bottom and applied bottom to top (the
one nearest the declaration first).

```slide
type: code
title: Class decorators and factories
lang: ts
file: decorators/class.ts
steps:
  - caption: "A **factory** takes arguments and returns the decorator."
    code: |
      export function register(name: string) {
        return function <C extends new () => unknown>(target: C, context: ClassDecoratorContext<C>) {
          registry.set(name, target);
        };
      }
  - caption: "**addInitializer** runs setup code for the class."
    highlight: "4"
    code: |
      export function register(name: string) {
        return function <C extends new () => unknown>(target: C, context: ClassDecoratorContext<C>) {
          registry.set(name, target);
          context.addInitializer(() => console.log(`registered ${String(context.name)}`));
        };
      }
  - caption: "**@register(\"cash\")**: the same shape as Angular's `@Component({...})`."
    code: |
      @register("cash")
      export class CashOnDelivery {
        fee = 10;
      }

      @register("card")
      export class Card {
        fee = 0;
      }
notes: |
  A registry like this is how frameworks find classes by name: NestJS collects controllers, Angular collects components.
```

### Field and accessor decorators

- A **field decorator** can't see the field's value when the class is defined (there's no instance yet). It returns a
  function that transforms each instance's **initial value**.
- An **accessor decorator** works with the `accessor` keyword, which creates a getter and setter backed by a private
  field. The decorator can wrap `get` and `set`: here, every value set on `qty` is kept between 1 and 5.

```ts
export function trimmed(_value: undefined, _context: ClassFieldDecoratorContext) {
  return (initial: string) => initial.trim();
}

export function clamp(min: number, max: number) {
  return function <This>(target: ClassAccessorDecoratorTarget<This, number>, _context: ClassAccessorDecoratorContext<This, number>) {
    return {
      get() { return target.get.call(this); },
      set(value: number) { target.set.call(this, Math.min(max, Math.max(min, value))); },
    };
  };
}

export class CartLine {
  @trimmed name = "  Arc LED desk lamp  ";
  @clamp(1, 5) accessor qty = 1;
}

const line = new CartLine();
line.qty = 9;          // stored as 5
line.name;             // "Arc LED desk lamp"
```

```slide
type: code
title: Field and accessor decorators
lang: ts
file: decorators/field-accessor.ts
steps:
  - caption: "A **field** decorator transforms each instance's initial value."
    code: |
      function trimmed(_value: undefined, _context: ClassFieldDecoratorContext) {
        return (initial: string) => initial.trim();
      }
  - caption: "An **accessor** decorator wraps get and set."
    code: |
      function clamp(min: number, max: number) {
        return function <This>(target: ClassAccessorDecoratorTarget<This, number>) {
          return {
            get() { return target.get.call(this); },
            set(value: number) {
              target.set.call(this, Math.min(max, Math.max(min, value)));
            },
          };
        };
      }
  - caption: "**accessor** creates the getter and setter."
    code: |
      class CartLine {
        @trimmed name = "  Arc LED desk lamp  ";
        @clamp(1, 5) accessor qty = 1;
      }

      const line = new CartLine();
      line.qty = 9;     // stored as 5
      line.name;        // "Arc LED desk lamp"
notes: |
  The accessor keyword is new in TypeScript 4.9 and part of the decorators proposal. MobX and Lit use it:
  @observable accessor count = 0.
```

### Decorator metadata

Decorators often need to **record** information for other code to read later: which fields a form has, which method
handles which URL, which column a property maps to. **Decorator metadata** (TypeScript 5.2) gives every decorator in a
class a shared object, `context.metadata`, that ends up on the class as `Class[Symbol.metadata]`:

```ts
const RULES = Symbol("rules");
type Rules = Record<string, { label: string; required: boolean }>;
const rulesOf = (metadata: DecoratorMetadataObject) => (metadata[RULES] ??= {}) as Rules;

export function field(label: string, options: { required?: boolean } = {}) {
  return function (_value: undefined, context: ClassFieldDecoratorContext) {
    rulesOf(context.metadata)[String(context.name)] = { label, required: options.required ?? false };
  };
}

export class CheckoutForm {
  @field("Full name", { required: true }) fullName = "";
  @field("Mobile", { required: true }) mobile = "";
  @field("Email") email = "";
}

export function validate(form: object): string[] {
  const metadata = (form.constructor as { [Symbol.metadata]?: DecoratorMetadataObject })[Symbol.metadata];
  const rules = metadata ? rulesOf(metadata) : {};
  return Object.entries(rules)
    .filter(([key, rule]) => rule.required && !(form as Record<string, unknown>)[key])
    .map(([, rule]) => `${rule.label} is required`);
}

const form = new CheckoutForm();
form.fullName = "Layla Hassan";
validate(form);            // ["Mobile is required"]
```

- Use a **symbol** as the key in the metadata object, so different libraries' decorators don't overwrite each other.
- `Symbol.metadata` is new: Node.js 22 doesn't define it yet. `decorators/polyfill.ts` adds it, and is imported first.
  The compiler needs `"lib": ["ES2023", "esnext.decorators"]` for the types.
- This is the idea behind class-validator's `@IsEmail()`, NestJS's `@Get(":id")` and TypeORM's `@Column()`: the
  decorators describe the class, and the framework reads the description.

```slide
type: diagram
title: How decorator metadata works
steps:
  - caption: "Each **@field(...)** writes a rule into the class's shared metadata object."
    nodes:
      - { id: a, label: "@field(\"Full name\", required)", x: 0.2, y: 0.2, w: 4.6, h: 0.8, style: mist }
      - { id: b, label: "@field(\"Mobile\", required)", x: 0.2, y: 1.6, w: 4.6, h: 0.8, style: mist }
      - { id: c, label: "@field(\"Email\")", x: 0.2, y: 3.0, w: 4.6, h: 0.8, style: mist }
      - { id: m, label: "CheckoutForm[Symbol.metadata] · rules", x: 6.0, y: 1.5, w: 5.9, h: 1.0, style: accent }
    edges:
      - [a, m]
      - [b, m]
      - [c, m]
  - caption: "Later, **validate(form)** reads the rules from the class and checks the instance."
    nodes:
      - { id: a, label: "@field(\"Full name\", required)", x: 0.2, y: 0.2, w: 4.6, h: 0.8, style: mist }
      - { id: b, label: "@field(\"Mobile\", required)", x: 0.2, y: 1.6, w: 4.6, h: 0.8, style: mist }
      - { id: c, label: "@field(\"Email\")", x: 0.2, y: 3.0, w: 4.6, h: 0.8, style: mist }
      - { id: m, label: "CheckoutForm[Symbol.metadata] · rules", x: 6.0, y: 1.5, w: 5.9, h: 1.0, style: accent }
      - { id: v, label: "validate(form) → [\"Mobile is required\"]", x: 6.0, y: 3.3, w: 5.9, h: 0.9, style: teal }
    edges:
      - [a, m]
      - [b, m]
      - [c, m]
      - [m, v]
notes: |
  Run npm run decorators and point at section 4 of the output. Then add @field("City", { required: true }) city = ""
  and run it again.
```

```slide
type: code
title: Decorator metadata
lang: ts
file: decorators/metadata.ts
steps:
  - caption: "The decorator **records** a rule in `context.metadata`."
    code: |
      export function field(label: string, options: { required?: boolean } = {}) {
        return function (_value: undefined, context: ClassFieldDecoratorContext) {
          rulesOf(context.metadata)[String(context.name)] =
            { label, required: options.required ?? false };
        };
      }
  - caption: "The class **describes** itself with decorators."
    code: |
      export class CheckoutForm {
        @field("Full name", { required: true }) fullName = "";
        @field("Mobile", { required: true }) mobile = "";
        @field("Email") email = "";
      }
  - caption: "Other code **reads** it from `Class[Symbol.metadata]`."
    code: |
      export function validate(form: object): string[] {
        const metadata = form.constructor[Symbol.metadata];
        const rules = metadata ? rulesOf(metadata) : {};
        return Object.entries(rules)
          .filter(([key, rule]) => rule.required && !form[key])
          .map(([, rule]) => `${rule.label} is required`);
      }
notes: |
  The slide simplifies the types on lines 2 and 5; the real file has the casts. Show it in the editor.
```

### Running decorators

- Decorators need **`tsc`** (or a bundler plugin that compiles them, such as Babel's decorators plugin or esbuild with
  TypeScript's settings). Node.js type stripping can't run them, because they generate code.
- **Standard decorators** need no compiler flag in TypeScript 5+. Target `ES2022` or later, and add `esnext.decorators`
  to `lib` for `Symbol.metadata`'s types.
- The decorators folder has its own `tsconfig.json` with `outDir: "dist"`; `npm run decorators` compiles and runs
  `dist/main.js`.

```slide
type: bullets
title: Running decorators
items:
  - "They **generate code**: Node.js stripping can't run them"
  - "Compile with **tsc**, then run the JavaScript"
  - "No flag needed for standard decorators (TS 5+)"
  - "`lib: esnext.decorators` and a Symbol.metadata polyfill"
visual:
  code: |
    {
      "target": "es2022",
      "lib": ["ES2023",
        "esnext.decorators"],
      "outDir": "dist"
    }

    npm run decorators
  lang: json
  file: decorators/tsconfig.json
notes: |
  Try node decorators/method.ts directly: Node.js stops with "SyntaxError: Invalid or unexpected token" at the @, because stripping only removes types.
```

### Decorators in Angular, and React's equivalent

The original version of this course taught decorators for Angular. It helps to see what they do there, and what React
does instead:

```ts
// Angular: decorators turn a class into a component and declare its inputs
@Component({ selector: "app-product-card", template: `<h3>{{ product().name }}</h3>` })
export class ProductCardComponent {
  product = input.required<Product>();       // older Angular: @Input() product!: Product;
}
```

```tsx
// React: a component is a function; the props type does the job of the inputs
export function ProductCard({ product }: { product: Product }) {
  return <h3>{product.name}</h3>;
}
```

Angular's decorators attach configuration (the selector, the template) to a class as metadata, which Angular reads when
it builds the app. React needs no metadata: the function and its props type say everything. Angular itself has been
moving away from some decorators (`input()` and `output()` functions replace `@Input()` and `@Output()`), but
`@Component` and `@Injectable` remain.

```slide
type: compare
title: Angular vs React
left:
  label: Angular
  color: accent
  title: "@Component class"
  items:
    - "Decorator config: selector, template"
    - "Inputs: input() or @Input()"
    - "Angular reads the metadata"
right:
  label: React
  color: teal
  title: A function with typed props
  items:
    - "No decorators, no metadata"
    - "Inputs: the props type"
    - "The function is the component"
notes: |
  Not a framework debate: the point is reading code. Students who move to an Angular team will recognise the decorators.
```

::: deprecated `experimentalDecorators` and `emitDecoratorMetadata` → standard decorators
#### What it is
TypeScript had decorators long before JavaScript agreed on a design. The old version is turned on with
`"experimentalDecorators": true`, and the decorator receives `(target, propertyKey, descriptor)`:

```ts
function Log(target: object, key: string, descriptor: PropertyDescriptor) {
  const original = descriptor.value;
  descriptor.value = function (...args: unknown[]) {
    console.log(`${key}(${args.join(", ")})`);
    return original.apply(this, args);
  };
}
```

With `"emitDecoratorMetadata": true` and the `reflect-metadata` package, TypeScript also wrote each parameter's and
property's type into the compiled code, and frameworks read it with `Reflect.getMetadata("design:type", ...)`, for
example to know what to inject into a constructor.

#### Why it's deprecated
It was based on an early JavaScript proposal that was then redesigned. The standard decorators (TypeScript 5.0) have a
different signature, a `context` object, `addInitializer`, auto-accessors, and their own metadata (TypeScript 5.2). The
two kinds can't be mixed in one project, and `emitDecoratorMetadata` has no standard equivalent: it depends on type
information that only TypeScript has.

#### What replaced it
Standard decorators, as in this session: no flag, `(value, context)` parameters, and `context.metadata` for recording
information.

#### When you'll still see it
Often. Angular (with its own compiler), NestJS, TypeORM, InversifyJS and older MobX code still use
`experimentalDecorators`, and NestJS and TypeORM rely on `emitDecoratorMetadata` and `reflect-metadata` for dependency
injection. If a project's `tsconfig.json` has `experimentalDecorators`, write decorators in the old style there.
`decorators/legacy/legacy.ts` shows one (`npm run decorators:legacy`).
:::

```slide
type: compare
title: Two kinds of decorators
left:
  label: Legacy
  color: danger
  title: experimentalDecorators
  items:
    - "(target, key, descriptor)"
    - "emitDecoratorMetadata + reflect-metadata"
    - "Still used by NestJS, TypeORM, older Angular code"
right:
  label: Standard
  color: teal
  title: TypeScript 5+ decorators
  items:
    - "(value, context): no flag needed"
    - "context.metadata and Symbol.metadata"
    - "Follows the JavaScript proposal"
notes: |
  The Deprecated → Modern box. The rule for students: follow the project's tsconfig. The two styles can't be mixed.
```

::: ar
الـ decorator دالة تُطبّق بـ @ على class أو أحد أعضائه، وتعمل مرة واحدة عند تعريف الـ class، ويمكنها أن تغلّف أو تستبدل أو تسجّل معلومات.
React لا تستخدم الـ decorators لأن الـ components دوال، لكن Angular و NestJS و TypeORM و MobX تستخدمها، فيجب أن يعرف الطالب كيف يقرؤها.
الأنواع: method decorator يغلّف الدالة، و class decorator يسجّل الـ class، و field decorator يغيّر القيمة الأولى، و accessor decorator يغلّف get و set. والـ factory دالة ترجع decorator ليأخذ arguments مثل @Component({...}).
الـ metadata: تكتب الـ decorators معلومات في context.metadata، ويقرؤها كود آخر من Class[Symbol.metadata]، وهذا أساس الـ validation والـ routing في الـ frameworks.
الـ decorators ليست erasable فتحتاج tsc. و experimentalDecorators و reflect-metadata هي الطريقة القديمة، لكن NestJS و TypeORM ما زالتا تستخدمانها.
:::

## Homework Three

Students build a typed product browser in `code/assignments/homework-three/` (`types.ts` is given, with a
`ProductService` interface, a `ProductsState` union and a `Sort` type):

- `api.ts`: `isProduct` (a type guard), `parseProducts` (throws for anything that isn't a valid list, naming the bad
  item's position) and `createProductService(fetcher, url)`, which takes the fetch function as a parameter so tests can
  pass a fake one.
- `useProducts.ts`: a custom hook returning `{ state, reload }`, with the request state as a discriminated union, the
  request cancelled on unmount, and a retry.
- `ProductBrowser.tsx`: loading, error with **Try again**, and a ready view with a search box, a sort select, a
  `Showing 2 of 3 products` status line and the list.

`npm run task assignments/homework-three` runs tsc (including `types.check.tsx`, which checks the exact signatures) and 6
component tests. The rubric (15 points) is in the README.

```slide
type: lab
label: Homework
title: "Homework three: a typed product browser"
goal: Typed from the network to the screen.
tasks:
  - "api.ts: isProduct, parseProducts, createProductService(fetcher)"
  - "useProducts.ts: { state, reload } with a ProductsState union"
  - "Cancel on unmount with AbortController; retry with reload()"
  - "ProductBrowser.tsx: loading, error + Try again, search, sort"
  - "`npm run task assignments/homework-three`"
starter: code/assignments/homework-three/
done:
  - "No type errors, all 6 tests pass"
  - "No any, no unchecked as"
notes: |
  Rubric in the README. The common mistake is casting response.json() to Product[] instead of calling parseProducts:
  the tests include bad data that only a real check catches.
```

::: ar
الواجب: متصفح منتجات typed من الشبكة حتى الشاشة: api.ts فيه type guard و parseProducts و service يأخذ دالة الـ fetch كـ parameter، و useProducts.ts يرجع حالة الطلب كـ union مع reload، و ProductBrowser.tsx فيه البحث والترتيب.
التصحيح بـ npm run task assignments/homework-three، والتقييم من 15 درجة في الـ README.
:::

::: mistakes
- Writing a component in a `.ts` file (JSX needs `.tsx`).
- Assuming the dev server checks types: Vite doesn't, so run `tsc` (or `npm run build`) before committing.
- Typing `children` as `JSX.Element`, which rejects plain text; use `ReactNode`.
- `useState([])` or `useState(null)` without a type argument, giving `never[]` or a state that can only be `null`.
- `useRef(null)` for a DOM ref without the element type, then `ref.current.focus()` errors.
- Annotating every inline event handler, or guessing event types instead of hovering to find them.
- Using several booleans for request state instead of one union.
- Casting `response.json()` or `JSON.parse` results with `as` instead of checking them.
- `createContext({} as Value)`, which hides a missing provider until something breaks.
- A generic arrow component written `<T>() =>` in a `.tsx` file (use `<T,>` or a function declaration).
- Writing a decorator and running the file with Node.js type stripping: decorators need `tsc`.
- Mixing legacy and standard decorators: follow the project's `experimentalDecorators` setting.
- Calling `target(...args)` in a method decorator and losing `this`.
:::

::: discussion
1. Vite doesn't check types in development. Is that a good trade-off? How do you make sure type errors don't reach
   `main`?
2. When is a reducer with a union of actions better than several `useState` calls?
3. Where does data enter a React app without being checked? List as many places as you can.
4. Hand-written type guards or a library like Zod: what does each cost?
5. Why might React have chosen functions over classes with decorators? What does Angular gain from decorators?
6. A teammate wants `"strict": false` "until the app works". What would you say?
:::

::: quiz
1. Which file extension do React components use, and why?
2. Does `npm run dev` stop for type errors? What does?
3. Write a props type for a badge whose variant can only be `"sale"` or `"new"`.
4. What type should `children` usually have?
5. How do you give an optional prop a default value?
6. What does `ComponentProps<"button">` give you?
7. When must you pass a type argument to `useState`? Give two examples.
8. Why use a discriminated union for reducer actions?
9. What is the type of the event in `function handleChange(event) {...}` for an `<input>`?
10. Why is a DOM ref's `current` possibly `null`?
11. How do you pass a ref to a child component in React 19?
12. Why does `useLocalStorage` return `[value, setValue] as const`?
13. Why is a context created with `null`, and how do components avoid checking for `null`?
14. What does `response.json()` return, and why is that a problem?
15. What is a decorator, and when does it run?
16. What is a decorator factory? Give an example from Angular or NestJS.
17. What is decorator metadata used for?
18. Why can't Node.js type stripping run decorators?
:::

::: answers
1. `.tsx`: JSX is only allowed in `.tsx` files.
2. No, Vite strips the types without checking them. The editor shows errors, and `tsc` (run by `npm run build`) fails on them.
3. `type BadgeProps = { variant: "sale" | "new"; children: ReactNode };`
4. `ReactNode`.
5. Make it optional in the type (`compact?: boolean`) and give it a default in the destructuring (`compact = false`).
6. Every prop a `<button>` element accepts, for components that wrap a button and pass props through.
7. When the initial value doesn't show the whole type: `useState<Product | null>(null)`, `useState<CartLine[]>([])`, or a union `useState<"idle" | "saving">("idle")`.
8. Each case narrows to that action's fields, `dispatch` only accepts valid actions, and a `never` check catches unhandled ones.
9. `ChangeEvent<HTMLInputElement>`.
10. The element doesn't exist until React renders it, and stops existing when it's removed.
11. Declare `ref?: Ref<HTMLInputElement>` in the props and pass it to the element; `forwardRef` isn't needed.
12. So the result is a tuple, and each element keeps its own type, instead of an array of `T | setter`.
13. Because there's no real value outside a provider. A hook like `useCart` checks for `null`, throws a clear error, and returns the narrowed value.
14. `Promise<any>`. `any` turns into any type without checks, so wrong data gets into the app; store it as `unknown` and check it.
15. A function applied with `@` to a class or class member; it runs once, when the class is defined.
16. A function that returns a decorator, so it can take arguments: `@Component({ selector: "app-cart" })`, `@Get(":id")`.
17. Recording information about a class (field labels, routes, columns) for other code to read later, through `context.metadata` and `Class[Symbol.metadata]`.
18. Decorators generate code (calls that wrap or replace members); stripping only removes types.
:::

```slide
type: quiz
question: "const [lines, setLines] = useState([])  What's the type of lines?"
options:
  - "CartLine[]"
  - "any[]"
  - "never[]"
  - "unknown[]"
answer: 2
explain: "An empty array gives TypeScript nothing to infer from: never[]. Write useState<CartLine[]>([])."
```

```slide
type: quiz
question: "Which type should children usually have?"
options:
  - "JSX.Element"
  - "ReactNode"
  - "string"
  - "ReactElement[]"
answer: 1
explain: "ReactNode covers elements, text, numbers, arrays, null and booleans: everything React can render."
```

```slide
type: quiz
question: "const data = await response.json()  What's the type of data?"
options:
  - "unknown"
  - "object"
  - "any"
  - "Product[]"
answer: 2
explain: "json() returns Promise<any>. Annotate it as unknown and check it before use."
```

```slide
type: quiz
question: "@Component({ selector: \"app-cart\" }) is an example of...?"
options:
  - "A method decorator"
  - "A decorator factory used as a class decorator"
  - "A field decorator"
  - "A React hook"
answer: 1
explain: "Component(...) is called with a config object and returns the decorator that's applied to the class."
```

```slide
type: recap
items:
  - ".tsx files; Vite strips types, tsc checks them"
  - "Props: unions, ReactNode, defaults, callbacks, ComponentProps"
  - "State, reducers with union actions, events, refs (ref is a prop)"
  - "Generic hooks, a null context with a guard hook, generic components"
  - "Types end at the network: unknown, type guards, a request-state union"
  - "Decorators and metadata: Angular and NestJS; standard vs legacy"
notes: |
  Next session: practical applications. Error handling and debugging, code quality and refactoring, and a hands-on
  project converting a JavaScript React app to TypeScript.
```
