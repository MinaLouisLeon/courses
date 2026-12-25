# Example 5: A prompt for a React component

```markdown
You are a React developer. Our project uses React 19, Vite and CSS modules.

Write a ProductCard component.
Props: { title: string, price: number, imageUrl: string, inStock: boolean, onAdd: () => void }
Requirements:
1. Show the image with a meaningful alt text, the title and the price formatted as EGP.
2. If inStock is false, show "Out of stock" and disable the button.
3. The button text is "Add to cart" and calls onAdd.
4. Use semantic HTML (article, h3, button).

Format: ProductCard.jsx and ProductCard.module.css in separate code blocks. No explanation.
```

## Why it works

- **Exact props** with types: the model doesn't have to guess names.
- **Numbered requirements**: easy for the model to follow and easy for you to check.
- **Project context**: React version and styling approach, so it doesn't add Tailwind or a UI library.
- **Format**: exactly the files you need.

## After you get the answer

Check it with `../tasks/02-ai-product-card/REVIEW-CHECKLIST.md`.
