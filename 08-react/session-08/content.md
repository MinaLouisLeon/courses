---
track: React Track
course: React
courseShort: RE
courseNo: "08"
session: 8
title: React Context API
subtitle: Share values across the tree, and manage app state with context and reducers
glyph: "R"
version: "1.0"
objectives:
  - Explain the problem context solves, what it is good for, and when props or a store are better
  - Create typed contexts with useful defaults, provider components and nested providers
  - Consume context with useContext and use, write safe custom hooks, and predict which components re-render
  - Combine useReducer with context, split state and dispatch, and keep side effects in the provider
  - Keep context fast with stable values, split contexts and selectors, and test components that use it
prerequisites:
  - "Session 6 (useContext, useReducer, custom hooks) and Session 7 (re-renders, memo)"
  - "Session 4 (Redux), for the comparison"
materials:
  - "`slides.pptx`: presentation deck"
  - "`code/`: a Vite + React + TypeScript project. `npm run dev` opens the examples gallery; `npm run task <folder>` type-checks and tests a task"
  - "`code/examples/`: prop drilling vs context, creating, consuming, context with a reducer, selectors"
  - "`code/tasks/` and `code/solutions/`: an English/Arabic locale context; the cart with a reducer and two contexts"
  - "`code/assignments/homework-eight/`: toast notifications with a context and a reducer"
outline:
  - Understanding Context
  - Creating Context
  - Consuming Context
  - Context with Reducers
flow:
  - "Prop drilling, and what context is for"
  - "Creating: types, defaults, providers, nesting"
  - "Consuming: hooks, re-renders, performance; task 01"
  - "Context with reducers, state and dispatch, persistence; task 02"
  - "Selectors, testing, context vs Redux; quiz and homework eight"
titleNotes: |
  Session 6 used context for a theme and a cart. Today we treat it as an architecture tool: what belongs in context,
  how to design providers that don't slow the app down, and how far context and reducers can take ShopLite before a
  store library is worth it.
agendaNotes: |
  Four outline topics, two tasks and a homework. The tasks add Arabic to ShopLite and rebuild its cart as a
  context-plus-reducer module.
---

# React Context API

**Context** lets a component provide a value to every component below it in the tree, however deep, without passing
it through props at each level. It's built into React (no library), and with `useReducer` it can manage a lot of an
app's shared state. It also has costs: every component that reads a context re-renders when its value changes, and
values that come "from somewhere above" are harder to trace than props. This session covers when to use it, how to
create and consume it well, and how to combine it with reducers.

::: ar
الـ context يسمح لـ component بتوفير قيمة لكل الـ components تحته مهما كان العمق دون تمريرها عبر props في كل مستوى. هو جزء من React بلا مكتبات، ومع useReducer يدير جزءاً كبيراً من الـ state المشترك. لكن له تكلفة: كل من يقرأ الـ context يعاد رسمه عند تغير القيمة، والقيم القادمة من الأعلى أصعب في التتبع من الـ props.
:::

```slide
type: section
title: Understanding Context
subtitle: The problem it solves, and what it's for
```

## Understanding Context

### Prop drilling

Data in React flows **down** through props. When a value is needed far from where it lives, every component in
between must accept it and pass it on, even if it never uses it:

```tsx
function App() {
  const [user, setUser] = useState<User | null>(null);
  return <Layout user={user} />;          // Layout doesn't use user…
}
function Layout({ user }: { user: User | null }) {
  return <Header user={user} />;          // …neither does Header…
}
function Header({ user }: { user: User | null }) {
  return <UserMenu user={user} />;        // …only UserMenu does
}
```

This is **prop drilling**. With two or three levels it's fine, and even good: it's explicit and easy to follow. It
becomes a problem when many distant components need the same value, when intermediate components change often, or
when adding one new field means editing five files.

### How context works

1. **Create** a context once: `const UserContext = createContext<User | null>(null)`.
2. **Provide** a value high in the tree: `<UserContext value={user}>…</UserContext>`.
3. **Read** it anywhere below: `const user = useContext(UserContext)`.

React finds the **nearest provider above** the reading component. With no provider, the reader gets the context's
**default value**. When a provider's value changes (compared with `Object.is`), React re-renders **every component
that reads that context**, even if a parent in between is memoized.

### What belongs in context

Context is a good fit for values that are **needed by many components at different depths** and **change
infrequently**:

| Good fits | Usually better elsewhere |
|---|---|
| Theme, colour mode, density | Values used by one component or its children: local state, props |
| Language, text direction, currency formatting | Form input state: local state or a form library |
| The signed-in user and their permissions | Server data (products, orders): TanStack Query, RTK Query, router loaders |
| A cart, a wishlist, toasts, feature flags | State that changes many times a second (mouse position, animation) |
| Services and dependencies (an API client, an analytics tracker) | Very large, frequently updated state read in small pieces: a store with selectors |

Before reaching for context, try two alternatives: **pass props** (a few levels is fine) and **composition**:
pass the deep component itself as `children` or as a prop, so the intermediate components don't need the data at
all:

