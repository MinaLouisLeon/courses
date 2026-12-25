---
track: React Track
course: React
courseShort: RE
courseNo: "08"
session: 4
title: Redux
subtitle: One store for the whole app, async logic with thunks and sagas, and Redux Toolkit with RTK Query
glyph: "R"
version: "1.0"
objectives:
  - Tell local, shared, global and server state apart, and decide when a store like Redux is worth it
  - Explain Redux's one-way data flow and write actions, pure reducers, selectors, middleware and a store by hand
  - Connect a store to React with Provider, useSelector and useDispatch, and recognise connect()
  - Handle asynchronous work with thunks and with Redux-Saga, and choose between them
  - Write modern Redux with Redux Toolkit (createSlice, configureStore, createSelector, createAsyncThunk) in TypeScript
  - Fetch, cache and update server data with RTK Query
prerequisites:
  - "Sessions 1–3: components, props, state, routing; TypeScript in React"
  - "JavaScript: immutable updates with spread, map and filter; promises and async/await; generator functions (introduced here)"
materials:
  - "`slides.pptx`: presentation deck"
  - "`code/`: a Vite + React + TypeScript project with Redux Toolkit, react-redux, Redux-Saga. `npm run dev` opens the examples gallery; `npm run task <folder>` type-checks and tests a task"
  - "`code/examples/`: Redux by hand, react-redux, Redux Toolkit, thunks, sagas, RTK Query"
  - "`code/tasks/` and `code/solutions/`: a reducer by hand; a cart slice with connected components; a thunk and a saga"
  - "`code/assignments/homework-four/`: product reviews with RTK Query"
outline:
  - Understanding State Management
  - Redux Architecture (Store, Actions, Reducers)
  - Connecting Redux to React
  - Async Actions with Redux Thunk or Saga
  - Redux Toolkit
flow:
  - "Kinds of state, and when a store helps"
  - "Store, actions, reducers, selectors, middleware; task 01"
  - "react-redux: Provider, useSelector, useDispatch"
  - "Thunks and sagas"
  - "Redux Toolkit and RTK Query; tasks 02 and 03"
  - "Quiz and homework four"
titleNotes: |
  ShopLite's cart is needed on almost every page: the header badge, product cards, the cart page, checkout. Passing it
  through props from the top gets painful fast. Redux keeps it in one store that any component can read and update,
  with every change described by an action you can log, replay and test.
agendaNotes: |
  Five outline topics. We write Redux by hand first so Redux Toolkit's shortcuts make sense, then switch to the way
  Redux is written today. Three tasks and a homework.
---

# Redux

So far, state has lived in components and travelled down through props. That works until many distant components
need the same data: the cart count in the header, the "Add to cart" buttons on every card, the cart page and the
checkout all read and change one cart. **Redux** moves that kind of state into a single **store** outside the
component tree. Components **read** from it with selectors and **change** it only by dispatching **actions**, which
pure **reducers** turn into the next state. This session builds that by hand, connects it to React, adds
asynchronous logic, and then rewrites it all with **Redux Toolkit**, the official way to write Redux today, including
**RTK Query** for server data.

::: ar
حتى الآن كان الـ state داخل الـ components وينتقل عبر الـ props. هذا يصعب عندما تحتاج components بعيدة نفس البيانات، مثل عدد عناصر السلة في الهيدر وأزرار الإضافة وصفحة السلة. Redux يضع هذا الـ state في store واحد خارج شجرة الـ components: نقرأ منه بالـ selectors ونغيّره فقط بإرسال actions تحوّلها reducers نقية إلى state جديد. سنكتبه يدوياً ثم بـ Redux Toolkit و RTK Query.
:::

```slide
type: section
title: Understanding State Management
subtitle: Kinds of state, and when a store is worth it
```

## Understanding State Management

### Kinds of state

"State" is any data that changes while the app runs. It isn't all the same kind, and each kind has a natural home:

| Kind | Example in ShopLite | Natural home |
|---|---|---|
| **Local UI state** | Is this dropdown open? What's typed in this field? | `useState` in the component |
| **Shared state** | The quantity picker and the price total on one product page | Lifted to the closest common parent |
| **URL state** | The category filter, the sort order, the current product | The URL (Session 3) |
| **Global client state** | The cart, the signed-in user, the theme | Context (Session 8) or a store like Redux |
| **Server state** | Products, reviews, orders: owned by the server, cached in the app | A data-fetching cache: RTK Query, TanStack Query |
| **Form state** | Values, errors, touched fields while filling a form | Component state or a form library |

Most bugs in state management come from putting data in the wrong home: copying server data into component state and
forgetting to refresh it, keeping a filter in `useState` so it's lost on reload, or making everything global.

### The problem a store solves

When several distant components need the same changing data, lifting state up means passing it through every
component in between (**prop drilling**), and each of those components re-renders when it changes. Context removes
the drilling, but every consumer re-renders whenever the value changes, and the update logic stays scattered in
components.

A **store** keeps the data, and the rules for changing it, outside the tree:

- **One source of truth**: the cart exists in exactly one place.
- **Predictable changes**: the state only changes through actions handled by pure functions, so the same actions
  always produce the same state. That makes it easy to test, log, undo and debug ("time-travel" in the Redux DevTools).
- **Fine-grained reading**: each component subscribes to just the piece it uses, and re-renders only when that piece
  changes.
- **Logic outside components**: business rules ("not more than the stock") live in reducers, not in click handlers.

### Is Redux worth it?

Redux adds concepts and code. It pays off when a lot of state is shared across the app, updated from many places,
with non-trivial update rules, or when a team wants one predictable pattern. It's overkill for a small app where
`useState`, lifting state and the URL are enough. In 2026, many apps use **Redux Toolkit** for client state and **RTK
Query** (or TanStack Query) for server state; lighter libraries such as **Zustand** and **Jotai** are popular for
smaller global state. The ideas in this session (one-way data flow, immutable updates, selectors, caching server
data) carry over to all of them.

```slide
type: cards
title: Kinds of state, and their homes
cards:
  - title: "Local UI"
    text: "An open dropdown, a field's text → useState"
    icon: "○"
  - title: "URL"
    text: "Filters, sort, current product → the URL"
    icon: "?"
    color: teal
  - title: "Global client"
    text: "The cart, the user, the theme → a store or context"
    icon: "●"
  - title: "Server"
    text: "Products, reviews, orders → a cache like RTK Query"
    icon: "⇄"
    color: teal
notes: |
  Ask the group to classify a few ShopLite values before showing the slide: the cart, the search box text, the
  product list, "is the mobile menu open", the selected category.
```

```slide
type: diagram
title: Prop drilling or a store?
steps:
  - caption: "**Prop drilling**: the cart travels through components that don't use it."
    nodes:
      - { id: app, label: "App (cart state)", x: 4.6, y: 0.2, w: 3.2, h: 0.8, style: accent }
      - { id: lay, label: "Layout", x: 1.4, y: 1.5, w: 2.8, h: 0.8, style: mist }
      - { id: page, label: "ProductsPage", x: 8.2, y: 1.5, w: 2.8, h: 0.8, style: mist }
      - { id: badge, label: "CartBadge", x: 1.4, y: 2.8, w: 2.8, h: 0.8, style: teal }
      - { id: card, label: "ProductCard ×6", x: 8.2, y: 2.8, w: 2.8, h: 0.8, style: teal }
    edges:
      - [app, lay]
      - [app, page]
      - [lay, badge]
      - [page, card]
  - caption: "**A store**: each component reads and updates just what it needs."
    nodes:
      - { id: st, label: "Redux store: { cart, … }", x: 4.2, y: 0.2, w: 4.0, h: 0.8, style: accent }
      - { id: b2, label: "CartBadge", x: 0.6, y: 2.4, w: 2.8, h: 0.8, style: teal }
      - { id: c2, label: "ProductCard", x: 4.8, y: 2.4, w: 2.8, h: 0.8, style: teal }
      - { id: p2, label: "CartPage", x: 9.0, y: 2.4, w: 2.8, h: 0.8, style: teal }
    edges:
      - [st, b2]
      - [st, c2]
      - [st, p2]
notes: |
  Layout and ProductsPage no longer need to know the cart exists. That's the main win, more than performance.
```

