---
track: React Track
course: CSS Essentials
courseShort: CSS
courseNo: "03"
session: 3
title: Responsive Design and Frameworks
subtitle: One site for every screen, from 320px phones to wide monitors
glyph: "<>"
version: "1.0"
objectives:
  - Explain the principles of responsive web design and the role of the viewport meta tag
  - Write mobile-first media queries with breakpoints chosen by the content
  - Build responsive layouts with Grid areas, Flexbox wrapping, `auto-fit`, fluid sizing and container queries
  - Compare plain CSS with frameworks (Bootstrap, Foundation) and know when each makes sense
  - Handle real devices (dynamic viewport units, safe areas, touch vs mouse, print) and serve responsive images and media
  - Keep responsive pages accessible: reflow at 320px, zoom, menus, targets and reading order
prerequisites:
  - "Sessions 1–2: selectors, Grid, Flexbox, the box model, positioning"
  - "HTML course Session 2: srcset, sizes and <picture>"
materials:
  - "`slides.pptx`: presentation deck"
  - "`code/examples/`: fixed vs fluid, media queries, fluid sizing, responsive layouts, container queries, frameworks (Bootstrap and Foundation included), devices, responsive images, accessible responsive design"
  - "`code/tasks/lab-responsive-page/` and `code/solutions/`: the practical lab"
  - "`code/assignments/homework-three/`: make homework two responsive"
outline:
  - Introduction to Responsive Web Design Principles
  - Media Queries and Breakpoints
  - Creating Responsive Layouts with CSS Grid and Flexbox
  - CSS Frameworks (e.g., Bootstrap, Foundation)
  - Designing for Different Devices and Viewports
  - Responsive Images and Media
  - Accessibility Best Practices in Responsive Design
  - "Practical Lab: Implementing a Responsive Web Page Using CSS Grid and Media Queries"
flow:
  - "Review: homework two"
  - Responsive design principles
  - Media queries and breakpoints
  - Responsive layouts with Grid and Flexbox
  - CSS frameworks
  - Devices and viewports
  - Responsive images and media
  - Accessibility in responsive design
  - "Practical lab: responsive product page"
  - Quiz and homework three
titleNotes: |
  Open a student's homework two on your phone (or in device mode at 375px). It probably breaks. That's today's problem.
  Then show the lab solution at 320px, 768px and 1280px.
agendaNotes: |
  Teach with DevTools device mode open the whole time. Students should drag the viewport width constantly; the moment
  something breaks is where a breakpoint belongs.
---

# Responsive Design and Frameworks

More than half of web traffic in Egypt and worldwide comes from phones, and the same site is also used on tablets,
laptops, wide monitors and TVs. **Responsive web design** means one site, one HTML, whose layout adapts to whatever
screen it's on. It's how every modern site, and every React app students will build, is made.

::: tip
Show DevTools **device mode** (Ctrl+Shift+M / Cmd+Shift+M) first. Choose "Responsive" and drag the edge rather than
picking device presets: students should learn to look for where the content breaks, not for iPhone sizes.
:::

::: ar
أكثر من نصف زيارات المواقع من الموبايل، ونفس الموقع يُستخدم على التابلت واللابتوب والشاشات العريضة. الـ responsive design يعني موقعًا واحدًا وHTML واحدًا يتكيف تخطيطه مع أي شاشة.
افتح DevTools في وضع الأجهزة طوال السيشن، واسحب العرض بدل اختيار أجهزة محددة، لأننا نبحث عن المكان الذي ينكسر فيه المحتوى.
:::

```slide
type: section
title: Introduction to Responsive Web Design Principles
subtitle: Fluid grids, flexible media, media queries
```

## Introduction to Responsive Web Design Principles

Ethan Marcotte named "responsive web design" in 2010 with three ingredients that still apply:

1. **Fluid grids**: layouts sized in relative units (%, `fr`, `rem`) instead of fixed pixels.
2. **Flexible media**: images and video that scale inside their containers (`max-width: 100%`).
3. **Media queries**: CSS that changes at certain screen conditions.

Modern CSS added more tools: Flexbox and Grid that adapt by themselves, `clamp()` for fluid sizes, and container
queries.

### The viewport meta tag

Without it, phones pretend to be about 980 px wide and shrink the whole page. Every responsive page needs:

```html
<meta name="viewport" content="width=device-width, initial-scale=1" />
```

Never add `maximum-scale=1` or `user-scalable=no`: they stop people from zooming, which fails WCAG and hurts low-vision
users.

### Mobile first

Write the base CSS for **small screens**, then add `min-width` media queries as space grows.

- Small screens get the least CSS: less to download and override.
- It forces you to decide what matters most.
- The single-column layout is the natural, source-order layout, which is also the most accessible.

### Principles to keep

- **Content decides breakpoints**, not device names. Devices change every year; your content doesn't.
- Prefer layouts that adapt **without** media queries (`flex-wrap`, `auto-fit`, `clamp()`), and add queries where
  they're not enough.
- Never fix widths in px for containers; use `max-width` with relative units.
- Test at real widths: 320, 375, 414, 768, 1024, 1280, 1440+, and at 200% zoom.

::: deprecated Separate mobile sites and device sniffing → one responsive site
#### What it is
Before responsive design, companies built a **second site** for phones (`m.example.com`) and redirected visitors by
reading the browser's user-agent string in JavaScript or on the server ("sniffing").

```js
if (/iPhone|Android/.test(navigator.userAgent)) location.href = "https://m.example.com";
```

#### Why it's deprecated
Two sites meant double the work, missing features on mobile, broken shared links, and wrong guesses as new devices
(tablets, foldables, large phones) appeared. User-agent strings are unreliable and browsers are freezing them.

#### What replaced it
One responsive site: the same HTML and URLs, with CSS that adapts to the available space. For capabilities, test the
feature (`@supports`, `@media (hover: hover)`), not the device.

#### Where you'll still see it
Some old news and banking sites still redirect to `m.` subdomains. If you maintain one, plan the move to a single
responsive site.
:::