```tsx
// Composition: Layout and Header receive the finished menu, not the user
<Layout header={<Header menu={<UserMenu user={user} />} />} />
```

::: ar
البيانات في React تنتقل للأسفل عبر الـ props، وعندما تُحتاج قيمة بعيداً عن مكانها يجب أن تمررها كل الـ components الوسيطة حتى لو لم تستخدمها، وهذا هو prop drilling. في مستويين أو ثلاثة لا بأس، لكنه يصبح مشكلة مع كثرة الـ components البعيدة.
الـ context: ننشئه مرة، ونوفّره عالياً في الشجرة، ونقرؤه في أي مكان تحته. يجد React أقرب provider، وبدونه تكون القيمة الافتراضية، وعند تغيّر القيمة يعاد رسم كل من يقرؤها. يناسب القيم التي تحتاجها components كثيرة وتتغير قليلاً: الـ theme واللغة والمستخدم والسلة. وقبل استخدامه نجرب تمرير الـ props أو الـ composition.
:::

```slide
type: diagram
title: Prop drilling vs context
steps:
  - caption: "**Prop drilling**: every level passes user along."
    nodes:
      - { id: app, label: "App (user)", x: 0.4, y: 1.4, w: 2.4, h: 0.9, style: accent }
      - { id: lay, label: "Layout (user)", x: 3.4, y: 1.4, w: 2.6, h: 0.9, style: mist }
      - { id: hea, label: "Header (user)", x: 6.6, y: 1.4, w: 2.6, h: 0.9, style: mist }
      - { id: menu, label: "UserMenu", x: 9.8, y: 1.4, w: 2.2, h: 0.9, style: teal }
    edges:
      - [app, lay]
      - [lay, hea]
      - [hea, menu]
  - caption: "**Context**: the provider at the top, one reader at the bottom."
    nodes:
      - { id: prov, label: "<UserContext value>", x: 0.4, y: 1.4, w: 3.4, h: 0.9, style: accent }
      - { id: lay2, label: "Layout", x: 4.4, y: 0.5, w: 2.0, h: 0.8, style: mist }
      - { id: hea2, label: "Header", x: 6.9, y: 0.5, w: 2.0, h: 0.8, style: mist }
      - { id: menu2, label: "UserMenu: useContext", x: 8.0, y: 1.9, w: 3.8, h: 0.9, style: teal }
    edges:
      - [prov, lay2]
      - [lay2, hea2]
      - [prov, menu2]
notes: |
  The gallery's first tab shows both versions side by side.
```

```slide
type: compare
title: What belongs in context?
left:
  label: "Good fit"
  color: teal
  title: Many readers, few changes
  items:
    - "Theme, language, direction"
    - "The signed-in user, permissions"
    - "Cart, wishlist, toasts, services"
right:
  label: "Elsewhere"
  color: danger
  title: Local, server or fast-changing
  items:
    - "One component's state: local"
    - "Products, orders: a data library"
    - "Many updates a second: a store"
notes: |
  Ask the class to sort ShopLite's state into these two columns.
```

```slide
type: section
title: Creating Context
subtitle: Types, defaults, providers and nesting
```

## Creating Context

### `createContext` with a type and a default

```ts
// ThemeContext.ts (no JSX, so .ts)
import { createContext, useContext } from "react";

export type Theme = "light" | "dark";

export interface ThemeValue {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

export const ThemeContext = createContext<ThemeValue>({ theme: "light", setTheme: () => {} });
ThemeContext.displayName = "Theme";       // shown in React DevTools

export const useTheme = () => useContext(ThemeContext);
```

The default value is used **only when there's no provider above**. Two strategies:

- **A useful default** (as above) when components should work without a provider, like a theme that falls back to
  light. Libraries do this so their components work out of the box.
- **`null` and a hook that throws** when a missing provider is a bug, like a cart or the signed-in user. The error
  points straight at the problem instead of showing an empty cart (Session 6, task 02):

```ts
export const CartContext = createContext<CartValue | null>(null);

export function useCart(): CartValue {
  const value = useContext(CartContext);
  if (!value) throw new Error("useCart must be used inside <CartProvider>");
  return value;                            // TypeScript now knows it isn't null
}
```

### A provider component

Don't scatter `<ThemeContext value={…}>` and its state through the app. Wrap them in a **provider component** that
owns the state, builds the value, and is the only place that knows how the context works:

```tsx
// ThemeProvider.tsx
export function ThemeProvider({ initial = "light", children }: { initial?: Theme; children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(initial);
  const value = useMemo(() => ({ theme, setTheme }), [theme]);
  return <ThemeContext value={value}>{children}</ThemeContext>;
}

// main.tsx
<ThemeProvider>
  <App />
</ThemeProvider>
```

- **Memoize the value.** `value={{ theme, setTheme }}` would be a new object on every render of the provider, so
  every consumer would re-render every time the provider's parent rendered. `useMemo` keeps the same object until
  `theme` changes. (`setTheme` from `useState` never changes.)
