---
track: React Track
course: Bootstrap
courseShort: BS
courseNo: "07"
session: 4
title: Responsive Design with Bootstrap
subtitle: One site for every screen, from a 320px phone to a wide desktop
glyph: "B"
version: "1.0"
objectives:
  - Build responsive layouts with breakpoint classes, row columns, order, offsets, nesting and responsive gutters
  - Build forms that work well on phones - the form grid, input types, autocomplete and full-width buttons
  - Serve the right image for each screen with srcset, sizes and picture, and embed content with .ratio
  - Lay out components with the flexbox utilities, at every breakpoint
  - Design mobile-first, and show, hide or adapt content per screen size with display utilities
  - Customise Bootstrap for devices - breakpoints, the utility API, breakpoint mixins, media features, colour modes
  - Build a complete responsive page (the practical lab), and start the course project, ShopLite milestone 5
prerequisites:
  - "Sessions 1-3: the grid, content, forms, components, utilities, advanced components and theming"
  - "From the CSS course: media queries, flexbox, responsive images"
materials:
  - "`slides.pptx`: presentation deck"
  - "`code/examples/`: the responsive grid; responsive forms; images and embeds; flex utilities; a mobile-first product page; customising for devices (Sass); Bootstrap 3 responsive classes and their replacements"
  - "`code/tasks/` and `code/solutions/`: a responsive product listing; a responsive checkout form; responsive images, an embed and flex utilities"
  - "`code/lab/`: the practical lab, a responsive products page"
  - "`../project/`: the course project, ShopLite milestone 5 (homework four)"
outline:
  - Responsive Layouts with Bootstrap Grid System
  - Creating Responsive Forms with Bootstrap
  - Responsive Images and Embeds
  - Bootstrap Flexbox Utilities
  - Designing Mobile-first with Bootstrap
  - Customizing Bootstrap for Different Devices and Viewports
  - "Practical Lab: Building a Responsive Web Application Using Bootstrap"
flow:
  - "The grid at every breakpoint; task 01"
  - "Responsive forms; task 02"
  - "Images and embeds; flex utilities; task 03"
  - "Mobile-first design"
  - "Customising for devices and viewports"
  - "The practical lab"
  - "Quiz; the course project (homework four)"
titleNotes: |
  Every session so far has been responsive by accident: Bootstrap's grid and components already adapt. Today it's on
  purpose. The question for every element is "what should this look like on a phone, and from which width does it
  change?"
agendaNotes: |
  Seven outline topics, each with an example; three tasks; the lab; then the course project, which rebuilds ShopLite
  with Bootstrap.
---

# Responsive Design with Bootstrap

More than half of ShopLite's visitors (like most Egyptian e-commerce traffic) arrive on a phone. A responsive site is
one HTML page whose layout adapts to the screen: one column on a phone, a sidebar and three columns on a desktop.
Bootstrap is built for this. Almost every layout class has a **breakpoint** version, and every breakpoint class means
"from this width up":

| Breakpoint | Infix | From | Typical device |
|---|---|---|---|
| Extra small | none | 0 | Phones in portrait |
| Small | `sm` | 576px | Large phones, phones in landscape |
| Medium | `md` | 768px | Tablets in portrait |
| Large | `lg` | 992px | Tablets in landscape, small laptops |
| Extra large | `xl` | 1200px | Laptops and desktops |
| Extra extra large | `xxl` | 1400px | Large desktops |

So `col-md-6` means "half width from 768px up"; below 768px the column is full width. This **mobile-first** rule runs
through the whole session.

::: tip
Use DevTools' device toolbar (Ctrl+Shift+M in Chrome and Edge) all session, and keep a real phone nearby. Every example
shows the current breakpoint in a badge. Test at 320px (the narrowest common phone), 375px, 768px and 1280px.
:::

::: ar
أكثر من نصف زوار ShopLite يدخلون من الموبايل. الموقع المتجاوب صفحة HTML واحدة يتغير تخطيطها حسب الشاشة. أغلب كلاسات Bootstrap لها نسخة لكل breakpoint، ومعناها دائماً "من هذا العرض فأكبر": sm من 576px، و md من 768px، و lg من 992px، و xl من 1200px، و xxl من 1400px.
فمثلاً col-md-6 يعني نصف العرض من 768px فأكبر، وأقل من ذلك يكون العرض كاملاً. هذه قاعدة mobile-first.
استخدم وضع الأجهزة في DevTools واختبر على 320px و 375px و 768px و 1280px.
:::

```slide
type: section
title: Responsive Layouts with Bootstrap Grid System
subtitle: Different layouts at different widths, from one HTML page
```

## Responsive Layouts with Bootstrap Grid System

Session 1 introduced the grid; Session 2 used it for cards. Now every part of it at every breakpoint:

- **Breakpoint widths**: combine classes for each width. `col-12 col-md-8 col-lg-9` is full width on phones, 8/12 from
  md and 9/12 from lg. Write only the widths where the layout changes: `col-md-8` alone already means full width below md.
- **Row columns**: `row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-xl-4` on the `.row` decides how many columns per
  line, and every child is just `.col`. Ideal for product grids, where every item is the same width.
- **Order**: `order-2 order-md-1` changes the visual order per breakpoint (`order-first`, `order-last`, `order-0` to
  `order-5`). Only the visual order changes: keyboard focus and screen readers still follow the HTML, so put content in
  a sensible order in the HTML first.
- **Offsets**: `offset-md-3` moves a column right by 3 columns (centring a `col-md-6`). `offset-md-0` resets it.
- **Auto columns**: `col-auto` is as wide as its content; `col` takes the remaining space. `col-md-auto` from md.
- **Nesting**: a column can contain its own `.row`; the nested row has 12 columns of its own.
- **Responsive gutters**: `g-2 g-lg-4`, or `gx-*` and `gy-*` separately. Wide gutters (`g-5`) directly in a container
  make a phone page scroll sideways; use `gx-4 gy-5`, or wrap the row in `overflow-hidden`.
- **Alignment**: `align-items-md-center`, `justify-content-lg-between`, `align-self-*` on one column.
- **Containers**: `.container` (fixed widths per breakpoint), `.container-{bp}` (full width until that breakpoint),
  `.container-fluid` (always full width).

```html
<div class="row g-4">
  <aside class="col-lg-3 order-last order-lg-first">Filters</aside>
  <section class="col-lg-9">
    <div class="row row-cols-1 row-cols-sm-2 row-cols-xl-3 g-3">
      <div class="col">…card…</div>
    </div>
  </section>
</div>
```

```slide
type: code
title: The grid at every breakpoint
lang: html
file: examples/01-responsive-grid/index.html
steps:
  - caption: "**Breakpoint widths**: full width, then 8 + 4 from md, 9 + 3 from lg."
    code: |
      <div class="row g-3">
        <div class="col-12 col-md-8 col-lg-9">Content</div>
        <div class="col-12 col-md-4 col-lg-3">Sidebar</div>
      </div>
  - caption: "**Row columns**: the row decides how many per line."
    code: |
      <div class="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-xl-4 g-3">
        <div class="col">…card…</div>
        <div class="col">…card…</div>
      </div>
  - caption: "**Order** and **offset** per breakpoint."
    code: |
      <div class="row g-3">
        <div class="col-md-8 order-2 order-md-1">Order form</div>
        <div class="col-md-4 order-1 order-md-2">Order summary</div>
      </div>
      <div class="col-md-6 offset-md-3">Centred from md</div>
  - caption: "**Auto** and **nested** columns; **responsive gutters**."
    code: |
      <div class="row g-2 g-lg-4 align-items-center">
        <div class="col-auto">As wide as its content</div>
        <div class="col">
          <div class="row">
            <div class="col-sm-6">Nested</div>
            <div class="col-sm-6">Nested</div>
          </div>
        </div>
      </div>
notes: |
  Open the example with the device toolbar and drag the width slowly from 320px to 1400px, watching the breakpoint
  badge. Each layout change happens exactly at a breakpoint.
```

