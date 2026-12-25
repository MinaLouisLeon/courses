---
track: React Track
course: Bootstrap
courseShort: BS
courseNo: "07"
session: 2
title: Components, Utilities and the Grid
subtitle: Building interfaces from Bootstrap's parts
glyph: "B"
version: "1.0"
objectives:
  - Use Bootstrap's everyday components - alerts, badges, buttons and button groups, list groups, navs and tabs, pagination, progress, spinners, toasts and placeholders - with the right accessibility attributes
  - Style layouts and details with utility classes for spacing, colour, borders, shadows, display, sizing, position, flex and text
  - Use Bootstrap's helpers - ratio, stacks, stretched links, visually hidden, truncation, sticky positioning - to solve common layout problems
  - Add Bootstrap Icons as a font, as inline SVG or from a sprite, accessibly
  - Build cards, and lay them out with the full grid system - row columns, auto-layout, offsets, ordering, nesting, alignment and gutters
prerequisites:
  - "Session 1: setup, containers, the basic grid, content and forms"
materials:
  - "`slides.pptx`: presentation deck"
  - "`code/examples/`: alerts, badges and buttons; navs, lists, progress and spinners; toasts and placeholders; utilities; helpers; icons; cards; the grid system"
  - "`code/tasks/` and `code/solutions/`: components on a product page, an order summary with utilities only, a product card grid"
  - "`code/assignments/homework-two/`: the product listing page"
outline:
  - Getting Started with Components
  - Utilities
  - Helpers in Bootstrap
  - Bootstrap Icons
  - Cards and Grid System in Bootstrap
flow:
  - "Components: alerts, badges, buttons and groups"
  - "List groups, navs and tabs, pagination, progress, spinners, toasts, placeholders; task 01"
  - "Utilities: spacing, colour, borders, display, sizing, position, flex; task 02"
  - "Helpers: ratio, stacks, stretched link, visually hidden, truncation"
  - "Bootstrap Icons: font, SVG, sprite, accessibility"
  - "Cards, then the grid in full; task 03"
  - "Quiz and homework two"
titleNotes: |
  Session 1 gave students the layout and forms. This session gives them the parts that make up most interfaces:
  components for whole pieces of UI, utilities for the details, and cards in a grid, which is half of ShopLite.
agendaNotes: |
  Five outline topics with three hands-on tasks. Components and the grid take the most time; utilities and helpers
  are quick to show and students learn them by using them in the tasks.
---

# Components, Utilities and the Grid

