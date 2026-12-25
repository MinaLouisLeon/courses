# Example 7: Asking AI to refactor

```markdown
Refactor the React component below.

Goals:
- Remove the repeated JSX by extracting a small Row component
- Keep the same props, the same output HTML and the same class names

Rules:
- Function components only, no new libraries
- Return the full new file, then a short list of what changed

<code>
function ProductInfo({ product }) {
  return (
    <dl>
      <div className="row">
        <dt>Price</dt><dd>{product.price}</dd>
      </div>
      <div className="row">
        <dt>Stock</dt><dd>{product.stock}</dd>
      </div>
    </dl>
  );
}
</code>
```

## Expected result

```jsx
const Row = ({ label, value }) => (
  <div className="row">
    <dt>{label}</dt><dd>{value}</dd>
  </div>
);

function ProductInfo({ product }) {
  return (
    <dl>
      <Row label="Price" value={product.price} />
      <Row label="Stock" value={product.stock} />
    </dl>
  );
}
```

**Why "keep the same props and output"?** Without it, models often "improve" things you didn't ask for:
renaming props, changing markup or adding libraries. Those changes can break the rest of your app.