- **Accept `children`.** The provider re-renders when its state changes, but `children` were created by its parent,
  so only the components that *read* the context re-render (Session 7).
- **Keep the context file free of components** (context, types, hook in `.ts`; provider in `.tsx`) so React's Fast
  Refresh keeps working, and the linter's `only-export-components` rule stays happy.

### Composing providers

A real app has several providers. Put them in one place, ordered by dependency (a provider can read the ones above
it):

```tsx
export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <LocaleProvider>
        <AuthProvider>
          <CartProvider>{children}</CartProvider>   {/* CartProvider can use useAuth() */}
        </AuthProvider>
      </LocaleProvider>
    </ThemeProvider>
  );
}
```

Put each provider as **low** as it can go: a provider that only the checkout needs belongs around the checkout
route, not around the whole app.

### Nested providers override

A provider inside another of the same context overrides the value for its subtree only: a dark footer inside a light
page, an Arabic product description inside an English page, a preview panel that shows the store as a different user.

::: deprecated `<Context.Provider>`, `static contextType` and `contextTypes` → `<Context value>` and hooks
#### What it is
Since React 16.3, a context was provided with `<ThemeContext.Provider value={…}>`. Classes read one context with
`static contextType = ThemeContext` and `this.context`. Before 16.3, "legacy context" used `childContextTypes`,
`getChildContext()` and `contextTypes`.

#### Why it's deprecated
Legacy context was removed in React 19. React 19 lets you render the context itself as a provider, and its docs say
`<Context.Provider>` will be deprecated in a future version. `contextType` only works in classes and reads a single
context.

#### What replaced it
`<ThemeContext value={…}>`, and `useContext`/`use` in function components (as many contexts as you need).

#### When you'll still see it
`.Provider` is in nearly all code written before 2025 and still works; class components in older code use
`contextType`.
:::

::: ar
ننشئ الـ context بـ createContext مع نوع وقيمة افتراضية تُستخدم فقط عند غياب الـ provider: إما قيمة مفيدة إذا كان يجب أن تعمل الـ components بدونه، أو null مع hook يرمي خطأ واضحاً إذا كان غياب الـ provider خطأ برمجياً.
نكتب provider component يملك الـ state ويبني القيمة، ونثبّت القيمة بـ useMemo حتى لا يعاد رسم كل القراء مع كل render، ونستقبل children. نضع الـ context والـ hook في ملف .ts والـ provider في ملف .tsx. نجمع الـ providers في مكان واحد بترتيب الاعتماد، ونضع كل provider في أدنى مكان ممكن. والـ provider المتداخل يغيّر القيمة لشجرته فقط.
:::

```slide
type: code
title: Creating a context
lang: ts
file: examples/02-creating/ThemeContext.ts
steps:
  - caption: "A **type**, a **default** for components outside any provider, and a **hook**."
    code: |
      export interface ThemeValue {
        theme: Theme;
        setTheme: (theme: Theme) => void;
      }

      export const ThemeContext = createContext<ThemeValue>({ theme: "light", setTheme: () => {} });
      ThemeContext.displayName = "Theme";

      export const useTheme = () => useContext(ThemeContext);
  - caption: "Or **null** and a hook that **throws**, when a missing provider is a bug."
    code: |
      export const CartContext = createContext<CartValue | null>(null);

      export function useCart(): CartValue {
        const value = useContext(CartContext);
        if (!value) throw new Error("useCart must be used inside <CartProvider>");
        return value;
      }
notes: |
  displayName makes the context readable in React DevTools' component tree.
```

```slide
type: code
title: A provider component
lang: tsx
file: examples/02-creating/ThemeProvider.tsx
steps:
  - caption: "It **owns the state** and provides a **memoized** value."
    code: |
      export function ThemeProvider({ initial = "light", children }: { initial?: Theme; children: ReactNode }) {
        const [theme, setTheme] = useState<Theme>(initial);
        const value = useMemo(() => ({ theme, setTheme }), [theme]);
        return <ThemeContext value={value}>{children}</ThemeContext>;
      }
  - caption: "**Compose** providers in one place, in dependency order."
    code: |
      <ThemeProvider>
        <LocaleProvider>
          <AuthProvider>
            <CartProvider>{children}</CartProvider>
          </AuthProvider>
        </LocaleProvider>
      </ThemeProvider>
  - caption: "A **nested** provider overrides its subtree."
    file: examples/02-creating/CreatingDemo.tsx
    code: |
      <ThemeProvider>
        <ProductTile name="Arc LED desk lamp" />          {/* light */}
        <ThemeProvider initial="dark">
          <ProductTile name="Commuter laptop backpack" /> {/* dark */}
        </ThemeProvider>
      </ThemeProvider>
notes: |
  The gallery's Creating tab: switch the outer theme; the nested section keeps its own.
```

```slide
type: section
title: Consuming Context
subtitle: Reading it, and knowing who re-renders
```

## Consuming Context

