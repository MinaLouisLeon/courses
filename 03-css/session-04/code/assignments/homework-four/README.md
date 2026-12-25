# Homework four: a Sass design system with themes and animations

Build a small **design system** for ShopLite in Sass, and a demo page that shows every part.

## Requirements

1. **Sass structure:** `src/` with partials (`_tokens`, `_mixins`, `_functions`, one partial per component) connected with
   `@use` / `@forward` (no `@import`). An npm `build` script compiles to `dist/`.
2. **Tokens:** colour, spacing, radius and breakpoint maps in Sass, output as **CSS custom properties** with `@each`.
3. **Themes:** light and dark by overriding custom properties on `[data-theme="dark"]`, also following
   `prefers-color-scheme` by default. Contrast of 4.5:1 in both themes.
4. **Components:** button (3 variants generated with `@each`), card, badge, alert. Use nesting, `&`, and at least one
   mixin with parameters and one function.
5. **Animations:** at least three: one transition, one keyframe animation, one staggered or scroll-driven animation; all
   respecting `prefers-reduced-motion`.
6. **Effects:** at least one `filter` or `backdrop-filter` and one `mix-blend-mode` or `background-blend-mode`.
7. **Layout:** a multi-column section and a Grid with `subgrid` or named areas.
8. **Performance:** a minified build; a Lighthouse report screenshot with Accessibility and Performance scores.

## Grading

| Criterion | Points |
|---|---|
| Sass structure with modules and a build script | 15 |
| Tokens as maps and custom properties | 15 |
| Light/dark themes with good contrast | 15 |
| Components with nesting, mixins, functions, @each | 20 |
| Animations with reduced-motion support | 15 |
| Filters/blend modes and advanced layout | 10 |
| Minified build and Lighthouse report | 10 |