::: ar
الـ state أنواع ولكل نوع مكانه: حالة واجهة محلية في useState، وحالة مشتركة نرفعها لأقرب أب، وحالة الـ URL مثل الفلاتر، وحالة عامة مثل السلة والمستخدم في store أو context، وحالة السيرفر مثل المنتجات في cache مثل RTK Query.
الـ store يحل مشكلة الـ prop drilling: مصدر واحد للحقيقة، وتغييرات متوقعة عبر actions ودوال نقية، وكل component يقرأ الجزء الذي يحتاجه فقط، والقواعد خارج الـ components.
Redux مفيد عندما يكون هناك state مشترك كثير يتغير من أماكن عديدة، ومبالغ فيه للتطبيقات الصغيرة.
:::

```slide
type: section
title: Redux Architecture (Store, Actions, Reducers)
subtitle: One-way data flow, written by hand
```

## Redux Architecture (Store, Actions, Reducers)

Redux has three core pieces and one rule: **the state only changes when an action is dispatched to the store, and a
reducer computes the new state from the old state and the action.** Data flows one way:

1. The UI **dispatches** an action: `store.dispatch({ type: "cart/itemAdded", payload: { id: "lamp" } })`.
2. The store calls the **reducer** with the current state and the action; the reducer returns the **new state**.
3. The store saves it and **notifies subscribers**; the UI reads the new state and re-renders.

This section writes each piece by hand with the `redux` package, the way Redux was written for years. It's the best
way to see what Redux Toolkit does later; you won't write production Redux like this.

### Actions

An **action** is a plain object describing **what happened** (an event, not a command). It must have a `type` string,
by convention `"domain/eventName"`; any data goes in `payload`:

```ts
{ type: "cart/itemAdded", payload: { id: "lamp" } }
{ type: "cart/quantityChanged", payload: { id: "lamp", qty: 3 } }
{ type: "cart/cleared" }
```

**Action creators** build them, so each shape is written once. In TypeScript, `as const` keeps the `type` as an exact
string literal, and a union of the creators' return types gives a **discriminated union** that a `switch` can narrow:

```ts
export const itemAdded = (id: string) => ({ type: "cart/itemAdded", payload: { id } }) as const;
export const quantityChanged = (id: string, qty: number) =>
  ({ type: "cart/quantityChanged", payload: { id, qty } }) as const;
export const cartCleared = () => ({ type: "cart/cleared" }) as const;

export type CartAction = ReturnType<typeof itemAdded | typeof quantityChanged | typeof cartCleared>;
```

### Reducers

A **reducer** is a function `(state, action) => newState`. It must be **pure**:

- **Same input, same output.** No randomness, no dates, no API calls, no reading anything outside its arguments.
- **No side effects.** No logging to a server, no changing variables outside.
- **Never mutate the state.** Return a **new** object for whatever changed, and keep unchanged parts as they are.
- **Unknown actions return the same state object**, so nothing re-renders.

```ts
interface CartState {
  items: { id: string; qty: number }[];
}

function cartReducer(state: CartState = { items: [] }, action: CartAction): CartState {
  switch (action.type) {
    case "cart/itemAdded": {
      const existing = state.items.find((i) => i.id === action.payload.id);
      return existing
        ? { items: state.items.map((i) => (i.id === action.payload.id ? { ...i, qty: i.qty + 1 } : i)) }
        : { items: [...state.items, { id: action.payload.id, qty: 1 }] };
    }
    case "cart/cleared":
      return { items: [] };
    default:
      return state;
  }
}
```

Immutability isn't style: Redux and react-redux decide whether something changed by comparing references (`===`).
`state.items.push(item); return state;` returns the same object, so the UI never updates, and the DevTools history is
corrupted. The default parameter (`state = { items: [] }`) is the **initial state**: Redux calls the reducer once with
`undefined` when the store is created.

Large states are split into **slices**, each with its own reducer, and combined:

```ts
const rootReducer = combineReducers({ cart: cartReducer, filters: filtersReducer });
// state = { cart: {...}, filters: {...} }; each action is passed to every slice reducer
type RootState = ReturnType<typeof rootReducer>;
```

### The store

The **store** holds the state and has three methods: `getState()`, `dispatch(action)` and `subscribe(listener)`
(which returns an unsubscribe function):

```ts
import { legacy_createStore } from "redux";

const store = legacy_createStore(rootReducer);
const unsubscribe = store.subscribe(() => console.log(store.getState()));
store.dispatch(itemAdded("lamp")); // logs { cart: { items: [{ id: "lamp", qty: 1 }] }, filters: … }
unsubscribe();
```

### Selectors

A **selector** is a function that reads (or computes) a value from the state: `(state) => value`. Components use
selectors instead of knowing the state's shape, so the shape can change in one place. Keep **derived values** (counts,
totals, filtered lists) out of the state and compute them in selectors:

```ts
export const selectCount = (state: RootState) => state.cart.items.reduce((sum, i) => sum + i.qty, 0);
```

### Middleware

**Middleware** sits between `dispatch` and the reducer. Each middleware can log, change, delay or stop an action, or
dispatch others. It's where side effects (API calls, analytics, logging) plug into Redux. Its shape is three nested
functions:

```ts
const logger: Middleware = (store) => (next) => (action) => {
  const result = next(action); // pass the action on (eventually to the reducer)
  console.log(action, store.getState());
  return result;
};

const store = legacy_createStore(rootReducer, applyMiddleware(logger));
```

Thunks and sagas (later in this session) are both middleware.

```slide
type: diagram
title: Redux's one-way data flow
steps:
  - caption: "The UI **dispatches** an action: what happened."
    nodes:
      - { id: ui, label: "UI: Add to cart", x: 0.4, y: 1.4, w: 3.0, h: 0.9, style: teal }
      - { id: act, label: "{ type: \"cart/itemAdded\" }", x: 4.4, y: 1.4, w: 3.8, h: 0.9, style: accent }
    edges:
      - [ui, act]
  - caption: "Middleware, then the **reducer** computes the next state."
    nodes:
      - { id: act2, label: "action", x: 0.4, y: 1.4, w: 2.2, h: 0.9, style: accent }
      - { id: mw, label: "middleware", x: 3.2, y: 1.4, w: 2.6, h: 0.9, style: mist }
      - { id: red, label: "reducer(state, action)", x: 6.4, y: 1.4, w: 3.2, h: 0.9, style: accent }
      - { id: ns, label: "new state", x: 10.0, y: 1.4, w: 2.0, h: 0.9, style: mist }
    edges:
      - [act2, mw]
      - [mw, red]
      - [red, ns]
  - caption: "The **store** notifies subscribers; selectors read; the UI re-renders."
    nodes:
      - { id: st, label: "store", x: 0.6, y: 1.4, w: 2.4, h: 0.9, style: accent }
      - { id: sel, label: "selectCount(state)", x: 4.0, y: 1.4, w: 3.4, h: 0.9, style: mist }
      - { id: ui2, label: "UI: Cart (3)", x: 8.4, y: 1.4, w: 3.0, h: 0.9, style: teal }
    edges:
      - [st, sel]
      - [sel, ui2]
notes: |
  The loop always goes the same way. Nothing writes to the state directly: that's what makes it predictable.
```

