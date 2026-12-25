// Homework eleven: product reviews with React 19 Actions. See README.md.
import type { Review } from "./api.ts";

interface Props {
  initial: Review[];
}

export function Reviews({ initial }: Props) {
  // TODO: useActionState for the form, useOptimistic for the list, useFormStatus for the button
  return (
    <section aria-labelledby="reviews-title">
      <h2 id="reviews-title">Reviews</h2>
      <ul aria-label="Reviews">{initial.map((r) => <li key={r.id}>{r.author}: {r.text}</li>)}</ul>
    </section>
  );
}