### Three ways to read a context

```tsx
const user = useContext(UserContext);       // 1. the usual way, at the top level of a component or hook

if (!show) return null;
const user = use(UserContext);              // 2. React 19's use(): also after an early return or inside an if

<UserContext.Consumer>                      {/* 3. the old render-prop API: works, rarely needed */}
  {(user) => <p>{user?.name}</p>}
</UserContext.Consumer>
```

A component can read as many contexts as it needs. In practice, export a **custom hook** per context
(`useTheme`, `useCart`, `useLocale`) so components never import the context object itself, and the hook can check
for a missing provider, combine contexts, or change implementation later.

### Who re-renders when the value changes

When a provider gets a new value:

- **Every component that reads the context** re-renders, wherever it is below the provider.
- `memo` does **not** stop that: a memoized component that reads the context still re-renders.
- Components that **don't** read it are unaffected, unless they re-render for another reason (their parent
  re-rendered and they aren't memoized, for example).

The Consuming tab in the gallery counts renders: typing a name re-renders every reader, including the memoized one,
while a memoized bystander that doesn't read the context stays at its first count.

### Keeping context fast

1. **Memoize the provider's value** (`useMemo`, stable callbacks with `useCallback` or `useReducer`'s `dispatch`).
2. **Split contexts by how often they change.** One `AppContext` with the user, the theme and the cart re-renders
   every theme reader whenever the cart changes. Separate contexts re-render only their own readers.
3. **Split state from actions.** Components that only *change* something (an "Add to cart" button) shouldn't
   re-render when it changes: give them a context that holds only functions or `dispatch`, which never change (next
   topic).
4. **Read high, pass down.** A memoized list item can take `inCart={count}` as a prop instead of reading the whole
   cart context, so only the items whose count changed re-render.
5. **Use selectors for big, busy state.** Put a **store** (an object with `get`, `set` and `subscribe`) in the
   context instead of the state. The store object never changes, and each component subscribes to just the slice it
   needs with `useSyncExternalStore`. This is how Zustand, Redux's `useSelector` and `use-context-selector` work:

```ts
export function useShop<T>(selector: (state: ShopState) => T): T {
  const store = useContext(ShopStoreContext)!;
  return useSyncExternalStore(store.subscribe, () => selector(store.get())); // re-renders only if the slice changed
}

const cartCount = useShop((s) => s.cartCount);   // not re-rendered when the wishlist changes
```

Selectors must return the same value for the same state: select primitives or existing objects, never build a new
object or array inside the selector (it would be "different" every time).

### Testing components that use context

Render the component inside its real provider, or a provider with a test value:

```tsx
render(
  <LocaleProvider initial="ar">
    <ProductLine id="lamp" />
  </LocaleProvider>,
);

// For a hook: a wrapper
const { result } = renderHook(() => useCart(), { wrapper: CartProvider });
```

A small `renderWithProviders()` helper that wraps every test in `AppProviders` keeps tests short (Session 5's
`renderApp`). Test that hooks throw outside their providers, too.

::: deprecated `unstable_calculateChangedBits` and one giant app context → split contexts and selectors
#### What it is
React 16 had an experimental second argument to `createContext`, `calculateChangedBits`, with `unstable_observedBits`
on consumers, so a consumer could ignore some changes. Many apps also put all their shared state in one
`AppContext`, sometimes as a homemade Redux.

#### Why it's deprecated
The changed-bits API was never stable and was removed in React 18. One big context re-renders every consumer on any
change, which made context look slow.

#### What replaced it
Several small contexts split by purpose and update frequency, separate state and dispatch contexts, and stores with
selectors (`useSyncExternalStore`, Zustand, Redux Toolkit) for large, busy state. React Compiler also removes a lot
of the re-render cost of consumers' children.

#### When you'll still see it
"One context to rule them all" in many small codebases and tutorials.
:::

::: ar
نقرأ الـ context بـ useContext، أو use في React 19 الذي يمكن استدعاؤه بعد return مبكر أو داخل if، أو بـ Consumer القديم. والأفضل تصدير custom hook لكل context.
عند تغيّر القيمة يعاد رسم كل من يقرأ الـ context، ولا يمنع memo ذلك. للحفاظ على السرعة: نثبّت القيمة، ونقسّم الـ contexts حسب سرعة تغيّرها، ونفصل الـ state عن الدوال، ونمرر قيمة صغيرة كـ prop، وللـ state الكبير المتغير نضع store في الـ context ونقرأ منه بـ selectors عبر useSyncExternalStore كما تفعل Zustand و Redux. ونختبر الـ components داخل الـ provider الحقيقي أو بـ wrapper.
:::