```slide
type: code
title: Actions, reducers, store
lang: ts
file: examples/01-classic/classicStore.ts
steps:
  - caption: "**Actions** describe what happened; **action creators** build them."
    code: |
      export const itemAdded = (id: string) => ({ type: "cart/itemAdded", payload: { id } }) as const;
      export const cartCleared = () => ({ type: "cart/cleared" }) as const;

      type CartAction = ReturnType<typeof itemAdded | typeof cartCleared>;
  - caption: "A **pure reducer**: new objects for changes, the same state otherwise."
    code: |
      function cartReducer(state: CartState = { items: [] }, action: CartAction): CartState {
        switch (action.type) {
          case "cart/itemAdded": {
            const existing = state.items.find((i) => i.id === action.payload.id);
            return existing
              ? { items: state.items.map((i) => (i.id === action.payload.id ? { ...i, qty: i.qty + 1 } : i)) }
              : { items: [...state.items, { id: action.payload.id, qty: 1 }] };
          }
          case "cart/cleared":
            return { items: [] };
          default:
            return state;
        }
      }
  - caption: "**combineReducers** and the **store**: getState, dispatch, subscribe."
    code: |
      const rootReducer = combineReducers({ cart: cartReducer, filters: filtersReducer });
      const store = legacy_createStore(rootReducer, applyMiddleware(logger));

      store.subscribe(() => console.log(store.getState()));
      store.dispatch(itemAdded("lamp"));
  - caption: "**Selectors** read and derive; **middleware** wraps dispatch."
    code: |
      const selectCount = (state: RootState) => state.cart.items.reduce((sum, i) => sum + i.qty, 0);

      const logger: Middleware = (store) => (next) => (action) => {
        const result = next(action);
        console.log(action, store.getState());
        return result;
      };
notes: |
  In tab 1 of the gallery, add products and watch the logger list: every action and the state after it.
```

```slide
type: compare
title: Mutating or immutable?
left:
  label: "Mutating"
  color: danger
  title: "items.push(item); return state;"
  items:
    - "Same object: state === newState"
    - "react-redux sees no change: no re-render"
    - "DevTools history is wrong"
right:
  label: "Immutable"
  color: teal
  title: "return { items: [...items, item] };"
  items:
    - "A new object for what changed"
    - "Unchanged parts are kept (same references)"
    - "Cheap === checks find what changed"
notes: |
  Task 01's tests freeze the state with Object.freeze: a mutating reducer throws a TypeError instead of failing
  silently.
```

::: deprecated `createStore` → `configureStore`
#### What it is
`createStore(reducer, preloadedState, enhancer)` from the `redux` package was how every Redux store was created,
usually with `applyMiddleware(thunk)` and a DevTools enhancer wired up by hand.

#### Why it's deprecated
It required a lot of setup that was easy to get wrong, and gave no protection against the most common bugs (mutating
state, putting non-serializable values in actions). Since Redux 4.2, `createStore` is marked `@deprecated` so editors
strike it through, to point people to Redux Toolkit. It isn't removed and still works.

#### What replaced it
`configureStore` from `@reduxjs/toolkit`: it combines slice reducers, adds the thunk middleware and the DevTools, and
in development adds checks that throw on state mutation and warn on non-serializable values. `legacy_createStore` is
the same function as `createStore` without the deprecation mark, for learning and for code that can't move yet.

#### When you'll still see it
In almost every Redux codebase started before 2020, in older tutorials, and in this section, where writing the store
by hand shows what `configureStore` does for you.
:::

::: ar
في Redux ثلاث قطع وقاعدة واحدة: الـ state يتغير فقط بإرسال action إلى الـ store، والـ reducer يحسب الـ state الجديد من القديم والـ action. البيانات تسير في اتجاه واحد.
الـ action كائن عادي يصف ما حدث وفيه type و payload، والـ action creator دالة تبنيه. الـ reducer دالة نقية: نفس المدخلات تعطي نفس المخرجات، بلا آثار جانبية، ولا يعدّل الـ state بل يعيد كائناً جديداً، ويعيد نفس الـ state للـ actions غير المعروفة.
الـ store فيه getState و dispatch و subscribe، و combineReducers تجمع الشرائح. الـ selector يقرأ أو يحسب قيمة من الـ state، والـ middleware يقع بين dispatch والـ reducer للتسجيل والآثار الجانبية. createStore قديمة وبديلها configureStore.
:::

```slide
type: lab
label: Task
title: "Task 01: a reducer, selectors and a store by hand"
goal: The cart in plain Redux, with no mutation.
tasks:
  - "Open `code/tasks/01-reducers/cart.ts`"
  - "cartReducer: added (with stock), removed, quantityChanged, cleared"
  - "Unknown actions return the same state"
  - "selectCount and selectSubtotal"
  - "createCartStore with legacy_createStore"
starter: code/tasks/01-reducers/
done:
  - "npm run task tasks/01-reducers: type check, then 7 tests pass"
notes: |
  The tests freeze the state, so a mutation throws. Lamp stock is 8 and the headphones are sold out: the reducer
  enforces the stock. Solution in code/solutions/01-reducers/.
```

::: task Task 01: A reducer, selectors and a store by hand
In `code/tasks/01-reducers/cart.ts`, write `cartReducer`, a pure reducer for the four actions in `actions.ts`
(`itemAdded` adds one, never beyond the product's stock; `itemRemoved`; `quantityChanged`, where 0 or less removes the
item and the stock caps the quantity; `cleared`), `selectCount`, `selectSubtotal` and `createCartStore`.
:::

::: solution
```ts
const stockOf = (id: string) => PRODUCTS.find((p) => p.id === id)?.stock ?? 0;

export function cartReducer(state: CartState = initialState, action: CartAction | { type: string }): CartState {
  const a = action as CartAction;
  switch (a.type) {
    case "cart/itemAdded": {
      const { id } = a.payload;
      const existing = state.items.find((i) => i.id === id);
      const qty = (existing?.qty ?? 0) + 1;
      if (qty > stockOf(id)) return state;
      return existing
        ? { items: state.items.map((i) => (i.id === id ? { ...i, qty } : i)) }
        : { items: [...state.items, { id, qty }] };
    }
    case "cart/itemRemoved":
      return { items: state.items.filter((i) => i.id !== a.payload.id) };
    case "cart/quantityChanged": {
      const { id, qty } = a.payload;
      if (!state.items.some((i) => i.id === id)) return state;
      if (qty <= 0) return { items: state.items.filter((i) => i.id !== id) };
      return { items: state.items.map((i) => (i.id === id ? { ...i, qty: Math.min(qty, stockOf(id)) } : i)) };
    }
    case "cart/cleared":
      return { items: [] };
    default:
      return state;
  }
}

export const selectCount = (state: CartState) => state.items.reduce((sum, i) => sum + i.qty, 0);
export const selectSubtotal = (state: CartState) =>
  state.items.reduce((sum, i) => sum + i.qty * (PRODUCTS.find((p) => p.id === i.id)?.price ?? 0), 0);
export const createCartStore = () => legacy_createStore(cartReducer);
```

Returning `state` when nothing changes (the stock is reached, an unknown id) matters as much as returning new objects
when something does: the same reference tells subscribers there's nothing to re-render.
:::

```slide
type: section
title: Connecting Redux to React
subtitle: Provider, useSelector and useDispatch
```

## Connecting Redux to React

A component could subscribe to the store itself (tab 1 of the gallery does, with `useSyncExternalStore`), but every
component would repeat that work. The official binding library, **react-redux**, does it efficiently:

```bash
npm install react-redux
```

### `<Provider>`

Wrap the app once, so every component below can reach the store:

```tsx
import { Provider } from "react-redux";

createRoot(root).render(
  <Provider store={store}>
    <App />
  </Provider>,
);
```

### `useSelector`: reading

`useSelector(selector)` returns the selected value and **re-renders the component only when that value changes**,
compared with `===`:

```tsx
function CartBadge() {
  const count = useSelector(selectCount);
  return <span className="badge">Cart ({count})</span>;
}
```

Two rules follow from the `===` comparison:

- **Select the smallest value you need.** `useSelector((state) => state)` re-renders on every action.
- **Don't return a new object or array on every call.** `useSelector((s) => s.cart.items.map(...))` builds a new array
  each time, so the component re-renders after **every** action, and react-redux warns about it in development. Select
  the raw data and derive in the component, select several values with separate calls, or use a **memoized selector**
  (`createSelector`, in the Redux Toolkit section).

### `useDispatch`: writing

```tsx
function AddToCartButton({ productId }: { productId: string }) {
  const dispatch = useDispatch();
  return <button onClick={() => dispatch(itemAdded(productId))}>Add to cart</button>;
}
```

