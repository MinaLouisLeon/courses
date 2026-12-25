---
track: React Track
course: Bootstrap
courseShort: BS
courseNo: "07"
session: 1
title: Bootstrap Essentials
subtitle: Setup, the grid, content and forms
glyph: "B"
version: "1.0"
objectives:
  - Explain what Bootstrap is, what it gives a team, and what it costs
  - Add Bootstrap to a page from a CDN, from local files, and with npm and Sass
  - Explain Bootstrap's essential concepts - mobile-first breakpoints, containers, Reboot, component and utility classes, CSS variables, colour modes, and data attributes
  - Build page layouts with containers, rows and columns
  - Style text, images, figures and tables with Bootstrap's content classes
  - Build accessible, validated forms with form controls, input groups, floating labels and the grid
  - Describe which browsers Bootstrap 5.3 supports, and build a right-to-left Arabic page
prerequisites:
  - "The HTML5 and CSS courses: semantic HTML, the box model, Flexbox, Grid and media queries"
  - "A browser with DevTools and a code editor; no installation is needed for the examples"
materials:
  - "`slides.pptx`: presentation deck"
  - "`code/examples/`: starter templates, npm + Sass, containers, typography, grid, content, forms, colour modes, RTL"
  - "`code/tasks/` and `code/solutions/`: lay out the home page, style product content, style the registration form"
  - "`code/assignments/homework-one/`: ShopLite's contact page"
  - "`code/vendor/`: local copies of Bootstrap 5.3.9 and Bootstrap Icons 1.13.2"
outline:
  - Overview of Bootstrap
  - Setting Up Bootstrap
  - Essential Concepts of Bootstrap
  - Layouts, Contents, and Forms in Bootstrap
  - Browser Compatibility of Bootstrap
flow:
  - "What Bootstrap is, its history, and when to use it; jQuery removed"
  - "Setting up: CDN with SRI, local files, npm and Sass"
  - "Concepts: mobile-first breakpoints, containers, Reboot, components and utilities, variables, colour modes"
  - "Layouts: rows and columns; task 01"
  - "Content: typography, images, figures, tables; task 02"
  - "Forms: controls, input groups, floating labels, layout, validation; task 03"
  - "Browser support, RTL; Bootstrap 4 → 5 renames; Bootstrap 6 preview"
  - "Quiz and homework one"
titleNotes: |
  Students arrive from the CSS course, where they built ShopLite's design system by hand. Bootstrap does much of that
  work for them. The aim of the course is to use it well: to know what each class does in CSS terms, and to customise it
  rather than fight it. ShopLite milestone 5 rebuilds the shop's interface with Bootstrap.
agendaNotes: |
  Five outline topics. The two biggest are the essential concepts and "layouts, contents and forms", which has three
  hands-on tasks. Every task shows a Checks panel at the bottom of its page.
---

# Bootstrap Essentials

In the CSS course, students built ShopLite's look from scratch: a Sass design system, a responsive grid, buttons, forms,
a dark theme. That's the right way to learn CSS, and it's a lot of work. **Bootstrap** packages that work: a tested set
of layout classes, styled components and small JavaScript plugins that teams use to build interfaces quickly and
consistently. This course teaches Bootstrap 5.3 (5.3.9 is the current release), and at the end of it ShopLite's interface
is rebuilt with Bootstrap.

The aim isn't to memorise class names. Students should understand what each class does in CSS terms (so they can debug
it), use the documentation confidently, and customise Bootstrap instead of overriding it with `!important`.

::: tip
Keep **getbootstrap.com/docs/5.3** open during every session. Every example in the docs has a copy button, and the
search box finds any class. Teaching students to read the docs is half the course.
:::

::: ar
في كورس CSS بنى الطلاب شكل ShopLite من الصفر. Bootstrap يقدم هذا العمل جاهزاً: كلاسات للتخطيط، و components جاهزة، و JavaScript صغيرة للتفاعل.
نشرح Bootstrap 5.3 (الإصدار الحالي 5.3.9)، وفي نهاية الكورس يُعاد بناء واجهة ShopLite به.
الهدف ليس حفظ أسماء الكلاسات، بل فهم ما يفعله كل كلاس في CSS، واستخدام التوثيق بثقة، وتخصيص Bootstrap بدلاً من كتابة !important فوقه. اترك موقع التوثيق مفتوحاً طوال السيشن.
:::

```slide
type: section
title: Overview of Bootstrap
subtitle: What it is, where it came from, when to use it
```

## Overview of Bootstrap

### What Bootstrap is

Bootstrap is a free, open-source (MIT) **front-end toolkit**: a CSS file and an optional JavaScript file that give you:

- **A layout system**: containers and a 12-column, Flexbox-based grid with six responsive breakpoints.
- **Content styles**: a consistent base for typography, images, tables and figures (Reboot).
- **Components**: buttons, navbars, cards, forms, alerts, modals, dropdowns, carousels and more, built from documented
  HTML and classes.
- **Utilities**: hundreds of single-purpose classes for spacing, colour, display, flex, sizing and text (`mt-3`,
  `d-flex`, `text-center`).
- **JavaScript plugins** for interactive components (modals, dropdowns, tooltips, collapse), switched on with HTML
  `data-bs-*` attributes, with no code of your own.
- **Sass source and CSS variables**, so you can change the colours, fonts, spacing and breakpoints.

It was built at Twitter in 2011 by Mark Otto and Jacob Thornton to make the company's internal tools consistent, and it
is still one of the most used CSS frameworks on the web.

```slide
type: cards
title: What Bootstrap gives you
cards:
  - title: "Layout"
    text: "Containers and a 12-column Flexbox grid, six breakpoints."
    icon: "≡"
  - title: "Components"
    text: "Buttons, navbars, cards, forms, modals, carousels…"
    icon: "◐"
    color: teal
  - title: "Utilities"
    text: "Single-purpose classes: mt-3, d-flex, text-center."
    icon: "T"
  - title: "JavaScript"
    text: "Interactive plugins switched on with data-bs-* attributes."
    icon: "{}"
    color: teal
notes: |
  Open getbootstrap.com/docs/5.3/examples and show two or three of the example pages. Everything there is plain
  Bootstrap classes.
```

### A short history

| Version | Year | What changed |
|---|---|---|
| 2 | 2012 | Responsive design added |
| 3 | 2013 | Mobile-first; a float-based grid; Glyphicons icon font; needed jQuery |
| 4 | 2018 | Flexbox grid, Sass instead of Less, cards; still needed jQuery; supported Internet Explorer 10–11 |
| 5 | 2021 | **No jQuery** (plain JavaScript), no Internet Explorer, RTL support, a utility API, CSS variables |
| 5.3 | 2023–2026 | Colour modes (dark mode), more CSS variables, more colour utilities; 5.3.9 is the current release |
| 6 | alpha, 2026 | A major overhaul, in alpha (see the preview at the end of this session) |

::: deprecated jQuery-based Bootstrap (3 and 4) → Bootstrap 5's plain JavaScript
#### What it is
Bootstrap 3 and 4 needed **jQuery** for every interactive component. Pages loaded jQuery, then Bootstrap's JavaScript,
and components were controlled with jQuery plugins:

```html
<script src="jquery.min.js"></script>
<script src="popper.min.js"></script>
<script src="bootstrap.min.js"></script>
<script>
  $("#size-guide").modal("show");
  $('[data-toggle="tooltip"]').tooltip();
</script>
```

#### Why it's deprecated
Browsers caught up: `querySelector`, `classList`, `addEventListener` and `fetch` do what jQuery was needed for, so
jQuery became about 30 KB of extra download for every page. Frameworks like React manage the DOM themselves and conflict
with jQuery doing the same.

#### What replaced it
Bootstrap 5 is written in plain JavaScript. One file (`bootstrap.bundle.min.js`, which includes Popper for positioning)
and `data-bs-*` attributes are enough, and the JavaScript API uses classes:
`bootstrap.Modal.getOrCreateInstance("#size-guide").show()`.

