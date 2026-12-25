# Less example

```bash
npm install
npm run build   # styles.less → dist/styles.css
```

Less was very popular around Bootstrap 3 (which was written in Less). Bootstrap moved to Sass in version 4, and most
projects today use Sass or plain CSS with custom properties. You'll still meet Less in older projects and some
component libraries (Ant Design was built with Less).

## A Less trap

Less tries to calculate maths it sees. Without the escape, `width: min(100% - 2rem, 60rem)` compiles to
`min(98%, 60rem)`: Less subtracted 2 from 100 and kept the %. Wrap modern CSS functions that mix units in `~"…"` so
Less passes them through unchanged. (Sass leaves `min()`, `max()` and `clamp()` alone.)