```slide
type: cards
title: The three ingredients
cards:
  - title: Fluid grids
    text: "%, fr and rem instead of fixed pixels."
    icon: "▦"
  - title: Flexible media
    text: "Images and video scale: max-width: 100%."
    icon: "🖼"
    color: teal
  - title: Media queries
    text: "Change the CSS when the screen changes."
    icon: "@"
  - title: Modern extras
    text: "auto-fit, clamp(), container queries."
    icon: "+"
    color: teal
notes: |
  Open code/examples/01-fixed-vs-fluid: fixed.html vs fluid.html in device mode, then no-viewport.html.
```

```slide
type: compare
title: Fixed or fluid?
left:
  label: Fixed
  color: danger
  title: "width: 960px"
  items:
    - "Wider than every phone"
    - "Sideways scrolling or zooming out"
    - "Wasted space on big screens"
right:
  label: Fluid
  color: teal
  title: "max-width: 960px"
  items:
    - "Shrinks to fit any screen"
    - "Columns wrap when there's no room"
    - "Readable line length on big screens"
notes: |
  One word changes the whole behaviour: width → max-width.
```

```slide
type: code
title: The viewport meta tag
lang: html
file: index.html
steps:
  - caption: "**Required** on every responsive page."
    code: |
      <meta name="viewport"
            content="width=device-width, initial-scale=1" />
  - caption: "**Never** block zooming: it fails WCAG."
    code: |
      <!-- Don't do this -->
      <meta name="viewport"
            content="width=device-width, maximum-scale=1, user-scalable=no" />
notes: |
  Show no-viewport.html on a phone or in device mode: everything is tiny.
```

::: ar
للـ responsive design ثلاثة مكونات: grids مرنة بوحدات نسبية، وصور وفيديو تتمدد داخل حاوياتها، وmedia queries تغير الـ CSS حسب الشاشة. وأضاف الـ CSS الحديث auto-fit و`clamp()` والـ container queries.
الـ viewport meta tag ضروري، وإلا تعرض الموبايلات الصفحة كأنها شاشة 980 بكسل وتصغرها. ولا نمنع التكبير أبدًا بـ `user-scalable=no`.
mobile first: نكتب الأساس للشاشات الصغيرة ثم نضيف `min-width` كلما كبرت الشاشة. والمحتوى هو الذي يحدد الـ breakpoints وليس أسماء الأجهزة.
قديمًا كانت الشركات تبني موقعًا منفصلًا للموبايل (m.) وتكتشف الجهاز من الـ user agent، وهذا deprecated، والبديل موقع واحد responsive.
:::

```slide
type: section
title: Media Queries and Breakpoints
subtitle: CSS that applies only in certain conditions
```

## Media Queries and Breakpoints

A media query wraps rules that apply only when a condition is true:

```css
@media (width >= 48rem) {
  .layout { grid-template-columns: 14rem 1fr; }
}
```

### Syntax

| Query | Meaning |
|---|---|
| `(width >= 48rem)` | Viewport at least 48rem wide (modern **range syntax**) |
| `(min-width: 48rem)` | The same, older syntax: you'll see both |
| `(width < 40rem)` | Narrower than 40rem |
| `(40rem <= width < 64rem)` | Between two widths |
| `(orientation: landscape)` | Wider than tall |
| `(hover: hover) and (pointer: fine)` | A mouse or trackpad |
| `(pointer: coarse)` | A finger: make targets bigger |
| `(prefers-reduced-motion: reduce)` and other preferences | Session 2 |
| `print` | When printing |

Combine with `and`, separate alternatives with commas, negate with `not`.

### Choosing breakpoints

- Start with the narrowest layout. Widen the window until something looks wrong (lines too long, cards too wide,
  wasted space), and add a breakpoint **there**.
- Write breakpoints in **`rem`**, not px: when users zoom or set a larger default font, rem breakpoints switch to the
  narrower layout, so the page stays usable.
- Most sites need only two or three. Common starting points: about 40rem (640px), 48rem (768px), 64rem (1024px), 80rem (1280px).
- Keep them consistent: store them in one place (Sass variables in Session 4, or a documented list).

### Mobile first vs desktop first

| Mobile first (`min-width`) | Desktop first (`max-width`) |
|---|---|
| Base = small screens; add for larger | Base = desktop; undo for smaller |
| Less CSS for phones, fewer overrides | Often fights its own rules |
| The recommended default | Common in old projects |

```slide
type: code
title: Mobile first, step by step
lang: css
file: styles.css
steps:
  - caption: "**Base**: small screens, one column."
    code: |
      .grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 0.75rem;
      }
  - caption: "**40rem**: two columns when there's room."
    highlight: "7-9"
    code: |
      .grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 0.75rem;
      }

      @media (width >= 40rem) {
        .grid { grid-template-columns: repeat(2, 1fr); }
      }
  - caption: "**64rem**: three columns and a max width."
    highlight: "11-14"
    code: |
      .grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 0.75rem;
      }

      @media (width >= 40rem) {
        .grid { grid-template-columns: repeat(2, 1fr); }
      }

      @media (width >= 64rem) {
        main { max-width: 72rem; margin: 0 auto; }
        .grid { grid-template-columns: repeat(3, 1fr); }
      }
notes: |
  Open code/examples/02-media-queries. The text at the top says which queries are active as you resize.
```

```slide
type: compare
title: Breakpoints in rem, not px
left:
  label: rem
  color: teal
  title: "(width >= 48rem)"
  items:
    - "Follows the user's font size"
    - "Zoom or large text → narrower layout"
    - "Content always fits"
right:
  label: px
  color: accent
  title: "(width >= 768px)"
  items:
    - "Ignores the font size setting"
    - "Large text can overflow the layout"
    - "Common in older code"
notes: |
  With a 20px default font, 48rem is 960px, so the two-column layout appears later: exactly what large-text users need.
```

