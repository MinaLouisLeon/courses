# Semantic vs non-semantic

Open both files side by side. They look almost the same, but:

| `non-semantic.html` | `semantic.html` |
|---|---|
| `<div class="header">` | `<header>` |
| `<div class="nav">` + divs | `<nav>` + `<ul>` / `<li>` |
| `<div class="main">` | `<main>` |
| `<div class="post">` | `<article>` |
| `<div class="title">` | `<h1>`, `<h2>` |
| `<div class="date">` | `<time datetime="2026-11-24">` |
| `<div class="sidebar">` | `<aside>` |
| `<div class="footer">` | `<footer>` |

**Try it:** in Chrome DevTools → **Elements** → **Accessibility** pane, or with a screen reader (NVDA on Windows,
VoiceOver on Mac), jump between landmarks and headings. The semantic page has them; the div page has none.
