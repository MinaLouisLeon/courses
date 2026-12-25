# Lab 2: Semantic rewrite

`div-soup.html` is a recipe page built only with `<div>`s and `<br>`s. Rewrite it in `semantic.html`.

1. Replace the layout divs with `<header>`, `<nav>`, `<main>`, `<article>`, `<aside>` and `<footer>`.
2. Use real headings: one `<h1>`, then `<h2>`s. Don't skip levels.
3. Use `<ul>` for ingredients and `<ol>` for steps, not `<br>`.
4. Put the date in a `<time datetime="2026-11-20">` element.
5. Wrap the image in `<figure>` with a `<figcaption>`.
6. The nav links go in a list.

**Done when:** no `<div>` or `<br>` is left, and the page has one `<h1>`.
**Check:** DevTools → Elements → Accessibility pane, or the *headingsMap* browser extension, shows a clean outline.