```slide
type: bullets
title: Media features beyond width
items:
  - "**orientation**: landscape or portrait"
  - "**hover** and **pointer**: mouse or finger"
  - "**prefers-***: motion, colour scheme, contrast"
  - "**print**: a paper-friendly version"
  - "Combine with `and`, list with commas, negate with `not`"
visual:
  code: |
    @media (hover: hover) and (pointer: fine) {
      .card:hover { translate: 0 -4px; }
    }
    @media (pointer: coarse) {
      .button { min-height: 48px; }
    }
  lang: css
  file: styles.css
notes: |
  hover/pointer queries are better than width for deciding about hover effects: a large tablet is wide but has no hover.
```

::: ar
الـ media query تطبق القواعد فقط عند تحقق شرط مثل `(width >= 48rem)`. الصيغة الحديثة بالمقارنة، والقديمة `min-width`، وسنرى الاثنتين.
هناك أيضًا الاتجاه (orientation) ونوع المؤشر (hover/pointer) والتفضيلات والطباعة.
نختار الـ breakpoints حيث ينكسر المحتوى، ونكتبها بالـ rem وليس الـ px حتى تتحول الصفحة للتخطيط الأضيق عند تكبير الخط. معظم المواقع تحتاج اثنين أو ثلاثة فقط.
mobile first بـ `min-width` هو الافتراضي الموصى به، أما desktop first بـ `max-width` فيكثر فيه إلغاء القواعد.
:::

```slide
type: section
title: Creating Responsive Layouts with CSS Grid and Flexbox
subtitle: Layouts that adapt, with and without media queries
```

## Creating Responsive Layouts with CSS Grid and Flexbox

### Without media queries ("intrinsic" layouts)

| Pattern | Code | Result |
|---|---|---|
| Card grid | `grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr))` | As many columns as fit; one on small phones |
| Wrapping row | `display: flex; flex-wrap: wrap; gap: 1rem;` + `flex: 1 1 15rem` on items | Items sit side by side, and wrap when there's no room |
| Centred column | `width: min(100% - 2rem, 72rem); margin-inline: auto;` | Full width with a margin on phones, capped on big screens |
| Sidebar that drops | `display: flex; flex-wrap: wrap;` sidebar `flex: 1 1 15rem`, content `flex: 999 1 30rem` | Side by side when there's room, stacked otherwise |

`auto-fill` vs `auto-fit`: both create as many columns as fit. With few items, `auto-fill` keeps empty columns, while
`auto-fit` stretches the items to fill the row.

The `min(100%, 14rem)` inside `minmax()` prevents overflow on screens narrower than 14rem.

### With media queries: rearranging Grid areas

Named areas let one media query rearrange a whole page:

```css
.layout { grid-template-areas: "header" "content" "filters" "footer"; }

@media (width >= 48rem) {
  .layout {
    grid-template-columns: 14rem 1fr;
    grid-template-areas:
      "header  header"
      "filters content"
      "footer  footer";
  }
}
```

### Container queries

Media queries look at the **screen**. A card in a narrow sidebar and the same card in the wide main area see the same
screen, but need different layouts. **Container queries** look at the card's **container**:

```css
.slot { container-type: inline-size; }          /* this element can be queried */

@container (width >= 28rem) {                    /* when the container is at least 28rem wide */
  .product { display: grid; grid-template-columns: 40% 1fr; }
}
```

