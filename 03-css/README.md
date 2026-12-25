# Course 03: CSS Essentials

Four sessions that take students from their first CSS rule to responsive, accessible, themed and animated sites
written in Sass. The course project is milestone 2 of **ShopLite**: students style the pages they built in the
HTML course.

| Session | Title | Guide | Slides | Code |
|---|---|---|---|---|
| 1 | Introduction to CSS3 | `session-01/instructor-guide.pdf` | `session-01/slides.pptx` | `session-01/code/` |
| 2 | Building Responsive and Accessible Layouts | `session-02/instructor-guide.pdf` | `session-02/slides.pptx` | `session-02/code/` |
| 3 | Responsive Design and Frameworks | `session-03/instructor-guide.pdf` | `session-03/slides.pptx` | `session-03/code/` |
| 4 | Advanced CSS Techniques | `session-04/instructor-guide.pdf` | `session-04/slides.pptx` | `session-04/code/` |
| — | Course project: ShopLite milestone 2 | `project/README.md` | — | `project/starter/`, reference in `../shoplite/` |

Each session's source is `content.md`. Rebuild the PDFs and decks after editing:

```bash
npm run build -- 03-css
```

## Topics

**Session 1:** what CSS is and the three ways to add it · the cascade, specificity and inheritance · colours
(named, hex, `rgb()`, `hsl()`, `oklch()`, contrast) · text and fonts (`rem`/`em`, web fonts, line length) ·
applying style maintainably · display and visibility · the `display` property · Grid · Flexbox · links and lists ·
advanced selectors (`:is()`, `:where()`, `:has()`, combinators) · attribute selectors · navigation bars

**Session 2:** browser capabilities (`@supports`, Baseline, vendor prefixes, Autoprefixer) · background images,
gradients and opacity · designing for accessibility (contrast, focus, user preferences) · the box model,
`box-sizing` and logical properties · positioning (relative, absolute, fixed, sticky, `z-index`, stacking contexts) ·
pseudo-classes and pseudo-elements · styling images (`object-fit`, `aspect-ratio`, hover effects) · transitions ·
transforms · accessible navigation activity

**Session 3:** responsive principles (fluid grids, flexible media, the viewport meta tag) · media queries,
breakpoints in `rem` and range syntax · responsive layouts with Grid and Flexbox, layouts without media queries,
container queries · CSS frameworks (Bootstrap and Foundation compared with plain CSS) · different devices and
viewports (DevTools device mode, touch, hover, pointer) · responsive images and media · accessibility in responsive
design (zoom, reflow, target size) · practical lab

**Session 4:** transitions and animations · keyframes, skeleton loaders, scroll-driven animations, reduced motion ·
custom properties, design tokens and a dark theme · multi-column layout, advanced Grid and subgrid · filters and
blend modes · preprocessors: Sass (`@use`, partials, maps, mixins, functions) and Less · performance (critical CSS,
`content-visibility`, `will-change`, minifying) · practical lab

## Deprecated → Modern boxes

| Session | Deprecated | Replaced by |
|---|---|---|
| 1 | `clip: rect()` | `clip-path` |
| 1 | Floats for page layout | Flexbox and Grid |
| 2 | Hand-written vendor prefixes | Autoprefixer with a browserslist |
| 3 | Separate mobile sites (`m.` domains) and user-agent sniffing | One responsive site |
| 4 | Sass `@import` and node-sass (LibSass) | `@use`/`@forward` and Dart Sass |

## Labs and assignments

| Session | In class | Assignment |
|---|---|---|
| 1 | Style an article; navigation bar and product grid | Homework one: style your profile page |
| 2 | Product card; accessible navigation activity (disclosure menu) | Homework two: hero banner and product section |
| 3 | Lab: responsive product page with Grid and media queries | Homework three: make it responsive |
| 4 | Lab: Desk Week page (tokens, dark theme, frosted header, staggered cards, skeleton, reduced motion) | Homework four: a Sass design system with themes and animations |

## Running the code

- Most examples open with **Live Server** in VS Code, or by double-clicking the HTML file.
- `session-02/code/examples/01-browser-support/prefixes` runs Autoprefixer: `npm install`, then `npm run build`.
- `session-03/code/examples/06-frameworks` uses local copies of Bootstrap 5.3 and Foundation 6.9 in `vendor/`, so it
  works offline.
- `session-04/code/examples/07-sass` and `08-less` ship with their compiled output in `dist/`; `npm install` then
  `npm run build` rebuilds it. The Less example's README explains why `min(100% - 2rem, 60rem)` has to be escaped.
- HTML is checked with **html-validate** (repo `.htmlvalidate.json`), CSS with **stylelint**
  (`stylelint-config-standard`, and `stylelint-config-standard-scss` for `.scss` files; repo `.stylelintrc.json`).

## Beyond the outline

Added because a modern React developer needs them: `oklch()` colours, `:is()`/`:where()`/`:has()`, logical
properties, cascade layers, container queries, range media queries, `clamp()` type scales, `prefers-*` media features
and `forced-colors`, subgrid, scroll-driven animations, Dart Sass modules, and the ShopLite project.
