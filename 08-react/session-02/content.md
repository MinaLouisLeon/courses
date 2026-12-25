---
track: React Track
course: React
courseShort: RE
courseNo: "08"
session: 2
title: Lists, Forms, Refs and Portals
subtitle: Conditional rendering, keys, controlled forms, refs, higher-order components and portals
glyph: "R"
version: "1.0"
objectives:
  - Show, hide and switch UI with if, the ternary, &&, null and lookup objects, and avoid the 0 gotcha
  - Render lists from arrays with map, and choose keys that keep each item's identity
  - Build controlled and uncontrolled forms with validation, and use React 19 form actions
  - Use refs for DOM nodes and for values, pass a ref as a prop, and expose an API with useImperativeHandle
  - Write and compose higher-order components, and know when a hook is the better tool
  - Render modals and toasts with portals, with correct focus and keyboard handling
prerequisites:
  - "Session 1: JSX, components, props, state, lifecycle"
  - "Course 02: HTML forms and accessibility"
materials:
  - "`slides.pptx`: presentation deck"
  - "`code/`: one Vite + React project in JavaScript (`.jsx`). `npm run dev` opens the examples gallery; `npm run task <folder>` runs a task's tests"
  - "`code/examples/`: conditional rendering, lists and keys, forms, refs, higher-order components, portals"
  - "`code/tasks/` and `code/solutions/`: conditional lists; a delivery form; refs, a HOC and a modal"
  - "`code/assignments/homework-two/`: a product browser with filters and a quick-view dialog"
outline:
  - Conditional Rendering
  - Lists and Keys
  - Forms and Controlled Components
  - Refs
  - Higher-Order Components
  - Portals
flow:
  - "Conditional rendering and lists with keys; task 01"
  - "Controlled and uncontrolled forms, form actions; task 02"
  - "Refs, higher-order components and portals; task 03"
  - "Quiz and homework two"
titleNotes: |
  Session 1 gave us components, props and state. Real pages need more: parts that appear and disappear, lists of
  products, forms that check what the customer typed, focus that moves to the right place, and dialogs that sit on top
  of everything. That's this session.
agendaNotes: |
  Six outline topics, three tasks and a homework, each checked by tests. Still JavaScript; TypeScript starts next
  session.
---

# Lists, Forms, Refs and Portals

This session covers the everyday tools for building real pages with React: showing UI conditionally, rendering lists
with the right **keys**, **forms** where React owns the values, **refs** for the times you need the DOM node itself,
**higher-order components** for sharing behaviour between components, and **portals** for modals and toasts that must
escape their parent's layout.

::: ar
هذه السيشن عن الأدوات اليومية لبناء صفحات حقيقية: العرض المشروط، والقوائم مع الـ keys الصحيحة، والنماذج التي يملك React قيمها، والـ refs عندما نحتاج عنصر الـ DOM نفسه، والـ higher-order components لمشاركة السلوك، والـ portals للنوافذ المنبثقة والإشعارات.
:::

```slide
type: section
title: Conditional Rendering
subtitle: if, the ternary, &&, null and lookup objects
```

## Conditional Rendering

JSX is JavaScript, so conditions use ordinary JavaScript. Choose the form that keeps the component easiest to read:

| Need | Use | Example |
|---|---|---|
| Completely different output | `if` and an early `return` | `if (count === 0) return <p>Your cart is empty.</p>;` |
| One of two things inline | The ternary `? :` | `{count === 1 ? "item" : "items"}` |
| Something or nothing | `&&` | `{product.was !== null && <del>…</del>}` |
| Nothing at all | Return `null` | `if (!isAdmin) return null;` |
| One of several states | A lookup object | `STATUS[status]` |

```jsx
function CartMessage({ count }) {
  if (count === 0) return <p>Your cart is empty.</p>;
  return <p>You have {count} {count === 1 ? "item" : "items"} in your cart.</p>;
}

const STATUS = {
  idle: <p>Choose a delivery slot.</p>,
  loading: <p role="status">Checking availability…</p>,
  ok: <p>Tomorrow, 10:00–14:00 is free.</p>,
  error: <p className="error">We couldn't check right now.</p>,
};
return STATUS[status];
```

Things to watch:

- **The `0` gotcha.** `{count && <strong>{count} reviews</strong>}` renders `0` when `count` is 0, because `0` is
  falsy but React renders numbers. Compare explicitly: `{count > 0 && …}`. Empty strings are safe (they render
  nothing), but `NaN` renders too.
