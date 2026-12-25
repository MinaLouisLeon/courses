# Homework ten: ShopLite's cart screen, in React Native

Build `CartScreen` in this folder (`CartScreen.tsx`). It reads the cart with `useCart()` (given, in `src/cart/`) and
takes two callbacks, `onBrowse` and `onCheckout`.

1. **Empty cart:** the text "Your cart is empty." and a button "Browse products" that calls `onBrowse`.
2. **Lines** (a `FlatList`): each line is a `View` with `accessibilityLabel="<name>, quantity <qty>"`, showing the
   product name, the line price (`price × qty`, formatted with `formatEGP` from `src/format.ts`), a "−" button
   (`qtyChanged` with `qty - 1`: 0 removes the line), the quantity, and a "+" button (`added`), disabled at the
   product's stock.
3. **Totals:** a `View` with `accessibilityLabel="Totals"` containing "Subtotal: …", "Shipping: Free" (from 1,000 EGP)
   or "Shipping: 60 EGP" (use `shippingFor`), "Total: …", and a "Checkout" button that calls `onCheckout`.
4. Buttons are `Pressable`s with `accessibilityRole="button"`, at least 44 × 44 points, and `accessibilityState`
   for disabled ones.

```bash
npx jest assignments/homework-ten     # 7 tests (React Native Testing Library, with Jest)
```

To see it in the app, change the import in `src/app/cart.tsx` to `../../assignments/homework-ten/CartScreen`.

Rubric (10 points): the tests pass (6); `StyleSheet` styles, touch targets of 44 points and accessibility labels
and roles (2); typed code with no errors in `npm run typecheck` (2).