```slide
type: code
title: Consuming a context
lang: tsx
file: examples/03-consuming/ConsumingDemo.tsx
steps:
  - caption: "**useContext**, **use()**, and the old **Consumer**."
    code: |
      const user = useContext(UserContext);

      if (!show) return null;
      const user = use(UserContext);

      <UserContext.Consumer>{(user) => <p>{user?.name}</p>}</UserContext.Consumer>
  - caption: "**Several contexts** in one component."
    code: |
      const user = useContext(UserContext);
      const currency = useContext(CurrencyContext);
  - caption: "**memo doesn't stop context**: readers always re-render."
    code: |
      const MemoReader = memo(function MemoReader() {
        const user = useContext(UserContext);   // re-renders when the user changes
        return <p>{user?.name}</p>;
      });

      const MemoBystander = memo(function MemoBystander() {
        return <p>Doesn't read it: skipped</p>;
      });
notes: |
  Type in the User field and watch the yellow counts: every reader goes up; the bystander doesn't.
```

```slide
type: cards
title: Keeping context fast
cards:
  - title: "Memoize the value"
    text: "useMemo, stable callbacks, dispatch."
    icon: "="
  - title: "Split by purpose"
    text: "Theme, user and cart in separate contexts."
    icon: "⇄"
    color: teal
  - title: "State apart from actions"
    text: "Buttons that only dispatch never re-render."
    icon: "→"
  - title: "Selectors for busy state"
    text: "A store in context + useSyncExternalStore."
    icon: "●"
    color: teal
notes: |
  The Selectors tab: adding to the cart re-renders only the cart count, not the wishlist count.
```

```slide
type: code
title: Selectors with a store in context
lang: ts
file: examples/05-selectors/createStore.ts
steps:
  - caption: "The context holds a **store**, which never changes."
    code: |
      export function createStore<S>(initial: S): Store<S> {
        let state = initial;
        const listeners = new Set<() => void>();
        return {
          get: () => state,
          set(update) { state = update(state); listeners.forEach((l) => l()); },
          subscribe(listener) { listeners.add(listener); return () => listeners.delete(listener); },
        };
      }
  - caption: "Each component **subscribes to its slice**."
    code: |
      export function useShop<T>(selector: (state: ShopState) => T): T {
        const store = useContext(ShopStoreContext)!;
        return useSyncExternalStore(store.subscribe, () => selector(store.get()));
      }

      const count = useShop((s) => s.cartCount);
notes: |
  This is the core of Zustand in 20 lines. Select primitives: a new object from a selector re-renders every time.
```

```slide
type: lab
label: Task
title: "Task 01: a locale context"
goal: ShopLite in English and Arabic.
tasks:
  - "Open `code/tasks/01-locale/LocaleContext.tsx`"
  - "LocaleProvider: locale state, t(), formatPrice(), dir"
  - "Memoize the value; wrap children in lang and dir"
  - "useLocale throws outside a provider"
  - "npm run task tasks/01-locale"
starter: code/tasks/01-locale/
done:
  - "Type check passes and all 5 tests pass"
notes: |
  The nested-provider test shows overriding; the stable-value test fails without useMemo. Solution in
  solutions/01-locale/.
```

::: task Task 01: A locale context
In `tasks/01-locale/LocaleContext.tsx`, write `LocaleProvider`: locale state starting at `initial`, and a memoized
value with `locale`, `dir` (`"rtl"` for Arabic), `setLocale`, `t(key)` from `messages.ts`, and `formatPrice(amount)`
with `Intl.NumberFormat` (`"ar-EG"` or `"en-EG"`, currency EGP, no decimals), with the children wrapped in
`<div lang dir>`. Write `useLocale()`, which throws outside a provider. The given widgets use it.
:::

::: solution
```tsx
export function LocaleProvider({ initial = "en", children }: { initial?: Locale; children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>(initial);
  const value = useMemo<LocaleValue>(() => {
    const money = new Intl.NumberFormat(locale === "ar" ? "ar-EG" : "en-EG", {
      style: "currency", currency: "EGP", maximumFractionDigits: 0,
    });
    return {
      locale,
      dir: locale === "ar" ? "rtl" : "ltr",
      setLocale,
      t: (key) => MESSAGES[locale][key],
      formatPrice: (amount) => money.format(amount),
    };
  }, [locale]);
  return (
    <LocaleContext value={value}>
      <div lang={locale} dir={value.dir}>{children}</div>
    </LocaleContext>
  );
}

export function useLocale(): LocaleValue {
  const value = useContext(LocaleContext);
  if (!value) throw new Error("useLocale must be used inside <LocaleProvider>");
  return value;
}
```

Creating the `Intl.NumberFormat` once per locale inside `useMemo` also avoids building a formatter on every price.
`dir` and `lang` on the wrapper make the browser lay out Arabic right to left and use Arabic fonts and screen-reader
voices.
:::

```slide
type: section
title: Context with Reducers
subtitle: A small, built-in state management architecture
```

## Context with Reducers

`useReducer` describes **how** state changes (Session 6); context decides **who** can read and change it. Together
they give an app a shared, predictable state without a library.

### State and dispatch in separate contexts

