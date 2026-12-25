# CSS performance checklist

## Loading
- [ ] One (or a few) **minified** stylesheets, compressed (gzip/brotli) by the server. No `@import` chains in plain CSS:
      each `@import` waits for the previous file.
- [ ] `<link rel="stylesheet">` in the `<head>`; critical above-the-fold CSS can be inlined for very fast first paint.
- [ ] Remove unused CSS (DevTools → **Coverage** shows how much is unused; tools such as PurgeCSS, or Tailwind's build).
- [ ] Fonts: WOFF2, only the weights you use, `font-display: swap`, `<link rel="preload">` for the main font,
      a fallback with similar metrics (`size-adjust`) to avoid layout shift.
- [ ] Images: right size (`srcset`), modern formats, `width`/`height` attributes (no layout shift).

## Rendering
- [ ] Animate `transform`/`translate`/`scale`/`rotate` and `opacity`; avoid animating `width`, `height`, `top`, `left`, `margin`.
- [ ] `content-visibility: auto` for long lists and sections below the fold.
- [ ] `will-change` only right before an animation, on few elements.
- [ ] Avoid huge `box-shadow`/`filter: blur()` animations on big areas, especially on phones.
- [ ] Keep selectors simple: very deep descendant selectors cost more to match (rarely a problem today, but `*` inside
      complex selectors on huge pages can be).

## Measuring
- [ ] Lighthouse (DevTools) for Core Web Vitals: **LCP** (largest paint), **CLS** (layout shift), **INP** (responsiveness).
- [ ] Performance panel: look for long "Recalculate Style" and "Layout" bars during interactions.
- [ ] Test on a throttled CPU and network ("Slow 4G", "4× CPU slowdown"): your users' phones are slower than your laptop.
