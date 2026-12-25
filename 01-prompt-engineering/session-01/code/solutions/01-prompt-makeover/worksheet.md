# Lab 1: Model answers

These are examples, not the only correct answers. Check that student prompts have clear context, a specific task
with requirements, and an output format.

## Prompt 1: "fix my code"

```text
You are a JavaScript developer helping a beginner.

My function should return the total price of a cart, but it returns NaN.
Each item looks like { price: "120", qty: 2 }. The price comes from an API as a string.

<code>
function total(items) {
  return items.reduce((sum, item) => sum + item.price * item.qty);
}
</code>

Explain why it returns NaN, then show the fixed function.
Keep the explanation under 80 words.
```

**Key improvements:** the actual code, the data shape, the symptom (`NaN`), a clear request.
**Bugs the AI should find:** `reduce` has no initial value (the first `sum` is an object), and the string price
should be converted with `Number()`.

## Prompt 2: "make a navbar"

```text
You are a React developer who writes accessible UI.

Context: React 19 + Vite shop, React Router for links, CSS modules, no UI library.

Task: write a Navbar component with links Home (/), Products (/products) and Cart (/cart).
1. On screens wider than 768px, show the links in a row.
2. On smaller screens, hide the links behind a menu button that toggles them.
3. The menu button has aria-expanded and aria-controls.
4. Highlight the current page's link.

Format: Navbar.jsx and Navbar.module.css, code only.
```

## Prompt 3: "explain useEffect"

```text
Explain React's useEffect hook to a beginner.
I understand components and props, but not "side effects".

1. Explain what a side effect is, with one everyday example.
2. Show the smallest useful example: updating document.title when a count changes.
3. Explain the dependency array: no array, empty array, [count].
4. Mention one common mistake.

Use simple English and short code examples. Maximum 300 words.
```

## Prompt 4: "write tests for my component"

```text
You are a React developer who writes clear tests.

Context: Vitest + React Testing Library + @testing-library/user-event.

Write tests for this component:
<code>
export default function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <button onClick={() => setCount(count - 1)}>−</button>
      <span>{count}</span>
      <button onClick={() => setCount(count + 1)}>+</button>
    </div>
  );
}
</code>

Cover: starts at 0, + increases, − decreases.
Query elements by role and text, not by class names.
Format: one file, Counter.test.jsx, code only.
```

## Prompt 5: "make this better"

```text
Refactor the React component below. It is 120 lines long and hard to read.

Goals:
1. Split it into smaller components: SearchBox, FilterSelect, ProductList.
2. Move the data fetching into a custom hook called useProducts.
3. Keep exactly the same behaviour and the same props on the top component.

Rules: no new libraries; function components only.
Format: each file in its own code block, then a short list of what changed.

<code>
...paste the component...
</code>
```

**Key improvement:** "better" is replaced with specific goals, and "keep the same behaviour" stops unwanted changes.