```ts
// CartContext.ts
export const CartStateContext = createContext<CartState | null>(null);
export const CartDispatchContext = createContext<Dispatch<CartAction> | null>(null);

export function useCart() {
  const lines = useContext(CartStateContext);
  if (!lines) throw new Error("useCart must be used inside <CartProvider>");
  return lines;
}
export function useCartDispatch() {
  const dispatch = useContext(CartDispatchContext);
  if (!dispatch) throw new Error("useCartDispatch must be used inside <CartProvider>");
  return dispatch;
}
```

```tsx
// CartProvider.tsx
export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, dispatch] = useReducer(cartReducer, undefined, loadFromStorage); // the initialiser runs once
  useEffect(() => {
    localStorage.setItem("shoplite.cart", JSON.stringify(lines));                // side effects: here, not in the reducer
  }, [lines]);
  return (
    <CartStateContext value={lines}>
      <CartDispatchContext value={dispatch}>{children}</CartDispatchContext>
    </CartStateContext>
  );
}
```

`dispatch` is the same function for the life of the component, so the dispatch context's value **never changes**.
An "Add to cart" button that calls `useCartDispatch()` never re-renders because of the cart; only the badge, the cart
page and other readers of `useCart()` do. In the gallery's "Context + reducer" tab, the buttons' render counts stay
put while the badge's goes up.

### Actions as an API

Instead of exposing `dispatch` and action objects to every component, the provider can expose named functions:

```ts
const actions = useMemo(() => ({
  add: (id: string) => dispatch({ type: "added", id }),
  remove: (id: string) => dispatch({ type: "removed", id }),
  clear: () => dispatch({ type: "cleared" }),
}), []);                                              // dispatch is stable, so this object is too
<CartActionsContext value={actions}>
```

Components call `const { add } = useCartActions()`, and the action shapes stay private to the cart module.

### Side effects and async work

Reducers must stay pure. Put effects next to them in the provider: persisting with `useEffect`, syncing between
browser tabs (a `storage` event listener), or async actions such as "apply a coupon" written as functions that call
the server and then dispatch:

```ts
async function applyCoupon(code: string) {
  dispatch({ type: "couponChecking" });
  try {
    const coupon = await checkCoupon(code);
    dispatch({ type: "couponApplied", coupon });
  } catch (error) {
    dispatch({ type: "couponFailed", message: (error as Error).message });
  }
}
```

### A feature module

The cart then lives in one folder that the rest of the app uses only through its hooks:

```text
src/features/cart/
  cartReducer.ts         pure reducer, actions, selectors (countOf, subtotalOf) + tests
  CartContext.ts         the contexts and hooks: useCart, useCartDispatch
  CartProvider.tsx       useReducer, persistence, providers
  CartBadge.tsx, CartPage.tsx …
```

### Context + reducer, or Redux?

| | Context + `useReducer` | Redux Toolkit (Session 4) |
|---|---|---|
| Setup | Built in, a few files | A library, a store, slices |
| Re-renders | Every reader on every change (split contexts help) | Only components whose selected slice changed |
| DevTools | React DevTools (state of the provider) | Redux DevTools: every action, time travel |
| Async, middleware | Write it yourself in the provider | Thunks, listeners, RTK Query built in |
| Good for | A few shared features: auth, cart, theme, toasts | Large apps with lots of shared, busy state and many developers |

Many apps use both, plus a data library for server state. Lighter stores such as **Zustand** sit in between: a store
with selectors and almost no setup. Choose based on how much shared state you have and how often it changes, not on
fashion.

::: ar
useReducer يصف كيف يتغير الـ state، والـ context يحدد من يقرأه ويغيّره، ومعاً يعطيان state مشتركاً متوقعاً بلا مكتبات. نضع الـ state في context والـ dispatch في context آخر، ولأن dispatch ثابت لا يتغير فإن الأزرار التي تغيّر السلة فقط لا يعاد رسمها. يمكن أن يوفّر الـ provider دوالاً باسماء واضحة بدل dispatch.
الـ reducer يبقى نقياً، والـ side effects مثل الحفظ في localStorage والعمليات غير المتزامنة توضع في الـ provider. نجمع الميزة في مجلد واحد يُستخدم عبر الـ hooks فقط. Context مع reducer مناسب لميزات مشتركة قليلة، و Redux Toolkit للتطبيقات الكبيرة ذات الـ state الكثير المتغير.
:::

```slide
type: code
title: Context with a reducer
lang: tsx
file: examples/04-context-reducer/CartProvider.tsx
steps:
  - caption: "**Two contexts**: state and dispatch."
    file: examples/04-context-reducer/CartContext.ts
    lang: ts
    code: |
      export const CartStateContext = createContext<CartState | null>(null);
      export const CartDispatchContext = createContext<Dispatch<CartAction> | null>(null);
  - caption: "The provider: **useReducer**, a **lazy initialiser**, an **effect** to save."
    code: |
      export function CartProvider({ children }: { children: ReactNode }) {
        const [lines, dispatch] = useReducer(cartReducer, undefined, load);
        useEffect(() => {
          localStorage.setItem(KEY, JSON.stringify(lines));
        }, [lines]);
        return (
          <CartStateContext value={lines}>
            <CartDispatchContext value={dispatch}>{children}</CartDispatchContext>
          </CartStateContext>
        );
      }
  - caption: "Buttons read **only dispatch**: they never re-render with the cart."
    file: examples/04-context-reducer/ReducerDemo.tsx
    code: |
      function AddButton({ id }: { id: string }) {
        const dispatch = useCartDispatch();
        return <button onClick={() => dispatch({ type: "added", id })}>Add</button>;
      }
notes: |
  In the gallery, add a few products: the badge's render count rises, the buttons' don't. Reload: the cart is still
  there.
```

