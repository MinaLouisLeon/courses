// Task 02, part 1 solution.
import { lazy, Suspense, useState } from "react";
import { loadReviews } from "./loaders.ts";

const ReviewsPanel = lazy(loadReviews); // defined once, outside the component

export function ProductPage() {
  const [open, setOpen] = useState(false);
  return (
    <article>
      <h1>Arc LED desk lamp</h1>
      <button type="button" onPointerEnter={loadReviews} onFocus={loadReviews} onClick={() => setOpen(true)}>
        Show reviews
      </button>
      {open && (
        <Suspense fallback={<p role="status">Loading reviews…</p>}>
          <ReviewsPanel />
        </Suspense>
      )}
    </article>
  );
}
