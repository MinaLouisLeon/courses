# Example 6: Asking AI to explain an error

## Weak prompt

```text
my react list is broken, help
```

The model has to guess what "broken" means. You'll get a generic list of possible causes.

## Good prompt

```markdown
I'm learning React. I get this warning in the browser console:

"Each child in a list should have a unique "key" prop."

Here is the component:
<code>
function ProductList({ products }) {
  return (
    <ul>
      {products.map((p) => (
        <li>{p.title}: {p.price} EGP</li>
      ))}
    </ul>
  );
}
</code>

Each product looks like: { id: 1, title: "Mouse", price: 350 }

Explain in simple words why this happens and show the fixed code.
```

## What makes it good

- The **exact** warning text, copied from the console.
- The **code** that causes it, between delimiters.
- The **shape of the data**, so the model can suggest `p.id` as the key.
- A clear request: **explain why**, then fix.

Try it on `react-demo/` (see its README).