`dispatch` is stable: it's the same function on every render, so it's safe in dependency arrays.

### Typed hooks

In TypeScript, the plain hooks don't know your state or your dispatch type. Define typed versions once, next to the
store, and use them everywhere:

```ts
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppSelector = useSelector.withTypes<RootState>();
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
```

`useAppSelector((state) => state.cart.items)` is now fully typed, and `useAppDispatch()` accepts thunks (next
section).

### Where Redux state stops

Not everything goes in the store. Keep **form fields, toggles and other local UI state** in `useState`, keep
**filters in the URL**, and put in Redux only what several parts of the app share. A rule from the Redux docs: if
nothing else in the app cares about the value, keep it local.

::: deprecated `connect()` → `useSelector` and `useDispatch`
#### What it is
Before hooks (react-redux 7.1, 2019), components were connected with the `connect` higher-order component:

```tsx
const mapStateToProps = (state: RootState) => ({ count: selectCount(state) });
const mapDispatchToProps = { onAdd: itemAdded };

export default connect(mapStateToProps, mapDispatchToProps)(CartBadge);
```

#### Why it's deprecated
It needs two mapping functions and a wrapper for every component, the props it injects are hard to type, and it
splits one component across several definitions. Hooks do the same job with less code and better TypeScript
inference.

#### What replaced it
`useSelector` to read and `useDispatch` to write, inside the component. `connect` still works in react-redux 9 and
isn't formally deprecated, but the Redux docs recommend hooks for all new code.

#### When you'll still see it
In class components (which can't use hooks) and in codebases written before 2020. Tab 2 of the gallery has one
`connect`ed component next to the hooks version.
:::

::: ar
مكتبة react-redux تربط الـ store بـ React: <Provider store> يغلّف التطبيق مرة واحدة، و useSelector يقرأ قيمة ويعيد الرسم فقط عندما تتغير مقارنةً بـ ===، و useDispatch يعيد دالة dispatch ثابتة.
اختر أصغر قيمة تحتاجها، ولا تُرجع كائناً أو مصفوفة جديدة في كل مرة داخل useSelector لأنه سيعيد الرسم بعد كل action؛ استخدم selector مُخزّن بـ createSelector.
في TypeScript نعرّف useAppSelector و useAppDispatch مرة واحدة. ولا نضع كل شيء في Redux: حالة النماذج والقوائم المفتوحة تبقى محلية. و connect() طريقة قديمة قبل الـ hooks.
:::

```slide
type: code
title: Connecting Redux to React
lang: tsx
file: examples/02-react-redux/ReactReduxDemo.tsx
steps:
  - caption: "**Provider** once, at the top."
    code: |
      <Provider store={store}>
        <App />
      </Provider>
  - caption: "**useSelector** reads; re-renders only when the value changes."
    code: |
      function CartBadge() {
        const count = useSelector(selectCount);
        return <span className="badge">Cart ({count})</span>;
      }
  - caption: "**useDispatch** writes."
    code: |
      function AddToCartButton({ productId }: { productId: string }) {
        const dispatch = useDispatch();
        return <button onClick={() => dispatch(itemAdded(productId))}>Add to cart</button>;
      }
  - caption: "**Typed hooks**, defined once next to the store."
    code: |
      export type RootState = ReturnType<typeof store.getState>;
      export type AppDispatch = typeof store.dispatch;

      export const useAppSelector = useSelector.withTypes<RootState>();
      export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
notes: |
  Tab 2 shows the hooks badge and a connect() badge reading the same store. Clear the cart from one and both update.
```

```slide
type: compare
title: "What does useSelector return?"
left:
  label: "A new value every time"
  color: danger
  title: "s => s.cart.items.map(…)"
  items:
    - "A new array on every call"
    - "Re-renders after every action"
    - "react-redux warns in development"
right:
  label: "Stable"
  color: teal
  title: "selectCount, or createSelector"
  items:
    - "A primitive, or an existing reference"
    - "Re-renders only on real changes"
    - "Memoize derived arrays and objects"
notes: |
  This is the most common Redux performance bug. The fix is almost always a memoized selector.
```

```slide
type: section
title: Async Actions with Redux Thunk or Saga
subtitle: Side effects outside the reducers
```

## Async Actions with Redux Thunk or Saga

Reducers must be pure and synchronous, and actions are plain objects. So where does "load the products from the
server, then store them" go? Into **middleware**. The two classic choices are **thunks** and **sagas**.

### Thunks

A **thunk** is a function you dispatch instead of an action. The thunk middleware sees a function, calls it with
`dispatch` and `getState`, and lets it do async work and dispatch real actions as it goes:

```ts
export const fetchProducts = () => async (dispatch: AppDispatch, getState: () => RootState) => {
  if (getState().products.status === "loading") return;  // already loading
  dispatch({ type: "products/fetchStarted" });
  try {
    const products = await getProducts();
    dispatch({ type: "products/fetchSucceeded", payload: products });
  } catch (error) {
    dispatch({ type: "products/fetchFailed", error: (error as Error).message });
  }
};

dispatch(fetchProducts()); // in a component, an effect, or another thunk
```

The reducer handles the three plain actions to set `status` (`"idle" | "loading" | "succeeded" | "failed"`), the data
and the error. That **pending / fulfilled / rejected** pattern is so common that Redux Toolkit generates it with
`createAsyncThunk` (next section). The thunk middleware is part of Redux Toolkit's `configureStore` by default; it's
the recommended approach for most async logic.

### Sagas

**Redux-Saga** takes a different approach: long-running **generator functions** that watch the actions flowing
through the store and react to them. A saga doesn't perform effects itself; it **yields effect descriptions** (plain
objects) and the saga middleware performs them:

| Effect | Meaning |
|---|---|
| `takeLatest(type, worker)` | Run `worker` for each action of this type, **cancelling** the previous one still running |
| `takeEvery(type, worker)` | Run `worker` for every action, in parallel |
| `call(fn, ...args)` | Call a function; if it returns a promise, wait for it |
| `put(action)` | Dispatch an action |
| `delay(ms)` | Wait |
| `select(selector)` | Read the state |
| `fork`, `cancel`, `race`, `all` | Start, stop and combine tasks |

A **generator** (`function*`) is a function that can pause at each `yield` and be resumed later with a value. That
lets a saga read like synchronous code. Here is a debounced, cancellable search:

```ts
function* runSearch(action: PayloadAction<string>): SagaIterator {
  yield delay(300);                                              // wait for the user to stop typing
  try {
    const results: Product[] = yield call(searchProducts, action.payload);
    yield put(searchSucceeded(results));
  } catch (error) {
    yield put(searchFailed((error as Error).message));
  }
}

export function* watchSearch(): SagaIterator {
  yield takeLatest(searchChanged.type, runSearch);  // a new keystroke cancels the previous search, delay included
}

const sagaMiddleware = createSagaMiddleware();
const store = configureStore({ reducer, middleware: (getDefault) => getDefault().concat(sagaMiddleware) });
sagaMiddleware.run(watchSearch);
```

Because effects are plain objects, a saga can be tested **step by step** without a server or timers:
`expect(saga.next().value).toEqual(delay(300))`, then `toEqual(call(searchProducts, "lamp"))`. Task 03 does exactly
that.

### Thunk or saga?

| | Thunks | Sagas |
|---|---|---|
| What you write | Async functions | Generator functions yielding effects |
| Good at | Fetch-then-store, most app logic | Complex flows: cancellation, debouncing, races, background tasks, websockets |
| Learning curve | Small: it's just async/await | Generators and a dozen effects |
| Testing | Mock the API, dispatch, check the state | Step through the effects, no mocks needed |
| Included | In Redux Toolkit by default | A separate package and middleware |

Today the Redux team recommends **thunks** (and RTK Query for data fetching) for most apps, and Redux Toolkit's
**listener middleware** for reacting to actions; sagas remain common in large codebases with complex workflows.