#### When you'll still see it
In many older sites and admin templates, WordPress themes, and tutorials. Bootstrap 5 still works alongside jQuery if a
page already has it, but nothing requires it.
:::

```slide
type: compare
title: Bootstrap's JavaScript, then and now
left:
  label: Bootstrap 3 and 4
  color: danger
  title: jQuery plugins
  items:
    - "jQuery + Popper + bootstrap.js"
    - "`$('#size-guide').modal('show')`"
    - "data-toggle, data-target"
right:
  label: Bootstrap 5
  color: teal
  title: Plain JavaScript
  items:
    - "One file: bootstrap.bundle.min.js"
    - "`bootstrap.Modal.getOrCreateInstance(...)`"
    - "data-bs-toggle, data-bs-target"
notes: |
  The Deprecated → Modern box. The data-bs- prefix was added so Bootstrap's attributes don't clash with other
  libraries'.
```

### When to use Bootstrap, and when not to

**Good fits:**

- Admin panels, dashboards, internal tools and prototypes, where speed and consistency matter more than a unique look.
- Teams without a dedicated designer, or projects that must look decent from day one.
- Projects that need tested, accessible components (modals, dropdowns, forms) without building them.

**Weaker fits:**

- A strongly branded marketing site with a unique design: you'll override much of Bootstrap.
- Very performance-sensitive pages, if you load all of Bootstrap and use a little (Sass lets you import only what you
  need).
- Projects already committed to a different system (Tailwind CSS, Material UI, a company design system).

**The alternatives** students will hear about:

- **Tailwind CSS**: only utilities, no components. Very popular in React projects.
- **Component libraries for React**: MUI, Chakra, shadcn/ui; and **React-Bootstrap**, which wraps Bootstrap's
  components as React components.
- **Foundation** (seen in the CSS course): similar idea to Bootstrap, much less active today.

```slide
type: compare
title: Is Bootstrap a good fit?
left:
  label: Good fit
  color: teal
  title: Speed and consistency
  items:
    - "Admin panels, dashboards, prototypes"
    - "No dedicated designer"
    - "Tested, accessible components needed"
right:
  label: Weaker fit
  color: accent
  title: A unique design
  items:
    - "Strongly branded marketing sites"
    - "Using little of a large framework"
    - "Another system already in use"
notes: |
  ShopLite is a good fit: a shop with standard components (cards, forms, modals) and an admin panel.
```

```slide
type: cards
title: Alternatives students will hear about
cards:
  - title: "Tailwind CSS"
    text: "Only utilities, no components. Popular with React."
    icon: "T"
  - title: "React libraries"
    text: "MUI, Chakra, shadcn/ui: components as React code."
    icon: "{}"
    color: teal
  - title: "React-Bootstrap"
    text: "Bootstrap's components wrapped for React."
    icon: "B"
  - title: "Foundation"
    text: "Similar to Bootstrap; much less active today."
    icon: "○"
    color: teal
notes: |
  Everything learnt here transfers: the grid, utilities and component thinking are the same ideas in every system.
```

::: ar
Bootstrap مكتبة مجانية مفتوحة المصدر تقدم: نظام تخطيط (containers و grid من 12 عموداً)، وتنسيقاً للمحتوى، و components، و utility classes، و JavaScript للتفاعل تعمل بـ data-bs-* attributes، وملفات Sass و CSS variables للتخصيص.
الإصدارات 3 و 4 كانت تحتاج jQuery، أما Bootstrap 5 فمكتوب بـ JavaScript عادية ولا يدعم Internet Explorer.
مناسب للوحات التحكم والأدوات الداخلية والنماذج السريعة، وأقل مناسبة للمواقع ذات التصميم المميز جداً. البدائل: Tailwind CSS ومكتبات React مثل MUI و React-Bootstrap.
:::

```slide
type: section
title: Setting Up Bootstrap
subtitle: CDN, local files, npm and Sass
```

## Setting Up Bootstrap

### The starter template

Every Bootstrap page needs three things: the **viewport meta tag**, Bootstrap's **CSS** in the `<head>`, and (only for
interactive components) its **JavaScript bundle** at the end of the `<body>`:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>ShopLite</title>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/css/bootstrap.min.css"
          integrity="sha384-…" crossorigin="anonymous" />
  </head>
  <body>
    <h1>Hello, Bootstrap</h1>
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/js/bootstrap.bundle.min.js"
            integrity="sha384-…" crossorigin="anonymous"></script>
  </body>
</html>
```

- Without the **viewport** tag, phones render the page as a zoomed-out desktop page and Bootstrap's breakpoints never
  apply.
- **`bootstrap.bundle.min.js`** includes Popper, which positions dropdowns, tooltips and popovers. `bootstrap.min.js` is
  the version without Popper, for pages that load it separately.
- Pages that use no interactive components (no modals, dropdowns, collapse...) don't need the JavaScript at all.

```slide
type: code
title: The starter template
lang: html
file: examples/01-starter-template/cdn.html
steps:
  - caption: "The **viewport** tag: without it, breakpoints never apply on phones."
    code: |
      <!DOCTYPE html>
      <html lang="en">
        <head>
          <meta charset="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <title>ShopLite</title>
        </head>
  - caption: "Bootstrap's **CSS** in the head."
    highlight: "6-7"
    code: |
      <!DOCTYPE html>
      <html lang="en">
        <head>
          <meta charset="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <link rel="stylesheet" integrity="sha384-…" crossorigin="anonymous"
            href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/css/bootstrap.min.css" />
        </head>
  - caption: "The **JavaScript bundle** (with Popper) at the end of the body."
    code: |
      <body>
        <h1>Hello, Bootstrap</h1>

        <script integrity="sha384-…" crossorigin="anonymous"
          src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/js/bootstrap.bundle.min.js">
        </script>
      </body>
notes: |
  Copy the real tags, with their integrity hashes, from the docs' Download or Introduction page. Students should never
  type an integrity hash by hand.
```

### Three ways to add Bootstrap

1. **A CDN** (Content Delivery Network) such as jsDelivr: paste two tags, and nothing to install. The **`integrity`**
   attribute (Subresource Integrity) is a hash of the file: if the CDN ever serves a different file, the browser refuses
   it. Needs an internet connection.
2. **Local files**: download Bootstrap (or copy it from `node_modules/bootstrap/dist/`) into the project, and link to it.
   Works offline. This course's examples do this: everything is in `code/vendor/`, so the pages work from `file://`.
3. **npm and Sass**: `npm install bootstrap`, then either import the compiled CSS in a bundler (Vite) or compile
   Bootstrap's **Sass source** with your own settings. This is the professional set-up, and the only one that lets you
   change Bootstrap's variables (colours, radius, breakpoints) and include only the parts you use.

```scss
// scss/custom.scss: Bootstrap with ShopLite's colours
@use "bootstrap/scss/bootstrap" with (
  $primary: #ff6b3d,
  $border-radius: 0.75rem
);
```

```bash
npm install bootstrap sass
npx sass --load-path=node_modules --quiet-deps scss/custom.scss css/custom.css
```

In a Vite + React project, `import "bootstrap/dist/css/bootstrap.min.css"` (or your `.scss` file) and
`import "bootstrap/dist/js/bootstrap.bundle.min.js"` in `main.tsx`.

```slide
type: cards
title: Three ways to add Bootstrap
cards:
  - title: "CDN"
    text: "Two tags with integrity hashes; needs the internet."
    icon: "↓"
  - title: "Local files"
    text: "Copied into the project; works offline. This course's examples."
    icon: "#"
    color: teal
  - title: "npm + Sass"
    text: "Change variables; include only what you use. Professional set-up."
    icon: "{}"
notes: |
  Show code/vendor/README.md: where the files came from. Then run examples/02-npm-and-sass (npm install, npm run
  build:css) and change $primary live.
```