```slide
type: cards
title: Grid tools for responsive layouts
cards:
  - title: "col-{bp}-{n}"
    text: "A width from that breakpoint up; full width below."
    icon: "#"
  - title: "row-cols-{bp}-{n}"
    text: "How many per line, set on the row."
    icon: "≡"
    color: teal
  - title: "order and offset"
    text: "Visual order and spacing per breakpoint."
    icon: "⇄"
  - title: "g-{bp}-{n}"
    text: "Gutters per breakpoint; avoid g-5 on phones."
    icon: "="
    color: teal
notes: |
  Ask: "Which class makes a column 4/12 on tablets but full width on phones?" (col-md-4.) "And full width on tablets but
  4/12 on desktops?" (col-lg-4.)
```

```slide
type: lab
label: Task
title: "Task 01: a responsive product listing"
goal: One, two or three products per row, with filters that move.
tasks:
  - "Open `code/tasks/01-responsive-grid/index.html`"
  - "#layout: filters col-lg-3, results col-lg-9"
  - "On phones the results come first"
  - "#grid: row-cols-1, -sm-2, -xl-3, g-3"
  - "#toolbar: stacked on phones, one line from sm"
  - "#promo: hidden on phones"
starter: code/tasks/01-responsive-grid/
done:
  - "All 12 checks pass at 375px and at 1280px"
  - "Nothing scrolls sideways"
notes: |
  Checks 3, 6, 10 and 11 change with the window width. Students must test both widths and refresh after resizing.
  Solution in code/solutions/01-responsive-grid/.
```

::: task Task 01: A responsive product listing
In `code/tasks/01-responsive-grid/index.html`, make `#layout` a row with gutters: `#filters` 3/12 from `lg`, after the
results below `lg` and on the left from `lg`; `#results` 9/12 from `lg`. Make `#grid` show one product per row on
phones, two from `sm` and three from `xl`, with `g-3` gutters and equal-height cards. Make `#toolbar` stack on phones
and become one line with its two parts at opposite ends from `sm`. Hide `#promo` on phones.
:::

::: solution
```html
<div id="promo" class="d-none d-md-block alert alert-info">Free delivery on orders from 1,000 EGP this week.</div>
<div id="layout" class="row g-4">
  <aside id="filters" class="col-lg-3 order-last order-lg-first" aria-labelledby="filters-title">…</aside>
  <section id="results" class="col-lg-9" aria-label="Products">
    <div id="toolbar" class="d-flex flex-column flex-sm-row justify-content-sm-between align-items-sm-center gap-2 mb-3">
      <p class="mb-0 text-body-secondary">6 products</p>
      <div>…sort select…</div>
    </div>
    <div id="grid" class="row row-cols-1 row-cols-sm-2 row-cols-xl-3 g-3">
      <div class="product col"><div class="card h-100">…</div></div>
      …
    </div>
  </section>
</div>
```
:::

::: deprecated `col-xs-*`, `col-*-push`/`pull` and float grids → `col-*`, `order-*` and the flexbox grid
#### What it is
Bootstrap 3's grid used `col-xs-*` for the smallest screens, `col-md-push-3` / `col-md-pull-9` to reorder columns,
`col-xs-offset-2` for offsets, and floats to place columns side by side.

```html
<div class="row">
  <div class="col-xs-12 col-md-9 col-md-push-3">Content</div>
  <div class="col-xs-12 col-md-3 col-md-pull-9">Sidebar</div>
</div>
```

#### Why it's deprecated
Bootstrap 4 rebuilt the grid on flexbox: columns no longer float, so push and pull (which moved floated columns with
relative positioning) were replaced by flexbox order. The `xs` infix was dropped because the smallest size has no
breakpoint: it's simply the default.

#### What replaced it
`col-12 col-md-9` (no infix for the smallest size), `order-md-*` and `order-first`/`order-last`, `offset-md-*`, and new
tools floats couldn't do: equal-height columns, `col-auto`, row columns, vertical alignment and gutters.

#### When you'll still see it
In Bootstrap 3 sites, which are still common (older admin panels, WordPress themes), and in answers on Stack Overflow
from before 2018. `col-xs-6` in Bootstrap 5 does nothing, so a page that "lost its layout" after an upgrade often has
these classes. `examples/legacy/v3-responsive.html` lists them next to their replacements.
:::

```slide
type: compare
title: Grid classes, then and now
left:
  label: Bootstrap 3
  color: danger
  title: Floats
  items:
    - "col-xs-12 for phones"
    - "col-md-push-3, col-md-pull-9"
    - "col-xs-offset-2"
right:
  label: Bootstrap 5
  color: teal
  title: Flexbox
  items:
    - "col-12: no infix for the smallest"
    - "order-md-*, order-first, order-last"
    - "offset-2, col-auto, row-cols-*"
notes: |
  The Deprecated → Modern box. Open examples/legacy/v3-responsive.html.
```

::: ar
الـ grid له نسخة لكل breakpoint: col-12 col-md-8 col-lg-9 يعني عرض كامل على الموبايل ثم 8 من md ثم 9 من lg. اكتب فقط العروض التي يتغير عندها التخطيط.
row-cols-1 row-cols-sm-2 row-cols-xl-3 على الـ row يحدد عدد العناصر في كل سطر، وكل عنصر .col فقط.
order-md-1 يغير الترتيب المرئي فقط، والكيبورد وقارئ الشاشة يتبعان ترتيب HTML. و offset-md-3 للإزاحة، و col-auto بعرض المحتوى، ويمكن وضع row داخل عمود.
المسافات g-2 g-lg-4، و g-5 داخل container يسبب تمرير جانبي على الموبايل، فاستخدم gx-4 gy-5.
col-xs و push و pull من Bootstrap 3 قديمة، والبديل col-12 و order و offset.
:::

```slide
type: section
title: Creating Responsive Forms with Bootstrap
subtitle: Forms people can fill in on a phone
```

## Creating Responsive Forms with Bootstrap

A checkout form on a phone is where many shops lose customers. Bootstrap's form classes are already fluid (controls
fill their column); the responsive work is the layout, plus the attributes that make phones help the user.

**Layout**

- **Form grid**: `<form class="row g-3">` with each field in a column: `col-md-6` for first and last name, `col-12` for
  the street. On phones every field is full width; from md, short fields share a line.
- **Horizontal forms**: `.row` per field, the label `.col-sm-3 .col-form-label`, the control in `.col-sm-9`. Labels sit
  above the fields on phones and beside them from sm. Good for short forms with short labels.
- **Inline forms**: `.row .row-cols-md-auto .g-2 .align-items-center`: stacked on phones, one line from md (a newsletter
  or a search bar).
- **Buttons**: `d-grid gap-2 d-md-flex justify-content-md-end` makes buttons full width and easy to tap on phones, and
  normal buttons at the end from md.
- **Radio and checkbox groups**: `.form-check-inline` is never responsive; use `d-flex flex-column flex-sm-row gap-2`.
- **Input groups** (`+20` before a phone number) and **floating labels** stay readable at any width.

**Attributes for phones**

| Attribute | Example | Effect on phones |
|---|---|---|
| `type` | `email`, `tel`, `number`, `date`, `search` | The right keyboard and native pickers |
| `inputmode` | `numeric`, `tel`, `decimal` | The keyboard, without changing validation |
| `autocomplete` | `given-name`, `email`, `tel-national`, `address-line1`, `address-level2`, `postal-code` | The browser fills saved details |
| `enterkeyhint` | `next`, `search`, `send` | The label on the keyboard's Enter key |

