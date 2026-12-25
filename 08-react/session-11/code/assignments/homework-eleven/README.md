# Homework eleven: product reviews with React 19 Actions

Build `Reviews` in `Reviews.tsx`, using `postReview` from `api.ts` (given):

1. A list (`<ul aria-label="Reviews">`) of reviews, newest first; each shows the rating as stars with
   `aria-label="<n> out of 5 stars"`, the author and the text.
2. A form with **`useActionState`**: Name, Rating (a `<select>` with 1–5 stars) and Review (at least 10 characters).
   Invalid fields show "Enter your name.", "Choose a rating." or "Write at least 10 characters." linked with
   `aria-describedby`, plus `aria-invalid`; nothing is posted.
3. **`useOptimistic`**: a valid review appears at the top of the list at once, with " (posting…)" and
   `aria-busy="true"`, before the server answers. When it's saved, it stays (without "posting") and a
   `role="status"` message says "Thanks! Your review is posted."; when it fails, it disappears and the error is shown
   in `role="alert"`.
4. **`useFormStatus`** in a submit button component: "Posting…" and disabled while the action runs.

```bash
npm run task assignments/homework-eleven     # type check, then 5 tests
```

Rubric (10 points): the tests pass (6); uses the three React 19 hooks rather than hand-written loading flags (2);
accessible errors and status messages, no type errors or warnings (2).