- **Returning `null`** hides the output, but the component still runs, so its hooks and effects still happen.
- **Hiding versus removing.** A condition that removes a component **unmounts** it, so its state is lost. If the
  state must survive, keep it mounted and hide it with CSS or the `hidden` attribute (or React 19.2's `<Activity
  mode="hidden">`).
- **Nested ternaries** become hard to read quickly; move the logic above the `return`, into a variable or a small
  component.

::: ar
الـ JSX هو JavaScript، فنستخدم الشروط العادية: if مع return مبكر لمخرجات مختلفة تماماً، والـ ternary لاختيار بين شيئين، و && لإظهار شيء أو لا شيء، و null لعدم عرض أي شيء، وكائن lookup لحالات متعددة.
احذر: {count && …} يعرض 0 عندما تكون القيمة صفراً، فاكتب count > 0. والـ component الذي يُرجع null ما زال يعمل. والشرط الذي يزيل component يحذف الـ state الخاص به، فإن أردت إبقاءه نخفيه فقط.
:::

```slide
type: code
title: Conditional rendering
lang: jsx
file: examples/01-conditional/ConditionalDemo.jsx
steps:
  - caption: "**if** and an early **return**; the **ternary** inline."
    code: |
      function CartMessage({ count }) {
        if (count === 0) return <p>Your cart is empty.</p>;
        return <p>You have {count} {count === 1 ? "item" : "items"} in your cart.</p>;
      }
  - caption: "**&&** for something or nothing, and the **0 gotcha**."
    code: |
      {product.was !== null && <del>{formatEGP(product.was)}</del>}

      {count && <strong>{count} reviews</strong>}      // renders "0"
      {count > 0 && <strong>{count} reviews</strong>}  // renders nothing
  - caption: "A **lookup object** instead of a chain of ifs; **null** for nothing."
    code: |
      const STATUS = {
        idle: <p>Choose a delivery slot.</p>,
        loading: <p role="status">Checking availability…</p>,
        error: <p className="error">We couldn't check right now.</p>,
      };
      return STATUS[status];

      if (!isAdmin) return null;
notes: |
  Tab 1 of the gallery shows the 0 gotcha live: "Wrong: 0" is on the page.
```

```slide
type: section
title: Lists and Keys
subtitle: map() data to elements, and keep each item's identity
```

## Lists and Keys

### Rendering lists

Lists come from arrays: `map()` each item to an element. Combine it with `filter()`, `toSorted()` and friends; the
result is **derived** on every render, never stored separately.

```jsx
const visible = PRODUCTS.filter((p) => p.price <= max);

return visible.length === 0 ? (
  <p>Nothing that cheap.</p>
) : (
  <ul>
    {visible.map((p) => <li key={p.id}>{p.name} · {formatEGP(p.price)}</li>)}
  </ul>
);
```

### Keys

Every element in a list needs a **`key`**: a string or number that identifies the item **among its siblings**. When
the list changes, React matches old and new elements by key, so it can keep, move, add or remove exactly the right
DOM nodes and component instances, each **with its state**.

- **Use a stable id from the data**: `key={product.id}`. Database ids, slugs and SKUs are ideal.
- **Don't use the array index** when the list can be reordered, filtered or have items inserted. With index keys,
  React thinks "the first item" is still the first item, so state (a typed note, a checkbox, an input's focus) stays
  in the first row while the data moves. The gallery's tab 2 shows exactly this. Index keys are acceptable only for
  static lists that never change order.
- **Don't generate keys while rendering** (`key={Math.random()}` or `crypto.randomUUID()`): a new key every render
  means React throws away and recreates every item each time.
- Keys must be unique **among siblings**, not globally, and they aren't passed to the component as a prop (pass the id
  separately if the component needs it).
- When each item renders several elements, use a **keyed `Fragment`**: `<Fragment key={name}><dt/><dd/></Fragment>`
  (the short `<>` syntax can't take a key).

React warns in the console when keys are missing ("Each child in a list should have a unique key prop"). Task 01's
tests check that no warning appears.

### Keys outside lists

A key also works on a single element: when it changes, React treats it as a **different** component, unmounts the old
one and mounts a new one with fresh state. `<ReviewForm key={productId} />` resets the form whenever the product
changes, without any reset code.

::: ar
القوائم تأتي من المصفوفات: نحوّل كل عنصر بـ map() إلى عنصر JSX، والنتيجة مشتقة في كل render ولا تُخزّن.
كل عنصر في القائمة يحتاج key يميّزه بين إخوته، ليطابق React العناصر القديمة بالجديدة ويحتفظ بالـ state الصحيح. نستخدم id ثابتاً من البيانات، ولا نستخدم الـ index إذا كانت القائمة تُرتّب أو تُفلتر، ولا نولّد key عشوائياً أثناء الرسم. للعناصر المتعددة لكل عنصر نستخدم Fragment مع key.
وتغيير الـ key لعنصر واحد يجعل React يعتبره component جديداً فيتصفّر الـ state، وهي طريقة سهلة لإعادة الضبط.
:::

```slide
type: code
title: Lists and keys
lang: jsx
file: examples/02-lists-keys/Lists.jsx
steps:
  - caption: "**filter** then **map**, with a **key** from the data."
    code: |
      const visible = PRODUCTS.filter((p) => p.price <= max);

      <ul>
        {visible.map((p) => <li key={p.id}>{p.name} · {formatEGP(p.price)}</li>)}
      </ul>
  - caption: "**Index keys** move state to the wrong item when the order changes."
    code: |
      {items.map((p, i) => <NoteRow key={i} product={p} />)}     // ✗ the note stays in row 1
      {items.map((p) => <NoteRow key={p.id} product={p} />)}     // ✓ the note follows its product
  - caption: "A **keyed Fragment** for several elements per item."
    code: |
      <dl>
        {specs.map(([name, value]) => (
          <Fragment key={name}>
            <dt>{name}</dt>
            <dd>{value}</dd>
          </Fragment>
        ))}
      </dl>
  - caption: "A **key** on one element **resets** its state when it changes."
    code: |
      <Counter key={productId} />
notes: |
  In tab 2, type a note in the first row of both lists, then press Reverse. Ask the group to explain the difference
  before showing the next step.
```

```slide
type: compare
title: Which key?
left:
  label: "key={index}"
  color: danger
  title: Position, not identity
  items:
    - "State stays at the position"
    - "Breaks on sort, filter, insert"
    - "OK only for static lists"
right:
  label: "key={product.id}"
  color: teal
  title: A stable id
  items:
    - "State follows the item"
    - "React moves DOM nodes, not data"
    - "Unique among siblings"
notes: |
  Never Math.random() or randomUUID() in render: every item is recreated on every render.
```

```slide
type: lab
label: Task
title: "Task 01: conditional rendering, lists and keys"
goal: StockNote, ProductList and ProductGroups.
tasks:
  - "Open `code/tasks/01-conditional-lists/lists.jsx`"
  - "StockNote: nothing, Hurry only N left, or Sold out"
  - "ProductList: an empty message (with a default) or a keyed list"
  - "ProductGroups: dt and dds per category, keyed Fragments"
starter: code/tasks/01-conditional-lists/
done:
  - "npm run task tasks/01-conditional-lists: 7 tests pass"
notes: |
  One test reverses the list and checks the lamp keeps the same <li> DOM node: only key={p.id} passes. Another spies
  on console.error for key warnings. Solution in code/solutions/01-conditional-lists/.
```

::: task Task 01: Conditional rendering, lists and keys
In `code/tasks/01-conditional-lists/lists.jsx`, write `StockNote` (nothing above 10 in stock, "Hurry, only N left" from
1 to 10, "Sold out" at 0), `ProductList` (an empty message, "No products match." by default, or a list keyed by
product id with the name, price and a `StockNote`) and `ProductGroups` (a `<dl>` with a `<dt>` per category followed by
a `<dd>` per product, using keyed Fragments).
:::

::: solution
```jsx
export function StockNote({ stock }) {
  if (stock > 10) return null;
  if (stock === 0) return <p className="note note--out">Sold out</p>;
  return <p className="note">Hurry, only {stock} left</p>;
}

export function ProductList({ products, emptyText = "No products match." }) {
  if (products.length === 0) return <p>{emptyText}</p>;
  return (
    <ul aria-label="Products">
      {products.map((p) => (
        <li key={p.id}>
          <strong>{p.name}</strong> {formatEGP(p.price)}
          <StockNote stock={p.stock} />
        </li>
      ))}
    </ul>
  );
}

export function ProductGroups({ products }) {
  const groups = Object.groupBy(products, (p) => p.category);
  return (
    <dl aria-label="By category">
      {Object.entries(groups).map(([category, items]) => (
        <Fragment key={category}>
          <dt>{category}</dt>
          {items.map((p) => <dd key={p.id}>{p.name}</dd>)}
        </Fragment>
      ))}
    </dl>
  );
}
```

`Object.groupBy` (Course 05) keeps the categories in the order they first appear. The inner `<dd>`s need their own
keys: keys are per list of siblings.
:::

```slide
type: section
title: Forms and Controlled Components
subtitle: React owns the values; validation; form actions
```

## Forms and Controlled Components

### Controlled inputs

In a **controlled** input, React state is the single source of truth: the input shows `value={state}`, and every
keystroke calls `onChange`, which updates the state.

```jsx
const [values, setValues] = useState({ name: "", phone: "", city: "", gift: false });

function handleChange(e) {
  const { name, type, value, checked } = e.target;
  setValues({ ...values, [name]: type === "checkbox" ? checked : value });  // one handler for every field
}

<input id="name" name="name" value={values.name} onChange={handleChange} />
<select name="city" value={values.city} onChange={handleChange}>…</select>
<textarea name="address" value={values.address} onChange={handleChange} />
<input type="checkbox" name="gift" checked={values.gift} onChange={handleChange} />
```

Because the value lives in state, you can validate as the user types, format input, disable the submit button, or
show a live summary. In React, `<textarea>` and `<select>` use `value` (not children or `selected`), and checkboxes and
radios use `checked`. A `value` without an `onChange` makes a read-only field, and React warns.

### Validation

Keep validation **pure**: a function from values to error messages, called on every render. Show an error only once
the user has had a chance to fill the field: after it loses focus (**touched**) or after a submit attempt.

```jsx
export function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Enter your name";
  if (!/^01[0125]\d{8}$/.test(values.phone.replace(/\s/g, ""))) errors.phone = "Enter an Egyptian mobile number";
  if (!values.city) errors.city = "Choose a city";
  return errors;
}

