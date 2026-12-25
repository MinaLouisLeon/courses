# Validating your site

`broken.html` has at least eight mistakes. Find them three ways:

## 1. The W3C validator (online)

Go to **validator.w3.org** → *Validate by File Upload* (or *Direct Input* and paste the code) → Check.

## 2. html-validate (command line, works offline)

```bash
npm install
npm run validate
```

## 3. In VS Code

Install the **html-validate** extension: mistakes are underlined as you type.

## The mistakes

| # | Mistake | Fix |
|---|---|---|
| 1 | `<h1>` is never closed | Add `</h1>` |
| 2 | `<strong>` and `<p>` closed in the wrong order | `<p>… <strong>ShopLite</strong></p>` |
| 3 | `<img>` has no `alt`, `width` or `height` | Add them |
| 4 | `<p>` directly inside `<ul>` | Only `<li>` can be a direct child of `<ul>` |
| 5 | `<button>` inside `<a>` | Interactive elements can't be nested; use just a link |
| 6 | Two elements with `id="intro"` | ids must be unique |
| 7 | `<tr>` never closed | Close it (and add `<tbody>` for clarity) |
| 8 | `<center>` | Obsolete; use CSS |
| 9 | No viewport meta | Add it |

## Also check

- **Lighthouse** (DevTools): accessibility, SEO and best-practice issues.
- **Broken links**: click every link, or use a link-checker extension.