```slide
type: compare
title: Context + reducer, or Redux?
left:
  label: "Context"
  color: accent
  title: Context + useReducer
  items:
    - "Built in, a few files"
    - "Every reader re-renders"
    - "Auth, cart, theme, toasts"
right:
  label: "Redux"
  color: teal
  title: Redux Toolkit
  items:
    - "Selectors: only what changed"
    - "DevTools, middleware, RTK Query"
    - "Large apps, busy shared state"
notes: |
  Zustand sits in between: a store with selectors and almost no setup. Server data belongs in a data library either
  way.
```

```slide
type: lab
label: Task
title: "Task 02: the cart with context and a reducer"
goal: "One cart module: reducer, two contexts, persistence."
tasks:
  - "Open `code/tasks/02-cart-context/CartContext.tsx`"
  - "useReducer with a lazy initialiser from localStorage"
  - "An effect that saves every change"
  - "State and dispatch in two providers; two hooks"
  - "npm run task tasks/02-cart-context"
starter: code/tasks/02-cart-context/
done:
  - "Type check passes and all 5 tests pass"
notes: |
  The render-count test fails if dispatch and state share one context value. Solution in solutions/02-cart-context/.
```

::: task Task 02: Context with a reducer
In `tasks/02-cart-context/CartContext.tsx`, write `CartProvider` with `useReducer(cartReducer, …)` and an initialiser
that reads `localStorage` once (falling back to `[]` for missing or broken data), an effect that saves every change,
and two providers, one for the lines and one for `dispatch`. Then write `useCart()` and `useCartDispatch()`, which
throw clear errors outside a provider.
:::

::: solution
```tsx
function load(): CartState {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    return Array.isArray(saved) ? (saved as CartState) : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, dispatch] = useReducer(cartReducer, undefined, load);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  }, [lines]);
  return (
    <CartStateContext value={lines}>
      <CartDispatchContext value={dispatch}>{children}</CartDispatchContext>
    </CartStateContext>
  );
}

export function useCartDispatch(): Dispatch<CartAction> {
  const dispatch = useContext(CartDispatchContext);
  if (!dispatch) throw new Error("useCartDispatch must be used inside <CartProvider>");
  return dispatch;
}
```

`useReducer(cartReducer, load())` would read storage on every render; passing `load` as the initialiser reads it once.
The `Array.isArray` check protects against valid JSON of the wrong shape.
:::

## Homework Eight

Homework eight adds **toast notifications** to ShopLite in `assignments/homework-eight/toasts.tsx`: a pure
`toastReducer` that keeps at most three toasts, a `ToastProvider` with a stable `{ show, dismiss }` API and a live
region that lists the toasts (each closing itself after four seconds, with an optional action button such as Undo
and a labelled × button), and a `useToast()` hook that throws outside the provider. `npm run task
assignments/homework-eight` runs 7 tests, including one that checks components calling `show()` never re-render.

Rubric (10 points): the tests pass (6); a pure reducer and a stable, memoized API (2); accessible markup (a live
region, labelled buttons) and no type errors or warnings (2).

::: mistakes
- Using context for everything, including state only one component needs, or server data.
- Passing a new object as the value on every render (`value={{ user, setUser }}` without `useMemo`).
- One big context for unrelated data, so every consumer re-renders on every change.
- Expecting `memo` to stop a component that reads a context from re-rendering.
- Reading a context with no provider above and silently getting the default (use `null` plus a throwing hook).
- Exporting the provider component, the context and hooks from one `.tsx` file, which breaks Fast Refresh.
- Putting providers at the top of the app when only one route needs them.
- Side effects inside the reducer (`localStorage`, requests); they belong in the provider.
- `useReducer(reducer, load())` instead of passing `load` as the initialiser.
- Selectors that build a new object or array each time, so `useSyncExternalStore` re-renders (or loops).
- Testing context consumers without their provider, or forgetting to test the "outside a provider" error.
:::

::: discussion
1. List ShopLite's shared state. For each piece, would you use props, context, context + reducer, a store, or a data
   library? Why?
2. Your teammate made one `AppContext` with the user, theme, cart and products. What problems will appear as the app
   grows, and how would you split it?
3. When is a useful default value better than `null` and a hook that throws?
4. Why does splitting state and dispatch into two contexts reduce re-renders? When isn't it worth it?
5. At what point would you move the cart from context + `useReducer` to Redux Toolkit or Zustand?
6. Values from context are "invisible" props. How does that affect reading, testing and refactoring code?
:::