```slide
type: code
title: Bootstrap with npm and Sass
lang: scss
file: examples/02-npm-and-sass/scss/custom.scss
steps:
  - caption: "**Install** Bootstrap and the Sass compiler."
    lang: bash
    code: |
      npm install bootstrap sass
  - caption: "**Configure** Bootstrap's variables with `@use … with`."
    code: |
      @use "bootstrap/scss/bootstrap" with (
        $primary: #ff6b3d,
        $body-color: #14162b,
        $border-radius: 0.75rem
      );

      .price { font-variant-numeric: tabular-nums; }
  - caption: "**Compile** one CSS file, and link it instead of bootstrap.min.css."
    lang: bash
    code: |
      npx sass --load-path=node_modules --quiet-deps \
        scss/custom.scss css/custom.css
notes: |
  --quiet-deps hides deprecation warnings from inside Bootstrap's own files: Bootstrap 5.3 still uses @import
  internally. Students' own files use @use, as in the CSS course. Session 3 goes deeper into customising.
```

::: ar
كل صفحة Bootstrap تحتاج viewport meta tag، وملف CSS في الـ head، وملف JavaScript bundle في آخر الـ body فقط عند استخدام components تفاعلية. الـ bundle يتضمن Popper.
ثلاث طرق للإضافة: CDN مع integrity (يحتاج إنترنت)، أو ملفات محلية (تعمل بدون إنترنت، وهي طريقة أمثلة الكورس في مجلد vendor)، أو npm مع Sass وهي الطريقة الاحترافية التي تسمح بتغيير المتغيرات واستخدام الأجزاء المطلوبة فقط.
:::

```slide
type: section
title: Essential Concepts of Bootstrap
subtitle: The ideas behind every class
```

## Essential Concepts of Bootstrap

### Mobile-first breakpoints

Bootstrap is **mobile-first**: styles without a breakpoint apply to every screen, and a breakpoint in a class name means
"from this width **up**". That's the `min-width` media query from the CSS course, built into class names:

| Breakpoint | Infix | From | Example |
|---|---|---|---|
| Extra small | none | 0 | `col-12`, `d-none` |
| Small | `sm` | 576px | `col-sm-6` |
| Medium | `md` | 768px | `col-md-4`, `d-md-block` |
| Large | `lg` | 992px | `col-lg-3` |
| Extra large | `xl` | 1200px | `col-xl-2` |
| Extra extra large | `xxl` | 1400px | `container-xxl` |

`class="col-12 col-md-6 col-lg-4"` reads: full width on phones, half from 768px, a third from 992px.

```slide
type: diagram
title: Mobile-first breakpoints
steps:
  - caption: "Six breakpoints. A class with an infix applies **from that width up**."
    nodes:
      - { id: xs, label: "xs · 0", x: 0.1, y: 1.6, w: 1.8, h: 0.9, style: mist }
      - { id: sm, label: "sm · 576", x: 2.1, y: 1.6, w: 1.8, h: 0.9, style: mist }
      - { id: md, label: "md · 768", x: 4.1, y: 1.6, w: 1.8, h: 0.9, style: mist }
      - { id: lg, label: "lg · 992", x: 6.1, y: 1.6, w: 1.8, h: 0.9, style: mist }
      - { id: xl, label: "xl · 1200", x: 8.1, y: 1.6, w: 1.9, h: 0.9, style: mist }
      - { id: xxl, label: "xxl · 1400", x: 10.2, y: 1.6, w: 2.0, h: 0.9, style: mist }
    edges:
      - [xs, sm]
      - [sm, md]
      - [md, lg]
      - [lg, xl]
      - [xl, xxl]
  - caption: "`col-12 col-md-6 col-lg-4`: full width, then half from **md**, then a third from **lg**."
    nodes:
      - { id: xs, label: "xs · 0", x: 0.1, y: 1.6, w: 1.8, h: 0.9, style: mist }
      - { id: sm, label: "sm · 576", x: 2.1, y: 1.6, w: 1.8, h: 0.9, style: mist }
      - { id: md, label: "md · 768", x: 4.1, y: 1.6, w: 1.8, h: 0.9, style: accent }
      - { id: lg, label: "lg · 992", x: 6.1, y: 1.6, w: 1.8, h: 0.9, style: teal }
      - { id: xl, label: "xl · 1200", x: 8.1, y: 1.6, w: 1.9, h: 0.9, style: mist }
      - { id: xxl, label: "xxl · 1400", x: 10.2, y: 1.6, w: 2.0, h: 0.9, style: mist }
      - { id: a, label: "col-12 → full width", x: 0.1, y: 3.4, w: 3.8, h: 0.8, style: mist }
      - { id: b, label: "col-md-6 → half", x: 4.1, y: 3.4, w: 1.8, h: 0.8, style: accent }
      - { id: c, label: "col-lg-4 → a third", x: 6.1, y: 3.4, w: 6.1, h: 0.8, style: teal }
    edges:
      - [xs, sm]
      - [sm, md]
      - [md, lg]
      - [lg, xl]
      - [xl, xxl]
notes: |
  Open examples/03-containers-breakpoints and resize the window: the badge in the header shows the active breakpoint.
```

### Containers

A **container** centres the content and adds horizontal padding. It's the outer layer of every layout:

- `.container`: a fixed maximum width at each breakpoint (540, 720, 960, 1140, 1320px).
- `.container-fluid`: always 100% wide.
- `.container-{breakpoint}` (`.container-md`): 100% wide until that breakpoint, then like `.container`.

Containers can be nested inside full-width sections, which is how full-bleed backgrounds work: the `<section>` has the
background, the `.container` inside it limits the text.

```slide
type: bullets
title: Containers
items:
  - "**.container**: a fixed max-width per breakpoint, centred"
  - "**.container-fluid**: always 100% wide"
  - "**.container-md**: fluid until md, then fixed"
  - "Full-bleed backgrounds: the section has the colour, the container limits the text"
visual:
  code: |
    <section class="bg-dark text-white py-5">
      <div class="container">
        <h1>Free delivery</h1>
        <p>From 1,000 EGP</p>
      </div>
    </section>
  lang: html
  file: Full-bleed section
notes: |
  The container's padding (12px each side) is what the grid's rows rely on; that matters for gutters later.
```

### Reboot

**Reboot** is the first part of `bootstrap.css`. Like the reset in the CSS course, it smooths over browser differences:
`box-sizing: border-box` everywhere, a native system font stack, no top margin on headings and paragraphs (only bottom
margins, so spacing is predictable), and consistent form element styles. It changes elements, not classes, so plain HTML
already looks tidy with Bootstrap loaded.

### Components, utilities and CSS variables

Bootstrap's classes come in two kinds:

- **Component classes** style a whole piece of interface from a known HTML structure: `.btn`, `.card`, `.navbar`,
  `.form-control`. Modifiers change one aspect: `.btn-primary`, `.btn-lg`, `.btn-outline-danger`.
- **Utility classes** do exactly one thing: `.mt-3` (margin-top), `.d-flex` (display: flex), `.text-center`,
  `.fw-bold`, `.bg-dark`. Most accept breakpoints (`.d-md-none`) and are marked `!important`, so they always win.

```html
<button class="btn btn-primary btn-lg w-100 mt-3">Add to cart</button>
<!--          component  modifier   size  utilities -->
```

Since 5.3, Bootstrap's values are also **CSS variables** (custom properties), which can change at run time without Sass:

```css
:root { --bs-primary: #ff6b3d; --bs-primary-rgb: 255, 107, 61; }
.btn-primary { --bs-btn-bg: #ff6b3d; --bs-btn-hover-bg: #e45a2e; }
```

Every component reads its own `--bs-*` variables, so changing one variable on one element restyles it. Session 3 uses
this for themes.

