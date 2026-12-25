# A good task for a coding agent

```markdown
Add a "Sort by" dropdown to the products page.

Context:
- Page: src/pages/Products/ProductsPage.jsx
- Products come from the Redux slice in src/store/productsSlice.js

Requirements:
1. Options: "Newest" (default), "Price: low to high", "Price: high to low".
2. Sorting happens on the client; don't change the API.
3. The selected option is kept in the URL as ?sort=price-asc, so it survives a refresh.
4. Add tests for the sort function and for the dropdown.

When you're done:
- run npm test and npm run lint and fix any failures
- give me a short summary of the files you changed
```

## Why it works

- It names the **exact files**, so the agent doesn't have to search or guess.
- **Numbered requirements** the agent can tick off, and you can check.
- A **definition of done**: tests and lint must pass.
- The project rules (no new packages, CSS modules…) are already in `AGENTS.md`, so they don't need repeating.