Most interfaces are built from a small set of parts: messages (alerts, toasts), labels (badges), actions (buttons),
lists, navigation, progress indicators, and cards. Bootstrap ships each of them as a **component**: documented HTML
with classes, and (for a few) a small JavaScript plugin. **Utilities** fill the gaps between components, so you rarely
need custom CSS for spacing, colour or alignment. **Helpers** solve recurring layout problems (a 16:9 video, a whole card
that's clickable). **Bootstrap Icons** adds over 2,000 icons. And **cards in a grid** give ShopLite its product pages.

The habit to teach: before writing CSS, check whether a component, utility or helper already does it.

::: tip
Teach components by opening their page in the docs side by side with the example file. Each docs page has the same
structure: an example, variations, accessibility notes, CSS variables, and (for interactive components) the JavaScript
API.
:::

::: ar
أغلب الواجهات تُبنى من أجزاء قليلة: رسائل وشارات وأزرار وقوائم وتنقل ومؤشرات تقدم وبطاقات. Bootstrap يقدم كل جزء كـ component جاهز.
الـ utilities تملأ الفراغات بين الـ components فلا تحتاج CSS خاصة للمسافات والألوان والمحاذاة، والـ helpers تحل مشاكل متكررة، و Bootstrap Icons فيها أكثر من 2000 أيقونة، والبطاقات داخل الـ grid تبني صفحات منتجات ShopLite.
العادة التي نعلمها: قبل كتابة CSS، ابحث هل يوجد component أو utility يفعل ذلك.
:::

```slide
type: section
title: Getting Started with Components
subtitle: The parts most interfaces are made of
```

## Getting Started with Components

### Alerts

An alert is a contextual message: `.alert` plus a colour (`.alert-success`, `-danger`, `-warning`, `-info`,
`-primary`...). Inside, `.alert-heading` and `.alert-link` style headings and links to match.

```html
<div class="alert alert-success" role="alert">Your order <strong>SL-1042</strong> has been placed.</div>

<div class="alert alert-primary alert-dismissible fade show" role="alert">
  New: cash on delivery up to 5,000 EGP.
  <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
</div>
```

- **Dismissible** alerts add `.alert-dismissible`, `.fade .show` (for the fade-out), and a `.btn-close` with
  `data-bs-dismiss="alert"`. The close button needs an `aria-label`: it has no visible text.
- `role="alert"` makes screen readers announce the message immediately. Use it for important, timely messages, not
  for permanent page content.
- Colour alone doesn't carry meaning for everyone: add an icon or words ("Only 3 left").

### Badges

A badge is a small label: `.badge` with a background. Since 5.3, **`.text-bg-{colour}`** sets the background and a
readable text colour in one class. `.rounded-pill` makes it a pill. Badges scale with their parent's font size, so a
badge in an `<h1>` is large.

```html
<span class="badge text-bg-danger">Sale</span>
<span class="badge rounded-pill text-bg-warning">−10%</span>
<button class="btn btn-outline-dark position-relative">
  <i class="bi bi-cart" aria-hidden="true"></i> Cart
  <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill text-bg-danger">
    3<span class="visually-hidden"> items</span>
  </span>
</button>
```

A notification count needs **visually hidden text**, or a screen reader says "Cart 3", which means nothing.

```slide
type: code
title: Alerts and badges
lang: html
file: examples/01-alerts-badges-buttons/index.html
steps:
  - caption: "**Alerts**: .alert and a colour; role=\"alert\" for timely messages."
    code: |
      <div class="alert alert-success" role="alert">
        Your order <strong>SL-1042</strong> has been placed.
      </div>
  - caption: "**Dismissible**: a .btn-close with data-bs-dismiss and an aria-label."
    code: |
      <div class="alert alert-primary alert-dismissible fade show" role="alert">
        New: cash on delivery up to 5,000 EGP.
        <button type="button" class="btn-close" data-bs-dismiss="alert"
                aria-label="Close"></button>
      </div>
  - caption: "**Badges**: .text-bg-* sets background and text colour; a count needs hidden text."
    code: |
      <span class="badge text-bg-danger">Sale</span>
      <span class="badge rounded-pill text-bg-warning">−10%</span>

      <span class="badge rounded-pill text-bg-danger">
        3<span class="visually-hidden"> items</span>
      </span>
notes: |
  Click the close button in the example, then inspect the DOM: Bootstrap removed the alert element entirely.
```

### Buttons and button groups

`.btn` plus a variant: `.btn-primary`, `-secondary`, `-success`, `-danger`, `-warning`, `-info`, `-light`, `-dark`,
`-link`, or an **outline** version (`.btn-outline-primary`). Sizes: `.btn-lg`, `.btn-sm`.

- Use a `<button>` for actions and an `<a>` for navigation; both can look like buttons. Always set `type` on a
  `<button>` (`type="button"` unless it submits a form).
- **Disabled**: the `disabled` attribute on a button; on a link, `.disabled` and `aria-disabled="true"`.
- **Block buttons**: `d-grid gap-2` on a wrapper makes buttons full width; `d-md-block` returns them inline from md.
- **Toggle buttons**: `data-bs-toggle="button"` with `aria-pressed`.
- **Button groups**: `.btn-group` with `role="group"` and an `aria-label` joins buttons into one control (a quantity
  stepper, a view switcher). `.btn-toolbar` holds several groups.
- **Radio and checkbox buttons**: `.btn-check` on the input hides it and its `<label class="btn">` becomes the button,
  so the control stays a real, accessible radio.

```slide
type: code
title: Buttons and button groups
lang: html
file: examples/01-alerts-badges-buttons/index.html
steps:
  - caption: "**Variants** and **sizes**; a link styled as a button."
    code: |
      <button type="button" class="btn btn-primary">Add to cart</button>
      <button type="button" class="btn btn-outline-secondary btn-sm">Save</button>
      <a href="cart.html" class="btn btn-link">View cart</a>
  - caption: "**Full width** on phones, inline from md."
    code: |
      <div class="d-grid gap-2 d-md-block">
        <button type="button" class="btn btn-primary">Checkout</button>
        <button type="button" class="btn btn-outline-primary">Continue shopping</button>
      </div>
  - caption: "A **group** with a label; **radio buttons** that look like buttons."
    code: |
      <div class="btn-group" role="group" aria-label="View">
        <input type="radio" class="btn-check" name="view" id="view-grid" checked />
        <label class="btn btn-outline-primary" for="view-grid">Grid</label>
        <input type="radio" class="btn-check" name="view" id="view-list" />
        <label class="btn btn-outline-primary" for="view-list">List</label>
      </div>
notes: |
  Tab to the radio group in the example and use the arrow keys: it behaves as a real radio group, because it is one.
```

### List groups, navs and tabs, pagination

- **List group**: `.list-group` with `.list-group-item`s. Add `.list-group-item-action` for clickable items (links or
  buttons), `.active` with `aria-current="true"` for the selected one, `.list-group-flush` to remove the outer borders
  (inside cards), and badges or `d-flex justify-content-between` for counts and prices.
- **Navs**: `.nav` with `.nav-item` and `.nav-link`; styles `.nav-tabs`, `.nav-pills`, `.nav-underline`. Mark the
  current page with `.active` and `aria-current="page"`, and wrap site navigation in `<nav aria-label>`.
- **Tabs that switch content** use the Tab plugin: buttons with `data-bs-toggle="tab"` and `data-bs-target`, panes
  with `.tab-pane`, and the ARIA roles `tablist`, `tab` and `tabpanel`. Bootstrap updates `aria-selected` and supports
  the arrow keys.
- **Pagination**: `.pagination` with `.page-item` and `.page-link` inside `<nav aria-label>`; `.active` with
  `aria-current="page"` on the current page, `.disabled` on Previous when you're on page 1.

```slide
type: code
title: List groups, tabs and pagination
lang: html
file: examples/02-navs-lists-progress/index.html
steps:
  - caption: "A **list group** of filters; the current one is .active with aria-current."
    code: |
      <div class="list-group">
        <a href="#" class="list-group-item list-group-item-action active" aria-current="true">All products</a>
        <a href="#" class="list-group-item list-group-item-action">Audio</a>
        <a href="#" class="list-group-item list-group-item-action">Bags</a>
      </div>
  - caption: "**Tabs** with the Tab plugin: data-bs-toggle=\"tab\" and ARIA roles."
    code: |
      <ul class="nav nav-tabs" role="tablist">
        <li class="nav-item" role="none">
          <button class="nav-link active" data-bs-toggle="tab" data-bs-target="#desc"
                  type="button" role="tab" aria-controls="desc" aria-selected="true">Description</button>
        </li>
      </ul>
      <div class="tab-content">
        <div class="tab-pane fade show active" id="desc" role="tabpanel" tabindex="0">…</div>
      </div>
  - caption: "**Pagination** inside a labelled nav."
    code: |
      <nav aria-label="Product pages">
        <ul class="pagination">
          <li class="page-item disabled"><span class="page-link">Previous</span></li>
          <li class="page-item active" aria-current="page"><span class="page-link">1</span></li>
          <li class="page-item"><a class="page-link" href="?page=2">2</a></li>
        </ul>
      </nav>
notes: |
  In the example, click a tab and watch aria-selected change in DevTools. Then use the arrow keys between tabs.
```

### Progress, spinners, toasts and placeholders

- **Progress**: `.progress` (with `role="progressbar"`, an `aria-label` and the `aria-valuenow/min/max` values) and a
  `.progress-bar` whose `width` style is the percentage. `.progress-bar-striped .progress-bar-animated` add movement.
- **Spinners**: `.spinner-border` or `.spinner-grow`, with `role="status"` and visually hidden "Loading…" text. In a
  button, add `aria-hidden="true"` to the spinner and put the status text beside it.
- **Toasts**: small notifications ("Added to your cart") in a `.toast-container` fixed to a corner. They need one line of
  JavaScript to show: `bootstrap.Toast.getOrCreateInstance(element).show()`. Use `role="status"` with
  `aria-live="polite"` for routine messages (`role="alert"` interrupts).
- **Placeholders**: grey shapes that stand in for content while it loads (`.placeholder` with a width such as `.col-8`,
  and `.placeholder-glow` or `.placeholder-wave`). Hide them from screen readers with `aria-hidden="true"`.

```slide
type: code
title: Progress, spinners and toasts
lang: html
file: examples/02-navs-lists-progress/ · examples/03-toasts-placeholders/
steps:
  - caption: "**Progress**: role, label and values on .progress; the width on the bar."
    code: |
      <div class="progress" role="progressbar" aria-label="Progress to free delivery"
           aria-valuenow="65" aria-valuemin="0" aria-valuemax="100">
        <div class="progress-bar bg-success" style="width: 65%">65%</div>
      </div>
  - caption: "A **spinner** in a button: hidden spinner, visible status."
    code: |
      <button class="btn btn-primary" type="button" disabled>
        <span class="spinner-border spinner-border-sm" aria-hidden="true"></span>
        <span role="status">Placing order…</span>
      </button>
  - caption: "A **toast**, shown with one line of JavaScript."
    code: |
      <div class="toast-container position-fixed bottom-0 end-0 p-3">
        <div id="added" class="toast" role="status" aria-live="polite" aria-atomic="true">
          <div class="toast-body">Added Arc LED desk lamp to your cart.</div>
        </div>
      </div>
      <script>
        bootstrap.Toast.getOrCreateInstance(document.getElementById("added")).show();
      </script>
notes: |
  A toast is the right feedback for ShopLite's "Add to cart": it doesn't move the page, and it disappears by itself.
  Milestone 5 uses one.
```

```slide
type: cards
title: Components at a glance
cards:
  - title: "Messages"
    text: "Alerts (in the page), toasts (in a corner)."
    icon: "!"
    color: danger
  - title: "Actions"
    text: "Buttons, button groups, radio buttons."
    icon: "→"
  - title: "Lists and navigation"
    text: "List groups, navs, tabs, pagination."
    icon: "≡"
    color: teal
  - title: "Waiting"
    text: "Progress bars, spinners, placeholders."
    icon: "◐"
notes: |
  Every one of these has a "Accessibility" section in the docs. Read it with students for alerts and toasts.
```

```slide
type: lab
label: Task
title: "Task 01: components on a product page"
goal: Turn the KX-80 page's parts into components.
tasks:
  - "Open `code/tasks/01-components/index.html`"
  - "A dismissible info alert; Sale and stock badges"
  - "A quantity button group with labels"
  - "Large primary and outline buttons; a list group"
  - "A 65% progress bar with role and aria values"
  - "A toast in a fixed .toast-container"
starter: code/tasks/01-components/
done:
  - "All 11 checks pass"
  - "Clicking Add to cart shows the toast"
notes: |
  The script for the quantity and the toast is given. Check 11 clicks the button itself. Solution in
  code/solutions/01-components/.
```

::: task Task 01: Components on a product page
`code/tasks/01-components/index.html` is the KX-80 keyboard page with its layout done but no components. Make the promo a
dismissible info alert, add a red Sale badge and a warning badge for "Only 3 left", turn the quantity controls into a
labelled `.btn-group`, make "Add to cart" a large primary button and "Save" a large outline button, turn the features
into a list group, add a 65% progress bar with its ARIA attributes, and turn `#added` into a toast in a fixed
`.toast-container` (the script that shows it is given).
:::

::: solution
```html
<div id="promo" class="alert alert-info alert-dismissible fade show" role="alert">
  Free delivery on orders from 1,000 EGP.
  <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
</div>
…
<span id="sale-badge" class="badge text-bg-danger">Sale</span>
<p id="stock"><span class="badge text-bg-warning">Only 3 left</span></p>
<div id="qty" class="btn-group" role="group" aria-label="Quantity">
  <button type="button" id="minus" class="btn btn-outline-secondary" aria-label="One less">−</button>
  <span id="qty-value" class="btn btn-outline-secondary disabled" aria-live="polite">1</span>
  <button type="button" id="plus" class="btn btn-outline-secondary" aria-label="One more">+</button>
</div>
<div id="actions" class="mt-3 d-grid gap-2 d-sm-flex">
  <button type="button" id="add" class="btn btn-primary btn-lg">Add to cart</button>
  <button type="button" id="wish" class="btn btn-outline-secondary btn-lg">Save</button>
</div>
<ul id="features" class="list-group mt-4">
  <li class="list-group-item">Quiet switches</li> …
</ul>
<div id="free-delivery" class="progress mt-4" role="progressbar" aria-label="Progress to free delivery"
     aria-valuenow="65" aria-valuemin="0" aria-valuemax="100">
  <div class="progress-bar bg-success" style="width: 65%">650 of 1,000 EGP</div>
</div>
…
<div id="toast-area" class="toast-container position-fixed bottom-0 end-0 p-3">
  <div id="added" class="toast" role="status" aria-live="polite" aria-atomic="true">
    <div class="d-flex">
      <div class="toast-body">Added KX-80 mechanical keyboard to your cart.</div>
      <button type="button" class="btn-close me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
    </div>
  </div>
</div>
```
:::

::: deprecated Removed Bootstrap 3 and 4 components → utilities and new components
#### What it is
Several components from earlier versions no longer exist in Bootstrap 5 (`examples/legacy/v3-v4-components.html`):

| Old | Bootstrap 5 |
|---|---|
| `.badge-primary`, `.badge-pill` (v4) | `.text-bg-primary`, `.rounded-pill` |
| `.jumbotron` (v4) | Utilities: `p-5 mb-4 bg-body-tertiary rounded-3` |
| `.media`, `.media-body` (v4) | Flex utilities: `d-flex gap-3`, `flex-shrink-0` |
| `.card-deck`, `.card-columns` (v4) | The grid (`row row-cols-* g-4`) with `h-100` cards |
| `.panel`, `.well`, `.thumbnail` (v3) | `.card` |
| `.label` (v3) | `.badge` |
| `.sr-only` (v3, v4) | `.visually-hidden` |

#### Why it's deprecated
Each was a special case that utilities and the grid now cover more flexibly. A media object is just a flex row; a
jumbotron is just padding and a background. Fewer components means less CSS to download and less to learn.

#### What replaced it
The utilities and components in the table. The v5 migration guide lists each change.

#### When you'll still see it
In older templates and admin themes, and in snippets from tutorials and AI assistants. If a component renders unstyled,
check whether it was removed in v5.
:::

```slide
type: compare
title: Removed components and their replacements
left:
  label: Bootstrap 3 and 4
  color: danger
  title: Special components
  items:
    - ".jumbotron, .media, .card-deck"
    - ".badge-primary, .badge-pill, .label"
    - ".panel, .well; .sr-only"
right:
  label: Bootstrap 5
  color: teal
  title: Utilities and fewer components
  items:
    - "p-5 bg-body-tertiary; d-flex gap-3; the grid"
    - ".text-bg-primary, .rounded-pill, .badge"
    - ".card; .visually-hidden"
notes: |
  The Deprecated → Modern box. Open the legacy example: each old component renders with no styling at all.
```

::: ar
الـ components الأساسية: alert لرسالة في الصفحة (role="alert" للرسائل المهمة فقط)، و badge لعلامة صغيرة (text-bg-* يضبط الخلفية ولون النص)، و btn بألوانه وأحجامه، و btn-group مع role="group" و aria-label.
القوائم: list-group للفلاتر، و nav-tabs مع Tab plugin والأدوار tablist و tab و tabpanel، و pagination داخل nav عليه aria-label.
الانتظار: progress مع role="progressbar" وقيم aria، و spinner مع نص مخفي، و toast يظهر بسطر JavaScript واحد، و placeholder أثناء التحميل.
أجزاء قديمة أزيلت في Bootstrap 5 مثل jumbotron و media و card-deck و badge-pill و sr-only، واستُبدلت بالـ utilities.
:::

```slide
type: section
title: Utilities
subtitle: One class, one job
```

## Utilities

Utilities are single-purpose classes, each setting one CSS property (most with `!important`, so they win over
component styles). They follow patterns, so once students know the pattern they can guess the class:

| Group | Pattern | Examples |
|---|---|---|
| Spacing | `{m\|p}{t\|b\|s\|e\|x\|y}-{0–5\|auto}` | `mt-3`, `px-4`, `py-5`, `ms-auto`, `mb-0` |
| Colour | `text-{colour}`, `bg-{colour}`, `text-bg-{colour}` | `text-primary`, `bg-success-subtle`, `text-danger-emphasis` |
| Body colours | adapt to dark mode | `text-body-secondary`, `bg-body-tertiary` |
| Borders | `border`, `border-{side}`, `border-{colour}`, `border-{1–5}`, `rounded-{0–5\|circle\|pill}` | `border-top`, `rounded-3` |
| Shadows | `shadow-sm`, `shadow`, `shadow-lg`, `shadow-none` | |
| Display | `d-{value}`, `d-{bp}-{value}` | `d-none`, `d-md-block`, `d-flex`, `d-grid` |
| Flex | `justify-content-*`, `align-items-*`, `flex-grow-1`, `flex-shrink-0`, `gap-*`, `flex-wrap` | `d-flex justify-content-between` |
| Sizing | `w-{25\|50\|75\|100\|auto}`, `h-*`, `mw-100`, `vh-100` | `w-100`, `h-100` |
| Position | `position-{relative\|absolute\|fixed\|sticky}`, `top-0`, `start-50`, `translate-middle` | |
| Text | `text-{start\|center\|end}`, `fw-*`, `fs-*`, `text-uppercase`, `text-decoration-none`, `text-nowrap` | |
| Opacity, overflow, z-index | `opacity-50`, `bg-opacity-25`, `overflow-auto`, `z-3` | |
| Images | `object-fit-cover`, `object-fit-contain` | |
| Links and focus | `link-underline-opacity-25`, `link-offset-2`, `focus-ring` | |

Spacing sizes are steps of the base spacer (1rem): 0 = 0, 1 = 0.25rem, 2 = 0.5rem, 3 = 1rem, 4 = 1.5rem, 5 = 3rem.
**Start** and **end** (`ms-`, `pe-`, `text-start`) are logical, so they flip on right-to-left pages.

Most utilities accept a **breakpoint**: `d-none d-md-block`, `text-center text-md-start`, `mb-3 mb-lg-0`. That's how one
element adapts to screen sizes without a media query.

**When to stop**: an element with fifteen utility classes is hard to read and to change. When the same group of
utilities repeats, give it a component class of your own (or a React component, later in the track), or customise
Bootstrap's Sass. Utilities are best for one-off adjustments and layout glue.

```slide
type: diagram
title: Reading a spacing utility
steps:
  - caption: "**Property**, **side**, **size**: `mt-3` is margin-top, 1rem."
    nodes:
      - { id: p, label: "m · p", x: 0.4, y: 1.4, w: 3.4, h: 1.0, style: accent }
      - { id: s, label: "t b s e x y", x: 4.4, y: 1.4, w: 3.4, h: 1.0, style: teal }
      - { id: z, label: "0 1 2 3 4 5 auto", x: 8.4, y: 1.4, w: 3.6, h: 1.0, style: mist }
    edges:
      - [p, s]
      - [s, z]
  - caption: "Sizes step from 0 to 3rem. **s** and **e** (start, end) flip in right-to-left pages."
    nodes:
      - { id: p, label: "m · p", x: 0.4, y: 0.4, w: 3.4, h: 1.0, style: accent }
      - { id: s, label: "t b s e x y", x: 4.4, y: 0.4, w: 3.4, h: 1.0, style: teal }
      - { id: z, label: "0 1 2 3 4 5 auto", x: 8.4, y: 0.4, w: 3.6, h: 1.0, style: mist }
      - { id: a, label: "mt-3 → margin-top: 1rem", x: 0.4, y: 2.4, w: 5.4, h: 0.8, style: mist }
      - { id: b, label: "px-4 → padding left + right: 1.5rem", x: 6.2, y: 2.4, w: 5.8, h: 0.8, style: mist }
      - { id: c, label: "ms-auto → margin-start: auto (pushes right)", x: 0.4, y: 3.5, w: 7.0, h: 0.8, style: mist }
      - { id: d, label: "mb-0 → no bottom margin", x: 7.8, y: 3.5, w: 4.2, h: 0.8, style: mist }
    edges:
      - [p, s]
      - [s, z]
notes: |
  Open examples/04-utilities. Ask students to predict "pe-2" and "my-auto" before showing them.
```

```slide
type: code
title: Utilities at work
lang: html
file: examples/04-utilities/index.html
steps:
  - caption: "**Spacing**, **borders**, **shadows** and an adaptive background."
    code: |
      <section class="border rounded-3 shadow-sm p-4 bg-body-tertiary">
        <h2 class="h6 text-uppercase text-body-secondary mb-3">2 items</h2>
      </section>
  - caption: "**Flex** utilities: a row with an image, text that grows, and a price."
    code: |
      <div class="d-flex align-items-center gap-3">
        <img src="lamp-400.jpg" class="rounded flex-shrink-0" width="64" height="64" alt="" />
        <p class="flex-grow-1 mb-0">Arc LED desk lamp</p>
        <p class="mb-0 fw-semibold">650 EGP</p>
      </div>
  - caption: "**Responsive** utilities replace media queries."
    code: |
      <p class="text-center text-md-start mb-3 mb-lg-0">Free delivery from 1,000 EGP</p>
      <span class="d-none d-md-inline">Visible from md</span>
      <div class="w-100 position-relative">
        <span class="position-absolute top-0 end-0 badge text-bg-danger">Sale</span>
      </div>
notes: |
  Highlight mb-0 on paragraphs inside flex rows: Reboot gives every <p> a bottom margin, which pushes flex items off
  centre. It's the most common utility students forget.
```

```slide
type: cards
title: Utility groups
cards:
  - title: "Spacing"
    text: "m/p, side, size: mt-3, px-4, ms-auto, mb-0."
    icon: "="
  - title: "Colour and borders"
    text: "text-bg-primary, bg-success-subtle, border, rounded-3, shadow-sm."
    icon: "◐"
    color: teal
  - title: "Display and flex"
    text: "d-none d-md-block, d-flex, justify-content-between, gap-3."
    icon: "≡"
  - title: "Sizing and position"
    text: "w-100, h-100, position-absolute top-0 end-0."
    icon: "#"
    color: teal
notes: |
  The docs' Utilities section lists every group. Students don't need to memorise them; they need to know the patterns.
```

```slide
type: compare
title: Utilities or a class of your own?
left:
  label: Utilities
  color: teal
  title: One-off adjustments
  items:
    - "Spacing and alignment glue"
    - "Responsive tweaks: d-md-none"
    - "Prototypes, and Bootstrap's components"
right:
  label: Your own class
  color: accent
  title: Repeated patterns
  items:
    - "The same 10 classes on every card"
    - "Hard to read, hard to change"
    - "A component class, or Sass customisation"
notes: |
  In React (later in the track) the repeated group becomes a component, so the utilities live in one place.
```

```slide
type: lab
label: Task
title: "Task 02: an order summary with utilities only"
goal: Style a whole box without writing CSS.
tasks:
  - "Open `code/tasks/02-utilities/index.html`"
  - "The box: border, rounded-3, shadow-sm, p-4, bg-body-tertiary"
  - "Lines: d-flex align-items-center gap-3; text flex-grow-1; mb-0"
  - "Delivery and total: d-flex justify-content-between"
  - "A full-width checkout button with a lock icon"
starter: code/tasks/02-utilities/
done:
  - "All 11 checks pass"
  - "No <style> element, and it looks right in dark mode"
notes: |
  Check 6 measures every paragraph's bottom margin: students who forget mb-0 see the texts sit too high. Solution in
  code/solutions/02-utilities/.
```

::: task Task 02: An order summary with utilities only
Style the order summary in `code/tasks/02-utilities/index.html` using only utility classes (plus `.btn`): a bordered,
rounded, shadowed, padded box with `bg-body-tertiary`; each line a centred flex row with a gap, the text growing, small
rounded images that don't squash, and no paragraph margins; delivery and total rows with their two texts pushed apart,
"Free" in green and the total bold; a full-width primary checkout button with a lock icon; and a small, muted, centred
"Secure checkout" line. No `<style>` and no `style` attributes except to size the images.
:::

::: solution
```html
<section id="summary" class="border rounded-3 shadow-sm p-4 bg-body-tertiary" aria-labelledby="summary-title">
  <h2 id="summary-title" class="h6 text-uppercase text-body-secondary mb-3">2 items</h2>
  <div id="line-1" class="d-flex align-items-center gap-3 mb-3">
    <img src="../../images/lamp-400.jpg" class="rounded object-fit-cover flex-shrink-0" alt="" width="400" height="300" style="width: 4rem; height: 4rem;" />
    <div id="line-1-text" class="flex-grow-1">
      <p class="mb-0 fw-semibold">Arc LED desk lamp</p>
      <p class="mb-0 small text-body-secondary">Qty 1</p>
    </div>
    <p class="mb-0 fw-semibold">650 EGP</p>
  </div>
  …line 2 the same…
  <hr />
  <div id="delivery" class="d-flex justify-content-between mb-2"><span>Delivery</span><span class="text-success fw-semibold">Free</span></div>
  <div id="total" class="d-flex justify-content-between fs-5 fw-bold mb-3"><span>Total</span><span>1,000 EGP</span></div>
  <button type="button" id="checkout" class="btn btn-primary w-100"><i class="bi bi-lock-fill me-2" aria-hidden="true"></i>Checkout</button>
  <p id="secure" class="small text-body-secondary text-center mt-2 mb-0"><i class="bi bi-shield-check me-1" aria-hidden="true"></i>Secure checkout</p>
</section>
```
:::

::: ar
الـ utility كلاس يضبط خاصية CSS واحدة، وتتبع أنماطاً: المسافات m أو p ثم الجانب ثم الحجم من 0 إلى 5 مثل mt-3 و px-4 و ms-auto و mb-0. والألوان text-* و bg-* و text-bg-*، والحدود border و rounded-3، والظل shadow-sm، والعرض d-none و d-md-block و d-flex.
معظمها يقبل breakpoint مثل text-center text-md-start بدلاً من media query. والـ start والـ end تنعكس في الصفحات العربية.
لا تبالغ: عنصر عليه 15 كلاساً صعب القراءة، وعند تكرار نفس المجموعة اصنع كلاساً خاصاً أو component.
:::

```slide
type: section
title: Helpers in Bootstrap
subtitle: Ready-made solutions to common layout problems
```

## Helpers in Bootstrap

Helpers are small classes for problems that come up again and again:

| Helper | Solves |
|---|---|
| `.ratio .ratio-16x9` (also `1x1`, `4x3`, `21x9`) | Videos, maps and iframes that keep their shape as they shrink |
| `.stretched-link` | Makes a whole card (any `position: relative` parent) clickable through one link |
| `.hstack`, `.vstack` with `gap-*` | Quick horizontal or vertical stacks (flexbox shortcuts) |
| `.vr` | A vertical divider in a flex row |
| `.text-truncate` | One line of text ending in "…" |
| `.visually-hidden`, `.visually-hidden-focusable` | Text for screen readers only; skip links that appear when focused |
| `.fixed-top`, `.fixed-bottom`, `.sticky-top`, `.sticky-{bp}-top` | Fixed and sticky headers and footers |
| `.icon-link` | A link with an icon, aligned and spaced |
| `.text-bg-{colour}` | A background with a contrasting text colour |
| `.link-{colour}`, `.link-body-emphasis` | Coloured links with hover states |
| `.clearfix` | A box that contains its floated children |
| `.focus-ring` | A visible custom focus ring |

Two of these matter for accessibility:

- **`.visually-hidden`** hides text visually but keeps it for screen readers: the "items" after a badge count, the
  label of an icon-only button. Never use `display: none` (or `d-none`) for this: it hides from screen readers too.
- **`.stretched-link`** makes a whole card clickable without wrapping the card in a link (which would make a screen
  reader read the entire card as the link's name).

```slide
type: code
title: Helpers
lang: html
file: examples/05-helpers/index.html
steps:
  - caption: "**Ratio**: a video or map keeps its 16:9 shape."
    code: |
      <div class="ratio ratio-16x9">
        <iframe src="https://www.youtube-nocookie.com/embed/…" title="Product tour" allowfullscreen></iframe>
      </div>
  - caption: "**Stretched link**: the whole card is clickable through one link."
    code: |
      <div class="card">
        <div class="card-body">
          <h3 class="card-title">Commuter laptop backpack</h3>
          <a href="product-backpack.html" class="stretched-link">View the backpack</a>
        </div>
      </div>
  - caption: "**Stacks**, a **vertical rule**, and **visually hidden** text."
    code: |
      <header class="sticky-top bg-body border-bottom">
        <div class="container hstack gap-3">
          <strong>ShopLite</strong>
          <div class="vr"></div>
          <button class="btn btn-outline-danger ms-auto">
            <i class="bi bi-trash" aria-hidden="true"></i>
            <span class="visually-hidden">Remove the lamp from your cart</span>
          </button>
        </div>
      </header>
notes: |
  A card is position: relative already, so stretched-link works inside it without extra classes. Elsewhere, add
  position-relative to the element that should be clickable.
```

```slide
type: compare
title: Hiding text
left:
  label: Hidden from everyone
  color: danger
  title: d-none · display none
  items:
    - "Gone visually"
    - "Gone for screen readers too"
    - "Use for content that shouldn't exist here"
right:
  label: Hidden visually only
  color: teal
  title: .visually-hidden
  items:
    - "Gone visually"
    - "Still read by screen readers"
    - "Labels for icon buttons, badge units"
notes: |
  .visually-hidden replaced .sr-only from Bootstrap 4; the name says what it does, not who it's for.
```

::: ar
الـ helpers كلاسات صغيرة لمشاكل متكررة: ratio للفيديو والخرائط بنسبة ثابتة، و stretched-link لجعل البطاقة كلها قابلة للنقر، و hstack و vstack للترتيب السريع، و text-truncate للنص الطويل، و sticky-top للهيدر الثابت.
مهم للوصولية: visually-hidden يخفي النص بصرياً فقط ويبقى مقروءاً لقارئ الشاشة، أما d-none فيخفيه عن الجميع. واستخدم stretched-link بدلاً من وضع البطاقة كلها داخل رابط.
:::

```slide
type: section
title: Bootstrap Icons
subtitle: Over 2,000 free icons
```

## Bootstrap Icons

**Bootstrap Icons** is a separate, free (MIT) library of over 2,000 icons (version 1.13.2), designed to match
Bootstrap. It works with or without Bootstrap. There are three ways to use it:

1. **The icon font** (easiest): link `bootstrap-icons.min.css` once (from a CDN, or `npm install bootstrap-icons`), then
   write `<i class="bi bi-cart"></i>`. Icons take the text's size and colour, so `fs-4`, `text-danger` and the
   `font-size` style all work.
2. **Inline SVG**: copy an icon's `<svg>` from icons.getbootstrap.com into the HTML. No font to load, crisp at every
   size, coloured with `fill="currentColor"`. Best for a handful of icons.
3. **The SVG sprite**: one file with every icon, used with `<svg><use href="bootstrap-icons.svg#truck"></use></svg>`.
   One download, cached. Browsers refuse sprites on `file://` pages, so use a local server.

Find icons by searching icons.getbootstrap.com (search understands synonyms such as "basket" for cart).

**Accessibility**: icons are pictures, so treat them like images:

- An icon **next to text** that says the same thing is decorative: `aria-hidden="true"`.
- An **icon-only button or link** needs a text alternative on the button: `aria-label="Add to wishlist"` or visually
  hidden text.
- An icon that carries meaning **by itself** (a truck meaning "free delivery" in a table): `role="img"` and
  `aria-label`.

```slide
type: code
title: Three ways to use Bootstrap Icons
lang: html
file: examples/06-icons/index.html
steps:
  - caption: "The **icon font**: one stylesheet, then <i class=\"bi bi-…\">."
    code: |
      <link rel="stylesheet" href="vendor/bootstrap-icons/bootstrap-icons.min.css" />

      <i class="bi bi-cart" aria-hidden="true"></i>
      <i class="bi bi-star-fill text-warning fs-4" aria-hidden="true"></i>
  - caption: "**Inline SVG**: no font; coloured with currentColor."
    code: |
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32"
           fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
        <path d="M0 3.5A1.5 1.5 0 0 1 1.5 2h9A1.5 …"/>
      </svg>
  - caption: "The **sprite**: one file, one icon per <use> (needs a server)."
    code: |
      <svg class="bi" width="32" height="32" fill="currentColor" aria-hidden="true">
        <use href="vendor/bootstrap-icons/bootstrap-icons.svg#truck"></use>
      </svg>
notes: |
  Open the icons page and search "delivery": it finds truck. Then show the example's sprite failing on file:// and
  working with npx serve.
```

```slide
type: code
title: Accessible icons
lang: html
file: examples/06-icons/index.html
steps:
  - caption: "**Beside text**: decorative, hidden from screen readers."
    code: |
      <button type="button" class="btn btn-primary">
        <i class="bi bi-cart-plus" aria-hidden="true"></i> Add to cart
      </button>
  - caption: "**Icon only**: the button gets the text alternative."
    code: |
      <button type="button" class="btn btn-outline-secondary" aria-label="Add to wishlist">
        <i class="bi bi-heart" aria-hidden="true"></i>
      </button>
  - caption: "**Meaningful by itself**: role=\"img\" and a label."
    code: |
      <td><i class="bi bi-truck text-success" role="img" aria-label="Free delivery"></i></td>
notes: |
  Test with a screen reader if one is available (NVDA on Windows, VoiceOver on Mac): the icon-only button without
  aria-label is announced as just "button".
```

::: deprecated Glyphicons and icon fonts bundled in the framework → Bootstrap Icons
#### What it is
Bootstrap 3 shipped **Glyphicons**, an icon font inside Bootstrap itself (`<span class="glyphicon
glyphicon-shopping-cart"></span>`). Bootstrap 4 dropped it, and projects added Font Awesome instead.

#### Why it's deprecated
Glyphicons was a licensed subset of a commercial set, limited to about 250 icons, and tying icons to the framework
meant every page downloaded them. Icon fonts also have accessibility and rendering problems (a font that fails to load
shows empty boxes; screen readers may read the private-use characters).

#### What replaced it
**Bootstrap Icons** (2020), a separate MIT-licensed library usable as SVG files, a sprite or a font. Inline SVG avoids
the icon-font problems entirely; the font remains the quickest option.

#### When you'll still see it
Glyphicons in Bootstrap 3 sites; Font Awesome (`fa fa-cart`) in many Bootstrap 4 projects, and still widely used today.
Both work alongside Bootstrap 5.
:::

```slide
type: compare
title: Icons in Bootstrap, then and now
left:
  label: Bootstrap 3
  color: danger
  title: Glyphicons
  items:
    - "Inside Bootstrap's CSS"
    - "About 250 icons, licensed subset"
    - "glyphicon glyphicon-shopping-cart"
right:
  label: Today
  color: teal
  title: Bootstrap Icons
  items:
    - "A separate, MIT library"
    - "Over 2,000 icons: font, SVG or sprite"
    - "bi bi-cart"
notes: |
  The Deprecated → Modern box. Font Awesome is the other library students will meet; the accessibility rules are the
  same.
```

::: ar
Bootstrap Icons مكتبة منفصلة مجانية فيها أكثر من 2000 أيقونة. ثلاث طرق: الخط (أسهل طريقة: ملف CSS ثم <i class="bi bi-cart">)، أو SVG داخل الصفحة، أو sprite يحتاج سيرفر محلي.
الوصولية: الأيقونة بجانب نص لها aria-hidden="true"، والزر الذي فيه أيقونة فقط يحتاج aria-label، والأيقونة ذات المعنى وحدها تأخذ role="img" و aria-label.
Glyphicons كانت في Bootstrap 3 وأزيلت، واستُبدلت بـ Bootstrap Icons.
:::

```slide
type: section
title: Cards and Grid System in Bootstrap
subtitle: Product cards, laid out at every screen size
```

## Cards and Grid System in Bootstrap

### Cards

A **card** is a flexible box with optional parts, in this order:

- `.card-header` and `.card-footer`
- `.card-img-top` (or `.card-img-bottom`, or `.card-img` with `.card-img-overlay` for text on top of the image)
- `.card-body` containing `.card-title`, `.card-subtitle`, `.card-text` and `.card-link`
- `.list-group.list-group-flush` for a list inside the card

```html
<div class="card h-100">
  <img src="lamp-400.jpg" class="card-img-top" alt="Arc LED desk lamp" width="400" height="300" />
  <div class="card-body">
    <h3 class="card-title h6"><a href="product-lamp.html" class="stretched-link">Arc LED desk lamp</a></h3>
    <p class="card-text small text-body-secondary">Warm to cool light, USB charging port.</p>
  </div>
  <div class="card-footer bg-transparent d-flex justify-content-between">
    <span class="fw-bold">650 EGP</span>
    <span class="badge text-bg-warning">Only 8 left</span>
  </div>
</div>
```

- Cards have no fixed width: they fill their column. Put them in the grid.
- **`.h-100`** makes every card fill its column's height, so cards in a row line up even when the text lengths differ.
- A **horizontal card** puts a `.row.g-0` inside the card, with the image in one column and the body in another.
- Colours: `.text-bg-primary` for a coloured card, `.border-success` for a coloured border.
- Card titles are headings: choose the level for the page outline (`<h3>` under an `<h2>`) and size it with a class.

```slide
type: code
title: The parts of a card
lang: html
file: examples/07-cards/index.html
steps:
  - caption: "An **image** and a **body** with title and text."
    code: |
      <div class="card">
        <img src="lamp-400.jpg" class="card-img-top" alt="Arc LED desk lamp" width="400" height="300" />
        <div class="card-body">
          <h3 class="card-title h6">Arc LED desk lamp</h3>
          <p class="card-text small text-body-secondary">Warm to cool light.</p>
        </div>
      </div>
  - caption: "A **footer**, a **stretched link**, and **h-100** for equal heights."
    highlight: "1,4,7-10"
    code: |
      <div class="card h-100">
        <img src="lamp-400.jpg" class="card-img-top" alt="Arc LED desk lamp" width="400" height="300" />
        <div class="card-body">
          <h3 class="card-title h6"><a href="product-lamp.html" class="stretched-link">Arc LED desk lamp</a></h3>
          <p class="card-text small text-body-secondary">Warm to cool light.</p>
        </div>
        <div class="card-footer bg-transparent d-flex justify-content-between">
          <span class="fw-bold">650 EGP</span>
          <span class="badge text-bg-warning">Only 8 left</span>
        </div>
      </div>
  - caption: "A **horizontal** card: a grid inside the card."
    code: |
      <div class="card">
        <div class="row g-0">
          <div class="col-4"><img src="headphones-400.jpg" class="img-fluid rounded-start" alt="…" /></div>
          <div class="col-8"><div class="card-body">…</div></div>
        </div>
      </div>
notes: |
  Remove h-100 in the example's product grid: the cards end at different heights. Put it back.
```

### The grid system in full

Session 1 covered containers, rows and columns. The rest of the grid:

- **Row columns**: `.row-cols-{n}` on the row sets how many columns per row, whatever their content:
  `row row-cols-1 row-cols-sm-2 row-cols-lg-3` gives 1, 2, then 3 cards per row. Each child is a plain `.col`. This is
  the simplest way to lay out a set of cards.
- **Auto-layout**: `.col` shares the free space equally; `.col-auto` is as wide as its content. `col-auto` + `col` +
  `col-auto` makes a toolbar whose middle stretches.
- **Offsets**: `.offset-md-4` pushes a column right by 4 columns from md. `ms-auto` pushes it to the end.
- **Ordering**: `.order-{bp}-{0–5}`, `.order-first`, `.order-last` change the visual order without changing the HTML.
  Use with care: keyboard and screen-reader order still follows the HTML.
- **Nesting**: a column can contain its own `.row`, which again has twelve columns.
- **Alignment**: `justify-content-*` on the row (horizontal), `align-items-*` on the row and `align-self-*` on a column
  (vertical).
- **Gutters**: `g-*`, `gx-*` (horizontal only), `gy-*` (vertical only), from 0 to 5; `g-0` removes them. Gutters
  wider than `g-4` directly in a `.container` need a parent with `overflow-hidden`, or phones scroll sideways.

```slide
type: code
title: Row columns and auto-layout
lang: html
file: examples/08-grid-system/index.html
steps:
  - caption: "**Row columns**: 1 per row, 2 from sm, 3 from lg."
    code: |
      <div class="row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-4">
        <div class="col"><div class="card h-100">…</div></div>
        <div class="col"><div class="card h-100">…</div></div>
        <div class="col"><div class="card h-100">…</div></div>
      </div>
  - caption: "**Auto-layout**: col-auto fits its content, col takes the rest."
    code: |
      <div class="row g-2 align-items-center">
        <div class="col-auto"><label for="sort">Sort</label></div>
        <div class="col"><select id="sort" class="form-select">…</select></div>
        <div class="col-auto"><button class="btn btn-outline-secondary">Apply</button></div>
      </div>
notes: |
  Row columns are what ShopLite's product grid uses in milestone 5. Compare with Session 1's col-md-4: row-cols sets
  the count on the parent, so each card is just .col.
```

```slide
type: code
title: Offsets, ordering, nesting, alignment
lang: html
file: examples/08-grid-system/index.html
steps:
  - caption: "**Offset**: pushed right by 4 columns from md."
    code: |
      <div class="row">
        <div class="col-md-4 offset-md-4">Centred sign-in form</div>
      </div>
  - caption: "**Order**: the visual order changes, the HTML order doesn't."
    code: |
      <div class="row">
        <section class="col-lg-7 order-lg-1">Form</section>
        <aside class="col-lg-5 order-lg-2">Details</aside>
      </div>
  - caption: "**Nesting** and **alignment**."
    code: |
      <div class="row justify-content-center align-items-end">
        <div class="col-md-8">
          <div class="row g-2">
            <div class="col-6">…</div>
            <div class="col-6">…</div>
          </div>
        </div>
      </div>
notes: |
  Ordering is visual only. Ask: in the form/details example, what does a keyboard user tab through first? The HTML
  order, so keep the most important content first in the HTML.
```

```slide
type: diagram
title: Row columns at three widths
steps:
  - caption: "**Phone**: `row-cols-1`, one card per row."
    nodes:
      - { id: a, label: "card", x: 4.6, y: 0.2, w: 3.0, h: 1.1, style: accent }
      - { id: b, label: "card", x: 4.6, y: 1.6, w: 3.0, h: 1.1, style: accent }
      - { id: c, label: "card", x: 4.6, y: 3.0, w: 3.0, h: 1.1, style: accent }
    edges: []
  - caption: "**From sm**: `row-cols-sm-2`, two per row."
    nodes:
      - { id: a, label: "card", x: 2.8, y: 0.2, w: 3.1, h: 1.1, style: teal }
      - { id: b, label: "card", x: 6.3, y: 0.2, w: 3.1, h: 1.1, style: teal }
      - { id: c, label: "card", x: 2.8, y: 1.6, w: 3.1, h: 1.1, style: teal }
    edges: []
  - caption: "**From lg**: `row-cols-lg-3`, three per row. The HTML never changed."
    nodes:
      - { id: a, label: "card", x: 1.0, y: 0.2, w: 3.1, h: 1.1, style: mist }
      - { id: b, label: "card", x: 4.6, y: 0.2, w: 3.1, h: 1.1, style: mist }
      - { id: c, label: "card", x: 8.2, y: 0.2, w: 3.1, h: 1.1, style: mist }
    edges: []
notes: |
  Resize examples/07-cards to see it happen with real cards.
```

```slide
type: lab
label: Task
title: "Task 03: a product grid of cards"
goal: Six products as a responsive card grid.
tasks:
  - "Open `code/tasks/03-cards-grid/index.html`"
  - "#grid: row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-4"
  - "Each product: a .col with a .card .h-100 inside"
  - ".card-img-top, .card-body, .card-title, .card-text, .card-footer"
  - "A stretched link; a Sale badge on discounted products"
starter: code/tasks/03-cards-grid/
done:
  - "All 10 checks pass"
  - "1, 2 and 3 cards per row as the window widens"
notes: |
  Check 3 counts the cards in the first row for the current window width. Solution in code/solutions/03-cards-grid/.
```

::: task Task 03: A product grid of cards
`code/tasks/03-cards-grid/index.html` has six products as plain `<article>`s. Make `#grid` a row with row columns (1, 2
from `sm`, 3 from `lg`) and `g-4` gutters, wrap each product in a `.col`, make it an equal-height `.card` with
`.card-img-top`, a `.card-body` (title and text) and a `.card-footer` for the price, make the whole card clickable with
`.stretched-link`, and add a red Sale badge, positioned on the image, to the products that have an old price.
:::

::: solution
```html
<div id="grid" class="row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-4">
  <div class="col">
    <article class="product card h-100" data-id="keyboard">
      <img src="../../images/keyboard-400.jpg" class="card-img-top" alt="KX-80 mechanical keyboard" width="400" height="300" />
      <span class="badge text-bg-danger position-absolute top-0 start-0 m-2">Sale</span>
      <div class="card-body">
        <h2 class="card-title h6"><a href="#" class="stretched-link text-body text-decoration-none">KX-80 mechanical keyboard</a></h2>
        <p class="card-text small text-body-secondary">Quiet switches, aluminium frame, USB-C.</p>
      </div>
      <div class="card-footer bg-transparent">
        <p class="price mb-0 fw-bold">1,450 EGP <del class="small text-body-secondary fw-normal">1,600 EGP</del></p>
      </div>
    </article>
  </div>
  …five more…
</div>
```
:::

::: ar
البطاقة card لها أجزاء اختيارية: card-header و card-img-top و card-body (فيه card-title و card-text) و card-footer. البطاقة تملأ عمودها، و h-100 يجعل البطاقات في الصف بنفس الارتفاع، و stretched-link يجعلها قابلة للنقر.
باقي الـ grid: row-cols-* على الـ row لتحديد عدد الأعمدة في كل صف (أسهل طريقة لترتيب البطاقات)، و col-auto بعرض المحتوى، و offset لإزاحة العمود، و order لتغيير الترتيب بصرياً فقط، والـ nesting بوضع row داخل عمود، والمحاذاة بـ justify-content و align-items، والـ gutters بـ g و gx و gy.
:::

## Homework Two

Students build ShopLite's **product listing page** in `code/assignments/homework-two/`: a dark header with an icon
brand and a cart button with a count badge; category filters as a list group (`.col-lg-3`) beside the products
(`.col-lg-9`); the products as row columns (1, 2 from `sm`, 3 from `xl`) of equal-height cards with square images
(`.ratio .ratio-1x1`), Sale and stock badges, and stretched links; and centred pagination. The Checks panel has 13
checks; the rubric (15 points) is in the README.

```slide
type: lab
label: Homework
title: "Homework two: the product listing page"
goal: Components, utilities, icons and cards together.
tasks:
  - "Header: icon brand, cart button with a count badge"
  - "Filters .col-lg-3 as a list group; products .col-lg-9"
  - "Row columns of h-100 cards with square images"
  - "Sale and stock badges; stretched links"
  - "Centred pagination, page 1 active"
starter: code/assignments/homework-two/
done:
  - "All 13 checks pass at phone and desktop widths"
  - "Accessible icons and badges; valid HTML"
notes: |
  The stock badges follow the data: headphones have stock 0 (Sold out), the lamp 8 (Only 8 left), the rest In stock.
```

::: mistakes
- A dismissible alert or toast close button without an `aria-label`.
- `role="alert"` on routine messages, so screen readers interrupt the user constantly.
- Badge counts without visually hidden text ("Cart 3").
- Buttons without `type` inside forms, which submit the form by accident.
- Links styled as buttons for actions, or buttons for navigation.
- A tab interface built from links and `display: none`, without the Tab plugin and its ARIA roles.
- Forgetting `mb-0` on paragraphs inside flex rows, so they sit off-centre.
- Fixed colour utilities (`bg-white`, `text-dark`) that break dark mode.
- An element with a dozen utilities copied onto every card, instead of a class of its own.
- Hiding screen-reader text with `d-none`; it must be `.visually-hidden`.
- Wrapping a whole card in an `<a>` instead of using `.stretched-link`.
- Icon-only buttons with no text alternative; or decorative icons not hidden with `aria-hidden`.
- Cards in a row with different heights because `h-100` is missing.
- Using `order-*` to move important content, leaving the keyboard order confusing.
:::

::: discussion
1. A toast or an alert for "Added to cart"? For "Payment failed"? Why?
2. Look at a page you built in the CSS course. Which of its custom CSS could be utilities, and which should stay CSS?
3. When should an icon have no text next to it?
4. Is it a problem that `order-*` changes the visual order but not the reading order? When is it fine?
5. Row columns or `col-md-4`: which is easier to change when the design adds a fourth card?
:::

::: quiz
1. What makes an alert dismissible?
2. Why does a notification badge need visually hidden text?
3. What does `.text-bg-danger` set?
4. How do you make two buttons full width on phones but inline from md?
5. What does `.btn-check` do?
6. Which ARIA roles does a Bootstrap tab interface use?
7. Which attributes does a progress bar need?
8. How is a toast shown?
9. Which `role` should a routine toast have, and why not `role="alert"`?
10. What does `ms-auto` do in a flex row?
11. Which spacing size is `3`, and which is `5`?
12. How do you centre text on phones but left-align it from md?
13. What problem does `.ratio` solve?
14. What's the difference between `.visually-hidden` and `.d-none`?
15. Name the three ways to use Bootstrap Icons.
16. When does an icon need `aria-hidden="true"`, and when an `aria-label`?
17. What does `.h-100` do on a card?
18. What does `row-cols-sm-2` mean?
19. What is the difference between `.col` and `.col-auto`?
20. Does `order-lg-1` change the order a keyboard user tabs through?
:::

::: answers
1. `.alert-dismissible`, `.fade .show`, and a `.btn-close` with `data-bs-dismiss="alert"` (and an `aria-label`).
2. Otherwise a screen reader reads only the number ("Cart 3"), with no idea what it counts.
3. A danger background and a readable (contrasting) text colour.
4. Wrap them in `d-grid gap-2 d-md-block`.
5. Hides a radio or checkbox input so its `<label class="btn">` acts as a button, while it stays a real input.
6. `tablist` on the list, `tab` on each button, `tabpanel` on each pane.
7. `role="progressbar"`, an `aria-label`, and `aria-valuenow`, `aria-valuemin`, `aria-valuemax`; plus the bar's width.
8. With JavaScript: `bootstrap.Toast.getOrCreateInstance(element).show()`.
9. `role="status"` (with `aria-live="polite"`): it's announced when the screen reader is free; `alert` interrupts.
10. Pushes it (and everything after it) to the end of the row: auto margin on the start side.
11. `3` is 1rem; `5` is 3rem.
12. `text-center text-md-start`.
13. Keeps videos, maps and iframes at a fixed shape (16:9, 1:1…) as they resize.
14. `.visually-hidden` hides only visually (screen readers still read it); `.d-none` hides from everyone.
15. The icon font, inline SVG, and the SVG sprite.
16. `aria-hidden` when it's decorative (text beside it says the same); `aria-label` on the button (or `role="img"` and `aria-label` on the icon) when the icon is the only content.
17. Makes the card fill its column's height, so cards in a row are equal height.
18. Two columns per row from the sm breakpoint (576px) up.
19. `.col` shares the free space; `.col-auto` is as wide as its content.
20. No. Only the visual order changes; tab order and screen-reader order follow the HTML.
:::

```slide
type: quiz
question: "<span class=\"badge text-bg-danger\">3</span> on a cart button. What's missing?"
options:
  - "rounded-pill"
  - "Visually hidden text such as \" items\""
  - "role=\"alert\""
  - "aria-hidden=\"true\""
answer: 1
explain: "A screen reader would say \"Cart 3\". Add <span class=\"visually-hidden\"> items</span>."
```

```slide
type: quiz
question: "Text in a flex row sits too high next to the image. The likely fix?"
options:
  - "mt-3 on the image"
  - "mb-0 on the paragraphs"
  - "align-items-start on the row"
  - "d-block on the text"
answer: 1
explain: "Reboot gives every <p> a bottom margin, which pushes it off centre in a flex row."
```

```slide
type: quiz
question: "An icon-only Remove button. Where does the text alternative go?"
options:
  - "alt on the <i>"
  - "title on the <i>"
  - "aria-label on the button (icon aria-hidden)"
  - "Nowhere: icons are self-explanatory"
answer: 2
explain: "The button needs a name: aria-label on the button, or visually hidden text inside it."
```

```slide
type: quiz
question: "row row-cols-1 row-cols-md-2 row-cols-xl-4: how many cards per row at 1000px?"
options:
  - "1"
  - "2"
  - "3"
  - "4"
answer: 1
explain: "1000px is past md (768) but below xl (1200), so row-cols-md-2 applies."
```

```slide
type: recap
items:
  - "Alerts, badges, buttons, groups, list groups, navs, tabs, pagination"
  - "Progress, spinners, toasts, placeholders, with ARIA"
  - "Utilities: patterns for spacing, colour, display, flex, position"
  - "Helpers: ratio, stretched link, stacks, visually hidden"
  - "Bootstrap Icons: font, SVG, sprite; hidden or labelled"
  - "Cards with h-100 in row columns; offsets, order, nesting, gutters"
notes: |
  Next session: the advanced components (modals, tooltips, popovers, navbars, breadcrumbs, carousels, accordions),
  customising Bootstrap with Sass and CSS variables, and accessibility.
```