```slide
type: code
title: A thunk
lang: ts
file: examples/04-thunk/productsSlice.ts
steps:
  - caption: "A **thunk**: a function you dispatch; it receives dispatch and getState."
    code: |
      export const fetchProducts = () => async (dispatch: AppDispatch, getState: () => RootState) => {
        if (getState().products.status === "loading") return;
        dispatch({ type: "products/fetchStarted" });
        try {
          const products = await getProducts();
          dispatch({ type: "products/fetchSucceeded", payload: products });
        } catch (error) {
          dispatch({ type: "products/fetchFailed", error: (error as Error).message });
        }
      };
  - caption: "Dispatch it like an action, from an **effect** or a handler."
    code: |
      useEffect(() => {
        if (status === "idle") dispatch(fetchProducts());
      }, [status, dispatch]);
  - caption: "The UI shows each **status**."
    code: |
      {status === "loading" && <p role="status">Loading products…</p>}
      {status === "failed" && <p role="alert">Couldn't load products: {error}</p>}
      <ul>{items.map((p) => <li key={p.id}>{p.name}</li>)}</ul>
notes: |
  Tab 4: press "Reload with a server error" to see the failed state. The pretend server waits 500 ms per request.
```

```slide
type: code
title: A saga
lang: ts
file: examples/05-saga/searchStore.ts
steps:
  - caption: "A **worker** saga yields effects: delay, call, put."
    code: |
      function* runSearch(action: PayloadAction<string>): SagaIterator {
        yield delay(300);
        try {
          const results: Product[] = yield call(searchProducts, action.payload);
          yield put(searchSucceeded(results));
        } catch {
          yield put(searchFailed());
        }
      }
  - caption: "A **watcher**: takeLatest cancels the previous search."
    code: |
      function* rootSaga(): SagaIterator {
        yield takeLatest(searchChanged.type, runSearch);
      }
  - caption: "Add the **middleware** and **run** the root saga."
    code: |
      const sagaMiddleware = createSagaMiddleware();
      const store = configureStore({
        reducer: { search: searchSlice.reducer },
        middleware: (getDefault) => getDefault().concat(sagaMiddleware),
      });
      sagaMiddleware.run(rootSaga);
  - caption: "Effects are plain objects: **test step by step**."
    code: |
      const saga = runSearch(searchChanged("lamp"));
      expect(saga.next().value).toEqual(delay(300));
      expect(saga.next().value).toEqual(call(searchProducts, "lamp"));
notes: |
  Tab 5: type "lamp" quickly. The request counter goes up by one, not four: takeLatest cancelled the earlier workers
  while they were still in delay().
```

```slide
type: compare
title: Thunk or saga?
left:
  label: "redux-thunk"
  color: accent
  title: Thunks
  items:
    - "Plain async functions"
    - "Fetch, then store: most app logic"
    - "Built into Redux Toolkit"
right:
  label: "redux-saga"
  color: teal
  title: Sagas
  items:
    - "Generators that yield effects"
    - "Cancellation, debouncing, races, sockets"
    - "Testable step by step, no mocks"
notes: |
  For new code: thunks and RTK Query first; listener middleware for "when X happens, do Y"; sagas when the flow really
  needs them.
```

::: ar
الـ reducers نقية ومتزامنة والـ actions كائنات عادية، لذلك العمل غير المتزامن مثل جلب المنتجات يكون في middleware، والخياران المشهوران thunk و saga.
الـ thunk دالة نرسلها بدل الـ action، فيستدعيها الـ middleware مع dispatch و getState، فتعمل بشكل غير متزامن وترسل actions مثل started ثم succeeded أو failed. هو الافتراضي في Redux Toolkit.
الـ saga دالة generator تراقب الـ actions وتُرجع وصفاً للتأثيرات مثل delay و call و put، والـ middleware ينفذها. takeLatest يلغي البحث السابق، وهذا مفيد للـ debounce. ويمكن اختبارها خطوة بخطوة بدون سيرفر.
للتطبيقات الجديدة: thunks و RTK Query أولاً، و sagas للتدفقات المعقدة.
:::

```slide
type: section
title: Redux Toolkit
subtitle: Slices, configureStore, memoized selectors, async thunks and RTK Query
```

## Redux Toolkit

Everything so far works, but it's a lot of code: action type strings, action creators, `switch` statements, careful
spreading, store setup. **Redux Toolkit** (RTK) is the official, recommended way to write Redux. It keeps the same
concepts and removes the boilerplate:

```bash
npm install @reduxjs/toolkit react-redux
```

### `createSlice`

A **slice** is one feature's state, reducers and actions, written together. `createSlice` generates the action
creators and the action types from the reducer names:

```ts
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: { items: [] } as CartState,
  reducers: {
    itemAdded(state, action: PayloadAction<string>) {
      const item = state.items.find((i) => i.id === action.payload);
      if (item) item.qty++;
      else state.items.push({ id: action.payload, qty: 1 });
    },
    cartCleared() {
      return { items: [] };
    },
  },
});

export const { itemAdded, cartCleared } = cartSlice.actions; // itemAdded("lamp") → { type: "cart/itemAdded", payload: "lamp" }
export default cartSlice.reducer;
```

The reducers **look** like they mutate, but RTK runs them with **Immer**: `state` is a draft that records your
changes, and Immer produces a new immutable state from them, with unchanged parts kept by reference. You can either
change the draft **or** return a whole new value, but not both. This only works inside `createSlice` and
`createReducer`; everywhere else, the immutability rules still apply.

### `configureStore`

```ts
import { configureStore } from "@reduxjs/toolkit";

export const store = configureStore({
  reducer: { cart: cartSlice.reducer, products: productsSlice.reducer },
});
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
```

One call combines the reducers, adds the thunk middleware, connects the Redux DevTools browser extension, and in
development adds checks that **throw on accidental mutation** and **warn on non-serializable values** (functions,
class instances, promises) in actions or state. Extra middleware goes in `middleware: (getDefault) =>
getDefault().concat(...)`. For tests, export a `makeStore()` function instead of one store, so each test gets a fresh
store.

### Memoized selectors with `createSelector`

`createSelector` (from Reselect, re-exported by RTK) builds a selector that recomputes only when its inputs change,
and otherwise returns the **same** result reference. That's what makes derived arrays safe in `useSelector`:

```ts
const selectItems = (state: RootState) => state.cart.items;

export const selectLines = createSelector([selectItems], (items) =>
  items.map((i) => {
    const product = PRODUCTS.find((p) => p.id === i.id)!;
    return { product, qty: i.qty, lineTotal: product.price * i.qty };
  }),
);
export const selectSubtotal = createSelector([selectLines], (lines) => lines.reduce((s, l) => s + l.lineTotal, 0));
```

Slices can also declare their own `selectors`, which receive the slice's state:
`selectors: { selectCount: (cart) => cart.items.reduce(...) }`, exported from `cartSlice.selectors`.

### `createAsyncThunk`

`createAsyncThunk` writes the thunk and its three action types (`pending`, `fulfilled`, `rejected`) for you. The slice
handles them in **`extraReducers`**, which respond to actions defined outside the slice:

```ts
export const fetchProducts = createAsyncThunk<Product[], void, { state: RootState }>(
  "products/fetch",
  async () => getProducts(),               // the returned value becomes action.payload
  { condition: (_, { getState }) => getState().products.status !== "loading" }, // skip duplicate requests
);

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => { state.status = "loading"; })
      .addCase(fetchProducts.fulfilled, (state, action) => { state.status = "succeeded"; state.items = action.payload; })
      .addCase(fetchProducts.rejected, (state, action) => { state.status = "failed"; state.error = action.error.message ?? null; });
  },
});
```

`dispatch(fetchProducts())` returns a promise; `.unwrap()` on it resolves with the payload or throws the error, which
is handy in event handlers ("save, then navigate").

### RTK Query

Look at what `fetchProducts` still leaves to you: status flags, errors, not refetching data you already have,
refreshing after a change, sharing one request between components. That's **server state**, and it's a caching
problem more than a state problem. **RTK Query**, included in Redux Toolkit, solves it. You describe the endpoints;
it generates hooks that fetch, cache, deduplicate and refetch:

