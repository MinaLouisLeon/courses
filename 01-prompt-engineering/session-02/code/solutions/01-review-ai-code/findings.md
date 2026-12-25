# Findings: SearchBox.ai.jsx (model answer)

| # | Line / code | Problem | Risk | Fix |
|---|---|---|---|---|
| 1 | `react-text-highlighter-plus` | Package doesn't exist (hallucinated); a squatter could publish a malicious one | Security | Remove; split the text and wrap the match in `<mark>` with JSX |
| 2 | `token=eyJ…admin` | Admin token hard-coded in front-end code | Security | Never ship tokens; call a public search endpoint via your own API |
| 3 | `"?q=" + query` | Query not encoded: `&`, `#`, spaces break the URL | Bugs | `encodeURIComponent(query)` |
| 4 | effect runs on every keystroke | One request per key press | Performance, cost | Debounce (e.g. 300 ms) and skip empty queries |
| 5 | no `res.ok` / `.catch`, no loading state | Errors fail silently | Reliability, UX | Handle errors and show loading |
| 6 | no cleanup | Slow old responses overwrite newer results (race condition) | Bugs | `AbortController` in the effect cleanup |
| 7 | `dangerouslySetInnerHTML` with `p.name` and `query` | XSS: the user's own query or a product name can inject HTML/script | Security | Render with JSX, never raw HTML |
| 8 | `.replace(query, …)` | Only the first match, case-sensitive | Bugs | Case-insensitive split on the query |
| 9 | `localStorage.getItem("recent") + ","` | First time it stores `"null,…"`; grows forever; saves every keystroke | Bugs | Store a JSON array, max 5 items, save only on submit |
| 10 | `results.map` without `key` | React warning, wrong updates | Bugs | `key={p.id}` |
| 11 | `<div onClick>` + `window.location =` | Not keyboard-accessible; full page reload | Accessibility | `<a href>` or the router's `<Link>` |
| 12 | `<input>` without a label | Screen readers can't name it | Accessibility | `<label>` or `aria-label` |
