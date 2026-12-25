# The same grid three ways

| File | Approach |
|---|---|
| `plain.html` + `plain.css` | Our own CSS: Grid `auto-fit` and a flex column card |
| `bootstrap.html` | Bootstrap 5.3: `.container`, `.row .row-cols-*`, `.col`, `.card`, utilities (`d-flex`, `mt-auto`) |
| `foundation.html` | Foundation 6: XY Grid (`.grid-x`, `.cell`, `small-up-1 medium-up-2 large-up-3`), `.card`, `.button` |

Open each one in DevTools device mode and compare how many columns appear at each width, and how much CSS was downloaded
(Network tab): plain CSS is about 1 KB, Bootstrap about 230 KB uncompressed, Foundation about 140 KB.
