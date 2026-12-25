# Sample prompt

```markdown
You are a React developer who writes accessible, simple code.

Context: React 19 with Vite, function components, CSS modules. No UI libraries, no new npm packages.

Write a ProductCard component.
Props: { title: string, price: number, imageUrl: string, inStock: boolean, onAdd: () => void }
Requirements:
1. Root element is <article>.
2. Show the image with alt text equal to the title, the title in an <h3>, and the price formatted as EGP
   using Intl.NumberFormat.
3. If inStock is false, show "Out of stock" and disable the button.
4. The button is <button type="button">, says "Add to cart" and calls onAdd.

Format: ProductCard.jsx and ProductCard.module.css in separate code blocks. Code only.
```
