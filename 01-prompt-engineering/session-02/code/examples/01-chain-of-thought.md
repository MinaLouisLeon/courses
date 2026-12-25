# Example 1: Chain-of-thought prompts

Asking the model to **reason step by step before answering** often gives better results on problems with several
steps: debugging, planning a feature, or checking logic.

## Debugging: think before fixing

```markdown
This React component should show the total price of the cart, but it shows "0" after adding items.

<code>
function CartTotal({ items }) {
  const [total, setTotal] = useState(0);
  useEffect(() => {
    let sum = 0;
    items.forEach((i) => { sum += i.price * i.qty; });
    setTotal(sum);
  }, []);
  return <p>Total: {total} EGP</p>;
}
</code>

Before you suggest a fix:
1. Describe step by step what happens on the first render and when items change.
2. Find the exact line that causes the bug.
3. Then show the fixed code.
```

**Expected reasoning:** the effect has an empty dependency array, so it only runs once, when `items` is still empty.
**Better fix:** remove the state and effect completely and calculate the total during render:
`const total = items.reduce((s, i) => s + i.price * i.qty, 0);`

## Planning: plan first, code later

```markdown
I want to add a "wishlist" feature to a React shop (React 19, React Router, Redux Toolkit).

Don't write code yet. First give me a plan:
1. Which components and files need to change or be created
2. What the Redux state shape should look like
3. Edge cases to handle
4. The order to build it in

Wait for my approval before writing any code.
```

## Self-check: ask the model to review its own answer

```markdown
Now review the code you just wrote against my requirements, one by one.
For each requirement, say "met" or "not met" and why. Then fix anything that is not met.
```

## Note on reasoning models

Some newer models ("reasoning" or "thinking" models) already reason internally before answering. With them you
usually don't need "think step by step". Asking for a **plan** or a **self-check** is still useful, because you
can read and correct the plan before any code is written.