const errors = validate(values);                          // derived, never stored
const show = (field) => touched[field] && errors[field];

<input … onBlur={(e) => setTouched({ ...touched, [e.target.name]: true })}
  aria-invalid={show("phone") ? true : undefined} aria-describedby={show("phone") ? "phone-error" : undefined} />
{show("phone") && <p id="phone-error">{errors.phone}</p>}
```

`aria-invalid` and `aria-describedby` make the error known to screen readers (Course 02). On submit, call
`e.preventDefault()` (no page reload), mark every field as touched, and stop if there are errors. Client-side
validation is for the user's convenience; the server must validate again.

### Uncontrolled inputs

In an **uncontrolled** input, the DOM keeps the value. You give an initial `defaultValue` (or `defaultChecked`) and
read the values when you need them, usually with `FormData` at submit time:

```jsx
function handleSubmit(e) {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.currentTarget)); // { email: "…", weekly: "on" }
}

<input name="email" type="email" defaultValue="" required />
```

Uncontrolled forms are simpler and fine when nothing needs to react to each keystroke. File inputs are always
uncontrolled. Form libraries such as **React Hook Form** build on uncontrolled inputs for performance; **Zod** or
**Valibot** schemas often do the validation.

### Form actions (React 19)

React 19 lets `<form action={fn}>` take a **function**. React calls it with the `FormData` on submit (no
`preventDefault` needed), tracks whether it's pending, and resets uncontrolled fields after it succeeds.

```jsx
async function subscribe(previousState, formData) {
  const email = String(formData.get("email") ?? "");
  if (!email.includes("@")) return { ok: false, message: "That doesn't look like an email address." };
  await api.subscribe(email);
  return { ok: true, message: `Subscribed ${email}.` };
}

function SubmitButton() {
  const { pending } = useFormStatus();          // from "react-dom"; only works inside the <form>
  return <button disabled={pending}>{pending ? "Subscribing…" : "Subscribe"}</button>;
}

export function ActionForm() {
  const [state, formAction, isPending] = useActionState(subscribe, null);   // from "react"
  return (
    <form action={formAction}>
      <input name="email" />
      <SubmitButton />
      {state && <p role={state.ok ? "status" : "alert"}>{state.message}</p>}
    </form>
  );
}
```

`useActionState(action, initialState)` returns the latest result, a wrapped action and a pending flag. Form actions
shine with server functions in frameworks such as Next.js (Session 11); `useOptimistic` (Session 6) shows a result
before the server confirms it.

::: ar
في الـ input الـ controlled يكون الـ state هو المصدر الوحيد: الحقل يعرض value={state} وكل ضغطة تستدعي onChange فيتحدث الـ state. معالج واحد لكل الحقول باستخدام name، والـ checkbox يستخدم checked، والـ textarea والـ select يستخدمان value.
التحقق دالة نقية من القيم إلى رسائل الخطأ تُستدعى في كل render، ونعرض الخطأ بعد مغادرة الحقل أو بعد محاولة الإرسال، مع aria-invalid و aria-describedby. السيرفر يتحقق مرة أخرى دائماً.
في الـ uncontrolled يحتفظ الـ DOM بالقيمة ونقرأها عند الإرسال بـ FormData. وفي React 19 يمكن أن يأخذ <form action> دالة، و useActionState يعطي النتيجة وحالة الانتظار، و useFormStatus يعمل داخل الـ form فقط.
:::

```slide
type: code
title: Controlled forms
lang: jsx
file: examples/03-forms/Forms.jsx
steps:
  - caption: "**value** + **onChange**: state is the source of truth."
    code: |
      const [values, setValues] = useState({ name: "", city: "", gift: false });

      function handleChange(e) {
        const { name, type, value, checked } = e.target;
        setValues({ ...values, [name]: type === "checkbox" ? checked : value });
      }

      <input name="name" value={values.name} onChange={handleChange} />
      <input type="checkbox" name="gift" checked={values.gift} onChange={handleChange} />
  - caption: "**Validate** with a pure function; show errors once **touched**."
    code: |
      const errors = validate(values);
      const show = (field) => touched[field] && errors[field];

      <input name="phone" onBlur={markTouched} aria-invalid={show("phone") ? true : undefined}
        aria-describedby={show("phone") ? "phone-error" : undefined} />
      {show("phone") && <p id="phone-error">{errors.phone}</p>}
  - caption: "**Submit**: no reload, touch everything, stop on errors."
    code: |
      function handleSubmit(e) {
        e.preventDefault();
        setTouched({ name: true, phone: true, city: true });
        if (Object.keys(errors).length > 0) return;
        onSubmit(values);
      }
