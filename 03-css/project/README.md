# Course project: ShopLite milestone 2 (styled)

In the HTML course students built every ShopLite page as plain, valid HTML. Now they design it: a responsive,
accessible, themed store written in Sass, with no framework. The HTML content stays the same; only classes, a few
wrappers, the stylesheet and the menu script are added.

| | |
|---|---|
| Starter | `starter/` (Sass structure with the brand tokens, class-hook list, menu script, text-free hero image) |
| Reference build | [`../../shoplite/`](../../shoplite/) (milestone 2; source in `shoplite/scss/`) |
| Milestone 1 snapshot | `../../02-html5/project/reference-m1-html5.zip`, for students who need a fresh start |
| Uses | Sessions 1–4: cascade, selectors, Flexbox, Grid, box model, positioning, media and container queries, custom properties, animations, Sass |
| Hand-in | A zip or a Git repository with `scss/` and the compiled `css/styles.css`, plus screenshots at 375 px and 1280 px |

## Brief

The ShopLite owner liked the HTML version. Now customers have to *want* to shop there. Style every page so it looks
like one brand, works from a 320 px phone to a wide desktop, in light and dark mode, with the keyboard, with
reduced motion and when printed. Use the colours, spacing and breakpoints in `starter/scss/abstracts/_tokens.scss`.

## Requirements

1. **One stylesheet** built from Sass partials (`npm run build:css`), linked from every page. No inline styles, no
   `style` attributes, no CSS framework.
2. **Structure**: the partial folders and cascade layers from the starter (`reset, base, layout, components, pages,
   utilities`). Tokens become custom properties in `base/_properties.scss`.
3. **Sass**: `@use`/`@forward` only (no `@import`), at least the `rem()` and `space()` functions and the `up()`,
   `focus-ring` and `motion-ok` mixins, nesting no deeper than three levels.
4. **Responsive, mobile first**: no horizontal scrolling at 320 px on any page; breakpoints in `rem`; product grids
   with `auto-fill`/`minmax()`; at least one **container query** (the product card).
5. **Header**: a Menu button below `md` that opens and closes the navigation (`menu.js` given); one row from `md`;
   the current page marked with `aria-current`. Without JavaScript the navigation is still reachable.
6. **Dark mode** with `prefers-color-scheme`, by changing custom properties, not by repeating rules.
7. **Accessibility**: text contrast at least 4.5:1 (3:1 for large text and UI), a visible focus ring everywhere,
   44 × 44 px targets, logical properties (`margin-inline`, `padding-block`…) so an Arabic version would flip.
8. **Motion**: the hero entry animation and button/card transitions, all switched off with
   `prefers-reduced-motion`.
9. **Forms and tables**: styled fields with `:user-invalid`, labels beside fields on wide screens, the cart table
   readable on a phone.
10. **Preferences**: `forced-colors` keeps borders and focus visible; a print style without navigation and buttons.
11. **Clean CSS**: stylelint (`stylelint-config-standard-scss`) passes on the Sass source, and html-validate still passes.
12. **Bonus**: a manual theme switch (a button that sets `data-theme` and remembers the choice), or a scroll-driven
    animation with a fallback.

## Checkpoints

| Checkpoint | After | Done when |
|---|---|---|
| A | Session 1 | Hooks added to every page; reset, typography, colours; the header nav and the product grid laid out with Flexbox and Grid |
| B | Session 2 | Box model and positioning sorted: hero with overlay, buttons, cards, focus styles, contrast checked |
| C | Session 3 | Mobile first on every page: Menu button, media queries in `rem`, the card container query, nothing overflows at 320 px |
| D | Session 4 | Moved to Sass partials and layers; dark mode via custom properties; animations with reduced motion; print and forced colours |

## Grading rubric (100 points)

| Criterion | Excellent | Points |
|---|---|---|
| Visual consistency | Every page uses the same tokens, spacing and components; it looks like one brand | 15 |
| Responsive layout | Works from 320 px to 1440 px; Grid and Flexbox chosen well; container query on cards; no overflow | 20 |
| Header and navigation | Menu button works with mouse, keyboard and Escape; usable without JavaScript; `aria-current` styled | 10 |
| Accessibility | Contrast, focus ring, target sizes, logical properties, `forced-colors` | 15 |
| Theming | Custom properties drive light and dark mode; no duplicated rules | 10 |
| Motion | Purposeful transitions and the hero animation; `prefers-reduced-motion` respected | 10 |
| Sass architecture | Partials, layers, `@use`/`@forward`, functions and mixins used where they help, shallow nesting | 10 |
| Clean code | stylelint and html-validate pass; meaningful class names; no `!important` without a reason | 10 |
| Bonus | Theme switch with saved choice, or scroll-driven animation with fallback | +5 |

## Presentation (5 minutes per student)

1. Resize one page from 1280 px down to 320 px in DevTools, then open and close the menu with the keyboard.
2. Switch DevTools to dark mode and reduced motion, and show what changes.
3. Open one Sass partial and explain how a token travels: Sass map → custom property → rule.
4. Explain one decision: a breakpoint, a Grid track definition, or where a container query beats a media query.

## Instructor notes

- The reference build compiles with Dart Sass, passes html-validate, has no horizontal overflow at 320 px on any of
  its 18 pages, and passes the headless test (pages load, links work, forms post and redirect, offline catalogue
  still works with the new cache name).
- Common problems:
  - Background colours set in a lower layer than the component that also sets them. The later layer wins,
    whatever the specificity. (The reference header search field shows this, with a comment.)
  - Visually hidden labels inside a scrolling table widen the whole page: the scroll box needs `position: relative`.
  - A hero image with words baked in: text over text fails contrast. Use the starter's text-free hero images.
  - Forgetting to bump the service worker cache, so returning visitors see unstyled pages.
  - Dark mode done with a second copy of every rule instead of swapping custom properties.
- Students keep their project: in the JavaScript course they make the filters, cart and theme switch work, and in
  the React course ShopLite becomes components.