Two details: the `tel-national` token (a number without the country code) is only valid on `type="text"`, so pair it
with `inputmode="tel"` for the keypad; and iOS zooms into any field with text smaller than 16px, which Bootstrap's
1rem controls avoid (don't make them smaller).

```slide
type: code
title: A responsive form
lang: html
file: examples/02-responsive-forms/index.html
steps:
  - caption: "A **form grid**: full width on phones, two per line from md."
    code: |
      <form class="row g-3">
        <div class="col-md-6">
          <label for="first" class="form-label">First name</label>
          <input id="first" class="form-control" type="text" autocomplete="given-name" />
        </div>
        <div class="col-md-6">…last name…</div>
        <div class="col-12">…street…</div>
      </form>
  - caption: "**Attributes** that make phones help: keyboards and autofill."
    code: |
      <div class="input-group">
        <span class="input-group-text">+20</span>
        <input id="phone" class="form-control" type="text"
               inputmode="tel" autocomplete="tel-national" />
      </div>
      <input id="postcode" class="form-control" type="text"
             inputmode="numeric" autocomplete="postal-code" />
  - caption: "**Buttons**: full width on phones, at the end from md."
    code: |
      <div class="col-12 d-grid gap-2 d-md-flex justify-content-md-end">
        <a href="cart.html" class="btn btn-outline-secondary">Back to cart</a>
        <button class="btn btn-primary" type="submit">Place order</button>
      </div>
  - caption: "**Horizontal** labels from sm; an **inline** form from md."
    code: |
      <div class="row mb-3">
        <label for="h-email" class="col-sm-3 col-form-label">Email</label>
        <div class="col-sm-9"><input id="h-email" class="form-control" type="email" /></div>
      </div>
      <form class="row row-cols-md-auto g-2 align-items-center">…</form>
notes: |
  Open the example on a real phone if you can: tap the mobile field (keypad) and the email field (@ key), and let the
  browser autofill the address.
```

```slide
type: lab
label: Task
title: "Task 02: a responsive checkout form"
goal: Easy to fill in on a phone, tidy on a desktop.
tasks:
  - "Open `code/tasks/02-responsive-form/index.html`"
  - "#checkout: row g-3; field widths from md"
  - "+20 input group, phone keypad"
  - "Autocomplete tokens on every field"
  - "#actions: full-width buttons on phones"
starter: code/tasks/02-responsive-form/
done:
  - "All 12 checks pass at both widths"
  - "Every control still has its label"
notes: |
  Point out that autocomplete is the biggest win on phones: one tap fills six fields. Solution in
  code/solutions/02-responsive-form/.
```

::: task Task 02: A responsive checkout form
In `code/tasks/02-responsive-form/index.html`, make `#checkout` a `.row g-3` and give each field its width from `md`
(names 6 + 6, email 7 + mobile 5, street 12, city 5 + governorate 4 + postcode 3). Put the mobile number in an input
group with `+20`, with `inputmode="tel"`. Add the autocomplete tokens (`given-name`, `family-name`, `email`,
`tel-national`, `address-line1`, `address-level2`, `address-level1`, `postal-code`) and `inputmode="numeric"` on the
postcode. Make `#actions` full-width buttons on phones and normal buttons at the end from `md`.
:::

::: solution
```html
<form id="checkout" class="row g-3" novalidate aria-label="Delivery details">
  <div id="f-first" class="col-md-6"><label for="first" class="form-label">First name</label>
    <input id="first" class="form-control" type="text" autocomplete="given-name" required /></div>
  <div id="f-last" class="col-md-6">…autocomplete="family-name"…</div>
  <div id="f-email" class="col-md-7">…type="email" autocomplete="email"…</div>
  <div id="f-phone" class="col-md-5">
    <label for="phone" class="form-label">Mobile</label>
    <div class="input-group">
      <span class="input-group-text">+20</span>
      <input id="phone" class="form-control" type="text" inputmode="tel" autocomplete="tel-national" required />
    </div>
  </div>
  <div id="f-street" class="col-12">…autocomplete="address-line1"…</div>
  <div id="f-city" class="col-md-5">…autocomplete="address-level2"…</div>
  <div id="f-gov" class="col-md-4">…autocomplete="address-level1"…</div>
  <div id="f-post" class="col-md-3">…inputmode="numeric" autocomplete="postal-code"…</div>
  <div id="actions" class="col-12 d-grid gap-2 d-md-flex justify-content-md-end">
    <a href="#" id="back" class="btn btn-outline-secondary">Back to cart</a>
    <button type="submit" id="place" class="btn btn-primary">Place order</button>
  </div>
</form>
```
:::

::: ar
فئات الـ forms في Bootstrap مرنة أصلاً، والعمل هو التخطيط: form بـ row g-3 وكل حقل في عمود مثل col-md-6، فيكون العرض كاملاً على الموبايل وحقلين في السطر من md. والـ horizontal form بـ col-sm-3 col-form-label، والـ inline form بـ row-cols-md-auto.
الأزرار d-grid gap-2 d-md-flex justify-content-md-end: عرض كامل على الموبايل وفي النهاية من md. و form-check-inline ليس متجاوباً، فاستخدم flex utilities.
السمات المهمة للموبايل: type و inputmode لنوع الكيبورد، و autocomplete للملء التلقائي مثل given-name و tel-national و postal-code، و enterkeyhint.
:::

```slide
type: section
title: Responsive Images and Embeds
subtitle: The right file for each screen, and embeds that keep their shape
```

## Responsive Images and Embeds

### Images

- **`.img-fluid`** sets `max-width: 100%` and `height: auto`: the image shrinks with its container and never overflows.
  Card images (`.card-img-top`) and `.figure-img` are fluid too. Always keep the `width` and `height` attributes: the
  browser uses them to reserve the right space before the file arrives, which prevents layout shift.
- **`srcset` and `sizes`** let the browser choose the file. `srcset` lists the files and their real widths; `sizes`
  tells the browser how wide the image will be displayed at each viewport width:

  ```html
  <img src="hub-800.jpg" srcset="hub-400.jpg 400w, hub-800.jpg 800w"
       sizes="(min-width: 768px) 50vw, 100vw" class="img-fluid" alt="7-in-1 USB-C hub" width="800" height="600" />
  ```

  A 375px phone with a 2× screen needs 750 device pixels and takes the 800px file; a 1× laptop showing the image at
  380px takes the 400px file. `sizes` must match your grid classes (`col-md-6` → `(min-width: 768px) 50vw`).
- **`<picture>`** adds two things: **formats** (`<source type="image/webp">` first, the JPEG `<img>` as fallback) and
  **art direction** (`<source media="(min-width: 768px)">` for a different crop, like ShopLite's wide hero banner on
  desktops and the shorter one on phones). The `<img>` inside carries the classes, `alt`, `width` and `height`.
- **`loading="lazy"`** delays images below the fold. Never lazy-load the first large image (the hero or the main
  product photo): it slows down the page's main content.
- Helpers: `.img-thumbnail` (a bordered, rounded frame), `.figure` / `.figure-img` / `.figure-caption`, `.rounded-*`,
  and **`.object-fit-cover`** / `-contain` / `-fill` (from 5.3) to fill a fixed-size box: `w-100 object-fit-cover` with
  a fixed height crops photos of different shapes to the same size.

### Embeds

Iframes and videos have a fixed height by default, so they don't scale with the page. **`.ratio`** wraps them in a box
with a fixed aspect ratio:

```html
<div class="ratio ratio-16x9">
  <iframe src="https://www.youtube-nocookie.com/embed/VIDEO_ID" title="ShopLite product tour" allowfullscreen loading="lazy"></iframe>
</div>
```

- `ratio-1x1`, `ratio-4x3`, `ratio-16x9`, `ratio-21x9`, or your own with `style="--bs-aspect-ratio: 50%"` (2:1).
- The child (`iframe`, `video`, `embed`, `object`) fills the box automatically; no class needed on it.
- Every iframe needs a `title` for screen readers; `loading="lazy"` delays off-screen embeds. For maps and videos,
  `youtube-nocookie.com` and similar privacy-enhanced embeds avoid tracking cookies until the user plays the video.
- The CSS `aspect-ratio` property now does the same job for any element (`style="aspect-ratio: 16 / 9"`); `.ratio`
  remains Bootstrap's ready-made version.

```slide
type: code
title: Responsive images
lang: html
file: examples/03-images-embeds/index.html
steps:
  - caption: "**.img-fluid**, with width and height to prevent layout shift."
    code: |
      <img src="lamp-800.jpg" class="img-fluid rounded-3"
           alt="Arc LED desk lamp" width="800" height="600" />
  - caption: "**srcset and sizes**: the browser picks the file; WebP first."
    code: |
      <picture>
        <source type="image/webp" srcset="hub-400.webp 400w, hub-800.webp 800w"
                sizes="(min-width: 768px) 50vw, 100vw" />
        <img src="hub-800.jpg" srcset="hub-400.jpg 400w, hub-800.jpg 800w"
             sizes="(min-width: 768px) 50vw, 100vw" class="img-fluid"
             alt="7-in-1 USB-C hub" width="800" height="600" loading="lazy" />
      </picture>
  - caption: "**Art direction**: a wide banner from md, a shorter one on phones."
    code: |
      <picture>
        <source media="(min-width: 768px)" srcset="hero-1600.jpg" />
        <img src="hero-800.jpg" class="img-fluid w-100" alt="" width="800" height="320" />
      </picture>
  - caption: "**object-fit**: photos of any shape, cropped to one size."
    code: |
      <img src="backpack-800.jpg" class="w-100 object-fit-cover" style="height: 180px"
           alt="Commuter laptop backpack" width="800" height="600" loading="lazy" />
notes: |
  In DevTools' Network panel, filter by Img, reload at 375px and at 1280px with "Disable cache": different files load.
```

```slide
type: code
title: Embeds with .ratio
lang: html
file: examples/03-images-embeds/index.html
steps:
  - caption: "A **16:9** box; the iframe fills it."
    code: |
      <div class="ratio ratio-16x9">
        <iframe src="map.html" title="Map of ShopLite's delivery zones" loading="lazy"></iframe>
      </div>
  - caption: "Other ratios, and **your own** with --bs-aspect-ratio."
    code: |
      <div class="ratio ratio-1x1">…</div>
      <div class="ratio ratio-21x9">…</div>
      <div class="ratio" style="--bs-aspect-ratio: 50%;">…</div>
  - caption: "A **video** from YouTube: privacy-enhanced and lazy."
    code: |
      <div class="ratio ratio-16x9">
        <iframe src="https://www.youtube-nocookie.com/embed/VIDEO_ID"
                title="ShopLite product tour" allowfullscreen loading="lazy"></iframe>
      </div>
notes: |
  Remove the .ratio wrapper in the example: the iframe drops back to the browser's default 300×150 size.
```

::: deprecated `.img-responsive` and `.embed-responsive` → `.img-fluid` and `.ratio`
#### What it is
Bootstrap 3 made images responsive with `.img-responsive`; Bootstraps 3 and 4 made embeds responsive with
`.embed-responsive .embed-responsive-16by9` on the wrapper and `.embed-responsive-item` on the iframe.

```html
<img src="lamp.jpg" class="img-responsive" alt="Arc LED desk lamp" />
<div class="embed-responsive embed-responsive-16by9">
  <iframe class="embed-responsive-item" src="…"></iframe>
</div>
```

#### Why it's deprecated
Bootstrap 4 renamed `.img-responsive` to `.img-fluid`. Bootstrap 5 replaced the embed classes with the shorter
`.ratio` helper, which uses a CSS variable for the ratio (so any ratio works) and needs no class on the child.

#### What replaced it
`.img-fluid` for images (plus `srcset`, `sizes` and `<picture>` for choosing files), `.ratio .ratio-16x9` for embeds,
and the CSS `aspect-ratio` property for anything else.

#### When you'll still see it
In Bootstrap 3 and 4 templates, CMS themes and embed snippets copied from old tutorials. In Bootstrap 5 the old classes
do nothing: images overflow on phones and videos are stuck at 300×150 pixels.
:::

```slide
type: compare
title: Responsive media, then and now
left:
  label: Bootstrap 3 and 4
  color: danger
  title: Old class names
  items:
    - ".img-responsive (Bootstrap 3)"
    - ".embed-responsive-16by9"
    - ".embed-responsive-item on the iframe"
right:
  label: Bootstrap 5
  color: teal
  title: Fluid images and ratios
  items:
    - ".img-fluid, plus srcset and picture"
    - ".ratio .ratio-16x9, or --bs-aspect-ratio"
    - "No class on the iframe"
notes: |
  The Deprecated → Modern box.
```

::: ar
.img-fluid يجعل الصورة لا تتجاوز عرض العنصر الحاوي، مع الإبقاء على width و height لمنع تحرك الصفحة أثناء التحميل.
srcset و sizes تجعل المتصفح يختار الملف المناسب حسب عرض العرض وكثافة الشاشة، ويجب أن تطابق sizes أعمدة الـ grid. و picture لصيغة WebP أولاً، ولتغيير القص على الشاشات العريضة (art direction).
loading="lazy" للصور أسفل الصفحة فقط، و object-fit-cover لملء صندوق بارتفاع ثابت.
الـ iframe لا يتغير حجمه وحده، فنضعه داخل ratio ratio-16x9، ونعطيه title دائماً.
img-responsive و embed-responsive قديمة، والبديل img-fluid و ratio.
:::

```slide
type: section
title: Bootstrap Flexbox Utilities
subtitle: Arranging components, at every breakpoint
```

## Bootstrap Flexbox Utilities

The grid lays out the page; **flex utilities** arrange the pieces inside components: a header bar, a product row, a
toolbar, the buttons in a card. Every one of them has breakpoint versions.

| Utility | Classes | Notes |
|---|---|---|
| Turn on flex | `d-flex`, `d-inline-flex`, `d-md-flex` | `d-none d-md-flex`: hidden on phones, a flex row from md |
| Direction | `flex-row`, `flex-column`, `flex-md-row`, `flex-*-reverse` | `flex-column flex-md-row`: stacked on phones, side by side from md |
| Main axis | `justify-content-start/center/end/between/around/evenly` | Spreads items along the direction |
| Cross axis | `align-items-start/center/end/baseline/stretch` | Aligns items across the direction |
| One item | `align-self-*`, `order-*`, `flex-grow-1`, `flex-shrink-0`, `flex-fill` | `flex-shrink-0` stops an image squeezing |
| Wrapping | `flex-wrap`, `flex-nowrap`, `align-content-*` | Rows of tags or buttons |
| Spacing | `gap-*`, `row-gap-*`, `column-gap-*`, `ms-auto`, `me-auto` | `ms-auto` pushes an item (and those after it) to the end |
| Stacks | `hstack`, `vstack`, `.vr` | Shortcuts: a horizontal or vertical flex with a gap |

The common pattern is a component that is a column on phones and a row on larger screens:

```html
<div class="d-flex flex-column flex-md-row gap-3 align-items-md-center">
  <img src="keyboard-400.jpg" class="flex-shrink-0" alt="KX-80 mechanical keyboard" width="160" height="120" />
  <div class="flex-grow-1">…name and description…</div>
  <div class="d-flex gap-2 align-items-center">…price and button…</div>
</div>
```

Grid or flex? Use the **grid** for page layout and for items that should line up in columns (product grids, form
fields). Use **flex** for items in one line whose widths come from their content (navbars, toolbars, buttons, a product
row in the cart). Column classes like `col-md-5` also work inside a flex container, so the two mix freely.

```slide
type: code
title: Flexbox utilities
lang: html
file: examples/04-flex-utilities/index.html
steps:
  - caption: "**Direction** per breakpoint: a column on phones, a row from md."
    code: |
      <div class="d-flex flex-column flex-md-row gap-3 align-items-md-center">
        <img src="keyboard-400.jpg" class="flex-shrink-0" alt="KX-80 mechanical keyboard" width="160" height="120" />
        <div class="flex-grow-1">…name and description…</div>
        <div class="d-flex gap-2 align-items-center">…price, Add to cart…</div>
      </div>
  - caption: "**Grow** and **auto margins**: the search grows; the cart goes to the end."
    code: |
      <div class="d-flex flex-wrap align-items-center gap-2">
        <strong>ShopLite</strong>
        <form class="d-flex flex-grow-1" role="search">…</form>
        <a href="cart.html" class="btn btn-outline-dark ms-auto">Cart</a>
      </div>
  - caption: "**Wrapping** tags; **stacks** for quick rows and columns."
    code: |
      <div class="d-flex flex-wrap gap-2">…badges…</div>

      <div class="hstack gap-2">Qty <div class="vr"></div> − 2 + <button class="ms-auto">Remove</button></div>
      <div class="vstack gap-2 col-sm-8 mx-auto">…two buttons…</div>
notes: |
  Point out that every flex class works with breakpoints: justify-content-md-between, align-items-lg-center,
  order-md-2. Students forget this and write media queries.
```

```slide
type: compare
title: Grid or flex?
left:
  label: Grid
  color: teal
  title: Columns that line up
  items:
    - "Page layout: sidebar and content"
    - "Product grids, form fields"
    - "Widths you choose: col-md-6"
right:
  label: Flex utilities
  color: accent
  title: Items in a line
  items:
    - "Navbars, toolbars, button rows"
    - "A product row in the cart"
    - "Widths from the content; ms-auto, gap"
notes: |
  The two mix: col-md-5 works inside a d-flex container (task 03 uses it).
```

```slide
type: lab
label: Task
title: "Task 03: responsive images, an embed and flex"
goal: The KX-80's product block, without grid rows.
tasks:
  - "Open `code/tasks/03-images-flex/index.html`"
  - "#product: a column on phones, a row from md"
  - "A <picture> with WebP and srcset"
  - "Thumbnails: flex row, img-thumbnail, lazy"
  - "#buy: wrap, centre, Add to cart at the end"
  - "Specs: table from md, list on phones; a 16:9 map"
starter: code/tasks/03-images-flex/
done:
  - "All 12 checks pass at both widths"
  - "Nothing scrolls sideways"
notes: |
  The starter scrolls sideways because the main image has no .img-fluid: a good first thing to notice. Solution in
  code/solutions/03-images-flex/.
```

::: task Task 03: Responsive images, an embed and flex utilities
In `code/tasks/03-images-flex/index.html`, make `#product` a flex column on phones and a row from `md` with a gap,
`#media` 5/12 from `md` and `#info` growing to fill the rest. Turn the main image into a `<picture>` with a WebP
`<source>` (400w and 800w) and `sizes`, and a fluid `<img>` with a JPEG `srcset`, `sizes`, dimensions and a real alt
text. Make `#thumbs` a flex row of lazy-loaded `.img-thumbnail`s, `#buy` a wrapping centred flex row with Add to cart
at the end, the specifications a table from `md` and a list on phones, and `#map` a 16:9 embed with a lazy iframe.
:::

::: solution
```html
<article id="product" class="d-flex flex-column flex-md-row gap-4">
  <div id="media" class="col-md-5">
    <picture>
      <source type="image/webp" srcset="../../images/keyboard-400.webp 400w, ../../images/keyboard-800.webp 800w" sizes="(min-width: 768px) 40vw, 100vw" />
      <img id="main-img" src="../../images/keyboard-800.jpg" srcset="../../images/keyboard-400.jpg 400w, ../../images/keyboard-800.jpg 800w"
           sizes="(min-width: 768px) 40vw, 100vw" class="img-fluid rounded-3" alt="KX-80 mechanical keyboard" width="800" height="600" />
    </picture>
    <div id="thumbs" class="d-flex gap-2 mt-2">
      <img src="../../images/keyboard-400.jpg" class="img-thumbnail" alt="Top view" width="400" height="300" style="width: 72px" loading="lazy" />
      …
    </div>
  </div>
  <div id="info" class="flex-grow-1">
    …
    <div id="buy" class="d-flex flex-wrap align-items-center gap-3 mb-4">
      <span class="fs-4 fw-bold">1,450 EGP</span> <del class="text-body-secondary">1,600 EGP</del>
      <button type="button" id="add" class="btn btn-primary ms-auto">Add to cart</button>
    </div>
    <div id="specs-table" class="d-none d-md-block">…table…</div>
    <ul id="specs-list" class="d-md-none list-unstyled small">…</ul>
    <div id="map" class="ratio ratio-16x9 border rounded-3 overflow-hidden">
      <iframe src="../../examples/03-images-embeds/map.html" title="Map of ShopLite's delivery zones" loading="lazy"></iframe>
    </div>
  </div>
</article>
```
:::

::: ar
الـ grid لتخطيط الصفحة، والـ flex utilities لترتيب العناصر داخل الـ components مثل الهيدر وشريط الأدوات وصف المنتج، وكلها لها نسخ breakpoint.
النمط الشائع: d-flex flex-column flex-md-row، عمود على الموبايل وصف من md. و justify-content للمحور الرئيسي، و align-items للمحور العرضي، و flex-grow-1 ليتمدد العنصر، و flex-shrink-0 لمنع انكماش الصورة، و ms-auto لدفع العنصر للنهاية، و gap للمسافات، و hstack و vstack كاختصارات.
استخدم الـ grid للأعمدة المتحاذية، والـ flex لعناصر في سطر واحد عرضها من محتواها، ويمكن الجمع بينهما.
:::

```slide
type: section
title: Designing Mobile-first with Bootstrap
subtitle: Start with the phone, add for larger screens
```

## Designing Mobile-first with Bootstrap

**Mobile-first** means designing and writing the phone layout first, then adding changes for larger screens. Bootstrap
is mobile-first by construction: unprefixed classes apply everywhere, and every breakpoint class is a
`min-width` media query that adds to them. In practice:

1. **Start with one column**: the content in a sensible reading order. On a phone, what does the user need first? On a
   product page: the photo, name, price and Add to cart. Specifications and reviews come after.
2. **Add breakpoints only where the layout breaks**: widen the window until the design looks stretched or empty, then
   add a breakpoint class there (often `md` and `lg`).
3. **Adapt content, don't just hide it**: show the same information in a form that fits. ShopLite's product page shows
   specifications as a compact list on phones and a table from md, and a search icon instead of the full search box.

**Display utilities** do this per breakpoint:

| Classes | Effect |
|---|---|
| `d-none d-md-block` | Hidden on phones, visible from md |
| `d-md-none` | Visible on phones only |
| `d-none d-lg-flex` | Hidden until lg, then a flex container |
| `d-none d-md-table` | A table from md |
| `d-print-none`, `d-print-block` | Hidden or shown when printed |

Other responsive helpers:

- **Text**: `text-center text-md-start`; responsive font sizes (RFS) shrink `fs-1`–`fs-4` and headings below 1200px
  automatically.
- **Sticky**: `sticky-top`, and responsive `sticky-md-top` (a buy box that stays in view from md but scrolls normally
  on phones); `fixed-bottom` with `d-md-none` for a buy bar on phones only, plus bottom padding (`pb-5 pb-md-0`) so the
  bar never covers content.
- **Floats**: `float-md-end` (still useful for wrapping text around an image).
- **Visibility for screen readers**: a visually hidden label on an icon-only button that only shows on phones.

Mobile-first is also about **performance**: phones on mobile data are the slowest visitors, so the smallest images,
lazy loading and no unnecessary JavaScript benefit them most. And it's about **touch**: buttons at least 44×44 CSS
pixels, enough space between links, nothing that needs hover.

```slide
type: code
title: Mobile-first in practice
lang: html
file: examples/05-mobile-first/index.html
steps:
  - caption: "**Adapt** content: a search icon on phones, the full box from md."
    code: |
      <form class="d-none d-md-flex gap-2" role="search">…search box…</form>
      <button type="button" class="btn btn-outline-secondary d-md-none" aria-label="Search">
        <i class="bi bi-search" aria-hidden="true"></i>
      </button>
  - caption: "A **list** on phones, a **table** from md."
    code: |
      <table class="table table-sm d-none d-md-table">…</table>
      <dl class="row small d-md-none">
        <dt class="col-5">Switches</dt><dd class="col-7">Quiet tactile, hot-swappable</dd>
      </dl>
  - caption: "A **buy bar** on phones only; **sticky** buy box from md."
    code: |
      <main class="container pb-5 pb-md-4">
        <div class="sticky-md-top" style="top: 1rem">…buy box…</div>
      </main>
      <div class="fixed-bottom d-md-none bg-body border-top p-2 d-flex gap-2">
        <span class="fw-bold">1,450 EGP</span>
        <button type="button" class="btn btn-primary flex-grow-1">Add to cart</button>
      </div>
notes: |
  Open the example at 375px: scroll down, the buy bar stays. At 1024px the bar disappears and the buy box sticks beside
  the photo instead.
```

```slide
type: cards
title: Mobile-first checklist
cards:
  - title: "One column first"
    text: "The most important content at the top, in HTML order."
    icon: "↓"
  - title: "Breakpoints where it breaks"
    text: "Widen until it looks wrong; add md or lg there."
    icon: "#"
    color: teal
  - title: "Adapt, don't hide"
    text: "A list instead of a table; an icon instead of a box."
    icon: "◐"
  - title: "Touch and speed"
    text: "44px targets, no hover-only, small images."
    icon: "!"
    color: teal
notes: |
  Ask students to name one thing on ShopLite's current pages that only works with a mouse. (Usually: a hover menu or a
  tooltip.)
```

::: deprecated `hidden-xs`, `visible-md` and separate mobile sites → display utilities and one responsive page
#### What it is
Bootstrap 3 had responsive visibility classes: `hidden-xs`, `hidden-sm`, `visible-md-block`, `visible-lg-inline`.
Bootstrap 4 alpha briefly used `hidden-sm-up` and `hidden-md-down`. Before responsive design, many sites had a separate
mobile site (`m.example.com`) with its own HTML.

```html
<div class="hidden-xs">Desktop only</div>
<div class="visible-xs-block">Phones only</div>
```

#### Why it's deprecated
Bootstrap 4 replaced the visibility classes with general display utilities that combine with any breakpoint
(`d-none d-md-block`), so one system covers hiding, showing and switching between `block`, `flex`, `table` and
`inline`. Separate mobile sites doubled the work, split search ranking and broke shared links; one responsive page
replaced them.

#### What replaced it
`d-none d-sm-block` (hidden-xs), `d-sm-none` (visible-xs), `d-none d-md-block d-lg-none` (visible-md); `d-print-*` for
print; and, more importantly, adapting content instead of hiding it.

#### When you'll still see it
In Bootstrap 3 sites and themes. In Bootstrap 5, `hidden-xs` does nothing, so "desktop only" content suddenly appears
on phones after an upgrade.
:::

```slide
type: compare
title: Showing and hiding, then and now
left:
  label: Then
  color: danger
  title: Visibility classes, m. sites
  items:
    - "hidden-xs, visible-md-block"
    - "A separate m.example.com"
    - "Content hidden on phones"
right:
  label: Now
  color: teal
  title: Display utilities, one page
  items:
    - "d-none d-md-block, d-md-none"
    - "One responsive page for every screen"
    - "Content adapted, not removed"
notes: |
  The Deprecated → Modern box.
```

::: ar
Mobile-first يعني تصميم وكتابة تخطيط الموبايل أولاً ثم إضافة التغييرات للشاشات الأكبر، و Bootstrap مبني هكذا: الكلاسات بدون prefix لكل الشاشات، وكل breakpoint يضيف عليها.
ابدأ بعمود واحد بترتيب منطقي، وأضف breakpoint فقط حيث ينكسر التصميم، وكيّف المحتوى بدل إخفائه، مثل قائمة بدل الجدول على الموبايل.
display utilities مثل d-none d-md-block و d-md-none و d-print-none. و text-center text-md-start، و sticky-md-top، و fixed-bottom d-md-none مع padding سفلي للصفحة.
وراعِ الأداء على الموبايل وأهداف لمس 44px ولا شيء يعتمد على الـ hover.
hidden-xs و visible-md والمواقع المنفصلة للموبايل ممارسات قديمة.
:::

```slide
type: section
title: Customizing Bootstrap for Different Devices and Viewports
subtitle: Breakpoints, utilities, mixins and media features
```

## Customizing Bootstrap for Different Devices and Viewports

Bootstrap's six breakpoints fit most sites. When they don't, Sass (Session 3) changes them, and your own CSS can
respond to more than width.

**Breakpoints and containers**: `$grid-breakpoints` and `$container-max-widths` are maps. Add a breakpoint and every
responsive class gets a version for it:

```scss
@use "bootstrap/scss/bootstrap" as bs with (
  $grid-breakpoints: (xs: 0, sm: 576px, md: 768px, lg: 992px, xl: 1200px, xxl: 1400px, xxxl: 1800px),
  $container-max-widths: (sm: 540px, md: 720px, lg: 960px, xl: 1140px, xxl: 1320px, xxxl: 1680px)
);
```

Now `.col-xxxl-3`, `.d-xxxl-block` and `.row-cols-xxxl-6` exist. Change breakpoints rarely: everyone who knows
Bootstrap expects 768px for `md`.

**The utility API**: make utilities responsive that aren't, or add your own. Bootstrap's width utilities (`w-50`) have
no breakpoint versions; this adds `.w-md-50`, `.w-lg-auto` and the rest:

```scss
$utilities: ("width": (property: width, class: w, responsive: true,
              values: (25: 25%, 50: 50%, 75: 75%, 100: 100%, auto: auto)))
```

**Breakpoint mixins** in your own Sass, so your components use the same breakpoints: `media-breakpoint-up(lg)`,
`media-breakpoint-down(md)` (below md), `media-breakpoint-between(md, xl)`, `media-breakpoint-only(md)`.

```scss
.cart-summary {
  @include bs.media-breakpoint-up(lg) { position: sticky; top: 1rem; }
}
```

**Options**: `$enable-rfs` (responsive font sizes, on by default), `$enable-reduced-motion` (no transitions for users
who ask for reduced motion), `$enable-dark-mode` and `$color-mode-type` (`data` attribute, or `media-query` to follow
the system setting with no JavaScript).

**More than width**: devices differ in other ways, which plain CSS media features handle:

| Feature | Use |
|---|---|
| `(pointer: coarse)`, `(hover: none)` | Touch screens: larger targets, no hover-only effects |
| `(orientation: landscape) and (height <= 500px)` | Landscape phones: shorter heroes and headers |
| `(prefers-color-scheme: dark)` | Start in dark mode (with `data-bs-theme`, plus a toggle) |
| `(prefers-reduced-motion: reduce)` | Fewer animations (Bootstrap handles its own) |
| `print` | `d-print-none` on navigation and buttons |
| Container queries | A component that adapts to its column, not the screen (not in Bootstrap 5.3: write them in your own CSS) |

**Colour modes per device**: Bootstrap's documented pattern sets `data-bs-theme` from a saved choice or from
`prefers-color-scheme`, in a small script in the `<head>` so the page never flashes the wrong colours, with Light, Dark
and Auto buttons.

```slide
type: code
title: Customising for devices with Sass
lang: scss
file: examples/06-device-customization/scss/custom.scss
steps:
  - caption: "A **new breakpoint**: every responsive class gets an -xxxl- version."
    code: |
      @use "bootstrap/scss/bootstrap" as bs with (
        $grid-breakpoints: (xs: 0, sm: 576px, md: 768px, lg: 992px,
                            xl: 1200px, xxl: 1400px, xxxl: 1800px),
        $container-max-widths: (sm: 540px, md: 720px, lg: 960px,
                                xl: 1140px, xxl: 1320px, xxxl: 1680px)
      );
  - caption: "The **utility API**: responsive width utilities (.w-md-50)."
    code: |
      $utilities: (
        "width": (property: width, class: w, responsive: true,
                  values: (25: 25%, 50: 50%, 75: 75%, 100: 100%, auto: auto))
      )
  - caption: "**Breakpoint mixins** in your own components."
    code: |
      .cart-summary {
        @include bs.media-breakpoint-up(lg) {
          position: sticky;
          top: 1rem;
        }
        @include bs.media-breakpoint-between(md, xl) {
          padding: 1.5rem;
        }
      }
  - caption: "**Media features** and a **container query**."
    code: |
      @media (pointer: coarse) {
        .btn, .form-control, .form-select { min-height: 44px; }
      }
      .product-tile-wrap { container-type: inline-size; }
      @container (min-width: 420px) {
        .product-tile { display: flex; gap: 1rem; }
      }
notes: |
  The compiled page shows two tiles per row at 1280px, each switching to a side-by-side layout from its container
  query. Above 1800px there are four per row (col-xxxl-3).
```

```slide
type: code
title: Colour modes that follow the device
lang: html
file: examples/06-device-customization/index.html
steps:
  - caption: "In the **head**, before the CSS: the saved choice or the system setting."
    code: |
      <script>
        (() => {
          let saved = null;
          try { saved = localStorage.getItem("theme"); } catch { /* storage blocked */ }
          const system = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
          document.documentElement.dataset.bsTheme =
            saved === "light" || saved === "dark" ? saved : system;
        })();
      </script>
  - caption: "**Buttons**: Light, Dark, Auto."
    code: |
      <div class="btn-group" role="group" aria-label="Colour mode">
        <button type="button" class="btn btn-sm btn-outline-secondary" data-theme="light">Light</button>
        <button type="button" class="btn btn-sm btn-outline-secondary" data-theme="dark">Dark</button>
        <button type="button" class="btn btn-sm btn-outline-secondary" data-theme="auto">Auto</button>
      </div>
notes: |
  Why in the head? A script at the end of the body runs after the page is drawn: dark-mode users see a white flash.
  ShopLite milestone 5 uses this pattern.
```

::: ar
تغيير الـ breakpoints يتم بـ Sass عبر $grid-breakpoints و $container-max-widths، وإضافة breakpoint جديد تعطي كل كلاس نسخة له مثل col-xxxl-3، لكن غيّرها نادراً.
الـ utility API يضيف نسخ breakpoint لكلاسات ليس لها نسخ، مثل w-md-50. و mixins مثل media-breakpoint-up(lg) لاستخدام نفس الـ breakpoints في CSS الخاص بك.
الأجهزة تختلف في غير العرض: pointer: coarse لشاشات اللمس، و orientation، و prefers-color-scheme للوضع الداكن، و prefers-reduced-motion، والطباعة. و container queries غير موجودة في Bootstrap 5.3 فتكتبها بنفسك.
سكريبت صغير في head يضبط data-bs-theme من الاختيار المحفوظ أو إعداد الجهاز، مع أزرار Light و Dark و Auto.
:::

```slide
type: section
title: "Practical Lab: Building a Responsive Web Application Using Bootstrap"
subtitle: ShopLite's products page, from 320px to a wide desktop
```

## Practical Lab: Building a Responsive Web Application Using Bootstrap

Students make ShopLite's products page work at every width, in `code/lab/starter/`. The Checks panel has 14 checks;
several depend on the window width, so the page must pass at 375px and at desktop width.

1. **Navbar**: expands from `lg`, with a container, a brand, a labelled toggler and a collapse.
2. **Hero**: a `<picture>` with art direction (the shorter banner on phones, the wide one from 768px); its text centred
   on phones and aligned left from `md`.
3. **Filters**: a sidebar from `lg`, an offcanvas drawer below it (`offcanvas-lg offcanvas-start`), opened by a Filters
   button shown only below `lg`.
4. **Results**: a toolbar that stacks on phones; a grid of 1, 2 or 3 products per row; equal-height cards with
   lazy-loaded images; the delivery map as a 21:9 embed.
5. **Footer**: one column on phones, three from `md`, with an inline newsletter form from `md`.
6. **Cart bar**: fixed to the bottom on phones only, with body padding so it never covers the footer.
7. Nothing scrolls sideways at any width.

The solution is in `code/solutions/lab/`. This page is also the starting point for the course project.

```slide
type: lab
label: Lab
title: A responsive products page
goal: ShopLite's products page at every width.
tasks:
  - "Navbar from lg; hero with art direction"
  - "Filters: sidebar from lg, drawer below"
  - "Grid of 1, 2 or 3 products"
  - "Footer columns; inline newsletter"
  - "A cart bar on phones only"
  - "Test at 320, 375, 768 and 1280px"
starter: code/lab/starter/
done:
  - "All 14 checks pass at 375px and 1280px"
  - "Nothing scrolls sideways at 320px"
notes: |
  The Checks panel only tests 375px and the current width; ask students to try 320px themselves (the narrowest common
  phone, and where gutters and long words usually break).
```

```slide
type: diagram
title: The lab page at two widths
steps:
  - caption: "On a **phone**: one column, filters in a drawer, a cart bar at the bottom."
    nodes:
      - { id: n, label: "Navbar · toggler", x: 4.4, y: 0.1, w: 3.6, h: 0.5, style: accent }
      - { id: h, label: "Hero (800px banner)", x: 4.4, y: 0.7, w: 3.6, h: 0.6, style: mist }
      - { id: t, label: "Filters button · sort", x: 4.4, y: 1.4, w: 3.6, h: 0.45, style: teal }
      - { id: g, label: "Products · 1 per row", x: 4.4, y: 1.95, w: 3.6, h: 1.55, style: mist }
      - { id: f, label: "Footer · 1 column", x: 4.4, y: 3.6, w: 3.6, h: 0.45, style: mist }
      - { id: c, label: "Cart bar (fixed)", x: 4.4, y: 4.1, w: 3.6, h: 0.4, style: danger }
    edges: []
  - caption: "On a **desktop**: a filter sidebar, three products per row, footer in three columns."
    nodes:
      - { id: n, label: "Navbar · links · cart", x: 0.2, y: 0.1, w: 12.0, h: 0.5, style: accent }
      - { id: h, label: "Hero (1600px banner)", x: 0.2, y: 0.7, w: 12.0, h: 0.8, style: mist }
      - { id: s, label: "Filters (col-lg-3)", x: 0.2, y: 1.6, w: 2.8, h: 2.2, style: teal }
      - { id: g1, label: "Product", x: 3.2, y: 1.6, w: 2.9, h: 1.05, style: mist }
      - { id: g2, label: "Product", x: 6.25, y: 1.6, w: 2.9, h: 1.05, style: mist }
      - { id: g3, label: "Product", x: 9.3, y: 1.6, w: 2.9, h: 1.05, style: mist }
      - { id: g4, label: "Product", x: 3.2, y: 2.75, w: 2.9, h: 1.05, style: mist }
      - { id: g5, label: "Product", x: 6.25, y: 2.75, w: 2.9, h: 1.05, style: mist }
      - { id: g6, label: "Product", x: 9.3, y: 2.75, w: 2.9, h: 1.05, style: mist }
      - { id: f1, label: "Footer", x: 0.2, y: 3.95, w: 3.9, h: 0.5, style: mist }
      - { id: f2, label: "Footer", x: 4.25, y: 3.95, w: 3.9, h: 0.5, style: mist }
      - { id: f3, label: "Newsletter", x: 8.3, y: 3.95, w: 3.9, h: 0.5, style: mist }
    edges: []
notes: |
  The same HTML in both. Ask which classes produce each change: navbar-expand-lg, picture/source media, offcanvas-lg,
  row-cols-*, row-cols-md-3, fixed-bottom d-md-none.
```

## Homework Four: The Course Project

Homework four is the course project, **ShopLite milestone 5**: ShopLite's whole interface rebuilt with Bootstrap
components and Sass. The brief, starter notes and rubric are in `07-bootstrap/project/`; the finished milestone is in
`shoplite/`.

In short, students:

1. Install Bootstrap and compile ShopLite's theme with Sass (`@use "bootstrap/scss/bootstrap" with (...)`: ShopLite's
   orange as the primary colour with dark text, its fonts and radii), keeping only the custom CSS Bootstrap doesn't
   provide.
