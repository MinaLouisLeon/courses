# Fixes made

| Problem | Fix |
|---|---|
| No `lang`, no charset, no viewport, title "Document" | Complete head |
| `<span onclick>` navigation | `<nav>` with a list of real links |
| Logo without `alt` | Wrapped in a link home, `alt="ShopLite home"` |
| Fake heading (`div` + `b` + inline font size) | `<h1>` |
| `<h3>` with no `<h2>` before it | Products are `<article>`s with `<h2>`s |
| `alt="image"` and missing `alt` | Descriptive `alt`, plus `width`/`height` |
| `<font color>` | `<strong>` (colour comes later with CSS) |
| "Click here" links | Descriptive link text |
| Unclosed `<p>` and `<tr>` | Closed |
| `<table border="1">` with data cells only | `<caption>`, `<th scope="row">`, no `border` attribute |
| Input with only a placeholder; `<div onclick>` button | `<form>`, `<label>`, `type="email"`, `<button type="submit">` |
| `<center>` | Removed; `<footer>` |