Container units (`cqi` = 1% of the container's width) size text relative to the container. Container queries work in
all current browsers and fit components perfectly, which is exactly how React apps are built.

### Fluid sizing

`clamp(min, preferred, max)` picks a value between limits:

```css
h1 { font-size: clamp(1.75rem, 1rem + 3vw, 3.5rem); }
.section { padding: clamp(1rem, 4vw, 3rem); }
```

Mix `rem` into the preferred value (`1rem + 3vw`, not just `5vw`) so text still grows when users zoom.

```slide
type: code
title: Responsive without media queries
lang: css
file: styles.css
steps:
  - caption: "A **centred page**: full width on phones, capped on big screens."
    code: |
      .page {
        width: min(100% - 2rem, 72rem);
        margin-inline: auto;
      }
  - caption: "A **card grid** that fits as many columns as there's room for."
    code: |
      .cards {
        display: grid;
        grid-template-columns:
          repeat(auto-fit, minmax(min(100%, 14rem), 1fr));
        gap: 1rem;
      }
  - caption: "**Fluid** headings and spacing with clamp()."
    code: |
      h1 { font-size: clamp(1.75rem, 1rem + 3vw, 3.5rem); }
      .section { padding: clamp(1rem, 4vw, 3rem); }
notes: |
  Open code/examples/03-fluid-sizing and drag the width: the heading grows smoothly with no breakpoint.
```

```slide
type: diagram
title: One media query rearranges the page
steps:
  - caption: "**Phones**: one column, in source order."
    nodes:
      - { id: h, label: "header", x: 3.2, y: 0.0, w: 4.0, h: 0.6, style: ink }
      - { id: c, label: "content", x: 3.2, y: 0.8, w: 4.0, h: 1.4, style: accent }
      - { id: f, label: "filters", x: 3.2, y: 2.4, w: 4.0, h: 0.6, style: mist }
      - { id: ft, label: "footer", x: 3.2, y: 3.2, w: 4.0, h: 0.6, style: ink }
    edges: []
  - caption: "**48rem and up**: filters move beside the content: same HTML, new areas."
    nodes:
      - { id: h, label: "header", x: 1.0, y: 0.0, w: 8.4, h: 0.6, style: ink }
      - { id: f, label: "filters", x: 1.0, y: 0.8, w: 2.2, h: 2.2, style: mist }
      - { id: c, label: "content", x: 3.4, y: 0.8, w: 6.0, h: 2.2, style: accent }
      - { id: ft, label: "footer", x: 1.0, y: 3.2, w: 8.4, h: 0.6, style: ink }
    edges: []
notes: |
  Morph animates the boxes between layouts: that's exactly what happens in the browser when you cross 48rem.
  Open code/examples/04-responsive-layouts.
```

```slide
type: code
title: Container queries
lang: css
file: styles.css
steps:
  - caption: "Make each slot a **container**."
    code: |
      .wide, .side, .slot {
        container-type: inline-size;
      }
  - caption: "The card's **default**: stacked."
    code: |
      .product { padding: 0.75rem; }
      .product .desc { display: none; }
  - caption: "When **its container** is 28rem+, image beside text."
    code: |
      @container (width >= 28rem) {
        .product {
          display: grid;
          grid-template-columns: 40% 1fr;
        }
        .product .desc { display: block; }
      }
notes: |
  Open code/examples/05-container-queries: the same card is stacked in the sidebar and side-by-side in the wide area,
  on the same screen.
```

```slide
type: compare
title: Media query or container query?
left:
  label: "@media"
  color: accent
  title: Asks the screen
  items:
    - "Page layout: columns, sidebars"
    - "Navigation style"
    - "User preferences"
right:
  label: "@container"
  color: teal
  title: Asks the parent
  items:
    - "Components: cards, widgets"
    - "Same card, different places"
    - "Fits React's component model"
notes: |
  Rule of thumb: page structure → media queries; reusable components → container queries.
```

::: ar
تخطيطات تتكيف بدون media queries: شبكة كروت بـ `auto-fit` و`minmax`، وصف Flexbox ينزل لسطر جديد بـ `flex-wrap`، وصفحة في المنتصف بـ `min(100% - 2rem, 72rem)`.
مع media queries: الـ named areas تجعل query واحدة تعيد ترتيب الصفحة كلها.
الـ container queries تسأل عن عرض الحاوية وليس الشاشة: نفس الكارت يكون مكدسًا في الشريط الجانبي وأفقيًا في المساحة العريضة على نفس الشاشة، وهذا مناسب جدًا لمكونات React.
`clamp()` يعطي قيمة بين حد أدنى وأقصى، ونخلط rem مع vw حتى يكبر النص مع التكبير.
القاعدة: هيكل الصفحة بالـ media queries، والمكونات بالـ container queries.
:::

```slide
type: section
title: CSS Frameworks (e.g., Bootstrap, Foundation)
subtitle: Ready-made grids and components
```

## CSS Frameworks (e.g., Bootstrap, Foundation)

A CSS framework is a ready-made stylesheet with a **grid system**, **components** (buttons, cards, navbars, modals,
forms) and **utility classes**. You build pages by adding its classes to your HTML.

### The main options today

| Framework | Style | Notes |
|---|---|---|
| **Bootstrap 5.3** | Components + utilities | The most widely used; huge documentation; no jQuery since v5; CSS variables and dark mode. The track has a full Bootstrap course |
| **Foundation 6** | Components + XY Grid | Popular in the 2010s, especially for email and enterprise; development has slowed a lot |
| **Tailwind CSS** | Utility-first: `class="flex gap-4 p-4 rounded-lg"` | Very popular with React; needs a build step; no ready-made components |
| Component libraries (MUI, Chakra, shadcn/ui) | React components with styles | Used directly in React apps |

### The same grid in each

```html
<!-- Bootstrap: 1 column, 2 from 576px (sm), 3 from 992px (lg) -->
<div class="row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-3">
  <div class="col"><div class="card h-100">…</div></div>
</div>

<!-- Foundation: 1 column, 2 from 640px (medium), 3 from 1024px (large) -->
<div class="grid-x grid-margin-x small-up-1 medium-up-2 large-up-3">
  <div class="cell"><div class="card">…</div></div>
</div>
```

Plain CSS does the same with `repeat(auto-fit, minmax(…))` in a few lines (`code/examples/06-frameworks/`).

### Pros and cons

| Pros | Cons |
|---|---|
| Fast to build, consistent, tested across browsers | Sites look alike unless customised |
| Accessible components (when used as documented) | Large CSS file if you don't remove unused parts |
| Good for teams, prototypes, admin panels | You still need to understand CSS to customise or debug |
| Documentation and community | Upgrading major versions can be painful |

Learning plain CSS first, as in this course, is what makes frameworks easy: every Bootstrap class is just CSS you
now understand (`d-flex` is `display: flex`, `mt-auto` is `margin-top: auto`).

```slide
type: code
title: One grid, three ways
lang: html
file: index.html
steps:
  - caption: "**Plain CSS**: the grid lives in the stylesheet."
    code: |
      <ul class="cards">
        <li class="card">…</li>
      </ul>
      <!-- .cards { grid-template-columns:
             repeat(auto-fit, minmax(min(100%, 15rem), 1fr)); } -->
  - caption: "**Bootstrap 5.3**: row-cols per breakpoint."
    code: |
      <div class="row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-3">
        <div class="col">
          <div class="card h-100">…</div>
        </div>
      </div>
  - caption: "**Foundation 6**: the XY Grid with block grids."
    code: |
      <div class="grid-x grid-margin-x small-up-1 medium-up-2 large-up-3">
        <div class="cell">
          <div class="card">…</div>
        </div>
      </div>
notes: |
  Open code/examples/06-frameworks/plain.html, bootstrap.html and foundation.html side by side in device mode.
  Compare the Network tab: 1 KB of CSS vs over 100 KB.
```

```slide
type: compare
title: Framework or plain CSS?
left:
  label: Framework
  color: accent
  title: Bootstrap, Foundation, Tailwind
  items:
    - "Fast start, consistent components"
    - "Admin panels, prototypes, teams"
    - "Bigger CSS; sites look alike"
right:
  label: Plain CSS
  color: teal
  title: Your own design system
  items:
    - "Unique design, small files"
    - "Full control"
    - "More work; you test everything"
notes: |
  ShopLite uses plain CSS in this course; the Bootstrap course rebuilds it with Bootstrap so students can compare.
```

::: ar
الـ CSS framework ملف جاهز فيه نظام grid ومكونات (أزرار وكروت وقوائم ونوافذ) وutility classes، ونبني الصفحات بإضافة الـ classes.
Bootstrap 5.3 الأكثر استخدامًا وله كورس كامل في المسار. Foundation 6 كان مشهورًا لكن تطويره تباطأ كثيرًا. Tailwind يعتمد على الـ utilities وهو شائع مع React.
المميزات: سرعة وتناسق ومكونات مختبرة. العيوب: المواقع تتشابه وحجم الـ CSS كبير، ولا بد من فهم الـ CSS للتعديل.
تعلم الـ CSS أولًا يجعل الـ frameworks سهلة: كل class في Bootstrap مجرد CSS يفهمه الطالب الآن. اعرض المثال بالطرق الثلاث.
:::

```slide
type: section
title: Designing for Different Devices and Viewports
subtitle: Phones, tablets, laptops, TVs, and paper
```

## Designing for Different Devices and Viewports

### Viewport units

| Unit | Means |
|---|---|
| `vw`, `vh` | 1% of the viewport width / height |
| `svh`, `lvh` | The **smallest** / **largest** viewport height (with or without the phone's address bar) |
| `dvh` | The **dynamic** height: changes as the address bar shows and hides |
| `vmin`, `vmax` | The smaller / larger of `vw` and `vh` |

On phones `100vh` is taller than the visible screen (it ignores the address bar). Use `min-height: 100dvh` for
full-screen sections, with `100vh` before it as a fallback.

### Safe areas

Phones with notches and rounded corners report **safe-area insets**. With `viewport-fit=cover` in the viewport tag,
`env(safe-area-inset-bottom)` keeps fixed bars clear of the iPhone home indicator.

### Input: touch, mouse, keyboard

- Detect capabilities, not devices: `@media (hover: hover)` for hover effects; `(pointer: coarse)` for bigger targets.
- Some laptops have touch screens and some tablets have keyboards. Design for all inputs at once: hover is an extra,
  never the only way.
- Touch targets at least 44 × 44 px with space between them.

### Screen density

High-density ("Retina") screens have 2 or 3 device pixels per CSS pixel. CSS sizes stay the same; images need higher
resolution versions (next section), and SVG icons stay sharp automatically.

### Print

`@media print` produces a paper version: hide navigation and decorations, use black on white, show link addresses with
`a[href]::after { content: " (" attr(href) ")"; }`, and avoid breaking inside cards (`break-inside: avoid`).

### Testing

- DevTools device mode (sizes, touch emulation, throttled network); Firefox's Responsive Design Mode.
- Real phones over Wi-Fi: Live Server shows a network address you can open on a phone.
- Remote debugging: Chrome on Android (`chrome://inspect`) and Safari on iPhone (Develop menu on a Mac).

```slide
type: code
title: Real devices need real fixes
lang: css
file: styles.css
steps:
  - caption: "**dvh**: full height without the address-bar jump."
    code: |
      .hero {
        min-height: 100vh;    /* fallback */
        min-height: 100dvh;   /* visible area on phones */
      }
  - caption: "**Safe areas**: keep clear of the home indicator."
    code: |
      .bottom-bar {
        position: fixed;
        bottom: 0;
        padding-bottom:
          calc(0.75rem + env(safe-area-inset-bottom));
      }
  - caption: "**Print**: hide decoration, show link addresses."
    code: |
      @media print {
        .hero, .bottom-bar { display: none; }
        a[href^="http"]::after {
          content: " (" attr(href) ")";
        }
      }
notes: |
  Open code/examples/07-devices. Emulate print media in DevTools → Rendering.
```

```slide
type: cards
title: Test like your users
cards:
  - title: Device mode
    text: "Drag widths; emulate touch and slow networks."
    icon: "▭"
  - title: Real phones
    text: "Open Live Server's network address on your phone."
    icon: "📱"
    color: teal
  - title: Remote debugging
    text: "chrome://inspect for Android, Safari for iPhone."
    icon: "⚙"
  - title: Zoom 200%
    text: "Desktop at 200% acts like a small screen."
    icon: "🔍"
    color: teal
notes: |
  Ask students to open the lab on their own phones today. It's always more convincing than device mode.
```

::: ar
وحدات الـ viewport: `vw` و`vh` نسبة من عرض وارتفاع الشاشة. على الموبايل `100vh` أطول من المساحة المرئية بسبب شريط العنوان، فنستخدم `100dvh`.
الـ safe areas تحمي الأشرطة الثابتة من نتوء الشاشة ومؤشر الـ home في الآيفون باستخدام `env(safe-area-inset-bottom)`.
نكتشف قدرات الإدخال وليس الأجهزة: hover للماوس وcoarse للأصابع، ونصمم لكل طرق الإدخال معًا.
`@media print` لنسخة ورقية. والاختبار بوضع الأجهزة في DevTools وعلى موبايلات حقيقية وبالـ remote debugging.
:::

```slide
type: section
title: Responsive Images and Media
subtitle: The right file for every screen
```

## Responsive Images and Media

Images are usually most of a page's weight. Responsive images send each device the smallest file that looks sharp.

### Flexible by default

```css
img, video { max-width: 100%; height: auto; }
```

Keep `width` and `height` attributes in the HTML so the browser reserves the right space (no layout jumps).

### Resolution switching: srcset + sizes

```html
<img src="keyboard-800.jpg"
     srcset="keyboard-400.jpg 400w, keyboard-800.jpg 800w, keyboard-1600.jpg 1600w"
     sizes="(width >= 48rem) 40rem, 100vw"
     alt="KX-80 mechanical keyboard" width="800" height="600" />
```

`srcset` lists the files and their real widths; `sizes` tells the browser how wide the image will be **displayed** at
each breakpoint. The browser does the maths with the screen density and picks a file. `sizes` must match your CSS
layout, so it changes when the layout changes.

### Art direction: picture + media

When phones need a **different crop** (a square banner instead of a wide one), use `<picture>`:

```html
<picture>
  <source media="(width >= 48rem)" srcset="banner-wide.jpg" width="1600" height="600" />
  <img src="banner-square.jpg" alt="ShopLite: desk upgrades, delivered" width="800" height="800" />
</picture>
```

### Formats

`<source type="image/avif">` and `type="image/webp"` serve smaller modern formats, with JPEG/PNG in the `<img>` as the
fallback. `loading="lazy"` delays images below the fold; never lazy-load the main image at the top of the page.

### Video, maps and other embeds

- `<video>` with `width`/`height` attributes and `height: auto` keeps its ratio.
- `<iframe>` (maps, YouTube) has no natural ratio: `width: 100%; aspect-ratio: 16 / 9; height: auto;`.
- Background images: `image-set("hero-1x.jpg" 1x, "hero-2x.jpg" 2x)`, or a media query.

```slide
type: code
title: srcset and sizes
lang: html
file: index.html
steps:
  - caption: "**srcset**: the files and their real widths."
    code: |
      <img src="keyboard-800.jpg"
           srcset="keyboard-400.jpg 400w,
                   keyboard-800.jpg 800w"
           alt="KX-80 keyboard" width="800" height="600" />
  - caption: "**sizes**: how wide it will be shown at each breakpoint."
    highlight: "4"
    code: |
      <img src="keyboard-800.jpg"
           srcset="keyboard-400.jpg 400w,
                   keyboard-800.jpg 800w"
           sizes="(width >= 48rem) 40rem, 100vw"
           alt="KX-80 keyboard" width="800" height="600" />
notes: |
  In DevTools Network, filter by Img and resize: different files are downloaded. Hover the img in Elements to see
  "currentSrc".
```

```slide
type: compare
title: srcset or picture?
left:
  label: srcset + sizes
  color: accent
  title: Same image, different sizes
  items:
    - "The browser chooses the file"
    - "Saves data on small screens"
    - "Product photos, articles"
right:
  label: picture + media
  color: teal
  title: Different image per layout
  items:
    - "You choose with media queries"
    - "Art direction: other crops"
    - "Also for format fallbacks (WebP, AVIF)"
notes: |
  Open code/examples/08-responsive-images and narrow the window: the banner switches from wide to square at 48rem.
```

```slide
type: code
title: Embeds that keep their shape
lang: css
file: styles.css
steps:
  - caption: "**Video**: width/height attributes plus height: auto."
    code: |
      video {
        width: 100%;
        height: auto;
      }
  - caption: "**Iframes** (maps, YouTube): give them a ratio."
    code: |
      iframe.map {
        width: 100%;
        aspect-ratio: 16 / 9;
        height: auto;
        border: 0;
      }
notes: |
  Before aspect-ratio existed, this needed the "padding-top: 56.25%" hack. You'll still see it in old code.
```

::: ar
الصور هي أغلب وزن الصفحة، والصور المتجاوبة ترسل لكل جهاز أصغر ملف يظهر بوضوح.
`srcset` يسرد الملفات وعرضها الحقيقي، و`sizes` يخبر المتصفح بعرض العرض عند كل breakpoint، والمتصفح يختار الملف. ويجب أن تطابق `sizes` تخطيط الـ CSS.
`<picture>` مع `media` للـ art direction أي قص مختلف للموبايل، ومع `type` للصيغ الحديثة WebP وAVIF.
الفيديو يحافظ على نسبته بـ `height: auto`، والـ iframe يحتاج `aspect-ratio`. ولا نستخدم lazy loading للصورة الرئيسية أعلى الصفحة.
:::

```slide
type: section
title: Accessibility Best Practices in Responsive Design
subtitle: Every size, every zoom level, every input
```

## Accessibility Best Practices in Responsive Design

### Reflow (WCAG 1.4.10)

Content must work at **320 CSS px wide** (the same as a 1280 px screen zoomed to 400%) **without scrolling in two
directions**. Exceptions: things that need two dimensions, like data tables, maps and diagrams, which may scroll inside
their own box.

```css
.table-wrap { overflow-x: auto; }        /* the table scrolls, not the page */
```

### Zoom and text size

- Text must resize to 200% without losing content. Use `rem`, breakpoints in `rem`, and `min-height` instead of fixed
  heights.
- Never block zoom in the viewport tag.
- Test with the browser's zoom **and** with a larger default font size.

### Orientation (WCAG 1.3.4)

Don't lock the page to portrait or landscape. Some users have a tablet mounted on a wheelchair in one orientation.

### Responsive navigation

- On small screens, menus often collapse behind a **Menu button**: a real `<button>` with `aria-expanded` and
  `aria-controls`, at least 44 px, labelled with text (or an accessible name), not just a "hamburger" icon.
- Hidden menu items must be **really** hidden (`display: none` or `hidden`), not just moved off screen, so keyboard
  users don't tab through invisible links.
- Without JavaScript the menu should stay visible (progressive enhancement).
- Escape closes the menu and returns focus to the button.

### Reading order

Grid areas, `order` and `flex-direction: row-reverse` can make the screen order differ from the HTML order **at some
breakpoints only**. Tab through the page at every breakpoint: the focus order must follow the visual order.

### Hiding content on mobile

Don't hide important content or features on small screens: phone users need them too. Reorganise instead (accordions,
tabs, a "more" menu).

```slide
type: cards
title: Responsive accessibility checklist
cards:
  - title: Reflow
    text: "320px wide, no sideways page scrolling."
    icon: "↔"
    color: teal
  - title: Zoom
    text: "200% text, 400% page: still usable."
    icon: "🔍"
  - title: Menu button
    text: "A real button with aria-expanded, 44px."
    icon: "☰"
  - title: Order
    text: "Focus order matches the screen at every size."
    icon: "1→"
    color: teal
notes: |
  Open code/examples/09-accessible-responsive at 320px and at 400% zoom.
```

```slide
type: code
title: A responsive menu button
lang: css
file: styles.css
steps:
  - caption: "The toggle is **hidden** on wide screens and without JavaScript."
    code: |
      .menu-toggle { display: none; }
  - caption: "Small screens: show it, and hide the closed menu **for everyone**."
    highlight: "3-8"
    code: |
      .menu-toggle { display: none; }

      @media (width < 40rem) {
        .js .menu-toggle { display: flex; }
        .js .menu-toggle[aria-expanded="false"] + #main-nav {
          display: none;
        }
      }
notes: |
  The .js class is added by the script, so without JavaScript the menu simply stays open. The CSS reads
  aria-expanded, so the visual state always matches what screen readers hear.
```

::: ar
الـ reflow: الصفحة يجب أن تعمل بعرض 320 بكسل (مثل شاشة 1280 بتكبير 400%) بدون تمرير في الاتجاهين، والجداول والخرائط فقط يمكن أن تتمرر داخل صندوقها.
النص يكبر إلى 200% بدون فقد محتوى: rem، وbreakpoints بالـ rem، و`min-height` بدل الارتفاع الثابت، ولا منع للتكبير، ولا قفل لاتجاه الشاشة.
القائمة على الموبايل: زر حقيقي عليه `aria-expanded` بنص واضح ومساحة 44 بكسل، والعناصر المخفية تكون مخفية فعلًا حتى لا يمر عليها الكيبورد، وبدون JavaScript تبقى القائمة ظاهرة.
اختبر ترتيب التركيز عند كل breakpoint، ولا تخفِ محتوى مهمًا على الموبايل.
:::

```slide
type: section
title: "Practical Lab: Implementing a Responsive Web Page Using CSS Grid and Media Queries"
subtitle: A ShopLite product page from 320px to 1600px
```

## Practical Lab: Implementing a Responsive Web Page Using CSS Grid and Media Queries

Students make a ShopLite product page responsive. The HTML is complete (header, breadcrumb, product photo with
`srcset`, details, buy form, specs table, related products, footer); they write the CSS mobile first.

- Starter: `code/tasks/lab-responsive-page/` (base styles only; seven TODOs in `styles.css`)
- Solution: `code/solutions/lab-responsive-page/`

### The three layouts

| Width | Layout |
|---|---|
| Base (phones) | One column: photo, details, specs, related products |
| 40rem+ | Photo and details side by side; specs full width below |
| 60rem+ | The whole page becomes `1fr 18rem`: the product on the left, related products in a sidebar |

### Techniques used

`grid-template-areas` changed in media queries; `min()` for the page width; `clamp()` for padding and the heading;
`flex-wrap` in the header and buy form; `auto-fit` + `minmax(min(100%, 10rem), 1fr)` for related products; `sizes`
on the main photo matching the layout.

```slide
type: diagram
title: The lab's three layouts
steps:
  - caption: "**Phones**: one column."
    nodes:
      - { id: g, label: "gallery", x: 3.7, y: 0.0, w: 3.0, h: 1.0, style: accent }
      - { id: d, label: "details", x: 3.7, y: 1.15, w: 3.0, h: 0.9, style: mist }
      - { id: s, label: "specs", x: 3.7, y: 2.2, w: 3.0, h: 0.7, style: mist }
      - { id: r, label: "related", x: 3.7, y: 3.05, w: 3.0, h: 0.8, style: teal }
    edges: []
  - caption: "**40rem**: gallery and details side by side."
    nodes:
      - { id: g, label: "gallery", x: 1.6, y: 0.0, w: 3.5, h: 1.6, style: accent }
      - { id: d, label: "details", x: 5.3, y: 0.0, w: 3.5, h: 1.6, style: mist }
      - { id: s, label: "specs", x: 1.6, y: 1.8, w: 7.2, h: 0.8, style: mist }
      - { id: r, label: "related", x: 1.6, y: 2.8, w: 7.2, h: 1.0, style: teal }
    edges: []
  - caption: "**60rem**: related products move to a sidebar."
    nodes:
      - { id: g, label: "gallery", x: 0.6, y: 0.0, w: 3.4, h: 2.2, style: accent }
      - { id: d, label: "details", x: 4.2, y: 0.0, w: 3.4, h: 2.2, style: mist }
      - { id: s, label: "specs", x: 0.6, y: 2.4, w: 7.0, h: 1.2, style: mist }
      - { id: r, label: "related", x: 7.9, y: 0.0, w: 2.0, h: 3.6, style: teal }
    edges: []
notes: |
  Show this before students start, so they know the target. Morph shows exactly what the media queries do.
```

```slide
type: lab
title: "Lab: responsive product page"
goal: One product page that works from 320px to 1600px.
tasks:
  - "Header and buy form: flex-wrap"
  - "Page width with min(), padding with clamp()"
  - "Product: grid areas, one column on phones"
  - "40rem: photo + details; 60rem: related sidebar"
  - "Related products: auto-fit + minmax(min(100%, 10rem), 1fr)"
starter: code/tasks/lab-responsive-page/
done:
  - "No sideways scrolling at 320px"
  - "Focus order matches the screen"
  - "Works at 200% zoom"
notes: |
  Common problems: forgetting the base one-column areas (so phones get a broken grid), breakpoints in px, and a
  table that pushes the page wider than the screen.
```

::: lab Practical lab: responsive product page
**What to check while walking around:**
- The base styles (no media query) produce a clean one-column phone layout before any breakpoint is written.
- Breakpoints use `min-width` / `width >=` in `rem`.
- `.product` uses `grid-template-areas`, and each area appears exactly once per layout.
- At 320 px there is no horizontal scrollbar (DevTools: `document.documentElement.scrollWidth`).
- The buy form's button and input are at least 44 px tall.

**Extension for fast students:** add a container query to the related-product cards (image beside text when the
sidebar is wide enough), a print stylesheet, or a collapsing menu button below 40rem.
:::

::: solution
```css
.page { width: min(100% - 2rem, 75rem); margin-inline: auto; padding-block: clamp(1rem, 3vw, 2.5rem); }
.product { display: grid; gap: clamp(1rem, 3vw, 2rem); grid-template-areas: "gallery" "details" "specs"; }
.gallery { grid-area: gallery; } .details { grid-area: details; } .specs { grid-area: specs; }
h1 { font-size: clamp(1.6rem, 1.1rem + 2vw, 2.5rem); }
.related-list { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 10rem), 1fr)); gap: 1rem; }

@media (width >= 40rem) {
  .product { grid-template-columns: 1fr 1fr; grid-template-areas: "gallery details" "specs specs"; }
}

@media (width >= 60rem) {
  .page { display: grid; grid-template-columns: 1fr 18rem; gap: 2rem;
          grid-template-areas: "crumbs crumbs" "product related"; }
  .breadcrumb { grid-area: crumbs; } .product { grid-area: product; } .related { grid-area: related; }
  .related-list { grid-template-columns: 1fr; }
}
```
Full file: `code/solutions/lab-responsive-page/styles.css`.
:::

::: ar
في اللاب يجعل الطلاب صفحة منتج من ShopLite متجاوبة. الـ HTML كامل، ويكتبون الـ CSS بطريقة mobile first.
ثلاثة تخطيطات: عمود واحد للموبايل، ثم الصورة والتفاصيل جنبًا إلى جنب عند 40rem، ثم المنتجات المقترحة في شريط جانبي عند 60rem.
أثناء المرور تأكد من: أن الأساس بدون media query يعطي تخطيطًا سليمًا للموبايل، والـ breakpoints بالـ rem، وعدم وجود تمرير أفقي عند 320، وأن الأزرار 44 بكسل.
للطلاب السريعين: container query للكروت المقترحة، أو ستايل للطباعة، أو زر قائمة.
:::

## Assignment

Students make their homework-two page fully responsive from 320 px to 1600 px. Full brief and grading:
`code/assignments/homework-three/README.md`.

1. Mobile-first media queries in `rem`, at least two breakpoints chosen by the content.
2. Page layout changed with `grid-template-areas`; product grid with `auto-fit`.
3. `clamp()` for headings and padding, `min()` for the page width.
4. One container query on the product card.
5. `srcset` + `sizes` for product photos; `<picture>` art direction for the hero.
6. A Menu button (`aria-expanded`) on small screens that degrades without JavaScript.
7. No sideways scrolling at 320 px; works at 200% zoom; 44 px touch targets; matching focus order.
8. A print stylesheet.

```slide
type: lab
label: Homework three
title: "Homework three: make it responsive"
goal: Your homework-two page, from 320px to 1600px.
tasks:
  - "Mobile first, rem breakpoints where content breaks"
  - "Grid areas per breakpoint; auto-fit product grid"
  - "clamp() and min(); one container query"
  - "srcset/sizes and picture art direction"
  - "Accessible menu button; print styles"
starter: code/assignments/homework-three/
done:
  - "320px: no sideways scroll"
  - "200% zoom and keyboard tested"
notes: |
  Grading table in the README. Students present one breakpoint decision next session: "it broke here because…".
```

::: mistakes
- Forgetting the viewport meta tag, or adding `user-scalable=no`.
- Fixed `width` in px on containers instead of `max-width`.
- Breakpoints named after devices (`iPhone`, `iPad`) and written in px.
- Desktop-first CSS that keeps undoing itself in `max-width` queries.
- `minmax(250px, 1fr)` without `min(100%, …)`, which overflows on very narrow screens.
- `sizes` that doesn't match the layout, so the browser downloads images that are too big.
- A collapsed menu hidden with `left: -9999px`, so keyboard users tab through invisible links.
- Changing the visual order at one breakpoint and never testing the focus order there.
:::

```slide
type: quiz
question: "Which media query fits a mobile-first stylesheet?"
options:
  - "@media (max-width: 768px)"
  - "@media (width >= 48rem)"
  - "@media screen and (device-width: 375px)"
  - "@media (orientation: portrait)"
answer: 1
explain: "Mobile first writes the base for small screens and adds rules as the screen grows: min-width, in rem."
```

```slide
type: quiz
question: "The same card should be stacked in the sidebar but horizontal in the main area. What's the best tool?"
options:
  - "A media query"
  - "Two different card components"
  - "A container query"
  - "JavaScript that measures the screen"
answer: 2
explain: "Both places share the same screen width. A container query reacts to each card's own container."
```

```slide
type: quiz
question: "What does WCAG's reflow rule require?"
options:
  - "Pages must work at 320 CSS px without scrolling in two directions"
  - "Pages must fit a 1024px screen"
  - "All images must use srcset"
  - "Text must never wrap"
answer: 0
explain: "320 CSS px equals a 1280px screen at 400% zoom. Only things like data tables and maps may scroll in two directions."
```

```slide
type: recap
items:
  - "Fluid grids, flexible media, media queries; viewport meta always"
  - "Mobile first: min-width queries in rem, where content breaks"
  - "auto-fit, flex-wrap, clamp(), min() adapt without queries"
  - "Grid areas rearrange pages; container queries adapt components"
  - "Frameworks are CSS you now understand; choose deliberately"
  - "dvh, safe areas, srcset/sizes, picture; reflow at 320px"
notes: |
  Next session: animations, custom properties, advanced Grid, filters, Sass and performance.
```

::: discussion
1. Why do breakpoints written in `rem` serve users better than breakpoints in `px`?
2. When would you choose Bootstrap for a project, and when plain CSS?
3. A client asks to hide the product reviews on mobile "to keep it clean". What do you suggest instead?
4. How do container queries change the way you design reusable React components?
:::

::: quiz
1. What are the three original ingredients of responsive design?
2. What does the viewport meta tag do, and what must you never add to it?
3. What's the difference between `auto-fill` and `auto-fit`?
4. Why use `min(100%, 14rem)` inside `minmax()`?
5. Write a `clamp()` for a heading between 1.75rem and 3.5rem.
6. What's the problem with `100vh` on phones, and what fixes it?
7. When do you use `<picture>` instead of `srcset` on an `<img>`?
8. Name three accessibility checks for a responsive page.
:::

::: answers
1. Fluid grids, flexible media and media queries.
2. It makes phones lay the page out at their real width (`width=device-width, initial-scale=1`). Never add `user-scalable=no` or `maximum-scale=1`, which block zooming.
3. Both create as many columns as fit; with few items `auto-fill` keeps empty tracks, while `auto-fit` collapses them so the items stretch.
4. On screens narrower than 14rem, the minimum becomes 100% of the container, so the grid can't overflow.
5. `font-size: clamp(1.75rem, 1rem + 3vw, 3.5rem);`
6. `100vh` ignores the phone's address bar, so it's taller than the visible area. `100dvh` (or `svh`) uses the visible height.
7. For art direction (a different crop or image at some breakpoints) or for format fallbacks; `srcset` alone is for the same image at different sizes.
8. Reflow at 320 px without sideways scrolling; usable at 200% zoom; a real menu button with `aria-expanded`; 44 px touch targets; focus order matching the visual order at every breakpoint.
:::
