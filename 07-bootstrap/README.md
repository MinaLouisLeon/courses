# Course 07: Bootstrap

Four sessions on Bootstrap 5.3: setup and essentials, components and utilities, advanced components with theming
and accessibility, and responsive design. Every task and lab has a **Checks** panel that runs in the browser (structure,
layout at the current window width, contrast), so students see their progress as they work; several checks change
with the window width, so pages must pass at phone and desktop widths. The course project is milestone 5 of
**ShopLite**: its whole interface rebuilt with Bootstrap and a Sass theme.

| Session | Title | Guide | Slides | Code |
|---|---|---|---|---|
| 1 | Bootstrap Essentials | `session-01/instructor-guide.pdf` | `session-01/slides.pptx` | `session-01/code/` |
| 2 | Components, Utilities and the Grid | `session-02/instructor-guide.pdf` | `session-02/slides.pptx` | `session-02/code/` |
| 3 | Advanced Bootstrap Components | `session-03/instructor-guide.pdf` | `session-03/slides.pptx` | `session-03/code/` |
| 4 | Responsive Design with Bootstrap | `session-04/instructor-guide.pdf` | `session-04/slides.pptx` | `session-04/code/` |
| — | Course project: ShopLite milestone 5 | `project/README.md` | — | `project/starter/`, reference in `../shoplite/` |

Each session's source is `content.md`. Rebuild the PDFs and decks after editing:

```bash
npm run build -- 07-bootstrap
```

Every example, task and lab works offline and straight from the file system (`file://`): each session's `code/vendor/`
holds Bootstrap 5.3.9 and Bootstrap Icons 1.13.2. The Sass examples (Session 1 `02-npm-and-sass`, Session 3
`08-theming-sass`, Session 4 `06-device-customization`) are small npm projects with their CSS already compiled.

## Topics

**Session 1:** what Bootstrap is, versions (5.3 today, Bootstrap 6 in alpha) · setup from a CDN, local files, npm and
Sass · the starter template · containers, breakpoints, Reboot and typography · the grid · content (images, tables,
figures) · forms and validation · colour modes · right-to-left pages · browser support and Browserslist · Homework one:
a contact page

**Session 2:** components (alerts, badges, buttons, button groups, navs and tabs, list groups, progress, spinners,
toasts, placeholders) · utilities (spacing, display, flex, colour, borders, sizing, position, text) · helpers (ratio,
stacks, stretched link, visually hidden, text truncation, focus ring) · Bootstrap Icons (font, SVG, sprite) · cards and
the grid system · Homework two: a product listing page

**Session 3:** modals (structure, options, sizes, forms, events) · tooltips and popovers (opt-in) and dropdowns ·
responsive navbars, offcanvas menus and breadcrumbs · carousels and product galleries · collapse and accordions ·
customising with CSS variables, colour modes and Sass, and extensions · accessibility of interactive components ·
lab: a product page with every advanced component (homework three)

**Session 4:** the grid at every breakpoint (row columns, order, offsets, nesting, responsive gutters) · responsive
forms (form grid, input types, autocomplete, full-width buttons) · responsive images (`srcset`, `sizes`, `<picture>`,
art direction, `object-fit`) and embeds (`.ratio`) · flexbox utilities · mobile-first design and display utilities ·
customising for devices (breakpoints, the utility API, breakpoint mixins, media features, container queries, colour
modes) · lab: a responsive products page · the course project

## Deprecated → Modern boxes

jQuery-based Bootstrap → plain JavaScript · Bootstrap 4 class names → Bootstrap 5 · removed Bootstrap 3 and 4
components (jumbotron, media object, card decks, `badge-pill`, `sr-only`…) → utilities and new components · Glyphicons
→ Bootstrap Icons · `.navbar-dark`, `.carousel-dark`, `.dropdown-menu-dark` → `data-bs-theme` · auto-rotating hero
carousels → a static hero and user-controlled galleries · editing `bootstrap.css`, `!important` overrides and Less →
Sass variables and CSS variables · `col-xs-*` and push/pull → `col-*` and `order-*` · `.img-responsive` and
`.embed-responsive` → `.img-fluid` and `.ratio` · `hidden-xs`/`visible-md` and separate mobile sites → display
utilities and one responsive page

## Requirements

A current Chrome, Edge, Firefox or Safari with DevTools (the device toolbar is used all course), VS Code, and Node.js 22
for the Sass examples and the course project. Keep a real phone nearby for Session 4.
