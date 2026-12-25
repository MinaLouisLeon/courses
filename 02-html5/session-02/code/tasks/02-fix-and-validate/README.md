# Lab 2: Fix and validate

`index.html` is a "best sellers" page that works in a quick look, but is invalid and inaccessible.

1. Run the validator and write down every problem:
   ```bash
   npm install
   npm run validate
   ```
   (or paste the code into **validator.w3.org**).
2. Fix the page until the validator shows **no errors**.
3. Then fix the accessibility problems the validator can't see. Use the checklist below.
4. Run **Lighthouse → Accessibility** in DevTools. Aim for 100.

## Accessibility checklist

- [ ] `lang` on `<html>`, viewport meta, a real `<title>`
- [ ] Real links in a `<nav>` list, not `<span onclick>`
- [ ] Logo is a link home with a functional `alt`
- [ ] One `<h1>`, then `<h2>`s, no skipped levels
- [ ] Every product image has a descriptive `alt` (not "image") plus `width` and `height`
- [ ] Descriptive link text, not "click here"
- [ ] No `<font>`, `<center>`, `border` attribute or inline font sizes
- [ ] A `<label>` for the email input, `type="email"`, and a real `<button>`
- [ ] The two products are `<article>`s inside `<main>`; header and footer are semantic