```ts
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const shopApi = createApi({
  reducerPath: "shopApi",
  baseQuery: fetchBaseQuery({ baseUrl: "/api" }),
  tagTypes: ["Review"],
  endpoints: (builder) => ({
    getProducts: builder.query<Product[], void>({ query: () => "products" }),
    getReviews: builder.query<Review[], string>({
      query: (productId) => `products/${productId}/reviews`,
      providesTags: (_result, _error, productId) => [{ type: "Review", id: productId }],
    }),
    addReview: builder.mutation<Review, NewReview>({
      query: (review) => ({ url: `products/${review.productId}/reviews`, method: "POST", body: review }),
      invalidatesTags: (_result, _error, review) => [{ type: "Review", id: review.productId }],
    }),
  }),
});

export const { useGetProductsQuery, useGetReviewsQuery, useAddReviewMutation } = shopApi;
```

Add its reducer and middleware to the store once (`[shopApi.reducerPath]: shopApi.reducer` and
`getDefault().concat(shopApi.middleware)`), then use the hooks:

```tsx
const { data: reviews = [], isLoading, isFetching, error } = useGetReviewsQuery(productId);
const [addReview, { isLoading: isPosting }] = useAddReviewMutation();
await addReview({ productId, author, rating, text }).unwrap();
```

- **Queries** read data. `isLoading` is true only for the first load; `isFetching` for any request, including
  background refetches. Two components asking for the same `getReviews("lamp")` share **one** request and one cache
  entry; unused data is removed after 60 seconds (`keepUnusedDataFor`).
- **Mutations** change data on the server. They return a trigger function and a status.
- **Tags** connect them: a query **provides** tags, a mutation **invalidates** tags, and every query providing an
  invalidated tag **refetches automatically**. No manual "reload the list after saving".
- Other options: `refetchOnFocus`, `refetchOnReconnect`, `pollingInterval`, `skip`, optimistic updates with
  `onQueryStarted`.

The examples and homework four use `fakeBaseQuery` with a `queryFn`, because the "server" is a set of functions in
`src/data/api.ts`; with a real HTTP API (Session 9) you use `fetchBaseQuery` and `query`, as above. Keep server data
**in RTK Query's cache only**: copying it into a slice or `useState` brings back every problem it solves.

```slide
type: code
title: Redux Toolkit
lang: ts
file: examples/03-toolkit/cartSlice.ts
steps:
  - caption: "**createSlice**: reducers, action creators and types in one place. Immer drafts."
    code: |
      const cartSlice = createSlice({
        name: "cart",
        initialState: { items: [] } as CartState,
        reducers: {
          itemAdded(state, action: PayloadAction<string>) {
            const item = state.items.find((i) => i.id === action.payload);
            if (item) item.qty++;
            else state.items.push({ id: action.payload, qty: 1 });
          },
          cartCleared() {
            return { items: [] };
          },
        },
      });
      export const { itemAdded, cartCleared } = cartSlice.actions;
  - caption: "**configureStore**: thunk, DevTools and safety checks included."
    code: |
      export const makeStore = () => configureStore({ reducer: { cart: cartSlice.reducer } });

      export type AppStore = ReturnType<typeof makeStore>;
      export type RootState = ReturnType<AppStore["getState"]>;
      export type AppDispatch = AppStore["dispatch"];
  - caption: "**createSelector**: the same array until the items change."
    code: |
      export const selectLines = createSelector([(state: RootState) => state.cart.items], (items) =>
        items.map((i) => {
          const product = PRODUCTS.find((p) => p.id === i.id)!;
          return { ...i, name: product.name, lineTotal: product.price * i.qty };
        }),
      );
  - caption: "**createAsyncThunk** and **extraReducers**: pending, fulfilled, rejected."
    code: |
      export const fetchProducts = createAsyncThunk("products/fetch", async () => getProducts());

      extraReducers: (builder) => {
        builder
          .addCase(fetchProducts.pending, (state) => {
            state.status = "loading";
          })
          .addCase(fetchProducts.fulfilled, (state, action) => {
            state.status = "succeeded";
            state.items = action.payload;
          })
          .addCase(fetchProducts.rejected, (state, action) => {
            state.status = "failed";
            state.error = action.error.message ?? null;
          });
      }
notes: |
  Put the hand-written cartReducer from task 01 next to this slice: same behaviour, a third of the code. Open the Redux
  DevTools on tab 3 and step back through the actions.
```

```slide
type: code
title: RTK Query
lang: ts
file: examples/06-rtk-query/shopApi.ts
steps:
  - caption: "**createApi**: describe the endpoints once."
    code: |
      export const shopApi = createApi({
        reducerPath: "shopApi",
        baseQuery: fetchBaseQuery({ baseUrl: "/api" }),
        tagTypes: ["Review"],
        endpoints: (builder) => ({
          getProducts: builder.query<Product[], void>({ query: () => "products" }),
          getReviews: builder.query<Review[], string>({
            query: (productId) => `products/${productId}/reviews`,
            providesTags: (_r, _e, productId) => [{ type: "Review", id: productId }],
          }),
        }),
      });
  - caption: "A **mutation** that **invalidates** the tag."
    code: |
      addReview: builder.mutation<Review, NewReview>({
        query: (review) => ({ url: `products/${review.productId}/reviews`, method: "POST", body: review }),
        invalidatesTags: (_r, _e, review) => [{ type: "Review", id: review.productId }],
      }),
  - caption: "Add it to the **store** once."
    code: |
      configureStore({
        reducer: { [shopApi.reducerPath]: shopApi.reducer },
        middleware: (getDefault) => getDefault().concat(shopApi.middleware),
      });
  - caption: "Use the **generated hooks**."
    code: |
      const { data: reviews = [], isLoading, isFetching, error } = useGetReviewsQuery(productId);
      const [addReview, { isLoading: isPosting }] = useAddReviewMutation();

      await addReview({ productId, author, rating, text }).unwrap(); // the reviews list refetches by itself
notes: |
  Tab 6: post a review and watch "refreshing…" appear: the tag invalidated the query. Switch products and back: the
  first product's reviews show instantly from the cache. Two Reviews components share one request.
```

```slide
type: cards
title: What RTK Query does for you
cards:
  - title: "Caching"
    text: "One request per argument, shared by every component."
    icon: "≡"
  - title: "Status flags"
    text: "isLoading, isFetching, isError, error, data."
    icon: "◐"
    color: teal
  - title: "Tags"
    text: "Mutations invalidate; matching queries refetch."
    icon: "⇄"
  - title: "Generated hooks"
    text: "useGetReviewsQuery, useAddReviewMutation, fully typed."
    icon: "T"
    color: teal
notes: |
  Everything on this slide is code you'd otherwise write by hand in every slice that fetches.
```

::: deprecated Hand-written Redux (action type constants, `switch` reducers, separate `redux-thunk` setup) → Redux Toolkit
#### What it is
The classic Redux style: a file of `const ADD_ITEM = "ADD_ITEM"` constants, action creator functions, reducers with
`switch` statements and spread operators, `combineReducers`, and a store assembled with `createStore`,
`applyMiddleware(thunk)` and `composeWithDevTools`, often across separate `actions/`, `reducers/` and `constants/`
folders.

#### Why it's deprecated
It needed three or four files for every feature, made accidental mutation easy, and is the reason Redux got its
reputation for boilerplate. The Redux team now calls it "legacy Redux" and says all new Redux code should use Redux
Toolkit.

#### What replaced it
Redux Toolkit: `createSlice` (reducers + actions in one file, with Immer), `configureStore`, `createAsyncThunk`,
`createSelector`, the listener middleware, and RTK Query for server data. Folders are organised by feature
(`features/cart/cartSlice.ts`).

#### When you'll still see it
In Redux codebases older than about 2020 and in many tutorials. Both styles use the same store, so an old app can
move one slice at a time.
:::