notes: |
  Tab 3 prints the live values under the controlled form: every keystroke is in state.
```

```slide
type: code
title: Uncontrolled forms and form actions
lang: jsx
file: examples/03-forms/Forms.jsx
steps:
  - caption: "**Uncontrolled**: defaultValue, then **FormData** on submit."
    code: |
      function handleSubmit(e) {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(e.currentTarget));
      }

      <input name="email" type="email" defaultValue="" required />
  - caption: "**Form actions**: React calls the function with the FormData."
    code: |
      async function subscribe(previousState, formData) {
        const email = String(formData.get("email") ?? "");
        if (!email.includes("@")) return { ok: false, message: "That doesn't look like an email address." };
        return { ok: true, message: `Subscribed ${email}.` };
      }
  - caption: "**useActionState** for the result; **useFormStatus** inside the form."
    code: |
      const [state, formAction, isPending] = useActionState(subscribe, null);

      <form action={formAction}>
        <input name="email" />
        <SubmitButton />   {/* const { pending } = useFormStatus(); */}
      </form>
notes: |
  useFormStatus reads the status of the parent <form>, so it must be in a child component, not in the component that
  renders the form.
```

```slide
type: compare
title: Controlled or uncontrolled?
left:
  label: "value + onChange"
  color: accent
  title: Controlled
  items:
    - "React state is the source of truth"
    - "Live validation, formatting, summaries"
    - "A re-render per keystroke"
right:
  label: "defaultValue + FormData"
  color: teal
  title: Uncontrolled
  items:
    - "The DOM keeps the value"
    - "Read everything at submit time"
    - "Simpler; file inputs always"
notes: |
  Both are correct React. Pick controlled when the UI must react while the user types.
```

```slide
type: lab
label: Task
title: "Task 02: a controlled delivery form"
goal: Validation that helps instead of nagging.
tasks:
  - "Open `code/tasks/02-forms/DeliveryForm.jsx`"
  - "validate: name, Egyptian mobile, city, full address"
  - "Every field controlled; one change handler"
  - "Errors after blur or submit, with aria-invalid and aria-describedby"
  - "Submit cleaned values; thank the customer"
starter: code/tasks/02-forms/
done:
  - "npm run task tasks/02-forms: 6 tests pass"
notes: |
  The phone rule accepts spaces (010 1234 5678) and sends the digits only. Solution in code/solutions/02-forms/.
```

::: task Task 02: A controlled form with validation
In `code/tasks/02-forms/DeliveryForm.jsx`, write `validate` (error messages for the name, an Egyptian mobile number,
the city and an address of at least 10 characters) and `DeliveryForm`: every field controlled, an error shown only
after the field was left or a submit was tried (linked with `aria-invalid` and `aria-describedby`), and on a valid
submit `onSubmit` with trimmed values and the phone without spaces, followed by a thank-you message.
:::

::: solution
```jsx
export function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Enter your name";
  if (!/^01[0125]\d{8}$/.test(values.phone.replace(/\s/g, ""))) errors.phone = "Enter an Egyptian mobile number, like 010 1234 5678";
  if (!values.city) errors.city = "Choose a city";
  if (values.address.trim().length < 10) errors.address = "Enter your full address";
  return errors;
}

