# Homework six: a wishlist

Customers can save products for later with a ♡ button. Everything goes in `wishlist.tsx`:

1. **`wishlistReducer(ids, action)`**: pure. `toggled` adds the id at the end (only if it's a real product) or removes
   it if it's already there; `cleared` empties the list.
2. **`WishlistProvider`** keeps the ids with **`useLocalStorage`** (given, in `useLocalStorage.ts`) under
   `STORAGE_KEY`, so the wishlist survives a reload. Updates go through `wishlistReducer`. Saved ids of products that
   no longer exist are ignored. It provides `ids`, `products`, `total` (sum of prices), `has`, `toggle` and `clear`.
3. **`useWishlist()`**: reads the context; outside a provider, throws
   `new Error("useWishlist must be used inside <WishlistProvider>")`.
4. **`WishlistButton({ productId })`**: a toggle button with `aria-pressed`, showing ♥ or ♡ (hidden from screen readers with `aria-hidden`), and the accessible name
   "Save <product name>" (a `visually-hidden` span).
5. **`WishlistLink()`**: a link to `#wishlist` with the text "Wishlist (<n>)".
6. **`WishlistPage()`**: "Your wishlist is empty." when empty. Otherwise a `<section>` labelled by an `<h2>` "Your
   wishlist" with one `<li>` per product: "<name> · <price>" plus " · Sold out" when the stock is 0, and a "Remove
   <name>" button; then "Total: <total>" and a "Clear the wishlist" button.

```bash
npm run task assignments/homework-six     # type check, then 7 tests
```

Rubric (10 points): the tests pass (6); the reducer is pure and the provider memoizes its value (2); clear,
accessible markup and no type errors or warnings (2).