::: ar
Redux Toolkit هي الطريقة الرسمية لكتابة Redux اليوم بنفس المفاهيم وبكود أقل. createSlice يجمع الـ state والـ reducers والـ actions، ويولّد الـ action creators، ويستخدم Immer فنكتب كأننا نعدّل الـ draft وهو ينتج state جديداً.
configureStore يجمع الـ reducers ويضيف thunk و DevTools وفحوصاً تكشف التعديل المباشر والقيم غير القابلة للتسلسل. createSelector يحسب فقط عند تغيّر المدخلات ويعيد نفس المرجع. createAsyncThunk يولّد pending و fulfilled و rejected ونتعامل معها في extraReducers.
RTK Query لبيانات السيرفر: نصف الـ endpoints فيولّد hooks تجلب وتخزّن مؤقتاً وتشارك الطلب، والـ mutation يُبطل tags فتعيد الـ queries الجلب تلقائياً. لا ننسخ بيانات السيرفر في slice أو useState.
:::

```slide
type: lab
label: Task
title: "Task 02: a slice, selectors and react-redux"
goal: The task 01 cart, the Redux Toolkit way, connected to components.
tasks:
  - "Open `code/tasks/02-slice/`"
  - "cartSlice: four reducers with Immer, same rules as task 01"
  - "selectors: selectCount; memoized selectLines and selectSubtotal"
  - "AddToCartButton: dispatch itemAdded; Sold out when stock is 0"
  - "CartSummary: heading, quantity inputs, Remove, Clear cart"
starter: code/tasks/02-slice/
done:
  - "npm run task tasks/02-slice: type check, then 7 tests pass"
notes: |
  store.ts with the typed hooks is given. One test checks that selectLines returns the same array for the same state.
  The "Your tasks" tab shows the widgets. Solution in code/solutions/02-slice/.
```