2. Replace the hand-written header and mobile menu with a Bootstrap navbar (the TypeScript menu module is no longer
   needed), with a dark-mode toggle.
3. Rebuild every page with Bootstrap: the home page hero and featured products; the products page with an offcanvas
   filter drawer and a card grid; product pages with a toast for "Added to cart", a delivery modal and an accordion; the cart
   and checkout with responsive forms and validation; sign-in, register, contact and admin.
4. Update the TypeScript code to the new class names (cards, badges, alerts, toasts for "Added to cart"), keeping the
   logic, the tests and the types.
5. Check every page at 320px, 375px, 768px and 1280px, with the keyboard, and with html-validate.

::: mistakes
- Writing `col-xs-6` (Bootstrap 3) or `col-sm-12` everywhere, instead of `col-6` and only the breakpoints that change.
- Expecting `col-md-6` to apply on phones: breakpoint classes mean "from this width up".
- Reordering with `order-*` in a way that confuses keyboard and screen-reader users.
- `g-5` gutters directly in a `.container`, which scroll sideways on phones.
- `.form-check-inline` for options that should stack on phones.
- `type="tel"` with `autocomplete="tel-national"` (invalid); using `type="number"` for phone numbers and postcodes
  (spinners, lost leading zeros): use `inputmode`.
