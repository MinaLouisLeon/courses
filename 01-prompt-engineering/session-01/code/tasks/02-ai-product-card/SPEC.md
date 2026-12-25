# ProductCard spec

Build a `ProductCard` component for the ShopLite store.

## Props

| Prop | Type | Description |
|---|---|---|
| `title` | string | Product name |
| `price` | number | Price in Egyptian pounds |
| `imageUrl` | string | Product photo URL |
| `inStock` | boolean | Whether the product can be bought |
| `onAdd` | () => void | Called when the user clicks "Add to cart" |

## Requirements

1. Show the image, the title (as an `<h3>`) and the price formatted as EGP (for example `EGP 1,450.00`).
2. The image has a meaningful `alt` text (the product title).
3. If `inStock` is `false`, show "Out of stock" and **disable** the button.
4. The button says "Add to cart", is a real `<button type="button">`, and calls `onAdd`.
5. The card uses `<article>` as its root element.
6. Styling with a CSS module (`ProductCard.module.css`). No UI libraries, no new npm packages.

## Project context for your prompt

- React 19, Vite, function components
- CSS modules for styling
