# Homework eight: toast notifications

When a customer adds something to the cart, ShopLite shows a short message ("Arc LED desk lamp added to your cart.",
with an Undo button) in the corner. Any component can ask for one. In `toasts.tsx`:

1. **`toastReducer(toasts, action)`**: pure. `shown` adds the toast at the end and keeps only the newest
   `MAX_TOASTS` (3); `dismissed` removes the toast with that id.
2. **`ToastProvider`**: keeps the toasts with `useReducer`, and provides a **stable** API `{ show, dismiss }`
   (`show(message, action?)` returns the new toast's id, counting up from 1). After the children, it renders
   `<ul className="toasts" role="status" aria-label="Notifications">` with one `<li>` per toast: the message as the
   first child, then the action's button if there is one (clicking it runs `onClick` and closes the toast), then a
   `×` button with `aria-label="Dismiss"`. Each toast closes itself after `TOAST_MS` (4 seconds), on its own timer.
3. **`useToast()`**: returns the API, and throws `useToast must be used inside <ToastProvider>` outside one.

```bash
npm run task assignments/homework-eight     # type check, then 7 tests
```

Rubric (10 points): the tests pass (6); a pure reducer and a stable, memoized API (2); accessible markup (a live
region, labelled buttons) and no type errors or warnings (2).