export function DeliveryForm({ onSubmit }) {
  const [values, setValues] = useState({ name: "", phone: "", city: "", address: "", leaveAtDoor: false });
  const [touched, setTouched] = useState({});
  const [saved, setSaved] = useState(null);
  const errors = validate(values);

  function handleChange(e) {
    const { name, type, value, checked } = e.target;
    setValues({ ...values, [name]: type === "checkbox" ? checked : value });
  }
  const handleBlur = (e) => setTouched({ ...touched, [e.target.name]: true });

  function handleSubmit(e) {
    e.preventDefault();
    setTouched({ name: true, phone: true, city: true, address: true });
    if (Object.keys(errors).length > 0) return;
    const data = { ...values, name: values.name.trim(), phone: values.phone.replace(/\s/g, ""), address: values.address.trim() };
    onSubmit(data);
    setSaved(data);
  }

  const field = (name) => {
    const showError = touched[name] && errors[name];
    return {
      id: name, name, value: values[name], onChange: handleChange, onBlur: handleBlur,
      "aria-invalid": showError ? true : undefined,
      "aria-describedby": showError ? `${name}-error` : undefined,
    };
  };
  const error = (name) => touched[name] && errors[name] && <p id={`${name}-error`}>{errors[name]}</p>;

  return (
    <form aria-label="Delivery details" noValidate onSubmit={handleSubmit}>
      <label htmlFor="name">Full name</label><input {...field("name")} />{error("name")}
      {/* phone, city (select), address (textarea) the same way */}
      <label><input type="checkbox" name="leaveAtDoor" checked={values.leaveAtDoor} onChange={handleChange} /> Leave at the door</label>
      <button type="submit">Save delivery details</button>
      {saved && <p role="status">Thanks, {saved.name}! We'll deliver to {saved.city}.</p>}
    </form>
  );
}
```

The `field()` helper returns the props every validated field shares, so the markup doesn't repeat them. Errors are
computed from `values` on every render; only `touched` decides whether they're shown.
:::

```slide
type: section
title: Refs
subtitle: The DOM node itself, and values that don't re-render
```

## Refs

React manages the DOM for you, but sometimes you need the actual node: to **focus** an input, **scroll** an element
into view, measure its size, play a video, or hand it to a non-React library. And sometimes you need to remember a
value between renders **without** re-rendering when it changes (a timer id, the previous value). That's what a **ref**
is: an object `{ current: … }` that keeps its identity for the life of the component.

### DOM refs

```jsx
const inputRef = useRef(null);

<input ref={inputRef} aria-label="Search products" />
<button onClick={() => inputRef.current.focus()}>Focus search</button>
```

React sets `inputRef.current` to the DOM node after it's mounted, and back to `null` when it's removed. Read and use
refs in **event handlers and effects**, not while rendering (during render, the node may not exist yet).

For a **list of nodes**, pass a function instead: a **callback ref** is called with the node when it mounts, and in
React 19 it can **return a cleanup function**, called when the node is removed:

```jsx
const nodes = useRef(new Map());

<li key={p.id} ref={(node) => {
  nodes.current.set(p.id, node);
  return () => nodes.current.delete(p.id);
}}>…</li>

nodes.current.get("lamp").scrollIntoView({ behavior: "smooth" });
```

### Value refs

```jsx
const timer = useRef(null);
const start = () => { timer.current = setInterval(tick, 100); };
const stop = () => { clearInterval(timer.current); timer.current = null; };
```

Changing `timer.current` doesn't re-render. **State is for what's shown; refs are for what isn't.** If the screen
depends on the value, it must be state.

### Passing a ref to your own component

In React 19, **`ref` is an ordinary prop** for function components. A component forwards it to the element inside:

```jsx
export function FancyInput({ ref, ...props }) {
  return <input ref={ref} className="fancy" {...props} />;
}

const fancy = useRef(null);
<FancyInput ref={fancy} />   // fancy.current is the <input>
```

To expose a small, deliberate API instead of the whole DOM node, use **`useImperativeHandle`**:

```jsx
export function CouponInput({ ref }) {
  const input = useRef(null);
  useImperativeHandle(ref, () => ({
    focus: () => input.current.focus(),
    clear: () => { input.current.value = ""; },
  }), []);
  return <input ref={input} aria-label="Coupon code" />;
}
```

Class components create refs with `createRef()` in a field: `input = createRef();` then `ref={this.input}`.

Use refs sparingly: if something can be done with props and state (showing, hiding, changing text), do it that way.
Refs are the escape hatch for things React doesn't model, such as focus and scroll.

::: deprecated `forwardRef` and string refs → `ref` as a prop and `useRef`
#### What it is
Before React 19, a function component couldn't receive `ref` as a prop; it had to be wrapped in **`forwardRef`**:

```jsx
const FancyInput = forwardRef(function FancyInput(props, ref) {
  return <input ref={ref} {...props} />;
});
```

Even older class code used **string refs**: `<input ref="search" />` read as `this.refs.search`.

#### Why it's deprecated
`forwardRef` was an extra wrapper for something that should just be a prop, and it made typing and composing
components awkward. String refs were removed in React 19: React couldn't tell which component owned them, and they
didn't work with function components.

#### What replaced it
In React 19, `ref` is a normal prop on function components (`function FancyInput({ ref, ...props })`). `forwardRef`
still works, and the React docs say it will be deprecated in a future release. String refs are replaced by `useRef`
(function components) and `createRef` or callback refs (classes).

#### When you'll still see it
`forwardRef` is everywhere in component libraries and in code written for React 16 to 18. String refs appear only in
very old class components.
:::

::: ar
الـ ref كائن { current } يبقى ثابتاً طوال حياة الـ component. نستخدمه للوصول إلى عنصر الـ DOM نفسه (التركيز، التمرير، القياس) أو لحفظ قيمة بين مرات الرسم دون إعادة الرسم عند تغييرها مثل رقم المؤقت.
نقرأ الـ refs في معالجات الأحداث والـ effects فقط. للقوائم نستخدم callback ref، وفي React 19 يمكنه إرجاع دالة تنظيف. الـ state لما يظهر على الشاشة، والـ ref لما لا يظهر.
في React 19 أصبح ref خاصية عادية للـ function components، و useImperativeHandle يكشف API صغيراً بدل العنصر كله. forwardRef و string refs قديمة.
:::

```slide
type: code
title: Refs
lang: jsx
file: examples/04-refs/Refs.jsx
steps:
  - caption: "A **DOM ref**: use it in event handlers and effects."
    code: |
      const inputRef = useRef(null);

      <input ref={inputRef} aria-label="Search products" />
      <button onClick={() => inputRef.current.focus()}>Focus search</button>
  - caption: "**Callback refs** for lists, with a **cleanup** (React 19)."
    code: |
      <li key={p.id} ref={(node) => {
        nodes.current.set(p.id, node);
        return () => nodes.current.delete(p.id);
      }}>{p.name}</li>
  - caption: "A **value ref**: remembered, but changing it doesn't re-render."
    code: |
      const timer = useRef(null);
      const start = () => { timer.current = setInterval(tick, 100); };
      const stop = () => { clearInterval(timer.current); timer.current = null; };
  - caption: "**ref as a prop**, and **useImperativeHandle** for a small API."
    code: |
      export function FancyInput({ ref, ...props }) {
        return <input ref={ref} {...props} />;
      }

      useImperativeHandle(ref, () => ({
        focus: () => input.current.focus(),
        clear: () => { input.current.value = ""; },
      }), []);
notes: |
  Tab 4 has each one: focus, scroll to a product, a stopwatch, and a coupon field controlled from its parent.
```

```slide
type: compare
title: State or ref?
left:
  label: "useState"
  color: accent
  title: State
  items:
    - "Changing it re-renders"
    - "For what's shown on screen"
    - "A snapshot per render"
right:
  label: "useRef"
  color: teal
  title: Ref
  items:
    - "Changing it doesn't re-render"
    - "DOM nodes, timer ids, previous values"
    - "Read in handlers and effects"
notes: |
  A quick test: if changing the value should change the screen, it's state.
```

```slide
type: section
title: Higher-Order Components
subtitle: Functions that wrap a component with extra behaviour
```

## Higher-Order Components

A **higher-order component** (HOC) is a function that takes a component and returns a new component that adds
something: a loading state, an authentication check, data, logging. The name comes from higher-order functions
(Course 05), which take or return functions.

```jsx
export function withLoading(Wrapped) {
  function WithLoading({ loading, ...props }) {
    if (loading) return <p role="status">Loading…</p>;
    return <Wrapped {...props} />;               // pass every other prop through
  }
  WithLoading.displayName = `withLoading(${Wrapped.displayName || Wrapped.name || "Component"})`;
  return WithLoading;
}

const ProductTableWithLoading = withLoading(ProductTable);   // once, at the top level of a module
<ProductTableWithLoading loading={isLoading} products={products} />
```

The conventions:

- Name HOCs `withSomething`, and set a **`displayName`** so the React DevTools show `withLoading(ProductTable)`
  instead of an anonymous component.
- **Pass through the props you don't use** (`{...props}`), so the wrapped component works as before.
- **Create the wrapped component once**, outside any render. `withLoading(ProductTable)` inside a component would
  create a new component type on every render, so React would unmount and remount it each time, losing its state.
- HOCs **compose**: `withAuth(withLoading(ProductTable))`. Each layer adds one behaviour.
- Watch for **prop name clashes**: two HOCs both injecting `data` will overwrite each other.

HOCs were the main way to share logic between components until 2019, and libraries still use them: react-redux's
`connect` (Session 4), older React Router's `withRouter` (Session 3), many authentication libraries. Today most shared
logic is written as **custom hooks** (Session 6), which share behaviour without adding wrapper components. HOCs remain
useful when the shared part is about **what gets rendered** (wrapping, guarding, layout), not only about data.

::: deprecated Mixins → higher-order components → hooks
#### What it is
React's original class API, `React.createClass`, let components share behaviour through **mixins**:

```js
const Timer = createClass({
  mixins: [SetIntervalMixin],
  componentDidMount() { this.setInterval(this.tick, 1000); },
});
```

#### Why it's deprecated
Mixins injected methods and state invisibly, clashed with each other's names, and created hidden dependencies between
mixins and components. The React team called them harmful in 2016, and ES6 classes (React 15.5+) don't support them;
`createClass` moved to a separate package.

#### What replaced it
First **higher-order components** and **render props**, which make the sharing explicit through props; since React
16.8, **custom hooks** (`useInterval`, `useAuth`), which share stateful logic without wrappers at all.

#### When you'll still see it
Mixins only in very old code (`createReactClass`). HOCs are still common in libraries and older apps; new shared logic
is usually a hook.
:::

::: ar
الـ higher-order component دالة تأخذ component وتُرجع component جديداً يضيف سلوكاً مثل حالة التحميل أو فحص تسجيل الدخول. نسميه withSomething ونعطيه displayName، ونمرّر بقية الـ props كما هي، وننشئه مرة واحدة خارج أي render، ويمكن تركيب عدة HOCs.
كانت الـ HOCs الطريقة الأساسية لمشاركة المنطق حتى 2019، ومكتبات مثل connect ما زالت تستخدمها. اليوم معظم المنطق المشترك يُكتب كـ custom hooks. الـ mixins قديمة جداً.
:::

```slide
type: code
title: Higher-order components
lang: jsx
file: examples/05-hoc/hocs.jsx
steps:
  - caption: "A **HOC** takes a component and returns a new one."
    code: |
      export function withLoading(Wrapped) {
        function WithLoading({ loading, ...props }) {
          if (loading) return <p role="status">Loading…</p>;
          return <Wrapped {...props} />;
        }
        WithLoading.displayName = `withLoading(${Wrapped.displayName || Wrapped.name})`;
        return WithLoading;
      }
  - caption: "Wrap **once**, at the top level; use it like any component."
    code: |
      const ProductTableWithLoading = withLoading(ProductTable);

      <ProductTableWithLoading loading={isLoading} products={products} />
  - caption: "HOCs **compose**."
    code: |
      const ProtectedTable = withAuth(withLoading(ProductTable));

      <ProtectedTable user={user} loading={isLoading} products={products} />
notes: |
  Open the React DevTools on tab 5: displayName is what makes withAuth(withLoading(ProductTable)) readable.
```

```slide
type: cards
title: HOC rules
cards:
  - title: "withSomething"
    text: "Name it with, and set a displayName."
    icon: "A"
  - title: "Pass props through"
    text: "{...props}, so the wrapped component still works."
    icon: "→"
    color: teal
  - title: "Wrap once"
    text: "At the top level, never inside a render."
    icon: "!"
  - title: "Or a hook"
    text: "For shared data and logic, a custom hook is simpler."
    icon: "⇄"
    color: teal
notes: |
  Wrapping inside render is the classic HOC bug: the component is a new type every time, so its state resets.
```

```slide
type: section
title: Portals
subtitle: Render outside the parent's DOM, stay inside its React tree
```

## Portals

A modal, a toast or a tooltip must appear **on top of everything**, but a component deep in the tree inherits its
parents' layout: `overflow: hidden` clips it, a `z-index` stacking context traps it, and `transform` changes what
`position: fixed` means. A **portal** renders children into a **different DOM node**, usually a dedicated element at
the end of `<body>`:

```html
<div id="root"></div>
<div id="overlays"></div>
```

```jsx
import { createPortal } from "react-dom";

export function Modal({ open, title, onClose, children }) {
  if (!open) return null;
  return createPortal(
    <div className="overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="dialog" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <h2 id="modal-title">{title}</h2>
        {children}
        <button type="button" onClick={onClose}>Close</button>
      </div>
    </div>,
    document.getElementById("overlays"),
  );
}
```

The portal moves only the **DOM** output. In the **React** tree, the modal is still a child of the component that
rendered it, so:

- It receives **props, state and context** from its React parents as usual.
- **Events bubble through the React tree**, not the DOM tree: a click inside the modal reaches the `onClick` of the
  component that rendered it, even though the DOM nodes are elsewhere. The gallery's tab 6 counts those clicks.

### Accessible dialogs

A portal solves the layout problem, not the accessibility one. A modal also needs:

- `role="dialog"`, `aria-modal="true"` and a label (`aria-labelledby` pointing at its heading, or `aria-label`).
- **Focus moved into the dialog** when it opens (to the first control or the Close button), and **back to the button
  that opened it** when it closes (a ref, as in homework two).
- **Escape closes it**, and the backdrop click closes it only when the backdrop itself is clicked.
- Ideally, focus **trapped** inside while open, and the page behind marked `inert`.

The native `<dialog>` element with `showModal()` (Course 02) handles focus trapping, Escape and the top layer by
itself, so many apps now render a `<dialog>` (with a ref to call `showModal()`) instead of building it from `<div>`s.
Portals are still the tool for toasts, tooltips, popovers and dropdowns, and for libraries that need full control.

::: ar
النوافذ المنبثقة والإشعارات يجب أن تظهر فوق كل شيء، لكن الـ component العميق يتأثر بتنسيق آبائه مثل overflow و z-index. الـ portal يعرض الأبناء في عنصر DOM آخر مثل #overlays بواسطة createPortal.
الـ portal ينقل الـ DOM فقط: في شجرة React يبقى ابناً للـ component الذي رسمه، فيستقبل الـ props والـ context، والأحداث تنتقل عبر شجرة React لا شجرة الـ DOM.
النافذة المنبثقة تحتاج أيضاً role="dialog" و aria-modal واسماً، ونقل التركيز إليها وإعادته للزر عند الإغلاق، وإغلاقها بـ Escape. عنصر <dialog> الأصلي يقوم بكثير من ذلك بنفسه.
:::

```slide
type: code
title: Portals
lang: jsx
file: examples/06-portals/Portals.jsx
steps:
  - caption: "A target element outside **#root**."
    lang: html
    code: |
      <div id="root"></div>
      <div id="overlays"></div>
  - caption: "**createPortal**(children, domNode)."
    code: |
      return createPortal(
        <div className="dialog" role="dialog" aria-modal="true" aria-labelledby="modal-title">
          <h2 id="modal-title">{title}</h2>
          {children}
          <button ref={closeButton} type="button" onClick={onClose}>Close</button>
        </div>,
        document.getElementById("overlays"),
      );
  - caption: "**Focus** into the dialog; **Escape** closes it."
    code: |
      useEffect(() => {
        if (!open) return;
        closeButton.current?.focus();
        const onKey = (e) => e.key === "Escape" && onClose();
        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
      }, [open, onClose]);
  - caption: "Events bubble through the **React** tree."
    code: |
      <div onClick={() => setClicks((c) => c + 1)}>
        <Modal open={open} …>
          <button>Click me</button>   {/* counts in the div, though it's in #overlays */}
        </Modal>
      </div>
notes: |
  Tab 6: open the modal and inspect it. It's in #overlays. Then use the bubbling demo: clicks inside the modal are
  counted by the box outside it.
```

```slide
type: diagram
title: One React tree, two DOM places
steps:
  - caption: "In **React**, the modal is a child of the product page."
    nodes:
      - { id: app, label: "App", x: 4.8, y: 0.2, w: 2.8, h: 0.8, style: mist }
      - { id: page, label: "ProductPage", x: 4.8, y: 1.4, w: 2.8, h: 0.8, style: mist }
      - { id: modal, label: "Modal (portal)", x: 4.8, y: 2.6, w: 2.8, h: 0.8, style: accent }
    edges:
      - [app, page]
      - [page, modal]
  - caption: "In the **DOM**, it lives in #overlays, outside #root."
    nodes:
      - { id: body, label: "<body>", x: 4.8, y: 0.2, w: 2.8, h: 0.8, style: mist }
      - { id: root, label: "#root: the page", x: 1.6, y: 1.8, w: 3.6, h: 0.8, style: mist }
      - { id: ov, label: "#overlays: the modal", x: 7.2, y: 1.8, w: 3.6, h: 0.8, style: accent }
    edges:
      - [body, root]
      - [body, ov]
notes: |
  Context, state and events follow the left picture; layout and CSS follow the right one.
```

```slide
type: lab
label: Task
title: "Task 03: refs, a HOC and a portal"
goal: CouponInput, withLoading and Modal.
tasks:
  - "Open `code/tasks/03-refs-hoc-portals/advanced.jsx`"
  - "CouponInput: ref prop + useImperativeHandle: focus, clear, value"
  - "withLoading: Loading… or the wrapped component; a displayName"
  - "Modal: a portal into document.body; Close gets the focus"
  - "Escape closes it; clicks still bubble to the React parent"
starter: code/tasks/03-refs-hoc-portals/
done:
  - "npm run task tasks/03-refs-hoc-portals: 7 tests pass"
notes: |
  The last test puts the modal inside a div with an onClick and checks a click inside the portal reaches it: calling
  stopPropagation in the dialog would fail it. Solution in code/solutions/03-refs-hoc-portals/.
```

::: task Task 03: Refs, a higher-order component and a portal
In `code/tasks/03-refs-hoc-portals/advanced.jsx`, write `CouponInput`, which uses its `ref` prop with
`useImperativeHandle` to expose `focus()`, `clear()` and `value()` (trimmed, in capitals); `withLoading`, a HOC that
shows "Loading…" while its `loading` prop is true and has a `displayName`; and `Modal`, rendered with `createPortal`
into `document.body` when open, with its Close button focused, and closing on the button or on Escape.
:::

::: solution
```jsx
export function CouponInput({ ref }) {
  const input = useRef(null);
  useImperativeHandle(ref, () => ({
    focus: () => input.current.focus(),
    clear: () => {
      input.current.value = "";
    },
    value: () => input.current.value.trim().toUpperCase(),
  }), []);
  return <input ref={input} aria-label="Coupon code" />;
}

export function withLoading(Wrapped) {
  function WithLoading({ loading, ...props }) {
    return loading ? <p role="status">Loading…</p> : <Wrapped {...props} />;
  }
  WithLoading.displayName = `withLoading(${Wrapped.displayName || Wrapped.name || "Component"})`;
  return WithLoading;
}

export function Modal({ open, title, onClose, children }) {
  const close = useRef(null);
  useEffect(() => {
    if (!open) return;
    close.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;
  return createPortal(
    <div role="dialog" aria-modal="true" aria-label={title}>
      <h2>{title}</h2>
      {children}
      <button ref={close} type="button" onClick={onClose}>Close</button>
    </div>,
    document.body,
  );
}
```

The effect's cleanup removes the keydown listener when the modal closes or unmounts; without it, every opening would
add another listener.
:::

## Homework Two

Homework two builds a **product browser** in `code/assignments/homework-two/ProductBrowser.jsx`: `Filters` (a
controlled search box, category select and "In stock only" checkbox that report a new object on every change),
`QuickView` (a product dialog rendered with a portal) and `ProductBrowser` (owns the filters, derives the visible list,
opens the quick view, and returns the focus to the button that opened it when it closes). Five tests check it
(`npm run task assignments/homework-two`).

Rubric (10 points): all tests pass (6); the visible list derived from the filters, never stored, with stable keys (2);
labelled fields, an accessible dialog, and focus handled with refs (2).

::: mistakes
- `{count && …}` rendering a stray `0`.
- Using the array index as a key for lists that can change order, or generating keys during render.
- Forgetting keys on items rendered inside a Fragment, or using `<>` where a key is needed.
- A `value` without an `onChange` (a read-only field and a React warning), or switching an input between controlled and
  uncontrolled (`value={undefined}` then a string).
- Forgetting `e.preventDefault()` in a submit handler, so the page reloads.
- Showing every validation error before the user has typed anything.
- Storing errors or filtered lists in state instead of deriving them.
- Reading `ref.current` during rendering, or using a ref for something that should be shown (it won't update the
  screen).
- Calling `useFormStatus` in the component that renders the `<form>` instead of a child of it.
- Creating a HOC-wrapped component inside another component's render.
- A modal without a label, without moving the focus, or without Escape; `stopPropagation` that breaks the React
  parents' event handlers.
:::

::: discussion
1. On ShopLite's products page, which parts are conditional, and which should be hidden instead of removed?
2. The product list comes from the server and can be sorted. What should the key be, and why not the index?
3. Would you build the checkout form controlled, uncontrolled, or with form actions? What would change your mind?
4. Name three things on ShopLite that need a ref, and three that people often do with refs but shouldn't.
5. withAuth as a HOC or useAuth as a hook: which would you choose for ShopLite's account pages?
6. When would you use the native `<dialog>` element instead of a portal?
:::

::: quiz
1. Name four ways to render something conditionally in JSX.
2. What does `{0 && <p>Reviews</p>}` render, and how do you fix it?
3. What happens to a component's state when a condition removes it?
4. Why does every list item need a key?
5. Why are index keys a problem for lists that can be reordered?
6. Why must keys not be generated with `Math.random()` while rendering?
7. How do you give a key to a group of elements with no wrapper?
8. What happens when a component's key changes?
9. What makes an input controlled?
10. How can one `onChange` handler serve every field of a form?
11. When should a validation error appear?
12. What do `aria-invalid` and `aria-describedby` do for an error message?
13. How do you read an uncontrolled form's values on submit?
14. What do `useActionState` and `useFormStatus` give you, and where must `useFormStatus` be called?
15. What is a ref, and how is it different from state?
16. When can you safely read `ref.current` for a DOM node?
17. How does a function component receive a ref in React 19?
18. What does `useImperativeHandle` do?
19. What is a higher-order component? Give an example.
20. Why must a HOC-wrapped component not be created inside a render?
21. What problem does a portal solve, and where do its events bubble?
22. What does an accessible modal need besides a portal?
:::

::: answers
1. Any four: `if` with an early return, the ternary, `&&`, returning `null`, a lookup object.
2. It renders `0`; use `{count > 0 && …}`.
3. The component unmounts and its state is lost; it starts fresh if it appears again.
4. So React can match each element with the same item between renders and keep the right DOM nodes and state.
5. The key stays with the position, so state stays in the same row while the data moves to other rows.
6. A new key on every render makes React throw away and recreate every item each time.
7. A keyed `Fragment`: `<Fragment key={id}>…</Fragment>`.
8. React treats it as a different component: it unmounts the old one and mounts a new one with fresh state.
9. Its value comes from state (`value` or `checked`) and every change goes through `onChange`.
10. Give each field a `name` and use `setValues({ ...values, [e.target.name]: value })`, with `checked` for checkboxes.
11. After the user leaves the field or tries to submit, not before they've typed.
12. `aria-invalid` marks the field as invalid; `aria-describedby` links it to the message so screen readers read it.
13. `Object.fromEntries(new FormData(e.currentTarget))` in the submit handler.
14. `useActionState` gives the action's latest result, a wrapped action and a pending flag; `useFormStatus` gives the parent form's pending state and must be called in a component inside the `<form>`.
15. A `{ current }` object that survives re-renders; changing it doesn't re-render, unlike state.
16. In event handlers and effects, after the node is mounted; not during rendering.
17. As a normal `ref` prop: `function FancyInput({ ref, ...props })`.
18. It decides what a parent's ref receives: a small object of methods instead of the DOM node.
19. A function that takes a component and returns a new one with extra behaviour, such as `withLoading(ProductTable)`.
20. It would be a new component type on every render, so React would remount it and lose its state each time.
21. It renders outside the parent's DOM, escaping `overflow`, `z-index` and `transform`; events still bubble through the React tree.
22. `role="dialog"`, `aria-modal`, a label, focus moved in on open and back on close, Escape to close (and ideally a focus trap).
:::

```slide
type: quiz
question: "{reviews.length && <p>{reviews.length} reviews</p>} with no reviews shows…"
options:
  - "Nothing"
  - "0"
  - "false"
  - "An error"
answer: 1
explain: "0 is falsy, so && returns it, and React renders numbers. Use reviews.length > 0."
```

```slide
type: quiz
question: "A sortable product list with a note input per row. Which key?"
options:
  - "key={index}"
  - "key={Math.random()}"
  - "key={product.id}"
  - "No key: React works it out"
answer: 2
explain: "A stable id keeps each note with its product when the order changes."
```

```slide
type: quiz
question: "The screen should show the stopwatch time. Where does the time live?"
options:
  - "In a ref"
  - "In state"
  - "In a global variable"
  - "In the DOM"
answer: 1
explain: "What's shown must be state. The interval id, which isn't shown, goes in a ref."
```

```slide
type: quiz
question: "A click inside a portal modal: which onClick handlers run?"
options:
  - "Only those inside the portal"
  - "Those of its DOM parents in #overlays"
  - "Those of its React parents, too"
  - "None: portals block events"
answer: 2
explain: "Events bubble through the React tree, so the component that rendered the modal still receives them."
```

```slide
type: recap
items:
  - "if, ternary, && (watch 0), null, lookup objects"
  - "map() with stable keys; keyed Fragments; a key resets state"
  - "Controlled forms with pure validation; FormData; form actions"
  - "Refs for DOM nodes and hidden values; ref is a prop in React 19"
  - "HOCs wrap components; hooks share logic"
  - "Portals escape the layout; manage focus and Escape"
notes: |
  Next session: React Router, and the switch to TypeScript.
```