```slide
type: code
title: Component classes and utilities
lang: html
file: Every Bootstrap page
steps:
  - caption: "A **component** class, and **modifiers** for its variants."
    code: |
      <button class="btn btn-primary btn-lg">Add to cart</button>
      <button class="btn btn-outline-danger btn-sm">Remove</button>
  - caption: "**Utilities** do one thing each, and accept breakpoints."
    highlight: "4"
    code: |
      <button class="btn btn-primary btn-lg">Add to cart</button>
      <button class="btn btn-outline-danger btn-sm">Remove</button>

      <p class="mt-3 mb-0 text-center fw-bold d-none d-md-block">Free delivery from 1,000 EGP</p>
  - caption: "**CSS variables**: change values at run time, per element."
    lang: css
    code: |
      :root {
        --bs-primary: #ff6b3d;
      }
      .btn-primary {
        --bs-btn-bg: #ff6b3d;
        --bs-btn-hover-bg: #e45a2e;
      }
notes: |
  Open DevTools on a .btn and show the --bs-btn-* variables in the Styles panel. Changing one there restyles the button
  instantly.
```

### Colour modes

Bootstrap 5.3 has a **light** and a **dark** colour mode. The attribute `data-bs-theme="dark"` switches every component
inside an element; on `<html>` it switches the whole page. A few lines of JavaScript can follow the operating system's
setting (`prefers-color-scheme`) and remember the user's choice (`examples/08-color-modes/`). Use the colour classes that
adapt (`text-body`, `bg-body-tertiary`, `text-body-secondary`, `border`, `text-bg-primary`) rather than fixed ones
(`text-dark`, `bg-white`), or the dark mode will have dark text on a dark background.

### JavaScript through data attributes

Interactive components work from HTML alone: `data-bs-toggle` says which plugin, `data-bs-target` says which element.

```html
<button class="btn btn-primary" data-bs-toggle="collapse" data-bs-target="#more">Show more</button>
<div class="collapse" id="more">…</div>
```

Bootstrap also adds the right **ARIA** attributes as components open and close (`aria-expanded`), which is part of why
its components are a good starting point for accessibility.

```slide
type: cards
title: Essential concepts
cards:
  - title: "Mobile-first"
    text: "No infix: every screen. An infix: from that width up."
    icon: "↑"
  - title: "Reboot"
    text: "A reset: border-box, system fonts, bottom margins only."
    icon: "○"
    color: teal
  - title: "Colour modes"
    text: "data-bs-theme=\"dark\" on any element, or on <html>."
    icon: "◐"
  - title: "data-bs-*"
    text: "Interactive components from HTML alone, with ARIA added."
    icon: "{}"
    color: teal
notes: |
  Open examples/08-color-modes: the "always dark" card shows data-bs-theme on one element.
```

```slide
type: compare
title: Colour classes in dark mode
left:
  label: Breaks in dark mode
  color: danger
  title: Fixed colours
  items:
    - "text-dark, bg-white, bg-light"
    - "Dark text on a dark page"
    - "Same colour in both modes"
right:
  label: Adapts
  color: teal
  title: Body and subtle colours
  items:
    - "text-body, bg-body, bg-body-tertiary"
    - "text-body-secondary, border"
    - "text-bg-primary, bg-primary-subtle"
notes: |
  Switch examples/08-color-modes to dark and show that everything still reads well. Then add bg-white to a card and
  show it break.
```

::: ar
Bootstrap يبدأ من الموبايل: الكلاس بدون breakpoint يطبق على كل الشاشات، ومع breakpoint مثل md يطبق من هذا العرض فأكثر. هناك ستة breakpoints تبدأ من 0 و 576 و 768 و 992 و 1200 و 1400.
الـ container يوسّط المحتوى ويضيف padding. و Reboot يوحّد شكل العناصر بين المتصفحات.
نوعان من الكلاسات: component classes مثل btn و card، و utility classes تفعل شيئاً واحداً مثل mt-3 و d-flex. والقيم أيضاً CSS variables يمكن تغييرها.
الوضع الداكن بـ data-bs-theme="dark"، واستخدم ألوان text-body و bg-body-tertiary التي تتغير مع الوضع. والـ JavaScript تعمل من HTML بـ data-bs-toggle و data-bs-target.
:::

```slide
type: section
title: Layouts, Contents, and Forms in Bootstrap
subtitle: The grid, typography, images, tables and forms
```

## Layouts, Contents, and Forms in Bootstrap

### The grid

Bootstrap's grid is three layers: a **container**, **rows** inside it, and **columns** inside rows. Each row has
**twelve** columns to share.

```html
<div class="container">
  <div class="row g-4">
    <div class="col-md-4">Fast delivery</div>
    <div class="col-md-4">Cash on delivery</div>
    <div class="col-md-4">14-day returns</div>
  </div>
</div>
```

- **`.col`**: equal widths, however many columns there are.
- **`.col-4`**: 4 of 12 columns, at every size. **`.col-md-4`**: stacked (full width) on phones, 4 of 12 from md.
- Several classes combine: `col-12 col-md-6 col-lg-4`.
- **Gutters** (`g-*`, `gx-*`, `gy-*`, from 0 to 5) set the space between columns. They work with negative margins on
  the row, so keep gutters at `g-4` or less directly inside a `.container`, or add `overflow-hidden` to a parent:
  `g-5` is wider than the container's padding and makes phones scroll sideways.
- Only columns go directly inside a row, and content goes inside columns.

The grid is Flexbox underneath: a `.row` is `display: flex; flex-wrap: wrap`, and a `.col-md-4` is `flex: 0 0 auto;
width: 33.33%` from 768px. Session 2 adds row columns, offsets, ordering and nesting; Session 4 covers responsive layouts
in depth.

```slide
type: code
title: "The grid: container → row → columns"
lang: html
file: examples/05-grid-basics/index.html
steps:
  - caption: "**Equal** columns with `.col`."
    code: |
      <div class="container">
        <div class="row g-3">
          <div class="col">.col</div>
          <div class="col">.col</div>
          <div class="col">.col</div>
        </div>
      </div>
  - caption: "**Responsive**: stacked on phones, three across from md."
    code: |
      <div class="row g-4">
        <div class="col-md-4">Fast delivery</div>
        <div class="col-md-4">Cash on delivery</div>
        <div class="col-md-4">14-day returns</div>
      </div>
  - caption: "**Combined** widths: a sidebar layout from lg."
    code: |
      <div class="row g-4">
        <main class="col-12 col-lg-8">Products</main>
        <aside class="col-12 col-lg-4">Filters</aside>
      </div>
notes: |
  In DevTools, select a .row and show display: flex and flex-wrap: wrap, then a column's width. Students know Flexbox:
  the grid is just Flexbox with names.
```

```slide
type: diagram
title: Twelve columns per row
steps:
  - caption: "Three `.col-md-4` columns share the **12**."
    nodes:
      - { id: a, label: "col-md-4 · 4/12", x: 0.2, y: 1.4, w: 3.8, h: 1.0, style: accent }
      - { id: b, label: "col-md-4 · 4/12", x: 4.25, y: 1.4, w: 3.8, h: 1.0, style: accent }
      - { id: c, label: "col-md-4 · 4/12", x: 8.3, y: 1.4, w: 3.8, h: 1.0, style: accent }
    edges: []
  - caption: "**8 + 4**: main content and a sidebar. Below the breakpoint, each is full width."
    nodes:
      - { id: a, label: "col-md-4 · 4/12", x: 0.2, y: 0.4, w: 3.8, h: 1.0, style: accent }
      - { id: b, label: "col-md-4 · 4/12", x: 4.25, y: 0.4, w: 3.8, h: 1.0, style: accent }
      - { id: c, label: "col-md-4 · 4/12", x: 8.3, y: 0.4, w: 3.8, h: 1.0, style: accent }
      - { id: d, label: "col-lg-8 · 8/12", x: 0.2, y: 2.6, w: 7.85, h: 1.0, style: teal }
      - { id: e, label: "col-lg-4 · 4/12", x: 8.3, y: 2.6, w: 3.8, h: 1.0, style: mist }
    edges: []
notes: |
  Twelve divides by 2, 3, 4 and 6, which is why it was chosen.
```

