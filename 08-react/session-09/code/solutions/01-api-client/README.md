# Task 01: the API client

Every request in ShopLite Admin goes through one function, so URLs, headers, JSON and errors are handled the same way
everywhere. In `client.ts`, finish **`apiFetch<T>(path, { method, body, query, signal })`**:

1. The URL is `/api` + `path`, resolved against `window.location.origin`, plus the `query` (skip `undefined` and `""`).
2. Always send `Accept: application/json`; with a body, send it as JSON with `Content-Type: application/json`; when
   `setAuthToken` has set a token, send `Authorization: Bearer <token>`.
3. If `fetch` itself fails (no network), throw `new ApiError(0, "Network error: check your connection.")`, unless
   the request was aborted.
4. `204` returns `undefined`. Any other non-2xx status throws `ApiError(status, message, errors)`, using the JSON
   body's `message` (or `Request failed (<status>)`) and `errors`.

```bash
npm run task tasks/01-api-client     # type check, then 8 tests (the mock API answers)
```

Solution: `solutions/01-api-client/` (and the app's own `src/api/client.ts`).
