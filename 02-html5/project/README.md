# Course project: ShopLite milestone 1 (static pages)

**ShopLite** is the store students build through the whole React Track. In this course they build it as plain HTML:
every page, semantic, accessible and valid, with real forms, media and maps. There's no design yet. Styling is
milestone 2 in the CSS course.

| | |
|---|---|
| Starter | `starter/` (images, media, product data, page list, training server) |
| Reference build | [`../../shoplite/`](../../shoplite/) (the version tagged `m1-html5`) |
| Uses | Sessions 1–4: semantic structure, images, links, tables, forms, media, SVG, maps, offline |
| Hand-in | A zip or a Git repository of the site, plus the validator report |

## Brief

ShopLite sells keyboards, mice, audio gear and desk accessories online across Egypt. The owner needs the first
version of the site as HTML so the design team (next course) can style it. Build every page listed in
`starter/PAGES.md` with the products in `starter/data/products.json`.

## Requirements

1. **All pages** from `PAGES.md`, linked together, with the shared header, navigation, skip link and footer.
2. **Semantic HTML**: landmarks, one `<h1>` per page, no skipped heading levels, lists for groups of links.
3. **Images**: `<picture>` with WebP and JPG, `srcset`/`sizes`, `width`/`height`, `loading="lazy"` below the fold,
   correct `alt` (empty for decorative images and card images whose name is already a link).
4. **Tables** with a `<caption>` and `scope` on header cells.
5. **Forms**: a label for every control, fieldsets for groups, the right input types, validation attributes,
   `autocomplete`, `name` on every control; GET for search and filters, POST for everything that changes something.
6. **Media**: the tour video with captions, Arabic subtitles, a fallback and a transcript.
7. **SVG**: icons in a `<symbol>` sprite, hidden from screen readers when next to text.
8. **Map**: the OpenStreetMap embed with a `title`.
9. **Valid**: `npm run validate` shows no errors.
10. **Bonus**: offline catalogue (service worker + manifest + offline page).

## Milestones

| Checkpoint | After | Done when |
|---|---|---|
| A | Session 1 | All pages exist with the shared header and footer and working links |
| B | Session 2 | Home, products and the six product pages have their images, tables and text |
| C | Session 3 | Cart, checkout, sign-in, register, contact and admin forms work with `npm start`; the about page has the video |
| D | Session 4 | Validator clean; keyboard check done; bonus offline support |

## Grading rubric (100 points)

| Criterion | Excellent | Points |
|---|---|---|
| Completeness | Every page in `PAGES.md`, all products, all links work | 15 |
| Semantic structure | Correct landmarks, headings and lists on every page; breadcrumb and `aria-current` | 15 |
| Images | Responsive `<picture>`, sizes, lazy loading, correct `alt` everywhere | 10 |
| Tables and text tags | Captions, scopes, `<tfoot>`, `<figure>`, `<details>`, `<address>`, `<del>` used correctly | 10 |
| Forms | Labels, fieldsets, input types, validation, `autocomplete`, GET/POST chosen correctly | 20 |
| Media and SVG | Captioned video with subtitles and transcript; accessible SVG icons; map with a title | 10 |
| Accessibility | Works with the keyboard only, skip link, focus visible, sensible reading order | 10 |
| Valid, clean code | No validator errors, consistent indentation, lowercase tags, meaningful file names | 10 |
| Bonus: offline | Service worker caches the catalogue; manifest; offline page | +5 |

## Presentation (5 minutes per student)

1. Show the home page, a product page and the checkout with the keyboard only.
2. Submit the checkout and show the server's terminal.
3. Run the validator.
4. Explain one decision: a heading structure, an `alt` text, or GET vs POST.

## Instructor notes

- The reference build passes html-validate and a headless test (every page loads, no broken links, forms post and
  redirect, offline catalogue works).
- Common problems: card images with `alt` repeating the product name (it's read twice next to the linked name), forms
  without `name`, `type="text"` for phone and email, tables without captions, several `<h1>`s per page.
- Students keep this project: the CSS course styles **their own** pages, so encourage clean, consistent HTML.
