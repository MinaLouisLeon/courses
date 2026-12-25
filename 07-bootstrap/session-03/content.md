---
track: React Track
course: Bootstrap
courseShort: BS
courseNo: "07"
session: 3
title: Advanced Bootstrap Components
subtitle: Modals, navigation, carousels, accordions, themes and accessibility
glyph: "B"
version: "1.0"
objectives:
  - Build accessible modals, and add tooltips and popovers (which must be switched on with JavaScript)
  - Build responsive navbars with dropdowns and offcanvas menus, and breadcrumbs
  - Build carousels and product galleries that users control
  - Build accordions and collapsible sections
  - Customise Bootstrap with CSS variables, colour modes and Sass, and know the main extensions
  - Check Bootstrap components for accessibility - labels, focus, keyboard use, contrast and motion
  - Combine the advanced components in a product page (the practical lab)
prerequisites:
  - "Sessions 1 and 2: the grid, content, forms, components, utilities and cards"
  - "Basic JavaScript: querySelectorAll, addEventListener (from the JavaScript course)"
materials:
  - "`slides.pptx`: presentation deck"
  - "`code/examples/`: modals; tooltips, popovers and dropdowns; navbars and breadcrumbs; carousels; accordion and collapse; offcanvas; theming with CSS variables and Sass; accessibility"
  - "`code/tasks/` and `code/solutions/`: a modal, tooltip and popover; a navbar, breadcrumb and accordion; a theme with CSS variables"
  - "`code/lab/`: the practical lab, a product page with every advanced component (homework three)"
outline:
  - "Advanced Components: Modals, Tooltips, and Popovers"
  - Using Bootstrap Navbars and Breadcrumbs
  - Carousel and Slider Components in Bootstrap
  - Accordion and Collapse Components
  - Customizing Bootstrap Components with Themes and Extensions
  - Accessibility Considerations for Bootstrap Components
  - "Practical Lab: Implementing Advanced Bootstrap Components in a Web Application"
flow:
  - "Modals: structure, options, forms, sizes, events"
  - "Tooltips and popovers (opt-in), dropdowns; task 01"
  - "Navbars, offcanvas menus, breadcrumbs"
  - "Carousels and galleries; accordion and collapse; task 02"
  - "Customising: CSS variables, colour modes, Sass, extensions; task 03"
  - "Accessibility of interactive components"
  - "The practical lab"
  - "Quiz and homework three"
titleNotes: |
  This is the session where Bootstrap's JavaScript does most of the work: modals, dropdowns, carousels, collapse and
  offcanvas all open, close and manage focus by themselves. Students' job is to give them the right HTML and ARIA,
  and to customise their look without fighting Bootstrap.
agendaNotes: |
  Seven outline topics. The first four are components, each with an example file; tasks 01 and 02 practise them. Then
  customising (task 03), accessibility, and the lab, which combines everything on ShopLite's product page.
---

# Advanced Bootstrap Components

Sessions 1 and 2 used components that are mostly CSS. This session's components are **interactive**: a modal opens over
the page and traps keyboard focus, a navbar folds into a menu button on phones, a carousel slides, an accordion opens one
panel and closes another. Bootstrap's JavaScript bundle does this from `data-bs-*` attributes, and it also manages ARIA
states (`aria-expanded`, `aria-selected`) and focus. That's a lot of tested behaviour students won't have to write.

The second half is about making Bootstrap **ShopLite's**, not Bootstrap's: customising colours, radius and components
with CSS variables, colour modes and Sass, and checking that the result is accessible.

::: tip
Keep a screen reader or at least the keyboard in the loop all session. Open each example, unplug the mouse (or don't
touch it), and use Tab, Enter, Space, Escape and the arrow keys. Bootstrap's interactive components are designed for
this, and students remember the behaviour better after trying it.
:::

::: ar
مكونات هذه السيشن تفاعلية: نافذة modal تفتح فوق الصفحة وتحبس التركيز داخلها، و navbar ينطوي في زر على الموبايل، و carousel ينزلق، و accordion يفتح قسماً ويغلق آخر. ملف JavaScript الخاص بـ Bootstrap يفعل ذلك من data-bs-* attributes ويضبط حالات ARIA والتركيز.
النصف الثاني عن تخصيص Bootstrap ليصبح بشكل ShopLite: الألوان والحواف والـ components بـ CSS variables والوضع الداكن و Sass، ثم التأكد من الوصولية.
جرّب كل مثال بالكيبورد فقط: Tab و Enter و Space و Escape والأسهم.
:::

```slide
type: section
title: "Advanced Components: Modals, Tooltips, and Popovers"
subtitle: Dialogs over the page, and hints beside it
```

## Advanced Components: Modals, Tooltips, and Popovers

### Modals

A **modal** is a dialog that opens over the page: a confirmation, a size guide, a short form. It has a fixed structure:

```html
<button type="button" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#delivery">Delivery information</button>

<div class="modal fade" id="delivery" tabindex="-1" aria-labelledby="delivery-title">
  <div class="modal-dialog modal-dialog-centered">
    <div class="modal-content">
      <div class="modal-header">
        <h2 class="modal-title fs-5" id="delivery-title">Delivery</h2>
        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
      </div>
      <div class="modal-body">…</div>
      <div class="modal-footer">
        <button type="button" class="btn btn-primary" data-bs-dismiss="modal">Got it</button>
      </div>
    </div>
  </div>
</div>
```

- `.modal` → `.modal-dialog` → `.modal-content` → header, body, footer. `.fade` animates it.
- **`tabindex="-1"`** lets Bootstrap focus the modal; **`aria-labelledby`** gives it a name (its title). Bootstrap adds
  `role="dialog"` and `aria-modal="true"` when it opens.
- When it opens, Bootstrap moves focus into the modal, keeps Tab inside it, closes it on **Escape**, and returns focus
  to the button that opened it.