- Images without `width` and `height` (layout shift), or without `.img-fluid` (sideways scrolling).
- `sizes` that doesn't match the grid, so phones download the large file.
- Lazy-loading the hero image.
- Iframes without `.ratio` (stuck at 300×150) or without a `title`.
- Hiding content on phones that phone users need, instead of adapting it.
- A `fixed-bottom` bar that covers the footer because the body has no bottom padding.
- Testing only at 1280px and 375px, never at 320px or in landscape.
:::

::: discussion
1. Which ShopLite page would you design differently on a phone, not just narrower? How?
2. When is `order-*` acceptable, and when does it hurt accessibility?
3. Grid or flex for the cart's item rows? For the footer? Why?
4. Should ShopLite add an `xxxl` breakpoint? What would it cost the team?
5. What does a phone user on a slow connection need from the products page that a desktop user doesn't?
:::

::: quiz
1. What does `col-md-6` mean, and what width is the column below 768px?
2. Write classes for a column that is full width on phones, half width from md and a third from lg.
3. What do `row-cols-1 row-cols-sm-2 row-cols-xl-4` do, and where do they go?
4. What does `order-2 order-md-1` change, and what doesn't it change?
5. Why can `g-5` cause sideways scrolling on phones, and what's the fix?
6. How do you make form buttons full width on phones and normal at the end from md?
7. Why use `inputmode="numeric"` instead of `type="number"` for a postcode?
8. Name four autocomplete tokens for a delivery address.
9. What do `width` and `height` attributes on an `<img>` prevent?
10. What does `sizes` tell the browser?
11. What two things can `<picture>` do that `srcset` alone can't?
12. Which image should never be lazy-loaded?
13. How do you embed a video at 16:9, and what does the iframe need?
14. Write the flex classes for a component that is a column on phones and a row from md.
15. What does `ms-auto` do in a flex row?
16. What does mobile-first mean in Bootstrap's classes?
17. Write classes to show an element on phones only, and another from md only.
18. What does `sticky-md-top` do?
19. How would you add a breakpoint at 1800px?
20. Name two media features besides width that ShopLite could respond to.
:::