```slide
type: lab
label: Task
title: "Task 01: lay out the home page"
goal: Containers, rows and columns for ShopLite's home page.
tasks:
  - "Open `code/tasks/01-layout/index.html`"
  - "A .container in the header, each section and the footer"
  - "Hero: background, padding, .display-5, a large primary button"
  - "\"Why ShopLite\": a .row g-4 with three .col-md-4"
  - "\"New this week\" .col-lg-8, the aside .col-lg-4"
  - "Spacing utilities on every section"
starter: code/tasks/01-layout/
done:
  - "All 10 checks pass"
  - "Columns stack on a phone-width window"
notes: |
  Check 6 changes with the window width: at 768px or more the three items must be side by side, below it stacked.
  Solution in code/solutions/01-layout/.
```

::: task Task 01: Lay out the home page
`code/tasks/01-layout/index.html` has ShopLite's home page content with no classes. Wrap the content of the header, each
section and the footer in a `.container`; make the hero stand out (a background utility, padding, `.display-5`, a large
primary button); put the three "Why ShopLite" items in a `.row g-4` as `.col-md-4` columns; make "New this week"
`.col-lg-8` and the aside `.col-lg-4`; and add vertical padding to every section. The Checks panel shows progress.
:::

::: solution
```html
<header class="bg-dark py-3">
  <div class="container d-flex flex-wrap justify-content-between align-items-center gap-2">
    <a href="#" class="text-white fw-bold text-decoration-none fs-4">ShopLite</a>
    <nav aria-label="Main">…links with .link-light…</nav>
  </div>
</header>
<main>
  <section class="bg-body-tertiary py-5 text-center">
    <div class="container">
      <h1 class="display-5 fw-bold">Everything for your desk, delivered in Egypt</h1>
      <p class="lead">…</p>
      <a href="#" class="btn btn-primary btn-lg">Shop now</a>
    </div>
  </section>
  <section class="container py-5">
    <h2 class="mb-4">Why ShopLite</h2>
    <div class="row g-4">
      <div class="col-md-4">…</div>
      <div class="col-md-4">…</div>
      <div class="col-md-4">…</div>
    </div>
  </section>
  <section class="container pb-5">
    <div class="row g-4">
      <div class="col-lg-8">…</div>
      <aside class="col-lg-4">…</aside>
    </div>
  </section>
</main>
<footer class="border-top py-4"><div class="container">…</div></footer>
```
:::

### Typography

Bootstrap's type classes separate **meaning** from **looks**:

- `<h1>` to `<h6>` keep their meaning; **`.h1` to `.h6`** give any element a heading's look (`<p class="h4">`), and a
  heading can look smaller than its level (`<h1 class="h3">`) so the document outline stays correct.
- **`.display-1` to `.display-6`**: large headings for heroes.
- **`.lead`**: a larger introductory paragraph.
- **Text utilities**: `fs-1`…`fs-6` (size), `fw-bold`/`fw-semibold`/`fw-light` (weight), `fst-italic`,
  `text-uppercase`, `text-center`/`text-start`/`text-end`, `text-truncate`, `text-body-secondary`, `lh-sm`.
- **Lists**: `.list-unstyled` (no bullets), `.list-inline` with `.list-inline-item`.
- **Quotes**: `.blockquote` in a `<figure>`, with a `.blockquote-footer` caption.

### Images, figures and tables

- **`.img-fluid`** makes an image responsive: `max-width: 100%; height: auto`. Always give images `width` and `height`
  attributes too, so the browser reserves space before they load.
- `.img-thumbnail` adds a border and padding; `.rounded`, `.rounded-circle` round the corners.
- **`.figure`**, `.figure-img`, `.figure-caption` for an image with a caption.
- **`.table`** styles a table; modifiers add `.table-striped`, `.table-hover`, `.table-bordered`, `.table-sm`, and
  colours (`.table-dark`, `.table-light` on `<thead>`, `.table-warning` on a row). `.align-middle` centres cells
  vertically, `.caption-top` moves the caption.
- **`.table-responsive`** on a wrapper lets a wide table scroll sideways inside its box instead of widening the page.

```slide
type: code
title: Typography, images and tables
lang: html
file: examples/04-reboot-typography/ · examples/06-content/
steps:
  - caption: "**Heading classes** separate meaning from looks."
    code: |
      <h1 class="h3">Calm H5 headphones</h1>
      <p class="lead">40 hours of battery.</p>
      <p class="fs-3 fw-bold">2,300 EGP</p>
      <p class="display-5">Big hero text</p>
  - caption: "**Responsive** images, with width and height."
    code: |
      <figure class="figure">
        <img src="lamp-800.jpg" class="figure-img img-fluid rounded"
             alt="Arc LED desk lamp" width="800" height="600" />
        <figcaption class="figure-caption">Arc LED desk lamp</figcaption>
      </figure>
  - caption: "**Tables** with modifiers, and a scrolling wrapper."
    code: |
      <div class="table-responsive">
        <table class="table table-striped table-hover align-middle">
          <thead class="table-light">
            <tr><th scope="col">Order</th><th scope="col">Total</th></tr>
          </thead>
          …
        </table>
      </div>
notes: |
  Open examples/06-content at phone width and scroll the orders table: the page itself doesn't scroll sideways.
```

```slide
type: lab
label: Task
title: "Task 02: style the product content"
goal: Content classes on a product page.
tasks:
  - "Open `code/tasks/02-content/index.html`"
  - "A responsive, rounded image"
  - "Heading size class, .lead, a large bold price"
  - "Both tables: .table; specs striped; delivery in .table-responsive"
  - "The quote as a figure with .blockquote and .blockquote-footer"
starter: code/tasks/02-content/
done:
  - "All 10 checks pass"
  - "No sideways scrolling at phone width"
notes: |
  The starter scrolls sideways on phones because of the 800px image: .img-fluid fixes it. Solution in
  code/solutions/02-content/.
```

::: task Task 02: Style the product content
`code/tasks/02-content/index.html` is a product page with its layout done but no content styling: the photo overflows on
phones and the tables have no borders. Make the image responsive and rounded; size the heading down with `.h2`; make the
description a `.lead` and the price `fs-3 fw-bold`; style both tables with `.table`, stripe the specifications, give the
delivery table a light header and wrap it in `.table-responsive`; and turn the quote into a `<figure>` with `.blockquote`
and `.blockquote-footer`.
:::

::: solution
```html
<img src="../../images/headphones-800.jpg" class="img-fluid rounded" alt="Calm H5 noise-cancelling headphones" width="800" height="600" />
<h1 class="h2">Calm H5 noise-cancelling headphones</h1>
<p class="lead">40 hours of battery, and a case that folds flat.</p>
<p class="fs-3 fw-bold">2,300 EGP</p>
<table class="table table-striped">…</table>
<figure>
  <blockquote class="blockquote"><p>I use them every day on the metro.</p></blockquote>
  <figcaption class="blockquote-footer">Omar, Giza</figcaption>
</figure>
…
<div class="table-responsive">
  <table class="table table-bordered table-hover">
    <thead class="table-light">…</thead>
    …
  </table>
</div>
```
:::

### Forms

Bootstrap styles every form control consistently, and its classes follow the control type:

| Control | Class |
|---|---|
| Text, email, number, password, textarea | `.form-control` (sizes: `.form-control-lg`, `.form-control-sm`) |
| `<select>` | `.form-select` |
| Checkbox and radio | `.form-check` wrapper, `.form-check-input`, `.form-check-label`; `.form-check-inline` |
| Switch | `.form-check.form-switch` and `role="switch"` on the checkbox |
| Range | `.form-range` |
| Label | `.form-label`; help text `.form-text` (link it with `aria-describedby`) |

Three structures appear constantly:

- **Input groups** join text, icons or buttons to an input: `.input-group` with `.input-group-text` (`+20`, `EGP`,
  `SL-`).
