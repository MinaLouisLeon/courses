# Problems often found in AI output for this task

| Problem | Why it matters | Fix |
|---|---|---|
| `alt="product image"` or no `alt` | Screen readers can't describe the product | `alt={title}` |
| Price shown as `1450` | Spec asks for EGP formatting | `Intl.NumberFormat("en-EG", { style: "currency", currency: "EGP" })` |
| `<div onClick={onAdd}>` | Not keyboard accessible, not announced as a button | `<button type="button">` |
| Button not disabled when out of stock | Users can add unavailable products | `disabled={!inStock}` |
| `import classNames from "classnames"` | Package isn't installed | Remove it, use a template string |
| Inline styles instead of a CSS module | Doesn't follow the project context | Move styles to `ProductCard.module.css` |