- Options as data attributes: `data-bs-backdrop="static"` (clicking outside doesn't close it, for confirmations),
  `data-bs-keyboard="false"` (Escape doesn't close it; use rarely).
- **Variations**: `.modal-dialog-centered`, `.modal-dialog-scrollable` (the body scrolls, header and footer stay);
  sizes `.modal-sm`, `.modal-lg`, `.modal-xl` and **`.modal-xxl`** (new in 5.3.9); `.modal-fullscreen` and
  `.modal-fullscreen-md-down` (full screen below a breakpoint, good for phones).
- A form's submit button can live in the footer, outside the `<form>`, with `form="address-form"`.
- **Events** let your code react: `show.bs.modal`, `shown.bs.modal`, `hide.bs.modal`, `hidden.bs.modal`. Open and close
  from JavaScript with `bootstrap.Modal.getOrCreateInstance(element).show()` and `.hide()`.
- One modal at a time: Bootstrap doesn't support modals stacked on modals.

```slide
type: code
title: A modal
lang: html
file: examples/01-modals/index.html
steps:
  - caption: "A **button** opens it with data-bs-toggle and data-bs-target."
    code: |
      <button type="button" class="btn btn-primary"
              data-bs-toggle="modal" data-bs-target="#delivery">
        Delivery information
      </button>
  - caption: "**Structure**: modal → dialog → content; tabindex -1 and aria-labelledby."
    code: |
      <div class="modal fade" id="delivery" tabindex="-1" aria-labelledby="delivery-title">
        <div class="modal-dialog modal-dialog-centered">
          <div class="modal-content">
            <div class="modal-header">
              <h2 class="modal-title fs-5" id="delivery-title">Delivery</h2>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">60 EGP in Cairo, Giza and Alexandria…</div>
            <div class="modal-footer">
              <button type="button" class="btn btn-primary" data-bs-dismiss="modal">Got it</button>
            </div>
          </div>
        </div>
      </div>
  - caption: "**Options** and **events**: a static backdrop; focus a field when shown."
    code: |
      <div class="modal fade" id="confirm" data-bs-backdrop="static" tabindex="-1" aria-labelledby="confirm-title">…</div>

      <script>
        const modal = document.getElementById("address");
        modal.addEventListener("shown.bs.modal", () => document.getElementById("street").focus());
        bootstrap.Modal.getOrCreateInstance(modal).hide();
      </script>
notes: |
  Open the example, open a modal with the keyboard, press Tab several times (focus stays inside), then Escape: focus
  returns to the button.
```

```slide
type: cards
title: Modal variations
cards:
  - title: "Static backdrop"
    text: "Clicking outside doesn't close it: confirmations."
    icon: "!"
    color: danger
  - title: "Scrollable"
    text: "Long content scrolls; header and footer stay."
    icon: "↓"
  - title: "Sizes"
    text: "modal-sm, -lg, -xl and the new -xxl (5.3.9)."
    icon: "#"
    color: teal
  - title: "Full screen"
    text: "modal-fullscreen-md-down: the whole screen on phones."
    icon: "○"
notes: |
  A static-backdrop confirmation with two clear buttons ("Empty cart" and "Keep my items") is the pattern for anything
  destructive.
```

### Tooltips and popovers

**Tooltips** show a short hint on hover and focus. **Popovers** show a title and a bit more content on click. Both are
positioned by **Popper** (in the bundle), and both are **opt-in**: for performance, Bootstrap doesn't create them until
you ask.

```html
<button type="button" class="btn btn-link" data-bs-toggle="tooltip" data-bs-title="Free on orders from 1,000 EGP"
        aria-label="About delivery"><i class="bi bi-info-circle" aria-hidden="true"></i></button>

<button type="button" class="btn btn-outline-primary" data-bs-toggle="popover"
        data-bs-title="Cash on delivery" data-bs-content="Available for orders up to 5,000 EGP.">Cash on delivery?</button>

<script>
  for (const el of document.querySelectorAll('[data-bs-toggle="tooltip"]')) bootstrap.Tooltip.getOrCreateInstance(el);
  for (const el of document.querySelectorAll('[data-bs-toggle="popover"]')) bootstrap.Popover.getOrCreateInstance(el);
</script>
```

- **Placement**: `data-bs-placement="top|bottom|start|end"` (`left`/`right` also work); Popper flips it if there's no
  room.
- **Dismiss on next click**: `data-bs-trigger="focus"` on a popover closes it when the user clicks elsewhere. Bootstrap's
  docs use an `<a tabindex="0" role="button">` for this, because Safari doesn't focus a `<button>` when it's clicked.
- **Disabled buttons** receive no mouse or focus events: put the tooltip on a wrapping `<span tabindex="0">`.
- **Content is text by default.** HTML content (`data-bs-html="true"`) passes through Bootstrap's sanitizer, but never
  put user-supplied text there.
- Accessibility: tooltips are hints, not content. They don't appear on touch screens, so never hide essential
  information (like a price or an error) in one. The element must be focusable, and an icon-only button still needs
  its own `aria-label`.

### Dropdowns

Dropdowns (menus that open from a button) work from `data-bs-toggle="dropdown"` with no extra JavaScript; Popper
positions them. A `.dropdown` (or `.btn-group`) wraps a `.dropdown-toggle` button and a `.dropdown-menu` of
`.dropdown-item`s; `.dropdown-menu-end` aligns it to the end, `.dropdown-divider` separates groups, and a split button
(`.dropdown-toggle-split`) adds a menu beside a main action. They're used most in navbars, coming next.

```slide
type: code
title: Tooltips, popovers and dropdowns
lang: html
file: examples/02-tooltips-popovers/index.html
steps:
  - caption: "A **tooltip** and a **popover**, described in HTML."
    code: |
      <button type="button" class="btn btn-link" data-bs-toggle="tooltip"
              data-bs-title="Free on orders from 1,000 EGP" aria-label="About delivery">
        <i class="bi bi-info-circle" aria-hidden="true"></i>
      </button>
      <button type="button" class="btn btn-outline-primary" data-bs-toggle="popover"
              data-bs-title="Cash on delivery" data-bs-content="Available for orders up to 5,000 EGP.">
        Cash on delivery?
      </button>
  - caption: "They're **opt-in**: create them with JavaScript."
    lang: js
    code: |
      for (const el of document.querySelectorAll('[data-bs-toggle="tooltip"]'))
        bootstrap.Tooltip.getOrCreateInstance(el);
      for (const el of document.querySelectorAll('[data-bs-toggle="popover"]'))
        bootstrap.Popover.getOrCreateInstance(el);
  - caption: "A **dropdown** needs no JavaScript of your own."
    code: |
      <div class="dropdown">
        <button class="btn btn-outline-secondary dropdown-toggle" type="button"
                data-bs-toggle="dropdown" aria-expanded="false">Sort: Featured</button>
        <ul class="dropdown-menu">
          <li><button class="dropdown-item active" type="button" aria-current="true">Featured</button></li>
          <li><button class="dropdown-item" type="button">Price: low to high</button></li>
        </ul>
      </div>
notes: |
  Comment out the two JavaScript lines in the example: the tooltip and popover attributes stay, but nothing happens.
  It's the most common "Bootstrap is broken" question.
```

```slide
type: compare
title: Tooltip or popover?
left:
  label: Tooltip
  color: teal
  title: A short hint
  items:
    - "On hover and focus"
    - "A few words, text only"
    - "Never essential: no hover on phones"
right:
  label: Popover
  color: accent
  title: A little more
  items:
    - "On click (or focus)"
    - "A title and a sentence or two"
    - "Still not for forms or long content: use a modal"
notes: |
  Both are opt-in. For anything longer than two sentences, or anything interactive, use a modal or an offcanvas panel.
```

```slide
type: lab
label: Task
title: "Task 01: a modal, a tooltip and a popover"
goal: Three hints and a dialog on the lamp's page.
tasks:
  - "Open `code/tasks/01-modal-tooltips/index.html`"
  - "A tooltip on the delivery info button"
  - "A popover on \"Cash on delivery?\""
  - "\"Returns policy\" opens #returns"
  - "#returns: an accessible modal (tabindex, aria-labelledby, structure)"
  - "Create the tooltips and popovers in the script"
starter: code/tasks/01-modal-tooltips/
done:
  - "All 10 checks pass"
  - "The modal opens and closes with the keyboard"
notes: |
  Checks 2 and 4 ask Bootstrap whether the tooltip and popover exist: they fail until the two JavaScript lines are
  written. Solution in code/solutions/01-modal-tooltips/.
```

::: task Task 01: A modal, a tooltip and a popover
On the lamp's page in `code/tasks/01-modal-tooltips/`, give the delivery info button a tooltip ("Free on orders from
1,000 EGP"), give "Cash on delivery?" a popover (title "Cash on delivery", content "Available for orders up to 5,000
EGP."), make "Returns policy" open `#returns`, turn `#returns` into an accessible modal (`.modal .fade`,
`tabindex="-1"`, `aria-labelledby`, dialog, content, header with a `.modal-title` and a labelled close button, body,
footer with a dismissing Close button), and create every tooltip and popover in the script at the bottom.
:::

::: solution
```html
<button type="button" id="delivery-tip" class="btn btn-link p-0" aria-label="About delivery"
        data-bs-toggle="tooltip" data-bs-title="Free on orders from 1,000 EGP"><i class="bi bi-info-circle" aria-hidden="true"></i></button>
<button type="button" id="cod-pop" class="btn btn-outline-secondary btn-sm" data-bs-toggle="popover"
        data-bs-title="Cash on delivery" data-bs-content="Available for orders up to 5,000 EGP.">Cash on delivery?</button>
<button type="button" id="open-returns" class="btn btn-link btn-sm" data-bs-toggle="modal" data-bs-target="#returns">Returns policy</button>

<div id="returns" class="modal fade" tabindex="-1" aria-labelledby="returns-title">
  <div class="modal-dialog modal-dialog-centered">
    <div class="modal-content">
      <div class="modal-header">
        <h2 id="returns-title" class="modal-title fs-5">Returns policy</h2>
        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
      </div>
      <div class="modal-body"><p class="mb-0">Return any product within 14 days…</p></div>
      <div class="modal-footer">
        <button type="button" id="close-returns" class="btn btn-primary" data-bs-dismiss="modal">Close</button>
      </div>
    </div>
  </div>
</div>
<script>
  for (const el of document.querySelectorAll('[data-bs-toggle="tooltip"]')) bootstrap.Tooltip.getOrCreateInstance(el);
  for (const el of document.querySelectorAll('[data-bs-toggle="popover"]')) bootstrap.Popover.getOrCreateInstance(el);
</script>
```
:::

::: ar
الـ modal نافذة فوق الصفحة لها بنية ثابتة: modal ثم modal-dialog ثم modal-content وفيه header و body و footer. مع tabindex="-1" و aria-labelledby. عند الفتح ينقل Bootstrap التركيز داخلها ويحبسه ويغلقها بـ Escape ويعيد التركيز للزر.
خيارات: data-bs-backdrop="static" للتأكيد، و modal-dialog-scrollable، والأحجام ومنها modal-xxl الجديد، و modal-fullscreen-md-down للموبايل. والأحداث مثل shown.bs.modal.
الـ tooltip تلميح قصير عند المرور أو التركيز، والـ popover عنوان ونص قصير عند النقر، وكلاهما يحتاج إنشاء بـ JavaScript. لا تضع معلومة مهمة في tooltip لأنه لا يظهر على شاشات اللمس.
الـ dropdown يعمل بـ data-bs-toggle="dropdown" بدون JavaScript إضافية.
:::

```slide
type: section
title: Using Bootstrap Navbars and Breadcrumbs
subtitle: Site navigation that works on every screen
```

## Using Bootstrap Navbars and Breadcrumbs

### The responsive navbar

A navbar is a site header that folds into a menu button below a breakpoint:

```html
<nav class="navbar navbar-expand-lg bg-dark" data-bs-theme="dark" aria-label="Main">
  <div class="container">
    <a class="navbar-brand" href="index.html">ShopLite</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#main-nav"
            aria-controls="main-nav" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="main-nav">
      <ul class="navbar-nav me-auto">
        <li class="nav-item"><a class="nav-link active" aria-current="page" href="products.html">Products</a></li>
        <li class="nav-item dropdown">
          <button class="nav-link dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">Categories</button>
          <ul class="dropdown-menu">…</ul>
        </li>
      </ul>
      <form class="d-flex" role="search">…</form>
    </div>
  </div>
</nav>
```

- **`.navbar-expand-{bp}`** decides where it expands: `-lg` shows the links from 992px, and the toggler below. With no
  `-expand` class it's always collapsed.
- The **toggler** controls the `.collapse.navbar-collapse` by id. It needs `aria-controls`, `aria-expanded` (Bootstrap
  updates it) and an `aria-label`, because its icon has no text.
- **Colours** come from colour modes: `data-bs-theme="dark"` on a dark navbar gives light links and a light toggler
  icon. Use `bg-dark`, `bg-body-tertiary` or your own background.
- **Placement**: `.fixed-top` (add top padding to the body), `.sticky-top`.
- Mark the current page with `.active` and `aria-current="page"`, and give the `<nav>` an `aria-label` when the page has
  more than one.
- Utilities arrange the contents: `me-auto` on the links pushes the search and cart to the end.

**Offcanvas menus**: replace the collapse with an `.offcanvas` panel and `data-bs-toggle="offcanvas"` on the toggler,
and the links slide in from the side. `.offcanvas-lg` (and other breakpoints) makes any content a drawer below the
breakpoint and normal content above it: ideal for product filters on phones.

```slide
type: code
title: A responsive navbar
lang: html
file: examples/03-navbar-breadcrumb/index.html
steps:
  - caption: "**navbar-expand-lg** and a dark colour mode."
    code: |
      <nav class="navbar navbar-expand-lg bg-dark" data-bs-theme="dark" aria-label="Main">
        <div class="container">
          <a class="navbar-brand" href="index.html">ShopLite</a>
        </div>
      </nav>
  - caption: "The **toggler** controls the **collapse** that holds the links."
    code: |
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse"
              data-bs-target="#main-nav" aria-controls="main-nav"
              aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="main-nav">
        <ul class="navbar-nav me-auto">…</ul>
      </div>
  - caption: "**Links**: the current page, a dropdown."
    code: |
      <ul class="navbar-nav me-auto">
        <li class="nav-item"><a class="nav-link active" aria-current="page" href="products.html">Products</a></li>
        <li class="nav-item dropdown">
          <button class="nav-link dropdown-toggle" type="button"
                  data-bs-toggle="dropdown" aria-expanded="false">Categories</button>
          <ul class="dropdown-menu">…</ul>
        </li>
      </ul>
notes: |
  Resize the example across 992px. Then try navbar-expand-md and navbar-expand (always expanded) to show what the class
  controls.
```

### Breadcrumbs

A breadcrumb shows where a page sits in the site: Home › Accessories › Arc LED desk lamp.

```html
<nav aria-label="breadcrumb">
  <ol class="breadcrumb">
    <li class="breadcrumb-item"><a href="index.html">Home</a></li>
    <li class="breadcrumb-item"><a href="products.html?category=accessories">Accessories</a></li>
    <li class="breadcrumb-item active" aria-current="page">Arc LED desk lamp</li>
  </ol>
</nav>
```

- An ordered list inside a labelled `<nav>`; the last item is the current page: `.active`, `aria-current="page"`, no
  link.
- The separator is CSS, so screen readers don't read it. Change it with a variable:
  `style="--bs-breadcrumb-divider: '›';"`. On right-to-left pages it flips automatically.

```slide
type: code
title: Offcanvas menus and breadcrumbs
lang: html
file: examples/03-navbar-breadcrumb/ · examples/06-offcanvas/
steps:
  - caption: "An **offcanvas** panel instead of a collapse."
    code: |
      <button class="navbar-toggler" type="button" data-bs-toggle="offcanvas"
              data-bs-target="#account-menu" aria-controls="account-menu" aria-label="Open the account menu">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="offcanvas offcanvas-end" tabindex="-1" id="account-menu" aria-labelledby="account-menu-title">
        <div class="offcanvas-header">
          <h2 class="offcanvas-title h5" id="account-menu-title">My account</h2>
          <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
        </div>
        <div class="offcanvas-body">…</div>
      </div>
  - caption: "**offcanvas-lg**: a drawer on phones, a sidebar from lg."
    code: |
      <div class="col-lg-3">
        <div class="offcanvas-lg offcanvas-start" tabindex="-1" id="filters" aria-labelledby="filters-title">
          …filters…
        </div>
      </div>
  - caption: "A **breadcrumb**: an ordered list; the last item is the current page."
    code: |
      <nav aria-label="breadcrumb">
        <ol class="breadcrumb">
          <li class="breadcrumb-item"><a href="index.html">Home</a></li>
          <li class="breadcrumb-item"><a href="products.html?category=accessories">Accessories</a></li>
          <li class="breadcrumb-item active" aria-current="page">Arc LED desk lamp</li>
        </ol>
      </nav>
notes: |
  Open examples/06-offcanvas at phone width and desktop width: the same filters are a drawer, then a sidebar.
```

::: deprecated `.navbar-dark`, `.navbar-light`, `.carousel-dark`, `.dropdown-menu-dark` → `data-bs-theme`
#### What it is
Before 5.3, dark versions of components had their own classes: `.navbar-dark` (light links on a dark navbar),
`.navbar-light`, `.carousel-dark` (dark arrows on light slides), `.dropdown-menu-dark`, `.btn-close-white`.

```html
<nav class="navbar navbar-expand-lg navbar-dark bg-dark">…</nav>
<div class="carousel slide carousel-dark">…</div>
```

#### Why it's deprecated
Bootstrap 5.3 introduced **colour modes**. One attribute, `data-bs-theme="dark"`, now switches any component (and
everything inside it) to its dark colours, so the separate classes duplicate it. The 5.3 docs mark them deprecated, to
be removed in a future major version.

#### What replaced it
`data-bs-theme="dark"` on the component: `<nav class="navbar bg-dark" data-bs-theme="dark">`, `<div class="carousel
slide" data-bs-theme="dark">`, `<ul class="dropdown-menu" data-bs-theme="dark">`.

#### When you'll still see it
In almost every Bootstrap 5.0–5.2 navbar, in templates and tutorials. They still work in 5.3, so old code keeps working
while you update it.
:::

```slide
type: compare
title: Dark components, then and now
left:
  label: Before 5.3
  color: danger
  title: Separate classes
  items:
    - ".navbar-dark, .navbar-light"
    - ".carousel-dark, .dropdown-menu-dark"
    - ".btn-close-white"
right:
  label: "Bootstrap 5.3"
  color: teal
  title: Colour modes
  items:
    - "data-bs-theme=\"dark\" on the component"
    - "Everything inside follows"
    - "The same switch as the page's dark mode"
notes: |
  The Deprecated → Modern box. The ShopLite navbar in milestone 5 uses data-bs-theme="dark".
```

::: ar
الـ navbar هيدر الموقع، ينطوي في زر تحت breakpoint معين حسب navbar-expand-lg مثلاً. زر الـ toggler يتحكم في collapse بـ navbar-collapse ويحتاج aria-controls و aria-expanded و aria-label. والألوان بـ data-bs-theme="dark". والصفحة الحالية .active مع aria-current="page".
بديل الـ collapse هو offcanvas تنزلق من الجانب، و offcanvas-lg يجعل الفلاتر درجاً على الموبايل وعموداً جانبياً على الكمبيوتر.
الـ breadcrumb قائمة مرتبة داخل nav عليه aria-label، وآخر عنصر هو الصفحة الحالية بدون رابط.
كلاسات navbar-dark و carousel-dark قديمة في 5.3، واستُبدلت بـ data-bs-theme="dark".
:::

```slide
type: section
title: Carousel and Slider Components in Bootstrap
subtitle: Slideshows and product galleries
```

## Carousel and Slider Components in Bootstrap

A **carousel** shows one slide at a time with controls to move between them:

```html
<section id="featured" class="carousel slide" data-bs-theme="dark" aria-roledescription="carousel" aria-label="Featured products">
  <div class="carousel-indicators">
    <button type="button" data-bs-target="#featured" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
    <button type="button" data-bs-target="#featured" data-bs-slide-to="1" aria-label="Slide 2"></button>
  </div>
  <div class="carousel-inner">
    <div class="carousel-item active">
      <img src="lamp-800.jpg" class="d-block w-100 h-auto" alt="Arc LED desk lamp" width="800" height="600" />
      <div class="carousel-caption text-bg-dark bg-opacity-75 rounded-3">
        <h2 class="h4">Arc LED desk lamp</h2>
        <p>Warm to cool light.</p>
      </div>
    </div>
    …
  </div>
  <button class="carousel-control-prev" type="button" data-bs-target="#featured" data-bs-slide="prev">
    <span class="carousel-control-prev-icon" aria-hidden="true"></span><span class="visually-hidden">Previous</span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#featured" data-bs-slide="next">…</button>
</section>
```

- `.carousel.slide` → `.carousel-inner` → `.carousel-item`s (exactly one `.active`). `.carousel-fade` cross-fades
  instead of sliding.
- **Controls** (previous, next) and **indicators** (one button per slide) are optional; each needs a text alternative.
- **Captions** sit on the image: give them a background (`text-bg-dark bg-opacity-75`) so the text keeps its contrast
  over any photo. On light photos, `data-bs-theme="dark"` makes the arrows and indicators dark.
- **Auto-play** (`data-bs-ride="carousel"`, with `data-bs-interval` per slide) moves slides by itself. It pauses on
  hover, and Bootstrap stops animating for users who ask for reduced motion, but moving content is still hard to read
  and to stop. Prefer no auto-play; if it's required, add a visible pause button.
- **Product galleries**: thumbnail buttons with `data-bs-target` and `data-bs-slide-to` jump to a slide.
- Images need `w-100 h-auto` (or `.img-fluid`): with only `width` and `height` attributes they stretch.

Carousels are popular with clients and weak with users: studies of e-commerce sites consistently find that few visitors
see past the first slide. Put the most important message in the page itself, not in slide three.

```slide
type: code
title: A carousel
lang: html
file: examples/04-carousel/index.html
steps:
  - caption: "**Slides**: carousel → inner → items, exactly one active."
    code: |
      <section id="featured" class="carousel slide" aria-roledescription="carousel" aria-label="Featured products">
        <div class="carousel-inner">
          <div class="carousel-item active">
            <img src="lamp-800.jpg" class="d-block w-100 h-auto" alt="Arc LED desk lamp" width="800" height="600" />
          </div>
          <div class="carousel-item">…</div>
        </div>
      </section>
  - caption: "**Controls** with hidden text; **captions** with a background."
    code: |
      <div class="carousel-caption text-bg-dark bg-opacity-75 rounded-3">
        <h2 class="h4">Arc LED desk lamp</h2>
      </div>
      <button class="carousel-control-prev" type="button" data-bs-target="#featured" data-bs-slide="prev">
        <span class="carousel-control-prev-icon" aria-hidden="true"></span>
        <span class="visually-hidden">Previous</span>
      </button>
  - caption: "A **gallery**: thumbnails jump to a slide."
    code: |
      <button type="button" class="btn p-0 border-0" data-bs-target="#gallery"
              data-bs-slide-to="1" aria-label="Photo 2">
        <img src="hub-400.jpg" class="img-fluid rounded" alt="" width="400" height="300" />
      </button>
notes: |
  Remove the caption's background classes in the example: white text over the light illustration disappears. Then
  remove data-bs-theme="dark": the arrows disappear.
```

::: deprecated Auto-rotating hero carousels → a static hero, or a carousel users control
#### What it is
For years the standard home page opened with a full-width carousel that rotated every few seconds
(`data-bs-ride="carousel"`), with a different promotion on each slide.

#### Why it's deprecated
It isn't a Bootstrap deprecation but a change in practice. Usability research found that few visitors look past the
first slide, that moving text is hard to read before it changes, and that rotating content distracts people with
attention or vision difficulties. WCAG 2.2 (success criterion 2.2.2, Pause, Stop, Hide) requires a way to pause anything
that moves automatically for more than five seconds.

#### What replaced it
A **static hero** with one clear message and call to action (ShopLite's home page), and carousels only where users
expect to browse, such as product photo galleries, moving only when the user asks. If auto-play is required, add a
visible pause button and keep slides readable.

#### When you'll still see it
On many shop and news home pages, and in most Bootstrap templates. Bootstrap still supports it (and pauses it on hover
and for reduced motion), so it's a design decision, not a technical one.
:::

```slide
type: compare
title: Hero carousels, then and now
left:
  label: Then
  color: danger
  title: Auto-rotating slides
  items:
    - "data-bs-ride=\"carousel\" on the home page"
    - "Few visitors see slide 2"
    - "Hard to read, hard to stop"
right:
  label: Now
  color: teal
  title: Static hero, user-controlled galleries
  items:
    - "One message, one call to action"
    - "Carousels for browsing photos"
    - "Auto-play only with a pause button"
notes: |
  The Deprecated → Modern box. WCAG 2.2.2 (Pause, Stop, Hide) is the requirement behind it.
```

::: ar
الـ carousel يعرض شريحة واحدة في كل مرة: carousel ثم carousel-inner ثم carousel-item (واحد فقط active). الأسهم والمؤشرات اختيارية وكل منها يحتاج نص بديل، والعناوين فوق الصور تحتاج خلفية للتباين، و data-bs-theme="dark" يجعل الأسهم داكنة على الصور الفاتحة.
التشغيل التلقائي data-bs-ride="carousel" صعب القراءة والإيقاف، فالأفضل بدونه أو مع زر إيقاف. والصور تحتاج w-100 h-auto.
الشرائح المتحركة تلقائياً في الصفحة الرئيسية ممارسة قديمة، والبديل hero ثابت برسالة واحدة، و carousel للصور فقط بتحكم المستخدم.
:::

```slide
type: section
title: Accordion and Collapse Components
subtitle: Show and hide content
```

## Accordion and Collapse Components

**Collapse** shows and hides any element: a button with `data-bs-toggle="collapse"` and `data-bs-target` (or a link
with `href`) toggles a `.collapse` element, animating its height. Bootstrap updates the button's `aria-expanded`;
`aria-controls` links them. Add `.show` to start open; `.collapse-horizontal` animates the width instead.

An **accordion** is a stack of collapses with headers:

```html
<div class="accordion" id="faq">
  <div class="accordion-item">
    <h3 class="accordion-header">
      <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#faq-0"
              aria-expanded="true" aria-controls="faq-0">How long does delivery take?</button>
    </h3>
    <div id="faq-0" class="accordion-collapse collapse show" data-bs-parent="#faq">
      <div class="accordion-body">1–2 days in Cairo, Giza and Alexandria; 3–5 days elsewhere.</div>
    </div>
  </div>
  …
</div>
```

- **`data-bs-parent="#faq"`** on each panel makes it a true accordion: opening one closes the others. Without it, each
  panel opens and closes independently ("always open").
- Closed panels' buttons have `.collapsed` and `aria-expanded="false"`; the open one has `.show` on its panel.
- `.accordion-flush` removes the outer borders and radius (inside a card or sidebar).
- The header is a real heading at the right level for the page outline, containing a button.
- Hidden content is still in the HTML, so search engines and the browser's find-in-page can reach it once opened. Don't
  hide information that most users need: delivery prices belong in the open, not in panel four.

```slide
type: code
title: Collapse and accordion
lang: html
file: examples/05-accordion-collapse/index.html
steps:
  - caption: "**Collapse**: a button toggles any element."
    code: |
      <button class="btn btn-outline-secondary" type="button" data-bs-toggle="collapse"
              data-bs-target="#coupon-box" aria-expanded="false" aria-controls="coupon-box">
        Have a coupon?
      </button>
      <div class="collapse" id="coupon-box">…</div>
  - caption: "An **accordion item**: a heading, a button, a panel."
    code: |
      <div class="accordion" id="faq">
        <div class="accordion-item">
          <h3 class="accordion-header">
            <button class="accordion-button" type="button" data-bs-toggle="collapse"
                    data-bs-target="#faq-0" aria-expanded="true" aria-controls="faq-0">
              How long does delivery take?
            </button>
          </h3>
          <div id="faq-0" class="accordion-collapse collapse show" data-bs-parent="#faq">
            <div class="accordion-body">1–2 days in Cairo, Giza and Alexandria…</div>
          </div>
        </div>
      </div>
  - caption: "**data-bs-parent**: one open at a time. Leave it out to let panels stay open."
    code: |
      <div id="faq-1" class="accordion-collapse collapse" data-bs-parent="#faq">…</div>

      <div id="spec-1" class="accordion-collapse collapse">…</div>
notes: |
  Open two panels in the FAQ (closes the first) and in the specifications (both stay open): the only difference is
  data-bs-parent.
```

```slide
type: lab
label: Task
title: "Task 02: a navbar, a breadcrumb and an accordion"
goal: Navigation and details for the headphones page.
tasks:
  - "Open `code/tasks/02-navbar-accordion/index.html`"
  - "#site-nav: a dark navbar-expand-lg with a toggler and collapse"
  - "Products marked as the current page"
  - "A breadcrumb: Home › Audio › Calm H5 headphones"
  - "An accordion: three panels, the first open, one at a time"
starter: code/tasks/02-navbar-accordion/
done:
  - "All 13 checks pass"
  - "The toggler works at phone width"
notes: |
  Check 7 changes with the window width: below 992px the links must be hidden until the toggler is pressed. Solution
  in code/solutions/02-navbar-accordion/.
```

::: task Task 02: A navbar, a breadcrumb and an accordion
In `code/tasks/02-navbar-accordion/index.html`, turn `#site-nav` into a dark navbar that expands from `lg`, with a
container, a brand, a labelled toggler and the links in a `.collapse.navbar-collapse` as a `.navbar-nav`, with Products
marked as the current page. Add a breadcrumb (Home › Audio › Calm H5 headphones, the last item current), and turn the
three detail sections into an accordion with the first panel open and only one open at a time.
:::

::: solution
```html
<nav id="site-nav" class="navbar navbar-expand-lg bg-dark" data-bs-theme="dark" aria-label="Main">
  <div class="container">
    <a id="brand" class="navbar-brand fw-bold" href="#">ShopLite</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#main-nav"
            aria-controls="main-nav" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="main-nav">
      <ul id="nav-links" class="navbar-nav ms-auto">
        <li class="nav-item"><a class="nav-link" href="#">Home</a></li>
        <li class="nav-item"><a class="nav-link active" aria-current="page" href="#" id="link-products">Products</a></li>
        …
      </ul>
    </div>
  </div>
</nav>
<nav id="crumbs" aria-label="breadcrumb">
  <ol class="breadcrumb">
    <li class="breadcrumb-item"><a href="#">Home</a></li>
    <li class="breadcrumb-item"><a href="#">Audio</a></li>
    <li class="breadcrumb-item active" aria-current="page">Calm H5 headphones</li>
  </ol>
</nav>
<div id="details" class="accordion">
  <div class="accordion-item">
    <h2 class="accordion-header">
      <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#d-specs"
              aria-expanded="true" aria-controls="d-specs">Specifications</button>
    </h2>
    <div id="d-specs" class="accordion-collapse collapse show" data-bs-parent="#details">
      <div class="accordion-body">Bluetooth 5.3 · 250 g · USB-C charging</div>
    </div>
  </div>
  …two more items, buttons .collapsed with aria-expanded="false", panels without .show…
</div>
```
:::

::: ar
الـ collapse يُظهر ويُخفي أي عنصر بزر عليه data-bs-toggle="collapse" و data-bs-target، و Bootstrap يحدّث aria-expanded.
الـ accordion مجموعة collapse لها عناوين: accordion-item فيه accordion-header (عنوان حقيقي فيه زر) و accordion-collapse. و data-bs-parent يجعل قسماً واحداً فقط مفتوحاً، وبدونه تبقى الأقسام مفتوحة.
لا تُخفِ معلومات يحتاجها أغلب المستخدمين داخل accordion، مثل أسعار التوصيل.
:::

```slide
type: section
title: Customizing Bootstrap Components with Themes and Extensions
subtitle: Making Bootstrap look like ShopLite
```

## Customizing Bootstrap Components with Themes and Extensions

There are four ways to change how Bootstrap looks, from quickest to most powerful:

1. **Utilities** on individual elements (Session 2): fine for one-offs.
2. **CSS variables**: change values at run time, no build step. Global variables on `:root` (`--bs-primary`,
   `--bs-link-color`, `--bs-border-radius`, `--bs-body-font-family`), and **component variables** on a component's class
   (every component reads its own: `--bs-btn-bg`, `--bs-btn-hover-bg`, `--bs-navbar-color`, `--bs-card-border-radius`).
3. **Colour modes**: `[data-bs-theme="dark"]` rules set different values in dark mode; you can even define your own
   mode (`[data-bs-theme="shoplite"]`).
4. **Sass**: change Bootstrap's variables and maps before it generates its CSS. This is the only way to change things
   that are computed at build time: a new theme colour (with all its buttons, alerts and utilities), the breakpoints,
   the spacing scale, the utility API, or leaving out components you don't use.

### CSS variables

```css
:root,
[data-bs-theme="light"] {
  --bs-primary: #ff6b3d;
  --bs-primary-rgb: 255, 107, 61;       /* utilities like .text-primary and .bg-opacity-* use the RGB version */
  --bs-link-color: #c2410c;
  --bs-link-color-rgb: 194, 65, 12;
  --bs-border-radius: 0.75rem;
}
[data-bs-theme="dark"] {
  --bs-link-color: #ff8c66;
  --bs-link-color-rgb: 255, 140, 102;
}
.btn-primary {
  --bs-btn-color: #14162b;              /* dark text: white on this orange fails 4.5:1 contrast */
  --bs-btn-bg: #ff6b3d;
  --bs-btn-border-color: #ff6b3d;
  --bs-btn-hover-bg: #ff8c66;
  --bs-btn-hover-border-color: #ff8c66;
  --bs-btn-active-bg: #e45a2e;
}
```

The limit: in 5.3, component colours like `.btn-primary` and `.alert-primary` were generated from the Sass value, so
changing `--bs-primary` alone changes links, `.text-primary` and focus rings, but not the button. Each component's own
variables must be set, as above.

### Sass

```scss
@use "bootstrap/scss/bootstrap" with (
  $primary: #ff6b3d,
  $theme-colors: ("primary": #ff6b3d, "secondary": #5b6170, …, "brand": #1fae9e),
  $min-contrast-ratio: 4.5,
  $border-radius: 0.75rem,
  $enable-shadows: true,
  $utilities: ("cursor": (property: cursor, class: cursor, responsive: true, values: auto pointer))
);
```

- `$theme-colors` generates every coloured variant: a new `"brand"` key creates `.btn-brand`, `.btn-outline-brand`,
  `.text-bg-brand`, `.bg-brand`, `.border-brand`. (Alerts and list groups also need the 5.3 "subtle" colour maps
  extended.)
- `$min-contrast-ratio: 4.5` makes Bootstrap pick black or white text for each colour to reach WCAG AA.
- `$enable-*` options switch features: shadows, gradients, negative margins, smooth scrolling, reduced motion.
- The **utility API** (`$utilities`) adds, changes or removes utility classes.
- Compile with `--quiet-deps`, because Bootstrap 5.3's own files still use `@import` internally.

### Extensions

- **Bootstrap Icons** (Session 2).
- **Themes**: Bootswatch (free themes that replace Bootstrap's look), and commercial admin themes. Check that a theme
  targets your Bootstrap version.
- **React-Bootstrap**: Bootstrap's components as React components, using the same CSS (the React course).
- **Plugins** built on Bootstrap's look: data tables, date pickers, select boxes with search. Choose maintained ones
  that don't need jQuery.
- Bootstrap's own **examples** (getbootstrap.com/docs/5.3/examples) are free starting points for dashboards, checkouts,
  sign-in pages and more.

```slide
type: diagram
title: Four ways to customise Bootstrap
steps:
  - caption: "From quickest to most powerful."
    nodes:
      - { id: u, label: "Utilities", x: 0.2, y: 1.6, w: 2.7, h: 1.0, style: mist }
      - { id: v, label: "CSS variables", x: 3.3, y: 1.6, w: 2.7, h: 1.0, style: teal }
      - { id: m, label: "Colour modes", x: 6.4, y: 1.6, w: 2.7, h: 1.0, style: teal }
      - { id: s, label: "Sass", x: 9.5, y: 1.6, w: 2.7, h: 1.0, style: accent }
    edges:
      - [u, v]
      - [v, m]
      - [m, s]
  - caption: "Only **Sass** can add theme colours, change breakpoints or the utility API, and drop unused parts."
    nodes:
      - { id: u, label: "Utilities", x: 0.2, y: 0.6, w: 2.7, h: 1.0, style: mist }
      - { id: v, label: "CSS variables", x: 3.3, y: 0.6, w: 2.7, h: 1.0, style: teal }
      - { id: m, label: "Colour modes", x: 6.4, y: 0.6, w: 2.7, h: 1.0, style: teal }
      - { id: s, label: "Sass", x: 9.5, y: 0.6, w: 2.7, h: 1.0, style: accent }
      - { id: a, label: "One element", x: 0.2, y: 2.6, w: 2.7, h: 0.8, style: mist }
      - { id: b, label: "Run time, no build", x: 3.3, y: 2.6, w: 2.7, h: 0.8, style: mist }
      - { id: c, label: "Light and dark values", x: 6.4, y: 2.6, w: 2.7, h: 0.8, style: mist }
      - { id: d, label: "Build time: everything", x: 9.5, y: 2.6, w: 2.7, h: 0.8, style: mist }
    edges:
      - [u, v]
      - [v, m]
      - [m, s]
      - [u, a]
      - [v, b]
      - [m, c]
      - [s, d]
notes: |
  ShopLite milestone 5 uses Sass, because it needs ShopLite's colours in every component and generated utility.
```

```slide
type: code
title: Theming with CSS variables
lang: css
file: examples/07-theming-css-variables/index.html
steps:
  - caption: "**Global** variables on :root; dark-mode values under data-bs-theme."
    code: |
      :root, [data-bs-theme="light"] {
        --bs-primary: #ff6b3d;
        --bs-primary-rgb: 255, 107, 61;
        --bs-link-color: #c2410c;
        --bs-link-color-rgb: 194, 65, 12;
        --bs-border-radius: 0.75rem;
      }
      [data-bs-theme="dark"] {
        --bs-link-color: #ff8c66;
      }
  - caption: "**Component** variables: the button reads its own."
    code: |
      .btn-primary {
        --bs-btn-color: #14162b;
        --bs-btn-bg: #ff6b3d;
        --bs-btn-border-color: #ff6b3d;
        --bs-btn-hover-bg: #ff8c66;
        --bs-btn-hover-border-color: #ff8c66;
        --bs-btn-active-bg: #e45a2e;
      }
notes: |
  Why #14162b text? White on #ff6b3d is about 2.9:1, below WCAG AA's 4.5:1. Dark navy on orange is about 6:1. Task 03
  checks the contrast.
```

```slide
type: code
title: Theming with Sass
lang: scss
file: examples/08-theming-sass/scss/shoplite.scss
steps:
  - caption: "**Colours**: a new theme colour generates its variants."
    code: |
      @use "bootstrap/scss/bootstrap" with (
        $primary: #ff6b3d,
        $theme-colors: (
          "primary": #ff6b3d,
          "dark": #14162b,
          // … the other defaults …
          "brand": #1fae9e
        ),
        $min-contrast-ratio: 4.5
      );
  - caption: "**Shape**, **options** and the **utility API**."
    code: |
      @use "bootstrap/scss/bootstrap" with (
        $border-radius: 0.75rem,
        $enable-shadows: true,
        $utilities: (
          "cursor": (property: cursor, class: cursor,
                     responsive: true, values: auto pointer)
        )
      );
  - caption: "**Compile**: one CSS file with ShopLite's Bootstrap."
    lang: bash
    code: |
      npm install bootstrap sass
      npx sass --load-path=node_modules --quiet-deps \
        scss/shoplite.scss css/shoplite.css
notes: |
  Open the compiled page: .btn-brand, .text-bg-brand and .cursor-pointer exist although no CSS was written for them.
  And the orange buttons have dark text automatically, from $min-contrast-ratio.
```

```slide
type: cards
title: Extensions
cards:
  - title: "Bootstrap Icons"
    text: "2,000+ icons designed to match."
    icon: "B"
  - title: "Themes"
    text: "Bootswatch and admin themes: check the version."
    icon: "◐"
    color: teal
  - title: "React-Bootstrap"
    text: "The same CSS, as React components."
    icon: "{}"
  - title: "Examples and plugins"
    text: "Official example pages; maintained, jQuery-free plugins."
    icon: "#"
    color: teal
notes: |
  Show getbootstrap.com/docs/5.3/examples: the checkout example is very close to ShopLite's checkout.
```

::: deprecated Editing Bootstrap's CSS, `!important` overrides and Less → Sass variables and CSS variables
#### What it is
Three old ways to customise Bootstrap:

- Editing `bootstrap.css` (or `bootstrap.min.css`) directly.
- Writing rules after Bootstrap that fight it: `.btn-primary { background: orange !important; }`, often repeated for
  hover, focus, active and disabled states.
- Customising Bootstrap 3 with **Less**, its original preprocessor (`@brand-primary: #ff6b3d;`).

#### Why it's deprecated
Edits to Bootstrap's files are lost on the next update. `!important` overrides miss states (the button turns blue again
on hover), break dark mode, and start specificity wars. Bootstrap moved from Less to Sass in version 4, and Less
customisations don't carry over.

#### What replaced it
CSS variables for run-time changes (global and per component, with dark-mode values), and Sass variables and maps for
build-time changes, both in your own files, so Bootstrap can be updated safely.

#### When you'll still see it
In many inherited projects: a `custom.css` full of `!important`, or a modified `bootstrap.css` nobody dares to update.
Moving those overrides into variables is a common first task on a legacy codebase.
:::

```slide
type: compare
title: Customising Bootstrap, then and now
left:
  label: Then
  color: danger
  title: Fighting Bootstrap
  items:
    - "Editing bootstrap.css: lost on update"
    - "!important on every state"
    - "Less variables (Bootstrap 3)"
right:
  label: Now
  color: teal
  title: Configuring Bootstrap
  items:
    - "CSS variables: global and per component"
    - "data-bs-theme values for dark mode"
    - "Sass @use … with: colours, maps, utilities"
notes: |
  The Deprecated → Modern box. Task 03 enforces it: the check fails if the <style> block sets color or
  background-color directly.
```

```slide
type: lab
label: Task
title: "Task 03: a ShopLite theme with CSS variables"
goal: ShopLite's colours, without touching the HTML.
tasks:
  - "Open `code/tasks/03-theme/index.html`"
  - ":root: --bs-primary, --bs-primary-rgb, link colours, radius"
  - ".btn-primary: orange with dark text, hover and active"
  - ".btn-outline-primary: orange border, dark-orange text"
  - "Only variables: no color or background-color rules"
starter: code/tasks/03-theme/
done:
  - "All 10 checks pass, including 4.5:1 contrast"
  - "The HTML is unchanged"
notes: |
  The checks compute real contrast ratios from the rendered colours. White text on the orange fails check 4.
  Solution in code/solutions/03-theme/.
```

::: task Task 03: A ShopLite theme with CSS variables
In the `<style>` block of `code/tasks/03-theme/index.html`, restyle the page in ShopLite's colours using only CSS
variables: `--bs-primary` and `--bs-primary-rgb` (`#ff6b3d`), link colours in a darker orange that reaches 4.5:1
contrast, `--bs-border-radius: 0.75rem`; the `--bs-btn-*` variables for an orange primary button with dark text and
hover and active colours; and an outline button with an orange border and dark-orange text. Don't change the HTML or
write `color:`/`background-color:` rules.
:::

::: solution
```css
:root,
[data-bs-theme="light"] {
  --bs-primary: #ff6b3d;
  --bs-primary-rgb: 255, 107, 61;
  --bs-link-color: #c2410c;
  --bs-link-color-rgb: 194, 65, 12;
  --bs-link-hover-color: #9a3412;
  --bs-link-hover-color-rgb: 154, 52, 18;
  --bs-border-radius: 0.75rem;
}
.btn-primary {
  --bs-btn-color: #14162b;
  --bs-btn-bg: #ff6b3d;
  --bs-btn-border-color: #ff6b3d;
  --bs-btn-hover-color: #14162b;
  --bs-btn-hover-bg: #ff8c66;
  --bs-btn-hover-border-color: #ff8c66;
  --bs-btn-active-color: #14162b;
  --bs-btn-active-bg: #e45a2e;
  --bs-btn-active-border-color: #e45a2e;
  --bs-btn-focus-shadow-rgb: 255, 107, 61;
}
.btn-outline-primary {
  --bs-btn-color: #c2410c;
  --bs-btn-border-color: #ff6b3d;
  --bs-btn-hover-color: #14162b;
  --bs-btn-hover-bg: #ff6b3d;
  --bs-btn-hover-border-color: #ff6b3d;
  --bs-btn-active-color: #14162b;
  --bs-btn-active-bg: #e45a2e;
}
```
:::

::: ar
أربع طرق للتخصيص: الـ utilities لعنصر واحد، و CSS variables وقت التشغيل بدون build (عامة على :root مثل --bs-primary، وخاصة بكل component مثل --bs-btn-bg)، والـ color modes لقيم الوضع الداكن، و Sass لتغيير كل شيء وقت البناء مثل إضافة لون جديد في $theme-colors وتغيير الـ breakpoints والـ utility API.
مهم: تغيير --bs-primary وحده لا يغيّر لون الزر، يجب ضبط متغيرات الزر نفسه. واختر لون نص يحقق تباين 4.5:1، والأبيض على البرتقالي لا يحققه.
الإضافات: Bootstrap Icons و Bootswatch و React-Bootstrap و plugins بدون jQuery.
تعديل ملف bootstrap.css أو استخدام !important أو Less طرق قديمة، والبديل المتغيرات.
:::

```slide
type: section
title: Accessibility Considerations for Bootstrap Components
subtitle: Bootstrap gives a head start; the HTML decides the rest
```

## Accessibility Considerations for Bootstrap Components

Bootstrap's interactive components handle much of the hard work: focus management in modals and offcanvas panels,
keyboard support in dropdowns and tabs, `aria-expanded` and `aria-selected` states, and reduced motion. But
accessibility depends on what you put into them. A checklist for every page:

| Area | What to check |
|---|---|
| **Names** | Every icon-only button, close button, toggler and carousel control has text (`aria-label` or `.visually-hidden`) |
| **Structure** | Modals and offcanvas panels have `aria-labelledby`; navbars and breadcrumbs are in labelled `<nav>`s; accordion headers are real headings |
| **Keyboard** | Everything works with Tab, Enter, Space, Escape and the arrows; nothing is reachable only by hover |
| **Focus** | The focus ring is visible (don't remove `:focus-visible` styles); focus goes into dialogs and comes back |
| **Current state** | `aria-current="page"` on the current link and breadcrumb; `aria-pressed` on toggle buttons |
| **Colour** | Text contrast at least 4.5:1 (3:1 for large text and UI parts), in light and dark mode; never colour alone |
| **Motion** | No auto-playing carousels, or a pause button; Bootstrap respects `prefers-reduced-motion` |
| **Content** | Nothing essential only in tooltips, placeholders or collapsed panels |
| **Skip link** | `.visually-hidden-focusable` "Skip to main content" as the first link on the page |

Tools: the browser's accessibility tree (DevTools → Elements → Accessibility), Lighthouse's accessibility audit, axe
DevTools, and a screen reader (NVDA on Windows, VoiceOver on Mac and iPhone, TalkBack on Android). Automated tools find
about a third of problems; the keyboard and a screen reader find the rest.

```slide
type: cards
title: Accessibility checklist
cards:
  - title: "Names"
    text: "Icon buttons, togglers, controls: aria-label or hidden text."
    icon: "T"
  - title: "Keyboard and focus"
    text: "Tab, Enter, Escape, arrows; visible focus; focus returns."
    icon: "→"
    color: teal
  - title: "Colour"
    text: "4.5:1 text contrast in both modes; never colour alone."
    icon: "◐"
  - title: "Motion and content"
    text: "No auto-play; nothing essential in tooltips."
    icon: "!"
    color: danger
notes: |
  Open examples/09-accessibility, press Tab once: the skip link appears. Open the modal and Tab around: focus stays in
  it. Escape returns focus.
```

```slide
type: code
title: Accessibility in practice
lang: html
file: examples/09-accessibility/index.html
steps:
  - caption: "A **skip link**, visible only when focused."
    code: |
      <a class="visually-hidden-focusable position-absolute top-0 start-0 p-2 bg-body z-3"
         href="#main">Skip to main content</a>
      …
      <main id="main" tabindex="-1">…</main>
  - caption: "**Names** for controls without text."
    code: |
      <button class="navbar-toggler" … aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>
      <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
      <span class="visually-hidden">Next photo</span>
  - caption: "**State** and **structure**."
    code: |
      <a class="nav-link active" aria-current="page" href="products.html">Products</a>
      <div class="modal fade" id="size" tabindex="-1" aria-labelledby="size-title">…</div>
      <h3 class="accordion-header"><button class="accordion-button" …>Delivery</button></h3>
notes: |
  Run Lighthouse's accessibility audit on a task starter and on its solution: the score difference is mostly names and
  contrast.
```

::: ar
مكونات Bootstrap التفاعلية تتولى التركيز داخل الـ modal ودعم الكيبورد في القوائم وحالات aria، لكن الوصولية تعتمد على ما تضعه أنت فيها.
راجع: أسماء للأزرار بدون نص، و aria-labelledby للـ modals، و nav عليه aria-label، وكل شيء يعمل بالكيبورد، والتركيز ظاهر، و aria-current للصفحة الحالية، وتباين 4.5:1 في الوضعين، وبدون تشغيل تلقائي، ولا معلومة مهمة في tooltip، ورابط تخطي في أول الصفحة.
الأدوات: شجرة الوصولية في DevTools و Lighthouse و axe وقارئ شاشة مثل NVDA. الأدوات الآلية تكتشف ثلث المشاكل فقط.
:::

```slide
type: section
title: "Practical Lab: Implementing Advanced Bootstrap Components in a Web Application"
subtitle: The KX-80 product page
```

## Practical Lab: Implementing Advanced Bootstrap Components in a Web Application

Students build ShopLite's KX-80 product page in `code/lab/starter/`, combining every component from this session. The
Checks panel has 14 checks.

1. **Navbar**: dark, responsive (`navbar-expand-md`), a toggler and collapse, Products current, the cart button on the
   right.
2. **Breadcrumb**: Home › Keyboards and mice › KX-80 mechanical keyboard.
3. **Carousel**: three photos with indicators and labelled controls, dark controls for the light images, no auto-play.
4. **Modal**: "Will it fit my desk?" opens the size guide as an accessible modal.
5. **Tooltip**: on the delivery info button, created in the script.
6. **Accordion**: specifications and delivery, the first open, one at a time.
7. **Offcanvas**: the cart button opens a mini cart from the end of the screen, with a title, a close button, a flush
   list group and a primary Checkout button.

Then test with the keyboard only. The solution is in `code/solutions/lab/`.

```slide
type: lab
label: Lab
title: The KX-80 product page
goal: Every advanced component on one page.
tasks:
  - "Navbar with toggler; breadcrumb"
  - "Carousel of three photos, no auto-play"
  - "Size-guide modal; delivery tooltip"
  - "Accordion for the details"
  - "Mini cart as an offcanvas panel"
  - "Test with the keyboard only"
starter: code/lab/starter/
done:
  - "All 14 checks pass at phone and desktop widths"
  - "Every control works with Tab, Enter and Escape"
notes: |
  Pairs work well: one student builds, the other tests with the keyboard and reads the checks. Swap after each
  component.
```

```slide
type: diagram
title: The lab page
steps:
  - caption: "The page's **structure**: navigation on top, photos and details side by side."
    nodes:
      - { id: n, label: "Navbar · toggler · cart button", x: 0.2, y: 0.1, w: 12.0, h: 0.8, style: accent }
      - { id: b, label: "Breadcrumb", x: 0.2, y: 1.1, w: 12.0, h: 0.6, style: mist }
      - { id: c, label: "Carousel · 3 photos", x: 0.2, y: 1.9, w: 5.8, h: 2.5, style: teal }
      - { id: d, label: "Price · tooltip · Add to cart", x: 6.4, y: 1.9, w: 5.8, h: 1.1, style: mist }
      - { id: a, label: "Accordion · details", x: 6.4, y: 3.2, w: 5.8, h: 1.2, style: mist }
    edges: []
  - caption: "And two **overlays**: the size-guide modal and the mini-cart offcanvas."
    nodes:
      - { id: n, label: "Navbar · toggler · cart button", x: 0.2, y: 0.1, w: 12.0, h: 0.8, style: accent }
      - { id: b, label: "Breadcrumb", x: 0.2, y: 1.1, w: 12.0, h: 0.6, style: mist }
      - { id: c, label: "Carousel · 3 photos", x: 0.2, y: 1.9, w: 5.8, h: 2.5, style: teal }
      - { id: d, label: "Price · tooltip · Add to cart", x: 6.4, y: 1.9, w: 5.8, h: 1.1, style: mist }
      - { id: a, label: "Accordion · details", x: 6.4, y: 3.2, w: 5.8, h: 1.2, style: mist }
      - { id: m, label: "Modal: size guide", x: 3.0, y: 2.3, w: 4.0, h: 1.0, style: danger }
      - { id: o, label: "Offcanvas: mini cart", x: 9.0, y: 0.95, w: 3.2, h: 3.4, style: danger }
    edges: []
notes: |
  The same page structure becomes ShopLite's real product pages in milestone 5.
```

## Homework Three

Homework three is finishing the **lab** at home: all 14 checks passing at phone and desktop widths, every component
usable with the keyboard alone, and valid HTML. As a bonus (not checked), give the page a dark-mode toggle using
`data-bs-theme`, and make sure every component still has enough contrast in dark mode.

Rubric (15 points): all checks pass (8); keyboard-only test passes, focus visible and returned (3); captions and text
readable over the images, in light and dark mode (2); valid HTML (2).

::: mistakes
- Forgetting to create tooltips and popovers in JavaScript, then deciding "Bootstrap is broken".
- A modal without `tabindex="-1"` or `aria-labelledby`; a close button without an `aria-label`.
- Stacking a modal on a modal (not supported), or putting a long form in a tooltip or popover.
- Essential information in a tooltip, which touch screens never show.
- A navbar toggler whose `data-bs-target` doesn't match the collapse's id.
- Using `.navbar-dark` from old examples instead of `data-bs-theme="dark"`.
- A breadcrumb whose last item is a link, or a separator typed into the HTML.
- Carousel images with only `width`/`height` attributes, which stretch; captions with no background.
- Auto-playing carousels with no pause, and important content on slide three.
- Accordions without `data-bs-parent` when only one panel should be open (or with it, when they should stay open).
- Changing `--bs-primary` and expecting the buttons to change.
- White text on light brand colours that fail 4.5:1 contrast.
- Editing `bootstrap.css`, or `!important` overrides that miss hover and dark-mode states.
:::

::: discussion
1. Tooltips have no hover on phones. Where in ShopLite would a tooltip be fine, and where would it hide something
   important?
2. When is a modal better than a separate page? When is it worse?
3. A client insists on an auto-playing hero carousel. What do you propose?
4. CSS variables or Sass for ShopLite's theme: what does each make easy or hard?
5. Bootstrap handles focus in modals. What accessibility work is still yours?
:::

::: quiz
1. List the nested parts of a modal, from outside to inside.
2. Which two attributes does the modal element need for accessibility?
3. What does `data-bs-backdrop="static"` do, and when would you use it?
4. Name the modal size that's new in Bootstrap 5.3.9.
5. Why doesn't a tooltip appear even though the element has `data-bs-toggle="tooltip"`?
6. How do you show a tooltip on a disabled button?
7. Why shouldn't essential information go in a tooltip?
8. What does `navbar-expand-lg` do?
9. Which attributes does a navbar toggler need?
10. How do you make a dark navbar in Bootstrap 5.3?
11. How do you mark the current page in a navbar and in a breadcrumb?
12. What does `offcanvas-lg` do?
13. Why do carousel captions need a background?
14. What's wrong with auto-playing carousels, and what does WCAG require?
15. What makes an accordion keep only one panel open?
16. Why doesn't changing `--bs-primary` recolour `.btn-primary` in 5.3?
17. What can Sass customise that CSS variables can't?
18. What does `$min-contrast-ratio` do?
19. Name three things to check for accessibility on a page with interactive components.
:::

::: answers
1. `.modal` → `.modal-dialog` → `.modal-content` → `.modal-header`, `.modal-body`, `.modal-footer`.
2. `tabindex="-1"` and `aria-labelledby` (pointing at the title).
3. Clicking outside the modal doesn't close it; for confirmations and anything the user must answer.
4. `.modal-xxl`.
5. Tooltips (and popovers) are opt-in: they must be created with `bootstrap.Tooltip.getOrCreateInstance(element)`.
6. Put the tooltip on a wrapping `<span tabindex="0">`; disabled buttons receive no events.
7. Tooltips need hover or focus: touch-screen users never see them, and some users miss them.
8. Shows the navbar's links from 992px; below that, they fold into the toggler.
9. `data-bs-toggle` and `data-bs-target`, `aria-controls`, `aria-expanded`, and `aria-label`.
10. `data-bs-theme="dark"` on the navbar, with a dark background such as `bg-dark`.
11. `.active` and `aria-current="page"` on the nav link; `.active`, `aria-current="page"` and no link on the last breadcrumb item.
12. Makes the element an offcanvas drawer below the lg breakpoint and normal content from lg up.
13. White text over photos can lose its contrast; a background (`text-bg-dark bg-opacity-75`) keeps it readable.
14. Few users see later slides, moving text is hard to read, and it distracts; WCAG 2.2.2 requires a way to pause anything that moves automatically for more than five seconds.
15. `data-bs-parent="#accordion-id"` on each collapsing panel.
16. In 5.3 the button's colours were generated from the Sass value into its own `--bs-btn-*` variables; those must be set.
17. Anything computed at build time: new theme colours with all their variants, breakpoints, the spacing scale, the utility API, and leaving out unused components.
18. Sets the contrast Bootstrap aims for when it picks black or white text for each theme colour (4.5 = WCAG AA).
19. Any three: names for icon buttons and controls, keyboard operation, visible and managed focus, `aria-current`, contrast in both modes, no auto-play, nothing essential in tooltips, a skip link.
:::

```slide
type: quiz
question: "data-bs-toggle=\"tooltip\" is on the button, but no tooltip appears. Why?"
options:
  - "The bundle doesn't include tooltips"
  - "Tooltips must be created with JavaScript"
  - "It needs data-bs-target"
  - "Tooltips need jQuery"
answer: 1
explain: "Tooltips and popovers are opt-in: bootstrap.Tooltip.getOrCreateInstance(element)."
```

```slide
type: quiz
question: "Which class or attribute makes a navbar's links light on a dark background in 5.3?"
options:
  - ".navbar-dark (the modern way)"
  - "data-bs-theme=\"dark\""
  - ".text-white on every link"
  - ".bg-dark alone"
answer: 1
explain: "Colour modes replace .navbar-dark, which 5.3 deprecates. bg-dark only sets the background."
```

```slide
type: quiz
question: "Opening one FAQ panel should close the others. What's needed?"
options:
  - "data-bs-parent on each panel"
  - ".accordion-flush"
  - "aria-expanded=\"false\" on every button"
  - "A JavaScript click handler"
answer: 0
explain: "data-bs-parent=\"#faq\" ties the panels together; without it they stay open independently."
```

```slide
type: quiz
question: "You set --bs-primary to orange. What still shows Bootstrap blue?"
options:
  - "Links"
  - ".text-primary"
  - ".btn-primary"
  - "Nothing"
answer: 2
explain: "Buttons read their own --bs-btn-* variables, generated from the Sass value. Set them too, or use Sass."
```

```slide
type: recap
items:
  - "Modals: structure, tabindex, aria-labelledby; focus handled by Bootstrap"
  - "Tooltips and popovers are opt-in; never essential"
  - "Navbars with togglers, offcanvas menus, breadcrumbs"
  - "Carousels users control; accordions with data-bs-parent"
  - "Customise with CSS variables, colour modes and Sass"
  - "Check names, keyboard, focus, contrast and motion"
notes: |
  Next session: responsive design with Bootstrap. The grid at every breakpoint, responsive forms, images and embeds,
  flex utilities, mobile-first, and customising for devices; then the course project, ShopLite milestone 5.
```
