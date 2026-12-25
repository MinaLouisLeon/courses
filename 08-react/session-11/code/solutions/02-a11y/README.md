# Task 02: accessibility fixes

`ProductCard.tsx` works with a mouse only. Fix it so that:

1. The card is an `<article>` named by its product name, which is a heading (`<h3>`); the image has `alt` text.
2. "Notify me" is a real `<button>` whose accessible name says which product
   ("Notify me when <name> is back", with a visually hidden span).
3. The form is in a **dialog** (`<dialog>` with `showModal()`, or `role="dialog"`) named by its title. Opening it
   puts the focus in the Email field, which has a real `<label>`.
4. Submitting (also with Enter: use a `<form>`) checks the email; the error is linked to the field with
   `aria-describedby` and the field gets `aria-invalid`.
5. Sending, Escape and the close button (named "Close", not "×") close the dialog and put the focus back on the
   button that opened it.
6. axe finds no violations, with the dialog closed and open.

```bash
npm run task tasks/02-a11y     # type check, then 7 tests
```

Then try it in the gallery with only the keyboard, and with a screen reader (NVDA on Windows, VoiceOver on macOS).
Solution: `solutions/02-a11y/`.