::: task Task 02: A slice, selectors and react-redux
In `code/tasks/02-slice/`, write the four reducers of `cartSlice` (with Immer, following task 01's rules), the
selectors (`selectCount`, and `selectLines` and `selectSubtotal` memoized with `createSelector`), and two connected
components: `AddToCartButton` (dispatches `itemAdded`; "Sold out" and disabled when the stock is 0) and `CartSummary`
(a heading such as "Cart: 3 items · 1,650 EGP", an empty message, a quantity input and a Remove button per line, and
Clear cart).
:::

::: solution
```ts
// cartSlice.ts
reducers: {
  itemAdded(state, action: PayloadAction<string>) {
    const id = action.payload;
    const item = state.items.find((i) => i.id === id);
    const qty = (item?.qty ?? 0) + 1;
    if (qty > stockOf(id)) return;
    if (item) item.qty = qty;
    else state.items.push({ id, qty });
  },
  itemRemoved(state, action: PayloadAction<string>) {
    state.items = state.items.filter((i) => i.id !== action.payload);
  },
  quantityChanged(state, action: PayloadAction<{ id: string; qty: number }>) {
    const { id, qty } = action.payload;
    const item = state.items.find((i) => i.id === id);
    if (!item) return;
    if (qty <= 0) state.items = state.items.filter((i) => i.id !== id);
    else item.qty = Math.min(qty, stockOf(id));
  },
  cartCleared() {
    return initialState;
  },
},

// selectors.ts
export const selectCount = (state: RootState) => state.cart.items.reduce((sum, i) => sum + i.qty, 0);
export const selectLines = createSelector([selectItems], (items): CartLine[] =>
  items.map((i) => {
    const product = PRODUCTS.find((p) => p.id === i.id)!;
    return { product, qty: i.qty, lineTotal: product.price * i.qty };
  }),
);
export const selectSubtotal = createSelector([selectLines], (lines) => lines.reduce((sum, l) => sum + l.lineTotal, 0));
```

```tsx
// CartWidgets.tsx
export function AddToCartButton({ productId }: { productId: string }) {
  const dispatch = useAppDispatch();
  const soldOut = (PRODUCTS.find((p) => p.id === productId)?.stock ?? 0) === 0;
  return (
    <button type="button" disabled={soldOut} onClick={() => dispatch(itemAdded(productId))}>
      {soldOut ? "Sold out" : "Add to cart"}
    </button>
  );
}

export function CartSummary() {
  const dispatch = useAppDispatch();
  const count = useAppSelector(selectCount);
  const lines = useAppSelector(selectLines);
  const subtotal = useAppSelector(selectSubtotal);
  return (
    <section aria-label="Cart">
      <h2>Cart: {count} {count === 1 ? "item" : "items"} · {formatEGP(subtotal)}</h2>
      {lines.length === 0 ? <p>Your cart is empty.</p> : (
        <>
          <ul>
            {lines.map(({ product, qty, lineTotal }) => (
              <li key={product.id}>
                {product.name}{" "}
                <input type="number" min={0} aria-label={`Quantity for ${product.name}`} value={qty}
                  onChange={(e) => dispatch(quantityChanged({ id: product.id, qty: Number(e.target.value) }))} />{" "}
                {formatEGP(lineTotal)}{" "}
                <button type="button" onClick={() => dispatch(itemRemoved(product.id))}>Remove {product.name}</button>
              </li>
            ))}
          </ul>
          <button type="button" onClick={() => dispatch(cartCleared())}>Clear cart</button>
        </>
      )}
    </section>
  );
}
```

`return;` without a value inside an Immer reducer means "no change". Returning `initialState` replaces the whole state,
which is allowed because the draft wasn't changed in the same reducer.
:::

```slide
type: lab
label: Task
title: "Task 03: a thunk and a saga"
goal: Async logic two ways.
tasks:
  - "Open `code/tasks/03-async/`"
  - "fetchProducts with createAsyncThunk and a condition"
  - "extraReducers: pending, fulfilled, rejected"
  - "ProductList: load on mount; loading, error with Try again, list"
  - "runSearch: delay(300), call, put; watchSearch with takeLatest"
starter: code/tasks/03-async/
done:
  - "npm run task tasks/03-async: type check, then 8 tests pass"
notes: |
  The tests count requests to the pretend server, so the condition and takeLatest are both checked. Two tests step
  through the saga's effects. Solution in code/solutions/03-async/.
```

::: task Task 03: A thunk and a saga
In `code/tasks/03-async/`, write `fetchProducts` with `createAsyncThunk` (and a `condition` that skips the request
while loading or after success) and the slice's `extraReducers`; `ProductList`, which loads the products on mount and
shows a loading message, an error with Try again, or the list; and the search sagas: `runSearch` (stop for an empty
query, `delay(300)`, `call(searchProducts, query)`, `put` the result or the error) and `watchSearch` (`takeLatest`).
:::

::: solution
```ts
// productsSlice.ts
export const fetchProducts = createAsyncThunk<Product[], void, { state: { products: ProductsState } }>(
  "products/fetch",
  async () => getProducts(),
  {
    condition: (_, { getState }) => {
      const { status } = getState().products;
      return status !== "loading" && status !== "succeeded";
    },
  },
);
// extraReducers: pending → "loading", error null; fulfilled → "succeeded", items; rejected → "failed", error message

// sagas.ts
export function* runSearch(action: PayloadAction<string>): SagaIterator {
  const query = action.payload;
  if (!query.trim()) return;
  yield delay(300);
  try {
    const results: Product[] = yield call(searchProducts, query);
    yield put(searchSucceeded(results));
  } catch (error) {
    yield put(searchFailed((error as Error).message));
  }
}

export function* watchSearch(): SagaIterator {
  yield takeLatest(searchChanged.type, runSearch);
}
```

```tsx
// ProductList.tsx
export function ProductList() {
  const dispatch = useAppDispatch();
  const { items, status, error } = useAppSelector((state) => state.products);
  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (status === "loading") return <p role="status">Loading products…</p>;
  if (status === "failed") {
    return (
      <>
        <p role="alert">Couldn't load products: {error}</p>
        <button type="button" onClick={() => dispatch(fetchProducts())}>Try again</button>
      </>
    );
  }
  return <ul aria-label="Products">{items.map((p) => <li key={p.id}>{p.name} · {formatEGP(p.price)}</li>)}</ul>;
}
```

In development, `StrictMode` runs the effect twice; the thunk's `condition` is what stops the second request.
`call(searchProducts, query)` instead of `searchProducts(query)` is what makes the step-by-step test possible.
:::

## Homework Four

Homework four adds **product reviews with RTK Query**, in `code/assignments/homework-four/`: finish `getReviews` (with
`providesTags`) and `addReview` (with `invalidatesTags`) in `shopApi.ts`, then write `ProductReviews` (loading, error,
"No reviews yet.", an average and a list), `ReviewForm` (posts a review and clears the fields) and `ReviewsPage` (a
product picker from `useGetProductsQuery`). Six tests check it (`npm run task assignments/homework-four`), including
that a posted review appears without any manual refetch and that two components share one request.

Rubric (10 points): all tests pass (6); server data read from the queries, never copied into `useState` or a slice
(2); errors handled in every `queryFn`, and tags used instead of manual refetching (2).

::: mistakes
- Mutating state in a hand-written reducer (`push`, `sort`, assigning properties): no re-render, broken DevTools.
- Side effects, randomness or `Date.now()` inside reducers.
- Forgetting the `default: return state` case, or returning a new object for unknown actions.
- Storing derived data (totals, counts, filtered lists) in the state instead of computing it in selectors.
- Selecting the whole state, or returning a new array or object from `useSelector` on every call.
- Putting every piece of state in Redux, including form fields and open/closed toggles.
- Using the untyped `useSelector`/`useDispatch` in TypeScript instead of typed hooks.
- Non-serializable values (functions, Dates, class instances, promises) in actions or state.
- In an Immer reducer, both changing the draft and returning a new value.
- Fetching in a component and copying the result into Redux "to cache it", instead of using RTK Query.
- Forgetting the `condition` (or a status check) so StrictMode and repeated mounts send duplicate requests.
- Calling the API directly in a saga (`searchProducts(q)`) instead of `yield call(searchProducts, q)`.
- Forgetting to add RTK Query's `middleware` to the store: queries never run or never refetch.
- One store shared between tests: state leaks from one test to the next (use `makeStore()`).
:::

::: discussion
1. List ShopLite's state and give each piece a home: component, URL, Redux slice or RTK Query.
2. Redux, Context or Zustand: which would you choose for ShopLite's cart, and why?
3. When is a saga clearer than a thunk? Give a ShopLite flow that would justify one.
4. RTK Query keeps products in its cache. What happens to the cart if a product's price changes on the server?
5. The Redux DevTools record every action. What does that make possible, and what must never go into an action?
6. Your team inherits a 2018 Redux app with `connect`, `createStore` and constants files. How would you modernise it
   without a rewrite?
:::

::: quiz
1. Name four kinds of state, and where each naturally lives.
2. What problem does a store solve that lifting state up doesn't?
3. Describe Redux's one-way data flow in three steps.
4. What is an action, and what property must it have?
5. What makes a reducer pure? Give three rules.
6. Why must reducers not mutate the state?
7. What does a reducer return for an action it doesn't handle?
8. What does `combineReducers` do?
9. Name the store's three methods.
10. What is a selector, and why keep derived values out of the state?
11. What is middleware, and what is it used for?
12. What do `Provider`, `useSelector` and `useDispatch` each do?
13. When does a component using `useSelector` re-render?
14. Why is `useSelector((s) => s.cart.items.map(...))` a problem, and how do you fix it?
15. What is a thunk, and what arguments does it receive?
16. What is a saga, and what do `takeLatest`, `call` and `put` do?
17. Why can a saga be tested without a server?
18. What does `createSlice` generate, and how can its reducers "mutate" safely?
19. What does `configureStore` add compared with `createStore`?
20. What does `createAsyncThunk` dispatch, and where does the slice handle it?
21. In RTK Query, what is the difference between `isLoading` and `isFetching`?
22. How do tags make a list refresh after a mutation?
:::

::: answers
1. Any four: local UI state (`useState`), shared state (a common parent), URL state (the URL), global client state (a store or context), server state (a cache such as RTK Query), form state (component state or a form library).
2. Distant components can read and update shared state without it being passed through every component in between, and the update rules live in one place.
3. The UI dispatches an action; the reducer computes the new state from the old state and the action; the store notifies subscribers and the UI reads the new state.
4. A plain object describing what happened; it must have a `type` string.
5. Same input gives the same output; no side effects; never mutate the state or the action (return new objects); return the same state for unknown actions.
6. Redux and react-redux detect changes by reference (`===`); a mutated object looks unchanged, so the UI doesn't update and the history is wrong.
7. The same state object it received.
8. It builds one root reducer from slice reducers, each managing one key of the state.
9. `getState`, `dispatch` and `subscribe`.
10. A function that reads or computes a value from the state; derived values computed in selectors can never get out of sync.
11. Functions between `dispatch` and the reducer that can log, change, delay or stop actions or dispatch others; used for side effects such as async requests and logging.
12. `Provider` makes the store available to the tree; `useSelector` reads a value and subscribes to it; `useDispatch` returns `dispatch`.
13. When the value its selector returns is different (`!==`) from the previous one after an action.
14. It returns a new array every time, so the component re-renders after every action; use a memoized selector (`createSelector`) or select raw data.
15. A function dispatched instead of an action; the thunk middleware calls it with `dispatch` and `getState`.
16. A generator function that reacts to actions by yielding effects; `takeLatest` runs a worker for each action and cancels the previous one, `call` calls a function (waiting for promises), `put` dispatches an action.
17. Its effects are plain objects; a test can step through `next()` and compare each yielded effect without running anything.
18. Action creators and action types from the reducer names, plus the slice reducer; Immer gives the reducers a draft and produces a new immutable state from the changes.
19. Automatic `combineReducers`, the thunk middleware, the Redux DevTools, and development checks for mutation and non-serializable values.
20. `pending`, then `fulfilled` or `rejected` actions; the slice handles them in `extraReducers` with `builder.addCase`.
21. `isLoading` is true only during the first load with no data yet; `isFetching` is true during any request, including refetches.
22. Queries provide tags, a mutation invalidates tags, and every query that provided an invalidated tag refetches automatically.
:::

```slide
type: quiz
question: "A reducer does state.items.push(item); return state;. What happens?"
options:
  - "It works normally"
  - "The UI doesn't update: same reference"
  - "Redux throws in production"
  - "The item is added twice"
answer: 1
explain: "react-redux compares references. configureStore's dev check would throw, which is why it exists."
```

```slide
type: quiz
question: "Which useSelector call re-renders after every action?"
options:
  - "useSelector(selectCount)"
  - "useSelector((s) => s.cart.items)"
  - "useSelector((s) => s.cart.items.filter((i) => i.qty > 1))"
  - "useSelector(selectLines) made with createSelector"
answer: 2
explain: "filter returns a new array on every call, so the result is never === the previous one."
```

```slide
type: quiz
question: "The user types \"lamp\" quickly. Which saga effect sends only the last search?"
options:
  - "takeEvery"
  - "takeLatest"
  - "put"
  - "select"
answer: 1
explain: "takeLatest cancels the previous worker (still in delay) when a new searchChanged arrives."
```

```slide
type: quiz
question: "After addReview, how does the reviews list refresh in RTK Query?"
options:
  - "Call refetch() by hand"
  - "Dispatch the review into a slice"
  - "The mutation invalidates a tag the query provides"
  - "It doesn't until the page reloads"
answer: 2
explain: "invalidatesTags matches providesTags, and every matching query refetches automatically."
```

```slide
type: recap
items:
  - "Give each kind of state its home; a store for shared client state"
  - "Actions describe events; pure reducers return new state"
  - "Store: getState, dispatch, subscribe; selectors; middleware"
  - "Provider, useSelector (small, stable values), useDispatch"
  - "Thunks for most async; sagas for complex flows"
  - "Redux Toolkit: createSlice, configureStore, createSelector, RTK Query"
notes: |
  Next session: testing. We test reducers, components and whole flows, in Jest and in Vitest, with React Testing
  Library.
```