::: quiz
1. What is prop drilling, and when is it a problem?
2. What three steps does using context involve?
3. Which value does `useContext` return, and when is the default value used?
4. Name three good uses of context and two kinds of state that usually belong elsewhere.
5. What is composition, and how can it avoid context?
6. When would you give a context a useful default, and when `null` with a throwing hook?
7. Why wrap a context in a provider component?
8. Why must a provider's value be memoized?
9. Why should a provider accept `children`?
10. Why keep the context and its hook in a `.ts` file and the provider in a `.tsx` file?
11. What happens with a provider nested inside another provider of the same context?
12. What changed in React 19 about providing a context?
13. How is `use(Context)` different from `useContext(Context)`?
14. Which components re-render when a context's value changes? Does `memo` prevent it?
15. Give three ways to keep context from causing unnecessary renders.
16. How do selectors with `useSyncExternalStore` reduce re-renders?
17. Why must a selector not build a new object?
18. Why put state and dispatch in two contexts?
19. Where do side effects such as saving to `localStorage` belong, and why not in the reducer?
20. Why pass an initialiser function to `useReducer` instead of calling it?
21. How do you test a component that uses a context, and a hook that needs a provider?
22. Name two differences between context + `useReducer` and Redux Toolkit.
:::

::: answers
1. Passing a value through components that don't use it to reach a deep child; a problem when many distant components need it, or every change touches many files.
2. Create it with `createContext`, provide a value with a provider, read it with `useContext` (or `use`).
3. The value of the nearest provider above the component; the default when there's no provider above it.
4. Good: theme, language/direction, the signed-in user, a cart, toasts, feature flags, services. Elsewhere: local or form state, server data, state that changes many times a second.
5. Passing finished components as `children` or props, so intermediate components don't need the data.
6. A useful default when components should work without a provider; `null` and a throwing hook when a missing provider is a bug.
7. It owns the state, builds a stable value, and hides how the context works from the rest of the app.
8. Otherwise the value is a new object on every render of the provider, and every consumer re-renders.
9. Children are created by the provider's parent, so when the provider's state changes only the components that read the context re-render.
10. Fast Refresh works only when a file exports only components; mixing them breaks it and triggers the linter rule.
11. The inner provider's value applies to its subtree only.
12. The context itself can be rendered as the provider, `<ThemeContext value={…}>`; `.Provider` will be deprecated later.
13. `use` can be called conditionally, after an early return or in a loop; `useContext` must follow the rules of hooks.
14. Every component that reads that context; `memo` doesn't prevent it.
15. Any three: memoize the value; split contexts by purpose and update frequency; separate state from actions; pass small values down as props to memo children; use a store with selectors.
16. The context holds a store that never changes, and each component subscribes to its own slice, re-rendering only when that slice changes.
17. `useSyncExternalStore` compares results with `Object.is`; a new object is "different" every time, so the component re-renders on every change (or loops).
18. `dispatch` never changes, so components that only dispatch never re-render when the state changes.
19. In the provider (an effect), because reducers must be pure: same input, same output, no side effects.
20. So the expensive start-up work (reading storage) runs only on the first render.
21. Render it inside the real provider (or one with test values); for hooks, `renderHook` with a `wrapper`.
22. Any two: Redux re-renders only components whose selected slice changed; Redux DevTools with action history; built-in middleware, thunks and RTK Query; context needs no library.
:::

```slide
type: quiz
question: "A memo(ProductCard) calls useContext(CartContext). The cart changes. What happens?"
options:
  - "It's skipped: memo"
  - "It re-renders: it reads the context"
  - "It throws an error"
  - "It re-renders only if its props changed"
answer: 1
explain: "memo compares props; a context the component reads still re-renders it."
```

```slide
type: quiz
question: "<CartContext value={{ lines, add }}> without useMemo. What's the problem?"
options:
  - "add can't be passed in context"
  - "A new object every render: every reader re-renders"
  - "Context values must be primitives"
  - "Nothing"
answer: 1
explain: "Memoize the value, or split state and actions into separate contexts."
```

```slide
type: quiz
question: "Why does an Add button that uses useCartDispatch() not re-render when the cart changes?"
options:
  - "Buttons never re-render"
  - "dispatch never changes, so its context's value is always the same"
  - "useReducer memoizes components"
  - "The cart is in localStorage"
answer: 1
explain: "Splitting state and dispatch into two contexts gives dispatch-only components a value that never changes."
```

```slide
type: recap
items:
  - "Context: provide once, read anywhere below"
  - "For many readers and few changes; props and composition first"
  - "Typed context, useful default or null + throwing hook"
  - "A provider component with a memoized value"
  - "Every reader re-renders: split contexts, selectors"
  - "Context + reducer: state and dispatch apart, effects in the provider"
notes: |
  Next session: building a whole React app, from planning and structure to the API and deployment.
```