::: answers
1. Half the row's width from 768px up; full width below 768px.
2. `col-12 col-md-6 col-lg-4` (or just `col-md-6 col-lg-4`).
3. On the `.row`: one column per line on phones, two from sm, four from xl; the children are plain `.col`.
4. The visual order (second on phones, first from md); not the HTML order, which keyboard focus and screen readers follow.
5. The row's negative margins grow with the gutter and exceed the container's padding; use `gx-4 gy-5`, or wrap the row in `overflow-hidden`.
6. `d-grid gap-2 d-md-flex justify-content-md-end` on the buttons' wrapper.
7. It shows the number keyboard without number-field behaviour (spinners, dropped leading zeros, scroll-wheel changes).
8. Any four: `street-address`/`address-line1`, `address-level2`, `address-level1`, `postal-code`, `country`, `given-name`, `family-name`, `tel`.
9. Layout shift: the browser reserves the space before the image loads.
10. How wide the image will be displayed at each viewport width, so it can choose the right file from `srcset`.
11. Offer different formats (WebP with a JPEG fallback) and art direction (a different image or crop per media query).
12. The first large image visible on load, such as the hero or the main product photo.
13. `<div class="ratio ratio-16x9"><iframe …></iframe></div>`; the iframe needs a `title` (and ideally `loading="lazy"`).
14. `d-flex flex-column flex-md-row` (often with `gap-*`).
15. Pushes the item, and everything after it, to the end of the row.
16. Unprefixed classes apply at every width; breakpoint classes add `min-width` rules from that width up.
17. `d-md-none` (phones only, below md); `d-none d-md-block` (from md).
18. Makes the element sticky at the top from md up; below md it scrolls normally.
19. Add `xxxl: 1800px` to `$grid-breakpoints` (and a container width to `$container-max-widths`) in Sass, then recompile.
20. Any two: `pointer: coarse`, `hover: none`, orientation, `prefers-color-scheme`, `prefers-reduced-motion`, print.
:::

