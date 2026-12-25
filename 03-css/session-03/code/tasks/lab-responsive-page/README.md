# Practical lab: a responsive product page with Grid and media queries

Open `index.html` with Live Server and DevTools device mode. Don't change the HTML. Work **mobile first**: style the
narrow layout first, then add `min-width` media queries.

| TODO | What |
|---|---|
| 1 | Header: a flex row that wraps (`flex-wrap`), cart pushed to the end |
| 2 | `.page`: `width: min(100% - 2rem, 75rem)`, centred, padding with `clamp()` |
| 3 | `.product`: a one-column grid with areas `gallery`, `details`, `specs` |
| 4 | At **40rem**: gallery and details side by side, specs full width below |
| 5 | At **60rem**: `.page` becomes `1fr 18rem` with the related products in a sidebar |
| 6 | `.related-list`: `repeat(auto-fit, minmax(min(100%, 10rem), 1fr))` |
| 7 | `h1` with `clamp()`; buttons and inputs at least 44 px tall; visible focus |

## Done when

- [ ] 320 px wide: one column, **no horizontal scrolling**, nothing cut off
- [ ] 768 px: photo and details side by side
- [ ] 1280 px: related products in a sidebar
- [ ] Zoom 200% at 1280 px: the layout switches to a narrower version and still works
- [ ] Tab through the page: the focus order matches the visual order
