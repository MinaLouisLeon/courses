// Homework eleven solution: a form Action with validation, an optimistic list, and a pending button.
import { useActionState, useOptimistic, useState } from "react";
import { useFormStatus } from "react-dom";
import { postReview, type Review } from "./api.ts";

interface Props {
  initial: Review[];
}

interface FormState {
  errors: { author?: string; rating?: string; text?: string };
  message: string;
}

type Shown = Review & { pending?: boolean };

function SubmitButton() {
  const { pending } = useFormStatus();
  return <button type="submit" className="primary" disabled={pending}>{pending ? "Posting…" : "Post review"}</button>;
}

export function Reviews({ initial }: Props) {
  const [reviews, setReviews] = useState<Review[]>(initial);
  const [shown, addOptimistic] = useOptimistic<Shown[], Shown>(reviews, (list, review) => [review, ...list]);

  const [state, formAction] = useActionState<FormState, FormData>(async (_previous, form) => {
    const author = String(form.get("author") ?? "").trim();
    const rating = Number(form.get("rating"));
    const text = String(form.get("text") ?? "").trim();
    const errors: FormState["errors"] = {};
    if (!author) errors.author = "Enter your name.";
    if (!(rating >= 1 && rating <= 5)) errors.rating = "Choose a rating.";
    if (text.length < 10) errors.text = "Write at least 10 characters.";
    if (Object.keys(errors).length) return { errors, message: "" };

    addOptimistic({ id: "pending", author, rating, text, pending: true }); // shown at once
    try {
      const saved = await postReview({ author, rating, text });
      setReviews((list) => [saved, ...list]);
      return { errors: {}, message: "Thanks! Your review is posted." };
    } catch (error) {
      return { errors: {}, message: (error as Error).message }; // the optimistic review disappears by itself
    }
  }, { errors: {}, message: "" });

  const failed = state.message && !state.message.startsWith("Thanks");
  return (
    <section aria-labelledby="reviews-title">
      <h2 id="reviews-title">Reviews</h2>
      <ul aria-label="Reviews">
        {shown.map((r) => (
          <li key={r.id} aria-busy={r.pending || undefined} className={r.pending ? "pending" : ""}>
            <span aria-label={`${r.rating} out of 5 stars`}>{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</span>{" "}
            <strong>{r.author}</strong>: {r.text}{r.pending ? " (posting…)" : ""}
          </li>
        ))}
      </ul>
      <form action={formAction} noValidate>
        <div className="field">
          <label htmlFor="review-author">Name</label>
          <input id="review-author" name="author" aria-invalid={!!state.errors.author} aria-describedby={state.errors.author ? "review-author-error" : undefined} />
          {state.errors.author && <p id="review-author-error" className="field-error">{state.errors.author}</p>}
        </div>
        <div className="field">
          <label htmlFor="review-rating">Rating</label>
          <select id="review-rating" name="rating" defaultValue="" aria-invalid={!!state.errors.rating} aria-describedby={state.errors.rating ? "review-rating-error" : undefined}>
            <option value="">Choose…</option>
            {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} stars</option>)}
          </select>
          {state.errors.rating && <p id="review-rating-error" className="field-error">{state.errors.rating}</p>}
        </div>
        <div className="field">
          <label htmlFor="review-text">Review</label>
          <textarea id="review-text" name="text" rows={3} aria-invalid={!!state.errors.text} aria-describedby={state.errors.text ? "review-text-error" : undefined} />
          {state.errors.text && <p id="review-text-error" className="field-error">{state.errors.text}</p>}
        </div>
        <SubmitButton />
        {state.message && <p role={failed ? "alert" : "status"} className={failed ? "error" : ""}>{state.message}</p>}
      </form>
    </section>
  );
}
