# Task 02: code splitting and lazy loading

1. `ProductPage.tsx`: load `ReviewsPanel` with `lazy(loadReviews)` and `<Suspense>`, and preload it on pointer enter
   and focus.
2. `LazyImage.tsx`: write `useInView` with an `IntersectionObserver`, and render the image only once it's near the
   viewport.

```bash
npm run task tasks/02-splitting     # type check, then 6 tests
```

Then `npm run build`: the reviews panel is its own `.js` file in `dist/assets/`. Solution: `solutions/02-splitting/`.
