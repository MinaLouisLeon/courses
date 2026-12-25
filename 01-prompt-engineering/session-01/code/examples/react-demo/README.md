# react-demo: "Explain an error with AI"

This app has a deliberate bug: the product list has no `key` prop, so React prints a warning.

```bash
npm install
npm run dev
```

1. Open the URL and the browser DevTools (F12) → **Console**.
2. Copy the warning text.
3. Use the prompt in `../06-explain-error.md` with the warning and `src/ProductList.jsx`.
4. Apply the fix and check that the warning has gone.

The fixed version is in `src/ProductList.fixed.jsx`.