```slide
type: quiz
question: "Which classes make a column full width on phones and half width from 768px?"
options:
  - "col-6 col-md-12"
  - "col-xs-12 col-md-6"
  - "col-12 col-md-6"
  - "col-md-6 col-sm-12 col-xs-12"
answer: 2
explain: "No infix for the smallest size (col-xs is Bootstrap 3); col-md-6 applies from 768px up."
```

```slide
type: quiz
question: "A phone downloads the 800px image although it shows it 375px wide on a 1× screen. What's wrong?"
options:
  - "The image has no .img-fluid"
  - "sizes is missing or doesn't match the layout"
  - "loading=\"lazy\" is missing"
  - "The 400w file needs .img-thumbnail"
answer: 1
explain: "Without sizes the browser assumes 100vw of the largest case; sizes tells it the displayed width."
```

```slide
type: quiz
question: "Which wrapper keeps an embedded video at 16:9 at every width?"
options:
  - ".embed-responsive-16by9"
  - ".img-fluid"
  - ".ratio .ratio-16x9"
  - ".container-fluid"
answer: 2
explain: ".ratio replaced the embed-responsive classes in Bootstrap 5; the iframe needs no class."
```

```slide
type: quiz
question: "Show a buy bar on phones only, fixed to the bottom. Which classes?"
options:
  - "fixed-bottom d-md-none"
  - "sticky-top d-none d-md-block"
  - "fixed-bottom hidden-md"
  - "position-absolute d-sm-block"
answer: 0
explain: "d-md-none hides it from 768px; add bottom padding to the body on phones so it covers nothing."
```

```slide
type: recap
items:
  - "Breakpoint classes mean \"from this width up\""
  - "Grid: col-{bp}, row-cols, order, offset, gutters"
  - "Forms: form grid, input types, autocomplete, full-width buttons"
  - "Images: img-fluid, srcset/sizes, picture; embeds with .ratio"
  - "Flex utilities per breakpoint; mobile-first; adapt, don't hide"
  - "Customise breakpoints, utilities and media features with Sass"
notes: |
  That's the end of the Bootstrap course. The course project, ShopLite milestone 5, rebuilds the whole site with
  Bootstrap. Next course: React, where ShopLite becomes a single-page application.
```
