// Task 02, part 1: load ReviewsPanel's code only when it's needed.
//  - Make ReviewsPanel a lazy component with lazy(loadReviews), and import nothing else from ReviewsPanel.tsx.
//  - Clicking "Show reviews" shows it, inside <Suspense> with the fallback <p role="status">Loading reviews…</p>.
//  - Preload: when the pointer enters the button or it gets the focus, call loadReviews() to start the download early.
import { useState } from "react";
import ReviewsPanel from "./ReviewsPanel.tsx"; // TODO: remove this static import
// import { loadReviews } from "./loaders.ts";

export function ProductPage() {
  const [open, setOpen] = useState(false);
  return (
    <article>
      <h1>Arc LED desk lamp</h1>
      <button type="button" onClick={() => setOpen(true)}>Show reviews</button>
      {open && <ReviewsPanel />}
    </article>
  );
}
