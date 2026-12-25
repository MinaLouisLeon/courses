# Example 5: Reviewing AI-written code

`ReviewList.ai.jsx` is the kind of code an assistant can produce from a short prompt. It looks fine and may even work
in a quick test. `ReviewList.reviewed.jsx` is the same component after a careful review.

## What was wrong

| # | Line | Problem | Risk | Fix |
|---|---|---|---|---|
| 1 | `import … from "date-fns-pro"` | **Package doesn't exist** (hallucinated). Someone could publish a malicious package with that name | Security, build fails | Use a real package (`date-fns`) or built-in `Intl.RelativeTimeFormat` |
| 2 | `const API_KEY = "sk-live-…"` | **Secret in front-end code**: anyone can read it in DevTools | Security, cost | Keep keys on the server; call your own API |
| 3 | `useEffect(…)` with no dependency array | Runs after **every** render → `setReviews` → render → infinite loop of requests | Performance, cost | `[productId]` |
| 4 | No `res.ok` check, no `.catch` | Errors are silent; UI shows nothing | Reliability | Check `res.ok`, show an error message |
| 5 | `dangerouslySetInnerHTML={{ __html: r.text }}` | Review text comes from users → **XSS**: a review can contain a script | Security | Render as text: `<p>{r.text}</p>` |
| 6 | `key={i}` | Index keys break when the list changes | Bugs | `key={r.id}` |
| 7 | `<div onClick>` | Not keyboard-accessible; `alert` is poor UX | Accessibility | Remove, or use a real `<button>` |
| 8 | `${productId}` in the URL | Not encoded | Bugs | `encodeURIComponent(productId)` |
| 9 | No cleanup | Old requests can overwrite new data when `productId` changes | Bugs | `AbortController` in the effect cleanup |

Use `../../tasks/01-review-ai-code/CHECKLIST.md` for your own reviews.