- **Floating labels**: `.form-floating` with the input **first**, the label **after** it, and a `placeholder`
  attribute (required for the effect, though its text isn't shown).
- **Layout with the grid**: `<form class="row g-3">`, with each field in a column (`.col-md-6`, `.col-12`).

**Validation**: Bootstrap shows `.invalid-feedback` messages for fields that fail the browser's own checks (`required`,
`type="email"`, `pattern`, `minlength`), once the form has the class `.was-validated`. The standard pattern adds
`novalidate` (so the browser doesn't show its own bubbles) and a few lines of JavaScript:

```js
for (const form of document.querySelectorAll(".needs-validation")) {
  form.addEventListener("submit", (event) => {
    if (!form.checkValidity()) {
      event.preventDefault();
      event.stopPropagation();
    }
    form.classList.add("was-validated");
  });
}
```

Accessibility comes from the HTML, not the classes: every control needs a `<label>` (or `aria-label`), groups of
radios need a `<fieldset>` and `<legend>`, and help text should be linked with `aria-describedby`.

```slide
type: code
title: Form controls
lang: html
file: examples/07-forms/index.html
steps:
  - caption: "**Labels and controls**: .form-label, .form-control, .form-select."
    code: |
      <label for="name" class="form-label">Full name</label>
      <input type="text" class="form-control" id="name" required />

      <label for="governorate" class="form-label">Governorate</label>
      <select class="form-select" id="governorate" required>…</select>
  - caption: "**Checks, radios and switches**."
    code: |
      <div class="form-check form-switch">
        <input class="form-check-input" type="checkbox" role="switch" id="offers" />
        <label class="form-check-label" for="offers">Send me offers by SMS</label>
      </div>
      <div class="form-check form-check-inline">
        <input class="form-check-input" type="radio" name="payment" id="pay-cod" />
        <label class="form-check-label" for="pay-cod">Cash on delivery</label>
      </div>
  - caption: "**Help text**, linked for screen readers."
    code: |
      <label for="password" class="form-label">Password</label>
      <input type="password" class="form-control" id="password"
             aria-describedby="password-help" minlength="8" required />
      <div id="password-help" class="form-text">At least 8 characters.</div>
notes: |
  Open examples/07-forms and tab through it with the keyboard: every control has a visible focus ring from Bootstrap.
```

```slide
type: code
title: Input groups, floating labels, layout
lang: html
file: examples/07-forms/index.html
steps:
  - caption: "An **input group** joins text to the input."
    code: |
      <div class="input-group">
        <span class="input-group-text">+20</span>
        <input type="tel" class="form-control" id="mobile" />
      </div>
  - caption: "A **floating label**: input first, label after, a placeholder."
    code: |
      <div class="form-floating">
        <input type="email" class="form-control" id="email"
               placeholder="name@example.com" />
        <label for="email">Email</label>
      </div>
  - caption: "**Layout** with the grid: the form is a row."
    code: |
      <form class="row g-3">
        <div class="col-md-6">…name…</div>
        <div class="col-md-6">…mobile…</div>
        <div class="col-12">…address…</div>
      </form>
notes: |
  A floating label without a placeholder attribute doesn't float: the CSS uses :placeholder-shown to detect an empty
  field.
```

```slide
type: code
title: Validation messages
lang: html
file: examples/07-forms/index.html
steps:
  - caption: "**Messages** after each field; `novalidate` on the form."
    code: |
      <form class="row g-3 needs-validation" novalidate>
        <div class="col-md-6">
          <label for="name" class="form-label">Full name</label>
          <input type="text" class="form-control" id="name" required />
          <div class="invalid-feedback">Enter your name.</div>
        </div>
      </form>
  - caption: "**.was-validated** on submit shows the messages for invalid fields."
    lang: js
    code: |
      for (const form of document.querySelectorAll(".needs-validation")) {
        form.addEventListener("submit", (event) => {
          if (!form.checkValidity()) {
            event.preventDefault();
            event.stopPropagation();
          }
          form.classList.add("was-validated");
        });
      }
notes: |
  The checks themselves are the browser's: required, type, pattern, minlength. Bootstrap only styles the result. In an
  input group, add .has-validation to the group so the corners stay right.
```

```slide
type: lab
label: Task
title: "Task 03: style the registration form"
goal: Rebuild the form with Bootstrap's form classes.
tasks:
  - "Open `code/tasks/03-forms/index.html`"
  - "The form: .row g-3 needs-validation; fields in .col-12 / .col-md-6"
  - ".form-label, .form-control, .form-select"
  - "Floating label for Full name; +20 in an input group"
  - "Password hint as .form-text with aria-describedby"
  - "A switch; .invalid-feedback for every required field"
starter: code/tasks/03-forms/
done:
  - "All 11 checks pass"
  - "Submitting the empty form shows every message"
notes: |
  The validation script is given; it only works once the form has .needs-validation. Solution in
  code/solutions/03-forms/.
```

::: task Task 03: Style the registration form
`code/tasks/03-forms/index.html` has a working registration form with no Bootstrap classes. Make the form a grid
(`row g-3 needs-validation`) with each field in `.col-12` or `.col-md-6`; use `.form-label`, `.form-control` and
`.form-select`; give Full name a floating label and join `+20` to the mobile number with an input group; turn the
password hint into a linked `.form-text`; make the offers checkbox a switch; add an `.invalid-feedback` message for every
required field; and make the submit button full width.
:::

::: solution
```html
<form id="register" class="row g-3 needs-validation" novalidate>
  <div class="col-12">
    <div class="form-floating">
      <input type="text" class="form-control" id="full-name" name="fullName" placeholder="Full name" required />
      <label for="full-name">Full name</label>
      <div class="invalid-feedback">Enter your full name.</div>
    </div>
  </div>
  <div class="col-md-6">
    <label for="mobile" class="form-label">Mobile</label>
    <div class="input-group has-validation">
      <span class="input-group-text">+20</span>
      <input type="tel" class="form-control" id="mobile" name="mobile" pattern="1[0125][0-9]{8}" required />
      <div class="invalid-feedback">10 digits, starting with 10, 11, 12 or 15.</div>
    </div>
  </div>
  <div class="col-md-6">…email: .form-label, .form-control, .invalid-feedback…</div>
  <div class="col-md-6">
    <label for="password" class="form-label">Password</label>
    <input type="password" class="form-control" id="password" aria-describedby="password-help" minlength="8" required />
    <div id="password-help" class="form-text">At least 8 characters.</div>
    <div class="invalid-feedback">Use at least 8 characters.</div>
  </div>
  <div class="col-md-6">…governorate: .form-select…</div>
  <div class="col-12">
    <div class="form-check form-switch">
      <input class="form-check-input" type="checkbox" role="switch" id="offers" name="offers" />
      <label class="form-check-label" for="offers">Send me offers by SMS</label>
    </div>
    <div class="form-check">…terms, with .invalid-feedback…</div>
  </div>
  <div class="col-12"><button type="submit" class="btn btn-primary w-100">Create account</button></div>
</form>
```
:::

::: deprecated Bootstrap 4 class names → Bootstrap 5
#### What it is
Bootstrap 5 renamed or removed many Bootstrap 4 classes. A page written for v4 and upgraded to v5's CSS silently loses
styling (`examples/legacy/v4-markup.html` shows it):

| Bootstrap 4 | Bootstrap 5 |
|---|---|
| `.form-group` | Spacing utilities (`.mb-3`) or the grid (`.row g-3`) |
| `.custom-select`, `.custom-control`, `.custom-checkbox` | `.form-select`, `.form-check`, `.form-check-input` |
| `.ml-*`, `.mr-*`, `.pl-*`, `.pr-*` | `.ms-*`, `.me-*`, `.ps-*`, `.pe-*` (start and end) |
| `.text-left`, `.text-right`, `.float-left` | `.text-start`, `.text-end`, `.float-start` |
| `data-toggle`, `data-target` | `data-bs-toggle`, `data-bs-target` |
| `.input-group-prepend`/`-append` | Put `.input-group-text` directly in `.input-group` |
| `.badge-primary`, `.badge-pill` | `.text-bg-primary`, `.rounded-pill` (Session 2) |

#### Why it's deprecated
Left and right are physical directions: in a right-to-left Arabic page, "margin-left" is the wrong side. Bootstrap 5
uses **logical** names (start and end) so one set of classes works in both directions, and simplified the form markup.
The `bs-` prefix stops data attributes clashing with other libraries.

#### What replaced it
The Bootstrap 5 names in the table. The official migration guide (getbootstrap.com/docs/5.3/migration) lists every
change.

#### When you'll still see it
Constantly: Bootstrap 4 templates, Stack Overflow answers and tutorials are everywhere, and AI assistants often suggest
v4 classes. If a class "does nothing", check whether it's a v4 name.
:::

```slide
type: compare
title: Bootstrap 4 → 5 class names
left:
  label: Bootstrap 4
  color: danger
  title: Old names
  items:
    - ".form-group, .custom-select"
    - ".ml-3, .mr-3, .text-left"
    - "data-toggle, data-target"
right:
  label: Bootstrap 5
  color: teal
  title: New names
  items:
    - ".mb-3 or .row g-3; .form-select"
    - ".ms-3, .me-3, .text-start (logical)"
    - "data-bs-toggle, data-bs-target"
notes: |
  The Deprecated → Modern box. Open examples/legacy/v4-markup.html: the v4 attributes and classes do nothing.
```

::: ar
الـ grid ثلاث طبقات: container ثم row ثم columns، وكل row فيه 12 عموداً. col-md-4 يعني بعرض كامل على الموبايل ثم ثلث العرض من 768px. والـ gutters بـ g-* ولا تزيد عن g-4 مباشرة داخل container حتى لا تظهر scroll أفقية على الموبايل.
المحتوى: كلاسات h1-h6 و display و lead لفصل المعنى عن الشكل، و img-fluid للصور، و table مع modifiers، و table-responsive للجداول العريضة.
النماذج: form-control و form-select و form-check و form-switch، و input-group، و form-floating (الـ input أولاً ثم الـ label مع placeholder)، والتخطيط بالـ grid. والـ validation برسائل invalid-feedback وكلاس was-validated.
أسماء Bootstrap 4 مثل form-group و ml-3 و data-toggle لا تعمل في Bootstrap 5.
:::

```slide
type: section
title: Browser Compatibility of Bootstrap
subtitle: Supported browsers, prefixes, and right-to-left pages
```

## Browser Compatibility of Bootstrap

### Supported browsers

Bootstrap 5.3 supports **the latest stable releases of all major browsers**: Chrome, Firefox, Edge, Safari and Opera on
desktop, and Chrome, Firefox and Safari on Android and iOS, plus Firefox ESR. Its build targets are set in a
**browserslist** file:

```text
>= 0.5%
last 2 major versions
not dead
Chrome >= 60
Firefox >= 60
Firefox ESR
iOS >= 12
Safari >= 12
not Explorer <= 11
```

- **Internet Explorer is not supported.** Bootstrap 4 was the last version for IE 10 and 11.
- **Proxy browsers** (Opera Mini, UC Browser Mini) aren't supported.
- Browsers built on current Chromium, WebKit or Gecko (Samsung Internet, Brave, in-app web views) generally work, but
  aren't tested officially.
- Bootstrap's CSS is run through **Autoprefixer** with that list, so vendor prefixes are already included; when you
  compile Bootstrap from Sass yourself, run Autoprefixer (PostCSS) with the same browserslist.
- A browser's support doesn't guarantee the page works: test on real phones and in DevTools' device mode, especially
  older Android phones, which are common in Egypt.

```slide
type: bullets
title: Supported browsers
items:
  - "The **latest stable** Chrome, Firefox, Edge, Safari, Opera"
  - "Android and iOS: Chrome, Firefox, Safari"
  - "**No Internet Explorer** (use Bootstrap 4 for IE)"
  - "Prefixes come from **Autoprefixer** and browserslist"
  - "Test on real, older Android phones too"
visual:
  code: |
    >= 0.5%
    last 2 major versions
    not dead
    Chrome >= 60
    Firefox >= 60
    iOS >= 12
    Safari >= 12
    not Explorer <= 11
  lang: text
  file: .browserslistrc
notes: |
  npx browserslist ">= 0.5%, last 2 major versions, not dead" lists the actual browsers a query covers.
```

### Right-to-left (Arabic) pages

Bootstrap 5 supports **RTL** out of the box, which matters for every Arabic site:

1. Set `dir="rtl"` and `lang="ar"` on `<html>`.
2. Load **`bootstrap.rtl.min.css`** instead of `bootstrap.min.css`. (In Sass, build an RTL version with RTLCSS.)
3. Use **logical** utilities: `ms-*`/`me-*` (margin start/end), `ps-*`/`pe-*`, `text-start`/`text-end`,
   `float-start`, `start-0`/`end-0`. They flip automatically.
4. Keep content that is always left-to-right (phone numbers, code, URLs) in `dir="ltr"`.

```html
<html lang="ar" dir="rtl">
  <head>
    <link rel="stylesheet" href="vendor/bootstrap/bootstrap.rtl.min.css" />
  </head>
  <body>
    <button class="btn btn-outline-danger"><i class="bi bi-trash me-1"></i>إزالة</button>
    <input type="tel" class="form-control" dir="ltr" placeholder="010 1234 5678" />
  </body>
</html>
```

```slide
type: code
title: A right-to-left page
lang: html
file: examples/09-rtl/index.html
steps:
  - caption: "**dir and lang** on <html>, and the **RTL stylesheet**."
    code: |
      <html lang="ar" dir="rtl">
        <head>
          <link rel="stylesheet" href="bootstrap.rtl.min.css" />
        </head>
  - caption: "**Logical** classes flip: me-1 is on the left in Arabic."
    code: |
      <button class="btn btn-outline-danger">
        <i class="bi bi-trash me-1" aria-hidden="true"></i>(Remove, in Arabic)
      </button>
      <p class="text-end">(the price, in Arabic)</p>
  - caption: "**Always-LTR** content keeps dir=\"ltr\"."
    code: |
      <label for="phone" class="form-label">(Mobile, in Arabic)</label>
      <input id="phone" type="tel" class="form-control"
             dir="ltr" placeholder="010 1234 5678" />
notes: |
  Open examples/09-rtl: the image is on the right, the price on the left, the trash icon's margin on its left. None of
  it needed RTL-specific classes.
```

::: tip
**Bootstrap 6 is coming, but not yet.** Bootstrap 6.0 is in **alpha** (alpha 1 in October 2026, alpha 2 in November),
so it isn't ready for real projects; Bootstrap 5 stays supported, and a 5.4 release is planned before an end-of-life
date is announced. The alpha shows where things are going:

- A much newer browser floor (Chrome and Edge 130+, Firefox 132+, Safari 18+).
- **ESM-only** JavaScript: no `window.bootstrap` global, and scripts load with `type="module"`.
- Breakpoint **prefixes** instead of infixes: `.md:col-6` instead of `.col-md-6`, `.md:d-none` instead of
  `.d-md-none`.
- Sass modules only (`@use`), with most Sass variables replaced by CSS variables (design tokens).
- Native elements: a Dialog component on `<dialog>`, and an accordion on `<details>`/`<summary>`.

Everything in this course (the grid, utilities, components, customising) carries over; the class names will change.
:::

```slide
type: compare
title: "Bootstrap 5.3 today, Bootstrap 6 in alpha"
left:
  label: Use now
  color: teal
  title: Bootstrap 5.3.9
  items:
    - "Stable, supported; 5.4 planned"
    - ".col-md-6, .d-md-none"
    - "window.bootstrap, data-bs-*"
right:
  label: Preview only
  color: accent
  title: Bootstrap 6 alpha
  items:
    - "Newer browsers only; ESM-only JS"
    - ".md:col-6, .md:d-none"
    - "Native <dialog> and <details>"
notes: |
  Facts from the Bootstrap blog's Bootstrap 6 Alpha post (8 October 2026). Don't use an alpha for coursework or client
  projects: it can change in every release.
```

::: ar
Bootstrap 5.3 يدعم أحدث إصدارات المتصفحات الرئيسية على الكمبيوتر والموبايل، ولا يدعم Internet Explorer (استخدم Bootstrap 4 إذا احتجته). والـ vendor prefixes تضاف بـ Autoprefixer حسب ملف browserslist. واختبر على موبايلات أندرويد قديمة أيضاً.
للصفحات العربية: dir="rtl" و lang="ar" على html، وملف bootstrap.rtl.min.css، والكلاسات المنطقية ms و me و text-start و text-end تنعكس تلقائياً، وأرقام الموبايل تبقى dir="ltr".
Bootstrap 6 ما زال alpha ولا يُستخدم في المشاريع، وأسماء الكلاسات ستتغير لكن الأفكار نفسها.
:::

## Homework One

Students build ShopLite's **contact page** in `code/assignments/homework-one/`: a dark header and a footer in
containers, a `.display-6` heading and `.lead` introduction, the form and the contact details as two columns of one row
(the form first on large screens, using `order-lg-*`), a grid form with an input group for the order number and
validation messages, a responsive image, a table and an unstyled list. The Checks panel has 12 checks; the rubric
(15 points) is in the README.

```slide
type: lab
label: Homework
title: "Homework one: the contact page"
goal: Layout, content and a validated form, from plain HTML.
tasks:
  - "Containers in the header, main and footer"
  - "Form .col-lg-7 and details .col-lg-5 in one row"
  - "Form first on large screens with order-lg-*"
  - "Grid form: name and email side by side, SL- input group"
  - ".invalid-feedback for every required field"
starter: code/assignments/homework-one/
done:
  - "All 12 checks pass, at phone and desktop widths"
  - "Valid HTML, no sideways scrolling"
notes: |
  The README warns about the common trap: making the form both a .col and a .row, which overflows on phones. The form
  goes inside its own column div.
```

::: mistakes
- Forgetting the viewport meta tag: the page looks like a shrunken desktop site on phones.
- Loading `bootstrap.min.js` instead of the bundle, so dropdowns and tooltips fail (Popper is missing).
- Putting content directly in a `.row`, or columns outside a row.
- Making one element both a `.col` and a `.row`, or using `g-5` directly inside a `.container`: the page scrolls
  sideways on phones.
- Using `col-md-*` and expecting it to apply on phones (it applies from 768px up).
- Fixed colours (`bg-white`, `text-dark`) that break in dark mode.
- Choosing a heading level for its size instead of using `.h3` classes.
- Images without `.img-fluid` (overflow) or without `width` and `height` (layout jumps).
- Floating labels with the label before the input, or without a `placeholder`.
- Validation messages that never appear because the form lacks `.was-validated` (or the JavaScript).
- Copying Bootstrap 4 classes from old tutorials: `.form-group`, `.ml-3`, `data-toggle`.
- Using `left`/`right` classes on a page that may be translated to Arabic.
:::

::: discussion
1. ShopLite's CSS milestone was written by hand. What would you gain and lose by rebuilding it with Bootstrap?
2. When would you load Bootstrap from a CDN, and when from npm with Sass?
3. Utilities like `mt-3 text-center fw-bold` put styling in the HTML. Is that a problem? When?
4. Why did Bootstrap 5 switch from `ml-*` to `ms-*`? Who benefits?
5. Should a new project today start with Bootstrap 5.3 or wait for Bootstrap 6?
:::

::: quiz
1. Name four things Bootstrap provides.
2. What changed about Bootstrap's JavaScript in version 5?
3. Which three things does a Bootstrap starter page need, and which one is optional?
4. What does the `integrity` attribute on a CDN link do?
5. Which set-up lets you change Bootstrap's primary colour in its Sass variables?
6. What does "mobile-first" mean for a class like `col-md-6`?
7. List Bootstrap 5's six breakpoints.
8. What's the difference between `.container` and `.container-fluid`?
9. What is the difference between a component class and a utility class? Give an example of each.
10. How do you switch part of a page to dark mode?
11. How many columns does a grid row have, and what does `col-12 col-lg-8` mean?
12. What does `.img-fluid` do?
13. How do you keep a wide table from widening the page on phones?
14. How must a floating label be structured?
15. When do `.invalid-feedback` messages appear?
16. Which classes replaced `.form-group` and `.ml-3`?
17. Does Bootstrap 5.3 support Internet Explorer?
18. What three things make a Bootstrap page right-to-left?
:::

::: answers
1. Any four: a layout grid, content styles (Reboot), components, utility classes, JavaScript plugins, Sass source and CSS variables.
2. It no longer needs jQuery: it's plain JavaScript, with `data-bs-*` attributes and class-based APIs.
3. The viewport meta tag, the CSS, and the JavaScript bundle; the JavaScript is only needed for interactive components.
4. It's a hash of the file; the browser refuses the file if the CDN serves something different (Subresource Integrity).
5. Installing it with npm and compiling its Sass source with your own variables.
6. The class applies from 768px (md) and wider; below that, the default (full width) applies.
7. xs (0), sm (576px), md (768px), lg (992px), xl (1200px), xxl (1400px).
8. `.container` has a fixed maximum width at each breakpoint; `.container-fluid` is always 100% wide.
9. A component class styles a whole piece of interface (`.btn`, `.card`); a utility does one thing (`.mt-3`, `.d-flex`).
10. Add `data-bs-theme="dark"` to that element (or to `<html>` for the whole page).
11. Twelve; full width on small screens, 8 of 12 columns from 992px (lg).
12. Makes an image responsive: `max-width: 100%` and `height: auto`.
13. Wrap it in a `.table-responsive` element, which scrolls sideways itself.
14. `.form-floating` containing the input first, then its label, and the input must have a `placeholder` attribute.
15. When the field is invalid and the form (or a parent) has the class `.was-validated`, usually added on submit.
16. Spacing utilities such as `.mb-3` (or the grid's `g-*` gutters), and `.ms-3`.
17. No. Bootstrap 4 was the last version to support it.
18. `dir="rtl"` (and `lang`) on `<html>`, `bootstrap.rtl.min.css`, and logical classes such as `ms-*` and `text-end`.
:::

```slide
type: quiz
question: "class=\"col-12 col-md-6\"  How wide is the column on a 600px phone?"
options:
  - "Half the row"
  - "The full row"
  - "A third of the row"
  - "It's hidden"
answer: 1
explain: "md starts at 768px, so at 600px only col-12 applies: the full row."
```

```slide
type: quiz
question: "Dropdowns and tooltips don't work, but collapse does. The likely cause?"
options:
  - "The viewport tag is missing"
  - "bootstrap.min.js was loaded instead of the bundle"
  - "The CSS is loaded after the JS"
  - "jQuery isn't loaded"
answer: 1
explain: "Dropdowns and tooltips need Popper, which only the bundle includes. Bootstrap 5 never needs jQuery."
```

```slide
type: quiz
question: "Which class gives a 16px start margin that flips correctly in an Arabic page?"
options:
  - "ml-3"
  - "ms-3"
  - "margin-left-3"
  - "ps-3"
answer: 1
explain: "ms = margin-start (left in LTR, right in RTL). ml-3 is Bootstrap 4; ps-3 is padding."
```

```slide
type: quiz
question: "A floating label stays inside the field, overlapping the text. Why?"
options:
  - "The label comes before the input"
  - "The form lacks .row"
  - "The input has no .form-label"
  - "Floating labels need JavaScript"
answer: 0
explain: "The input must come first, then the label (and the input needs a placeholder attribute)."
```

```slide
type: recap
items:
  - "Bootstrap: layout, content, components, utilities, JavaScript, Sass"
  - "CDN with integrity, local files, or npm + Sass"
  - "Mobile-first breakpoints, containers, Reboot, variables, colour modes"
  - "Grid: container → row → 12 columns; gutters ≤ g-4"
  - "Content and forms: lead, img-fluid, table, form-control, input groups"
  - "Latest browsers, no IE; RTL with bootstrap.rtl.css; Bootstrap 6 in alpha"
notes: |
  Next session: components (alerts, buttons, badges, list groups, toasts…), utilities and helpers, Bootstrap Icons, and
  cards with the full grid system.
```
