---
track: React Track
course: CSS Essentials
courseShort: CSS
courseNo: "03"
session: 4
title: Advanced CSS Techniques
subtitle: Animations, custom properties, advanced layout, effects, Sass and performance
glyph: "@"
version: "1.0"
objectives:
  - Build advanced transitions (staggered, entry with `@starting-style`, dialogs) and keyframe animations with every `animation-*` property
  - Use custom properties as design tokens for themes, component variants and JavaScript integration
  - Lay out content with multi-column layout and advanced Grid (`subgrid`, named lines, dense packing, overlap)
  - Apply filters, backdrop filters, blend modes and masks
  - Write maintainable styles with Sass (and read Less): variables, nesting, modules, mixins, functions, loops
  - Measure and improve CSS performance, and respect reduced motion everywhere
prerequisites:
  - "Sessions 1–3: the cascade, layout, the box model, transitions, transforms and responsive design"
  - "Node.js installed (for the Sass and Less examples)"
materials:
  - "`slides.pptx`: presentation deck"
  - "`code/examples/`: advanced transitions, keyframes, custom properties, multi-column, advanced Grid, filters and blend modes, Sass, Less, performance"
  - "`code/tasks/lab-effects/` and `code/solutions/`: the practical lab"
  - "`code/assignments/homework-four/`: a Sass design system"
outline:
  - CSS Transitions and Animations
  - Creating Custom Animations with Keyframes
  - Using CSS Variables (Custom Properties)
  - Advanced Layout Techniques (Multi-column Layout, CSS Grid)
  - CSS Filters and Blend Modes
  - Working with CSS Preprocessors (e.g., SASS, LESS)
  - CSS Performance Optimization Techniques
  - "Practical Lab: Implementing Advanced CSS Effects and Animations"
flow:
  - "Review: homework three"
  - Advanced transitions
  - Keyframe animations
  - Custom properties
  - Multi-column and advanced Grid
  - Filters and blend modes
  - Sass and Less
  - Performance
  - "Practical lab: Desk Week promo page"
  - Quiz, homework four, course project
titleNotes: |
  Show the lab solution: the entrance animation, the staggered cards, the theme toggle and the frosted header. Then
  emulate reduced motion in DevTools and reload: everything is still there, just still. That's the standard for today.
agendaNotes: |
  This session is the most "fun" and the easiest to overdo. Keep coming back to two questions: does this help the user,
  and does it still work with reduced motion, at 200% zoom and on a slow phone?
---

# Advanced CSS Techniques

Students now know how to lay out and style a responsive, accessible page. This session adds the techniques that
make interfaces feel polished and code stay maintainable: motion, design tokens, advanced layout, visual effects, Sass
(which most React projects still use in some form), and performance.

::: ar
اعرض حل اللاب: الحركة عند التحميل، والكروت المتتابعة، وتبديل الوضع الداكن، والهيدر الزجاجي. ثم فعّل تقليل الحركة في DevTools وأعد التحميل: كل شيء موجود لكنه ثابت. هذا هو المعيار اليوم.
هذه السيشن الأمتع والأسهل في المبالغة، فارجع دائمًا لسؤالين: هل هذا يساعد المستخدم؟ وهل يعمل مع تقليل الحركة والتكبير والموبايل البطيء؟
:::

```slide
type: section
title: CSS Transitions and Animations
subtitle: "Beyond hover: staggering, entry and exit"
```

## CSS Transitions and Animations

Session 2 covered the basics: a transition animates a property between two states. CSS has two motion tools:

| | Transition | Animation (`@keyframes`) |
|---|---|---|
| Starts when | A property **changes** (hover, a class, a state) | It's applied (on load, a class), or as a scroll position |
| Steps | From → to | Any number of keyframes |
| Repeats | No | `animation-iteration-count`, even `infinite` |
| Best for | Feedback on interaction: hover, focus, open/close | Loaders, attention, entrances, complex sequences |

### Staggered transitions

Give each item its index as a custom property, then calculate the delay:

```html
<li style="--i: 0">…</li> <li style="--i: 1">…</li> <li style="--i: 2">…</li>
```

```css
li { transition: opacity 0.4s, translate 0.4s; transition-delay: calc(var(--i) * 80ms); }
```

In React, the index comes from `map()`: `style={{ "--i": index }}`.

### Entry transitions: @starting-style

A transition needs a "before" value. An element that has just been added to the page (or changed from
`display: none`) has none, so it used to appear instantly. `@starting-style` defines where it starts from:

```css
.note { transition: opacity 0.4s, translate 0.4s; }
@starting-style {
  .note { opacity: 0; translate: 0 -0.75rem; }
}
```

### Animating display, dialogs and popovers

`display` and `overlay` (the top layer used by `<dialog>` and popovers) can't be in between two values, but they can be
transitioned as **discrete** properties: they switch at the right moment, so exit animations can finish before the
element disappears.

```css
.dialog {
  transition: opacity 0.25s, scale 0.25s, display 0.25s allow-discrete, overlay 0.25s allow-discrete;
}
```

These are newer features: in older browsers the dialog simply opens and closes instantly, which is a fine fallback.

### Good motion

- **Purposeful**: show where something came from, confirm an action, draw attention once. Not decoration for its own sake.
- **Quick**: 150–300 ms for UI feedback; entrances up to about 600 ms.
- **Interruptible**: transitions reverse naturally when the state changes back.
- **Optional**: `prefers-reduced-motion` removes movement. WCAG 2.2.2 also requires a way to pause anything that moves for
  more than 5 seconds.

```slide
type: compare
title: Transition or animation?
left:
  label: transition
  color: accent
  title: Between two states
  items:
    - "Triggered by a change"
    - "Hover, focus, open/close"
    - "Reverses by itself"
right:
  label: "@keyframes"
  color: teal
  title: A scripted sequence
  items:
    - "Runs when applied, or by scroll"
    - "Any number of steps, can loop"
    - "Loaders, entrances, attention"
notes: |
  Rule of thumb: if the user did something, a transition. If the page does something on its own, an animation.
```

```slide
type: code
title: Staggered and entry transitions
lang: css
file: styles.css
steps:
  - caption: "**Stagger**: each item's delay comes from its --i."
    code: |
      .stagger li {
        transition: opacity 0.4s, translate 0.4s;
        transition-delay: calc(var(--i) * 80ms);
      }
      .stagger.is-hidden li {
        opacity: 0;
        translate: 0 1rem;
      }
  - caption: "**@starting-style**: where a new element animates from."
    code: |
      .note {
        transition: opacity 0.4s ease, translate 0.4s ease;
      }

      @starting-style {
        .note { opacity: 0; translate: 0 -0.75rem; }
      }
  - caption: "**Discrete** properties let a dialog animate out before it disappears."
    code: |
      .dialog {
        opacity: 0;
        transition: opacity 0.25s, scale 0.25s,
          display 0.25s allow-discrete,
          overlay 0.25s allow-discrete;
      }
      .dialog[open] { opacity: 1; }
      @starting-style { .dialog[open] { opacity: 0; } }
notes: |
  Open code/examples/01-transitions-advanced in a current Chrome or Edge. Then mention that older browsers just skip the
  animation: progressive enhancement again.
```

::: ar
للحركة أداتان: الـ transition بين حالتين عند تغير خاصية (hover وfocus والفتح والإغلاق)، والـ animation بالـ keyframes تعمل عند تطبيقها أو مع التمرير، ويمكن أن تتكرر.
الـ stagger: نعطي كل عنصر رقمه كـ custom property ونحسب التأخير `calc(var(--i) * 80ms)`. وفي React الرقم يأتي من map.
`@starting-style` يحدد من أين يبدأ العنصر الجديد حركته. و`allow-discrete` يسمح بتحريك display والنوافذ لتنتهي حركة الخروج قبل الاختفاء. المتصفحات القديمة تفتح وتغلق فورًا وهذا مقبول.
الحركة الجيدة: لها هدف، وسريعة، ويمكن مقاطعتها، وتتوقف مع تقليل الحركة، وأي شيء يتحرك أكثر من 5 ثوانٍ يحتاج زر إيقاف.
:::

```slide
type: section
title: Creating Custom Animations with Keyframes
subtitle: "@keyframes and the animation properties"
```

## Creating Custom Animations with Keyframes

`@keyframes` defines the steps; the `animation` properties apply it to an element.

```css
@keyframes pulse {
  from { scale: 1; opacity: 1; }      /* = 0% */
  to   { scale: 1.6; opacity: 0.3; }  /* = 100% */
}

@keyframes wiggle {
  0%, 100% { rotate: 0deg; }
  25% { rotate: -8deg; }
  75% { rotate: 8deg; }
}
```

If `from` (or `to`) is missing, the element's current style is used: `@keyframes fade-up { from { opacity: 0; translate:
0 1.5rem; } }` animates to wherever the element normally is.

### The animation properties

| Property | Values | Notes |
|---|---|---|
| `animation-name` | `pulse` | The `@keyframes` name |
| `animation-duration` | `0.9s` | Required (default 0 = no animation) |
| `animation-timing-function` | `ease`, `linear`, `steps(8)`, `cubic-bezier()` | Can also be set per keyframe |
| `animation-delay` | `0.2s`, negative values start part-way | Staggering |
| `animation-iteration-count` | `1`, `3`, `infinite` | |
| `animation-direction` | `normal`, `reverse`, `alternate`, `alternate-reverse` | `alternate` goes there and back |
| `animation-fill-mode` | `none`, `forwards`, `backwards`, `both` | `forwards` keeps the last frame; `backwards` applies the first frame during the delay |
| `animation-play-state` | `running`, `paused` | Pause on hover |
| `animation` | `pulse 0.9s ease-in-out infinite alternate` | The shorthand |

Several animations can run at once, separated by commas.

### Everyday animations

- **Spinner**: `rotate` from 0 to `1turn`, `linear infinite`. Give it a text alternative (`role="status"` and visually
  hidden "Loading").
- **Skeleton loader**: a wide gradient whose `background-position` moves: shows the layout before the content arrives.
- **Entrance**: `fade-up` with `both` so the element is hidden during its delay.
- **Attention**: a short pulse or wiggle, a few times only, never forever.

### Scroll-driven animations

`animation-timeline` links an animation's progress to scrolling instead of time:

- `animation-timeline: scroll()`: progress = how far the page has scrolled (reading-progress bars).
- `animation-timeline: view()`: progress = how far the element has entered the screen (reveal on scroll). `animation-range`
  chooses which part of that.

They're newer: wrap them in `@supports (animation-timeline: view())` so other browsers simply show the content.

### Reduced motion

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

Short durations instead of `animation: none` keep `forwards` end states and `animationend` events working. Make sure
nothing stays at `opacity: 0`, and replace essential motion (a spinner) with a still alternative.

```slide
type: code
title: Keyframes and the animation properties
lang: css
file: styles.css
steps:
  - caption: "**@keyframes**: named steps."
    code: |
      @keyframes pulse {
        from { scale: 1; opacity: 1; }
        to { scale: 1.6; opacity: 0.3; }
      }
  - caption: "Apply it: **name, duration, timing, count, direction**."
    highlight: "6-12"
    code: |
      @keyframes pulse {
        from { scale: 1; opacity: 1; }
        to { scale: 1.6; opacity: 0.3; }
      }

      .dot {
        animation-name: pulse;
        animation-duration: 0.9s;
        animation-timing-function: ease-in-out;
        animation-iteration-count: infinite;
        animation-direction: alternate;
      }
  - caption: "The **shorthand**, and **fill-mode** for entrances."
    code: |
      .dot {
        animation: pulse 0.9s ease-in-out infinite alternate;
      }

      .fade-up {
        animation: fade-up 0.6s ease-out 0.1s both;
      }
notes: |
  Open code/examples/02-keyframes. Change fill-mode on the progress bar from forwards to none to see the bar snap back.
```

```slide
type: code
title: A skeleton loader
lang: css
file: styles.css
steps:
  - caption: "A **gradient twice as wide** as the box."
    code: |
      .skeleton {
        background: linear-gradient(90deg,
          #eceef5 0%, #f8f9fc 50%, #eceef5 100%);
        background-size: 200% 100%;
      }
  - caption: "**Move it** forever: the shimmer."
    highlight: "1-3,9"
    code: |
      @keyframes shimmer {
        to { background-position: -200% 0; }
      }

      .skeleton {
        background: linear-gradient(90deg,
          #eceef5 0%, #f8f9fc 50%, #eceef5 100%);
        background-size: 200% 100%;
        animation: shimmer 1.4s linear infinite;
      }
notes: |
  Skeletons are common in React apps while data loads (RTK Query in the React course). Hide them from screen readers
  with aria-hidden and announce "Loading" once instead.
```

```slide
type: code
title: Scroll-driven animations
lang: css
file: styles.css
steps:
  - caption: "**view()**: fade in as each element enters the screen."
    code: |
      @supports (animation-timeline: view()) {
        .reveal {
          animation: fade-up linear both;
          animation-timeline: view();
          animation-range: entry 0% entry 80%;
        }
      }
  - caption: "**scroll()**: a reading-progress bar."
    code: |
      @keyframes grow { to { scale: 1 1; } }

      .progress-bar {
        transform-origin: left;
        scale: 0 1;
        animation: grow linear both;
        animation-timeline: scroll();
      }
notes: |
  No JavaScript, and smoother than scroll listeners because the browser runs it off the main thread.
```

```slide
type: bullets
title: Motion that respects everyone
items:
  - "**prefers-reduced-motion**: remove movement"
  - "Use **tiny durations**, so end states still apply"
  - "Nothing may stay at **opacity: 0**"
  - "Pause anything that moves over **5 seconds**"
  - "Spinners need a **text alternative**"
visual:
  code: |
    @media (prefers-reduced-motion: reduce) {
      * {
        animation-duration: 0.01ms !important;
        transition-duration: 0.01ms !important;
      }
    }
  lang: css
  file: styles.css
notes: |
  Emulate reduced motion in DevTools → Rendering on the keyframes example: the ticker becomes static wrapped text.
```

::: ar
`@keyframes` تحدد خطوات الحركة بالنسب أو from وto، وخصائص animation تطبقها: الاسم والمدة ومنحنى السرعة والتأخير وعدد التكرار والاتجاه (`alternate` ذهابًا وإيابًا) والـ fill-mode (`forwards` يحتفظ بآخر خطوة و`both` يطبق الأولى أثناء التأخير) وحالة التشغيل للإيقاف عند hover.
أمثلة يومية: الـ spinner مع نص بديل، والـ skeleton loader بتدرج متحرك، وحركة الدخول، وجذب الانتباه لمرات قليلة فقط.
الـ scroll-driven animations تربط الحركة بالتمرير: `scroll()` لشريط التقدم و`view()` لظهور العناصر، ونضعها داخل `@supports`.
مع تقليل الحركة نستخدم مددًا قصيرة جدًا بدل إلغاء الحركة، ونتأكد ألا يبقى شيء مخفيًا.
:::

```slide
type: section
title: Using CSS Variables (Custom Properties)
subtitle: Design tokens, themes and components
```

## Using CSS Variables (Custom Properties)

A custom property is a value you name and reuse. It starts with two dashes and is read with `var()`:

```css
:root { --color-accent: #ff6b3d; }
.btn { background: var(--color-accent); }
```

### How they behave

- They **cascade and inherit** like normal properties: set one on `:root` for the whole page, or on a component to
  change it only there.
- `var(--name, fallback)` uses the fallback if the variable isn't set.
- They can hold any value: colours, lengths, lists of shadows, whole `font` values. `calc()` combines them:
  `calc(var(--space) * 2)`.
- They're **live**: change one (with a class, a media query or JavaScript) and everything using it updates.

### Design tokens

Store every design decision once: colours, spacing scale, radii, shadows, font stacks, z-index layers. Name tokens by
role (`--color-text`, `--color-surface`) rather than by value (`--grey-100`), so a theme can change the value without
the name lying.

### Themes

```css
:root { --color-paper: #fff; --color-text: #14162b; }
:root[data-theme="dark"] { --color-paper: #14162b; --color-text: #e8e9f2; }
@media (prefers-color-scheme: dark) {
  :root[data-theme="system"] { --color-paper: #14162b; --color-text: #e8e9f2; }
}
```

Every rule uses the tokens, so switching the theme is one attribute. Add `color-scheme` so form controls and scrollbars
follow. Check contrast in **both** themes.

### Component variables

A component can define its own variables with defaults, and variants just override them:

```css
.btn { --btn-bg: var(--color-accent); background: var(--btn-bg); }
.btn--success { --btn-bg: var(--color-success); }
```

### @property: typed variables

Normal custom properties can't be animated (the browser doesn't know their type). `@property` registers a type, so
`--angle` can animate smoothly, for example inside a `conic-gradient()`:

```css
@property --angle { syntax: "<angle>"; inherits: false; initial-value: 0deg; }
```

### From JavaScript

```js
element.style.setProperty("--radius", "20px");
getComputedStyle(document.documentElement).getPropertyValue("--color-accent");
```

React apps pass values the same way: `style={{ "--progress": `${percent}%` }}`.

### Custom properties vs Sass variables

| Custom properties | Sass variables |
|---|---|
| Exist in the browser; change at run time | Exist only while compiling; become fixed values |
| Cascade, inherit, respond to media queries and themes | Global or scoped to a block in the source file |
| Readable and writable from JavaScript | Not visible in the browser |

They work together: Sass builds the token list, and outputs it as custom properties (Sass section).

```slide
type: code
title: Tokens and a dark theme
lang: css
file: styles.css
steps:
  - caption: "**Tokens** named by role, on :root."
    code: |
      :root {
        --color-paper: #fff;
        --color-text: #14162b;
        --color-accent: #ff6b3d;
        --radius: 10px;
      }
  - caption: "Rules use **only tokens**."
    highlight: "8-11"
    code: |
      :root {
        --color-paper: #fff;
        --color-text: #14162b;
        --color-accent: #ff6b3d;
        --radius: 10px;
      }

      body {
        background: var(--color-paper);
        color: var(--color-text);
      }
  - caption: "A **theme** overrides the tokens; nothing else changes."
    highlight: "13-17"
    code: |
      :root {
        --color-paper: #fff;
        --color-text: #14162b;
        --color-accent: #ff6b3d;
        --radius: 10px;
      }

      body {
        background: var(--color-paper);
        color: var(--color-text);
      }

      :root[data-theme="dark"] {
        --color-paper: #14162b;
        --color-text: #e8e9f2;
        color-scheme: dark;
      }
notes: |
  Open code/examples/03-custom-properties and switch the theme. Then inspect :root in DevTools: the Styles pane shows the
  tokens, and hovering a var() shows its current value.
```

```slide
type: code
title: Components with their own variables
lang: css
file: styles.css
steps:
  - caption: "A **local variable** with a default."
    code: |
      .btn {
        --btn-bg: var(--color-accent);
        background: var(--btn-bg);
      }
  - caption: "**Variants** only override the variable."
    highlight: "6-7"
    code: |
      .btn {
        --btn-bg: var(--color-accent);
        background: var(--btn-bg);
      }

      .btn--success { --btn-bg: var(--color-success); }
      .btn--danger { --btn-bg: var(--color-danger); }
  - caption: "**Scope**: inside .promo, the accent itself is different."
    code: |
      .promo {
        --color-accent: #1fae9e;
      }
      /* every .btn inside .promo is now teal */
notes: |
  This is the pattern design systems (and Bootstrap 5.3's --bs-* variables) use.
```

```slide
type: compare
title: Custom properties or Sass variables?
left:
  label: "--custom"
  color: accent
  title: In the browser
  items:
    - "Change at run time: themes, JS"
    - "Cascade and inherit"
    - "Respond to media queries"
right:
  label: "$sass"
  color: teal
  title: At compile time
  items:
    - "Become fixed values in the CSS"
    - "Maps and loops to generate code"
    - "Invisible to the browser and JS"
notes: |
  The best setup uses both: Sass maps generate the custom properties.
```

::: ar
الـ custom property قيمة مسماة تبدأ بشرطتين ونقرأها بـ `var()`. تتوارث وتنتقل مثل الخصائص العادية، و`var(--x, fallback)` تعطي قيمة بديلة، وهي حية: تغييرها يحدث كل ما يستخدمها فورًا.
الـ design tokens: نخزن كل قرار تصميمي مرة واحدة ونسميه حسب الدور (`--color-text`) وليس حسب القيمة.
الثيمات: نغير قيم الـ tokens على `[data-theme="dark"]` وكل القواعد تتبعها، ونختبر التباين في الوضعين.
المكونات تعرف متغيراتها الخاصة والـ variants تغير المتغير فقط. و`@property` يعطي المتغير نوعًا ليمكن تحريكه. ويمكن الكتابة من JavaScript بـ `setProperty`.
الفرق: الـ custom properties في المتصفح وتتغير وقت التشغيل، ومتغيرات Sass وقت الترجمة فقط، ونستخدمهما معًا.
:::

```slide
type: section
title: Advanced Layout Techniques (Multi-column Layout, CSS Grid)
subtitle: Newspaper columns, subgrid and editorial layouts
```

## Advanced Layout Techniques (Multi-column Layout, CSS Grid)

### Multi-column layout

Multi-column layout flows content **from one column into the next**, like a newspaper. It's different from Grid:
items aren't placed in cells; text and boxes simply continue in the next column.

| Property | Example | Does |
|---|---|---|
| `column-width` | `16rem` | The ideal minimum column width; the count follows the space |
| `column-count` | `3` | A maximum number of columns |
| `columns` | `3 14rem` | Shorthand for both |
| `column-gap` | `2rem` | Space between columns |
| `column-rule` | `1px solid #dcdfea` | A line between columns (like a border) |
| `column-span` | `all` | An element that crosses all columns (a heading) |
| `break-inside` | `avoid` | Don't split a card or figure between columns |

Uses: long text on wide screens (but keep columns short, or readers scroll up and down), lists of links, FAQ cards in a
masonry-like arrangement (each card keeps its height). Reading order goes **down** each column, then across.

### Advanced Grid

**subgrid**: a grid item can use its parent's tracks for its own children. Cards in a row can then align their titles,
texts and prices, even when one description is longer:

```css
.card { display: grid; grid-row: span 4; grid-template-rows: subgrid; }
```

**Named lines**: name lines in the template, then place items by name:

```css
.page { grid-template-columns: [full-start] minmax(1rem, 1fr) [content-start] min(100% - 2rem, 40rem) [content-end] minmax(1rem, 1fr) [full-end]; }
.page > * { grid-column: content; }
.page > .full-bleed { grid-column: full; }
```

This "full-bleed" pattern keeps text in a centred column while bands and images reach the window edges.

**Overlap without positioning**: put several items in the same cell (`grid-area: 1 / 1`) to layer text over an image.

**Dense packing**: `grid-auto-flow: dense` lets later small items fill holes left by big spanning ones (magazine and
gallery layouts). It changes the visual order, so use it only where order doesn't matter.

**Implicit tracks**: `grid-auto-rows: minmax(7rem, auto)` sizes rows created automatically.

**Masonry**: true masonry layouts (items packed in columns of different heights) are being added to CSS Grid. Until then,
multi-column layout is the simple alternative.

```slide
type: code
title: Multi-column layout
lang: css
file: styles.css
steps:
  - caption: "**Columns** at least 16rem wide; the count follows the space."
    code: |
      .article {
        columns: 16rem;
        column-gap: 2.5rem;
        column-rule: 1px solid #dcdfea;
      }
  - caption: "A heading **across** all columns."
    code: |
      .article h2 {
        column-span: all;
      }
  - caption: "Cards that **don't split** between columns."
    code: |
      .faq { columns: 3 14rem; }
      .faq .qa { break-inside: avoid; }
notes: |
  Open code/examples/04-multi-column and resize: columns appear and disappear without media queries.
```

```slide
type: code
title: subgrid aligns cards
lang: css
file: styles.css
steps:
  - caption: "The parent: a normal grid of cards."
    code: |
      .cards {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));
        gap: 1rem;
      }
  - caption: "Each card **spans 4 rows** and uses the parent's rows: prices line up."
    code: |
      .card {
        display: grid;
        grid-row: span 4;
        grid-template-rows: subgrid;
      }
notes: |
  Section 1 of code/examples/05-advanced-grid: one card has a long description, yet every price is on the same line.
  Turn on the grid overlay in DevTools to see the shared rows.
```

```slide
type: code
title: Full-bleed with named lines
lang: css
file: styles.css
steps:
  - caption: "**Name the lines**: full and content."
    code: |
      .page {
        display: grid;
        grid-template-columns:
          [full-start] minmax(1rem, 1fr)
          [content-start] min(100% - 2rem, 40rem)
          [content-end] minmax(1rem, 1fr) [full-end];
      }
  - caption: "Place items **by name**: text centred, bands edge to edge."
    code: |
      .page > * { grid-column: content; }
      .page > .full-bleed { grid-column: full; }
notes: |
  A blog post or product story page uses exactly this: readable text with full-width photos between paragraphs.
```

```slide
type: compare
title: Multi-column or Grid?
left:
  label: columns
  color: accent
  title: Content flows
  items:
    - "Text continues in the next column"
    - "Order goes down, then across"
    - "Masonry-like cards, link lists"
right:
  label: grid
  color: teal
  title: Items are placed
  items:
    - "Rows and columns you control"
    - "Order goes across, then down"
    - "Page layouts, aligned cards"
notes: |
  Remind students that multi-column reading order is vertical: fine for FAQ cards, confusing for product grids.
```

::: ar
الـ multi-column يجعل المحتوى يتدفق من عمود للتالي مثل الجريدة، وهو مختلف عن Grid. الخصائص: `column-width` و`column-count` و`columns` و`column-gap` و`column-rule` و`column-span: all` و`break-inside: avoid`. ترتيب القراءة من أعلى لأسفل ثم للعمود التالي.
الـ Grid المتقدم: `subgrid` يجعل الكروت تستخدم صفوف الأب فتتحاذى العناوين والأسعار. والـ named lines لعمل نمط full-bleed: نص في عمود متوسط وصور بعرض الشاشة.
وضع عنصرين في نفس الخلية يجعلهما فوق بعض بدون positioning، و`grid-auto-flow: dense` يملأ الفراغات لكنه يغير الترتيب المرئي.
:::

```slide
type: section
title: CSS Filters and Blend Modes
subtitle: Photo effects, frosted glass and blending
```

## CSS Filters and Blend Modes

### filter

Graphic effects applied to an element and everything inside it, combined in a list:

| Function | Example |
|---|---|
| `blur()` | `blur(4px)` |
| `brightness()`, `contrast()`, `saturate()` | `brightness(1.2)`, `contrast(1.4)` |
| `grayscale()`, `sepia()`, `invert()` | `grayscale(1)` |
| `hue-rotate()` | `hue-rotate(120deg)` |
| `opacity()` | `opacity(0.6)` |
| `drop-shadow()` | `drop-shadow(0 8px 6px rgb(0 0 0 / 40%))`: follows the shape of transparent PNGs and SVGs, unlike `box-shadow` |

Uses: greyscale logos that turn to colour on hover, dimming inactive items, shadows on cut-out product photos.

### backdrop-filter

Applies filters to what's **behind** the element: the "frosted glass" header or panel. Always give the element a
semi-transparent background too, as a fallback and to keep text readable.

### Blend modes

- `mix-blend-mode` blends an element with whatever is behind it (`multiply`, `screen`, `overlay`, `difference`…):
  text that takes on the colours of the image below.
- `background-blend-mode` blends an element's own background layers: a photo with a colour gives a **duotone** effect.
- `isolation: isolate` stops blending from reaching outside a group.

### Masks and clipping

- `mask-image: linear-gradient(black 50%, transparent)` fades an element out; masks can also be images or SVG.
- `clip-path: circle(50%)`, `polygon(…)`, `inset(…)` cut an element to a shape (and can be animated).

### Use carefully

- Effects can hurt **contrast**: always check text over blended or blurred areas.
- `blur()` and `backdrop-filter` on large areas are expensive, especially on phones and while animating.
- Every filter creates a stacking context (Session 2: `z-index` surprises).

```slide
type: code
title: Filters and frosted glass
lang: css
file: styles.css
steps:
  - caption: "**Greyscale until hover**: logos and inactive items."
    code: |
      .logos img {
        filter: grayscale(1) opacity(0.6);
        transition: filter 0.3s;
      }
      .logos img:hover { filter: none; }
  - caption: "**backdrop-filter**: blur what's behind, with a fallback background."
    code: |
      .glass {
        background: rgb(255 255 255 / 20%);
        border: 1px solid rgb(255 255 255 / 30%);
        backdrop-filter: blur(10px) saturate(1.5);
      }
notes: |
  Open code/examples/06-filters-blend. Turn off backdrop-filter in DevTools: the fallback background keeps the text
  readable.
```

```slide
type: code
title: Blend modes and masks
lang: css
file: styles.css
steps:
  - caption: "**mix-blend-mode**: text blends with the image behind it."
    code: |
      .blend-text {
        color: #ff6b3d;
        mix-blend-mode: screen;
      }
  - caption: "**background-blend-mode**: a duotone from a photo and a colour."
    code: |
      .duotone {
        background: url("headphones.jpg") center / cover, #1fae9e;
        background-blend-mode: multiply;
      }
  - caption: "**mask-image**: fade the bottom of an image out."
    code: |
      .masked {
        mask-image: linear-gradient(to bottom,
          black 50%, transparent);
      }
notes: |
  Blend modes come from design tools: designers who use Figma will recognise multiply, screen and overlay.
```

::: ar
الـ `filter` يطبق تأثيرات على العنصر وما بداخله: blur وbrightness وcontrast وgrayscale وhue-rotate وdrop-shadow (التي تتبع شكل الصور الشفافة بعكس box-shadow). مثال: شعارات رمادية تتلون عند hover.
الـ `backdrop-filter` يطبق التأثير على ما خلف العنصر لعمل الزجاج المغبش، مع خلفية شبه شفافة كبديل.
الـ blend modes: `mix-blend-mode` يمزج العنصر مع ما خلفه، و`background-blend-mode` يمزج طبقات خلفية العنصر نفسه (duotone).
الأقنعة `mask-image` والقص `clip-path`. انتبه للتباين، وتكلفة الـ blur على المساحات الكبيرة، وأن كل filter ينشئ stacking context.
:::

```slide
type: section
title: Working with CSS Preprocessors (e.g., SASS, LESS)
subtitle: Variables, nesting, modules, mixins and loops at compile time
```

## Working with CSS Preprocessors (e.g., SASS, LESS)

A **preprocessor** is a language that compiles to CSS. You write `.scss` (or `.less`) files with extra features, and a
tool produces normal `.css` for the browser.

```bash
npm install --save-dev sass
npx sass src/main.scss dist/main.css            # once
npx sass --watch src/main.scss dist/main.css    # on every save
```

In Vite (and therefore in the track's React projects), install `sass` and import `.scss` files directly: Vite compiles
them.

### Sass features

| Feature | Sass (SCSS syntax) |
|---|---|
| Variables | `$radius: 10px;` |
| Maps | `$colors: ("ink": #14162b, "accent": #ff6b3d);` then `map.get($colors, "accent")` |
| Nesting and `&` | `.btn { &:hover { … } &--large { … } }` |
| Partials and modules | `_tokens.scss`; `@use "tokens" as *;`, `@forward "tokens";` |
| Mixins | `@mixin up($bp) { @media (width >= $bp) { @content; } }` then `@include up(48rem) { … }` |
| Functions | `@function rem($px) { @return math.div($px, 16px) * 1rem; }` |
| Loops and conditions | `@each $name, $value in $colors { … }`, `@if`, `@for` |
| Interpolation | `.btn--#{$name}`, `--color-#{$name}: #{$value};` |
| Extend | `%surface { … }` then `@extend %surface;` |
| Colour functions | `color.adjust($accent, $lightness: -8%)`, `color.mix()` |
| Comments | `// removed from the output` and `/* kept */` |

### A typical structure

```
src/
  _tokens.scss       variables and maps
  _mixins.scss       breakpoints, focus rings, visually-hidden
  _functions.scss    rem(), etc.
  _index.scss        @forward everything above
  components/_button.scss, _card.scss
  main.scss          @use "index"; @use "components/button"; …
```

### Less

Less offers the same ideas with `@` variables (`@accent: #ff6b3d;`), mixins called like classes (`.focus-ring();`),
nesting and colour functions (`darken()`). It was Bootstrap 3's language; Bootstrap 4 and 5 moved to Sass. Less tries
to calculate maths it sees, so wrap modern functions like `min(100% - 2rem, 60rem)` in `~"…"`.

### Do we still need preprocessors?

Modern CSS now has custom properties, **native nesting** (`.btn { &:hover { … } }` works in all current browsers),
`color-mix()`, `@layer` and container queries. Sass still adds: compile-time loops and maps, mixins and functions,
modules across files, and output that works in older browsers. Many teams use Sass for structure and custom
properties for anything that changes at run time. CSS Modules and CSS-in-JS (React course) are other options.

::: deprecated Sass @import and node-sass → @use / @forward and Dart Sass
#### What it is
Older Sass projects joined files with `@import` and compiled with **node-sass** (a Node wrapper around LibSass, written
in C++):

```scss
@import "variables";
@import "mixins";
.btn { color: $accent; }
```

#### Why it's deprecated
`@import` made every variable and mixin global: name clashes were common, the same file could be included many times,
and it was hard to tell where a variable came from. LibSass and node-sass stopped receiving new features and were
deprecated in 2020; Sass's `@import` is deprecated and will be removed in Dart Sass 3.0.

#### What replaced it
**Dart Sass** (the `sass` npm package) with the module system: `@use` loads a file with a namespace
(`tokens.$accent`, or `as *`), and `@forward` re-exports partials. Built-in modules (`sass:math`, `sass:map`,
`sass:color`) replace global functions like `darken()` and `/` division (`math.div()`).

#### Where you'll still see it
Older themes, older Bootstrap versions and tutorials before 2021. Sass ships a migration tool:
`npx sass-migrator module --migrate-deps src/main.scss`.
:::

```slide
type: code
title: Sass essentials
lang: scss
file: _button.scss
steps:
  - caption: "**Modules** and **maps** instead of global variables."
    code: |
      @use "sass:map";
      @use "../index" as *;

      .btn {
        border-radius: $radius;
        padding: map.get($space, 1) map.get($space, 3);
      }
  - caption: "**Nesting** with &: hover and modifiers."
    highlight: "8-12"
    code: |
      @use "sass:map";
      @use "../index" as *;

      .btn {
        border-radius: $radius;
        padding: map.get($space, 1) map.get($space, 3);

        &:hover { filter: brightness(0.95); }

        &--large {
          padding: map.get($space, 2) map.get($space, 4);
        }
      }
  - caption: "**@each** generates one modifier per colour."
    highlight: "8-13"
    code: |
      @use "sass:map";
      @use "../index" as *;

      .btn {
        border-radius: $radius;
        padding: map.get($space, 1) map.get($space, 3);

        @each $name in ("success", "danger") {
          &--#{$name} {
            background: map.get($colors, $name);
            color: map.get($colors, "paper");
          }
        }
      }
notes: |
  Open code/examples/07-sass. Run npm run build and open dist/main.css next to the source: .btn--success and
  .btn--danger appear, generated by the loop.
```

```slide
type: code
title: Mixins, functions and tokens
lang: scss
file: src/*.scss
steps:
  - caption: "A **mixin** with @content: a breakpoint helper."
    code: |
      @mixin up($name) {
        @media (width >= map.get($breakpoints, $name)) {
          @content;
        }
      }

      .grid {
        @include up("md") { grid-template-columns: repeat(2, 1fr); }
      }
  - caption: "A **function** returns a value."
    code: |
      @use "sass:math";

      @function rem($px, $base: 16px) {
        @return math.div($px, $base) * 1rem;
      }

      h3 { font-size: rem(18px); }   // 1.125rem
  - caption: "**Sass maps → custom properties**: the best of both."
    code: |
      :root {
        @each $name, $value in $colors {
          --color-#{$name}: #{$value};
        }
      }
notes: |
  The last step is the important pattern: Sass organises the tokens, the browser gets live custom properties for themes.
```

```slide
type: compare
title: Sass @import then, @use now
left:
  label: Deprecated
  color: danger
  title: "@import + node-sass"
  items:
    - "Everything global, name clashes"
    - "Same file included many times"
    - "node-sass/LibSass: no new features"
right:
  label: Modern
  color: teal
  title: "@use / @forward + Dart Sass"
  items:
    - "Namespaced: tokens.$accent"
    - "Each module loaded once"
    - "sass:math, sass:map, sass:color"
notes: |
  The sass-migrator tool converts old projects automatically in most cases.
```

```slide
type: compare
title: Sass or Less?
left:
  label: Sass
  color: accent
  title: "$variables, @mixin, @use"
  items:
    - "The most used preprocessor"
    - "Bootstrap 4 and 5 are written in it"
    - "Vite supports it out of the box"
right:
  label: Less
  color: teal
  title: "@variables, .mixin()"
  items:
    - "Similar ideas, CSS-like syntax"
    - "Bootstrap 3, Ant Design"
    - "Mostly in older projects now"
notes: |
  Students should be able to read Less; they'll write Sass. Show code/examples/08-less and its "maths trap" note.
```

::: ar
الـ preprocessor لغة تُترجم إلى CSS: نكتب ملفات `.scss` بميزات إضافية وأداة تنتج CSS عاديًا. وفي Vite وReact نستورد ملفات scss مباشرة.
ميزات Sass: المتغيرات والـ maps، والـ nesting مع `&`، والـ partials والـ modules بـ `@use` و`@forward`، والـ mixins مع parameters و`@content`، والـ functions، والحلقات `@each`، والـ interpolation، و`@extend`، ودوال الألوان.
Less نفس الأفكار بـ `@` للمتغيرات، وكانت لغة Bootstrap 3، وتحاول حساب الرياضيات فنهرّب الدوال الحديثة بـ `~"…"`.
الـ CSS الحديث فيه nesting ومتغيرات، لكن Sass ما زال يضيف الحلقات والـ maps والـ mixins والـ modules، والأفضل: Sass للتنظيم والـ custom properties لما يتغير وقت التشغيل.
`@import` في Sass وnode-sass أصبحا deprecated، والبديل Dart Sass مع `@use` و`@forward`، وهناك أداة sass-migrator للتحويل.
:::

```slide
type: section
title: CSS Performance Optimization Techniques
subtitle: Load less, render less, animate cheaply
```

## CSS Performance Optimization Techniques

CSS blocks rendering: the browser won't paint the page until it has downloaded and parsed the stylesheets in the
`<head>`. Large or slow CSS means a blank screen for longer.

### Loading

- **Minify and compress**: build tools (Vite, `sass --style=compressed`) minify; servers compress with gzip/Brotli.
- **Avoid `@import` in plain CSS**: each import is another request that starts only after the first file arrives. Use
  `<link>` tags or let the build tool bundle files.
- **Remove unused CSS**: DevTools → **Coverage** shows how much of each file is unused. Frameworks are the usual
  culprit; import only the parts you use (Bootstrap and Sass make that possible).
- **Critical CSS**: inline the small amount of CSS needed for the first screen, and load the rest normally.
- **Fonts**: WOFF2, few weights, `font-display: swap`, preload the main font, and a matched fallback (`size-adjust`) to
  avoid text jumping.

### Rendering

The browser's pipeline is **style → layout → paint → composite**.

- Changing `width`, `height`, `top`, `margin` or font sizes triggers **layout** (expensive).
- Changing `color`, `background` or `box-shadow` triggers **paint**.
- Changing `transform`/`translate`/`scale`/`rotate` and `opacity` can be done in the **composite** step only (cheap,
  often on the GPU).

So: animate transforms and opacity; avoid animating layout properties.

### Modern performance properties

| Property | Does |
|---|---|
| `content-visibility: auto` | Skips layout and paint for content far off screen; pair it with `contain-intrinsic-size` so the scrollbar doesn't jump |
| `contain: layout paint` | Promises that changes inside a box don't affect the outside |
| `will-change: transform` | A hint just before an animation; overusing it wastes memory |

### Core Web Vitals

| Metric | Measures | CSS can help by |
|---|---|---|
| **LCP** (Largest Contentful Paint) | When the main content appears | Small, fast CSS; right-sized hero images; not lazy-loading the hero |
| **CLS** (Cumulative Layout Shift) | How much the page jumps | `width`/`height` on images, `aspect-ratio`, font fallbacks, reserving space for banners |
| **INP** (Interaction to Next Paint) | How fast the page reacts | Cheap animations, `content-visibility` on long pages |

Measure with **Lighthouse** and the **Performance** panel, with CPU and network throttling on: users' phones are much
slower than development laptops. The full checklist is in `code/examples/09-performance/CHECKLIST.md`.

```slide
type: diagram
title: The rendering pipeline
steps:
  - caption: "Every frame can go through **style, layout, paint, composite**."
    nodes:
      - { id: s, label: "Style", x: 0.3, y: 1.4, w: 2.2, style: mist }
      - { id: l, label: "Layout", x: 2.9, y: 1.4, w: 2.2, style: mist }
      - { id: p, label: "Paint", x: 5.5, y: 1.4, w: 2.2, style: mist }
      - { id: c, label: "Composite", x: 8.1, y: 1.4, w: 2.2, style: mist }
    edges:
      - [s, l, ""]
      - [l, p, ""]
      - [p, c, ""]
  - caption: "**width, top, margin** trigger layout: every later step runs again."
    nodes:
      - { id: s, label: "Style", x: 0.3, y: 1.4, w: 2.2, style: mist }
      - { id: l, label: "Layout", x: 2.9, y: 1.4, w: 2.2, style: danger }
      - { id: p, label: "Paint", x: 5.5, y: 1.4, w: 2.2, style: danger }
      - { id: c, label: "Composite", x: 8.1, y: 1.4, w: 2.2, style: danger }
    edges:
      - [s, l, ""]
      - [l, p, ""]
      - [p, c, ""]
  - caption: "**transform and opacity** skip straight to composite: cheap and smooth."
    nodes:
      - { id: s, label: "Style", x: 0.3, y: 1.4, w: 2.2, style: mist }
      - { id: l, label: "Layout", x: 2.9, y: 1.4, w: 2.2, style: mist }
      - { id: p, label: "Paint", x: 5.5, y: 1.4, w: 2.2, style: mist }
      - { id: c, label: "Composite", x: 8.1, y: 1.4, w: 2.2, style: teal }
    edges:
      - [s, l, ""]
      - [l, p, ""]
      - [p, c, ""]
notes: |
  Open code/examples/09-performance: the two lanes look the same, but record a Performance trace and compare the
  purple "Layout" blocks.
```

```slide
type: code
title: Rendering less
lang: css
file: styles.css
steps:
  - caption: "**content-visibility**: skip off-screen sections."
    code: |
      .review {
        content-visibility: auto;
        contain-intrinsic-size: auto 7rem;
      }
  - caption: "**Animate cheaply**: translate, not left."
    code: |
      /* layout every frame */
      @keyframes slow { to { left: 80%; } }

      /* composite only */
      @keyframes fast { to { translate: 40rem 0; } }
  - caption: "**will-change** only right before an animation."
    code: |
      .lane:hover .mover {
        will-change: translate;
      }
notes: |
  content-visibility on a long product list or review section can cut rendering time a lot on phones.
```

```slide
type: cards
title: A CSS performance checklist
cards:
  - title: Load less
    text: "Minify, compress, no CSS @import, remove unused CSS."
    icon: "↓"
  - title: Fonts
    text: "WOFF2, few weights, font-display: swap, preload."
    icon: "A"
    color: teal
  - title: No jumps (CLS)
    text: "width/height on images, aspect-ratio, font fallbacks."
    icon: "⇕"
  - title: Measure
    text: "Lighthouse and Performance, with throttling on."
    icon: "⏱"
    color: teal
notes: |
  Run Lighthouse on ShopLite live: it's the course project's last checkpoint.
```

::: ar
الـ CSS يمنع الرسم حتى يُحمّل، فالملفات الكبيرة أو البطيئة تعني شاشة بيضاء أطول.
التحميل: تصغير وضغط الملفات، وتجنب `@import` في الـ CSS العادي، وحذف الـ CSS غير المستخدم (تبويب Coverage)، والـ critical CSS، وخطوط WOFF2 مع `font-display: swap`.
الرسم يمر بمراحل: style ثم layout ثم paint ثم composite. تغيير العرض والموضع يعيد كل المراحل، أما transform وopacity فيمران على composite فقط، لذلك نحركهما.
`content-visibility: auto` يتخطى رسم المحتوى البعيد، و`contain` يعزل التغييرات، و`will-change` تلميح يُستخدم باعتدال.
مؤشرات Core Web Vitals: LCP وCLS وINP، ونقيس بـ Lighthouse وPerformance مع إبطاء المعالج والشبكة.
:::

```slide
type: section
title: "Practical Lab: Implementing Advanced CSS Effects and Animations"
subtitle: "ShopLite Desk Week: a promo page with motion, themes and effects"
```

## Practical Lab: Implementing Advanced CSS Effects and Animations

Students build the **Desk Week** promo page for ShopLite. The HTML and a three-line theme-toggle script are done;
they write `styles.css` using every technique from today.

- Starter: `code/tasks/lab-effects/` (eight TODOs)
- Solution: `code/solutions/lab-effects/`

| TODO | Technique |
|---|---|
| 1 | Tokens on `:root`; a dark theme overriding them on `[data-theme="dark"]` |
| 2 | A sticky, frosted-glass header (`backdrop-filter` with a fallback) |
| 3 | Hero background with an overlay; keyframe entrance for the title and text |
| 4 | Staggered card entrance: `animation-delay: calc(var(--i) * 80ms)` |
| 5 | Cards lift on hover/focus; images from greyscale to colour; the discount tag pulses |
| 6 | Skeleton loader with a shimmer |
| 7 | FAQ in multi-column layout with `break-inside: avoid` |
| 8 | Reduced motion: nothing moves, nothing stays hidden |

```slide
type: lab
title: "Lab: Desk Week promo page"
goal: A ShopLite promo page that is lively, themeable and still accessible.
tasks:
  - "Tokens + dark theme with custom properties"
  - "Frosted sticky header; hero with entrance animation"
  - "Staggered card entrance from --i"
  - "Hover/focus: lift, greyscale → colour, pulsing tag"
  - "Skeleton shimmer; multi-column FAQ; reduced motion"
starter: code/tasks/lab-effects/
done:
  - "Theme toggle changes every colour, contrast OK"
  - "Reduced motion: still, and nothing invisible"
  - "Works from 320px to 1400px"
notes: |
  The most common bug: with reduced motion, entrance animations set to "animation: none" leave cards that started at
  opacity 0 invisible. Use tiny durations, or only add the hidden starting state inside a no-preference media query.
```

::: lab Practical lab: Desk Week promo page
**What to check while walking around:**
- Every colour in the rules comes from a token; the dark theme only overrides tokens.
- The header has a semi-transparent background **and** `backdrop-filter` (test by turning the filter off).
- Entrance animations use `animation-fill-mode: both` so cards don't flash before their delay.
- Hover effects also use `:focus-within` / `:focus-visible`.
- DevTools → Rendering → emulate `prefers-reduced-motion: reduce`, then reload: every card visible, nothing moving.
- Text contrast in the dark theme (accent text often needs a lighter shade).

**Extension for fast students:** a scroll-driven reveal for the FAQ, an animated `@property` gradient border on the
hero button, or rewrite the stylesheet in Sass with a `@each` loop for the discount colours.
:::

::: solution
```css
:root { --paper: #fff; --surface: #f2f3f8; --text: #14162b; --accent: #ff6b3d; --radius: 14px;
        --header-bg: rgb(255 255 255 / 75%); color-scheme: light; }
:root[data-theme="dark"] { --paper: #0f1124; --surface: #1e2240; --text: #e8e9f2;
        --header-bg: rgb(15 17 36 / 70%); color-scheme: dark; }

.site-header { position: sticky; top: 0; z-index: 10; background: var(--header-bg); backdrop-filter: blur(12px) saturate(1.4); }

@keyframes rise { from { opacity: 0; translate: 0 1.5rem; } }
.hero-title { animation: rise 0.7s ease-out both; }
.hero-text { animation: rise 0.7s ease-out 0.15s both; }

.deal { animation: rise 0.5s ease-out both; animation-delay: calc(var(--i, 0) * 80ms);
        transition: translate 0.2s ease, box-shadow 0.2s ease; }
.deal:hover, .deal:focus-within { translate: 0 -6px; box-shadow: var(--shadow-lift); }
.deal img { filter: grayscale(0.85); transition: filter 0.3s ease; }
.deal:hover img, .deal:focus-within img { filter: none; }

@keyframes shimmer { to { background-position: -200% 0; } }
.sk { background: linear-gradient(90deg, rgb(127 127 127 / 15%), rgb(127 127 127 / 30%), rgb(127 127 127 / 15%));
      background-size: 200% 100%; animation: shimmer 1.4s linear infinite; }

.faq-columns { columns: 2 18rem; } .faq-columns article { break-inside: avoid; }

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: 0.01ms !important; animation-delay: 0s !important;
    animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; }
}
```
Full file: `code/solutions/lab-effects/styles.css`.
:::

::: ar
في اللاب يبني الطلاب صفحة عرض Desk Week لـ ShopLite: tokens ووضع داكن، وهيدر زجاجي ثابت، وحركة دخول للبانر، وكروت تظهر متتابعة، وتأثيرات hover وfocus، وskeleton loader، وأسئلة شائعة في أعمدة، ودعم تقليل الحركة.
أثناء المرور: كل الألوان من الـ tokens، والهيدر له خلفية شبه شفافة مع backdrop-filter، والحركات بـ fill-mode both، وتأثيرات hover تعمل مع التركيز، والتباين في الوضع الداكن.
أشهر خطأ: مع تقليل الحركة، إلغاء حركة الدخول يترك الكروت مخفية بـ opacity 0. الحل: مدد قصيرة جدًا.
:::

## Assignment

Students build a small **Sass design system** for ShopLite with a demo page. Full brief and grading:
`code/assignments/homework-four/README.md`.

1. Sass partials joined with `@use`/`@forward` and an npm build script.
2. Token maps output as custom properties with `@each`.
3. Light and dark themes (following `prefers-color-scheme` by default), 4.5:1 contrast in both.
4. Button (three variants from `@each`), card, badge and alert, with nesting, a mixin and a function.
5. Three animations (a transition, a keyframe animation, a staggered or scroll-driven one), all respecting reduced motion.
6. A filter or backdrop filter and a blend mode.
7. A multi-column section and a Grid with `subgrid` or named areas.
8. A minified build and a Lighthouse report.

```slide
type: lab
label: Homework four
title: "Homework four: a Sass design system"
goal: Tokens, themes, components and motion, built with Sass.
tasks:
  - "Partials with @use/@forward; npm build"
  - "Token maps → custom properties"
  - "Light/dark themes with good contrast"
  - "Button, card, badge, alert with mixins and @each"
  - "Three animations, effects, advanced layout"
starter: code/assignments/homework-four/
done:
  - "Reduced motion respected"
  - "Lighthouse report attached"
notes: |
  Then introduce the course project: ShopLite milestone 2 (project/README.md), which uses everything from the course.
```

::: mistakes
- Animations that loop forever with no way to pause, or that ignore `prefers-reduced-motion`.
- With reduced motion, using `animation: none` on entrances, leaving elements stuck at `opacity: 0`.
- Animating `width`, `height`, `top` or `left` instead of transforms and opacity.
- Naming tokens by value (`--orange`), so the dark theme makes the name wrong.
- Forgetting `color-scheme`, so form controls stay light in the dark theme.
- `backdrop-filter` with a fully transparent background: unreadable text where the filter isn't supported.
- Sass: `@import` instead of `@use`; deep nesting that produces long, over-specific selectors.
- Less: modern CSS functions with mixed units, unescaped, so Less "calculates" them wrongly.
:::

```slide
type: quiz
question: "Cards fade in with a delay. During the delay they flash fully visible, then disappear and fade in. What fixes it?"
options:
  - "animation-iteration-count: 1"
  - "animation-fill-mode: backwards (or both)"
  - "animation-direction: reverse"
  - "will-change: opacity"
answer: 1
explain: "backwards/both apply the first keyframe (opacity: 0) during the delay, so the cards start hidden."
```

```slide
type: quiz
question: "You want a dark theme that also switches form controls and scrollbars. Which combination is right?"
options:
  - "Override colour tokens on [data-theme=\"dark\"] and set color-scheme: dark"
  - "filter: invert(1) on the body"
  - "A second stylesheet with !important on every rule"
  - "Sass variables changed by JavaScript"
answer: 0
explain: "Custom properties change at run time; color-scheme tells the browser to draw its own UI in dark mode too."
```

```slide
type: quiz
question: "What replaced Sass's @import?"
options:
  - "@include"
  - "@extend"
  - "@use and @forward"
  - "@layer"
answer: 2
explain: "The module system loads files once with namespaces. @import is deprecated and will be removed in Dart Sass 3."
```

```slide
type: recap
items:
  - "Transitions react, keyframes perform; stagger with --i"
  - "@starting-style and allow-discrete for entries and dialogs"
  - "Tokens as custom properties; themes override tokens"
  - "Multi-column flows; subgrid and named lines align and bleed"
  - "Filters, backdrop-filter, blend modes: check contrast"
  - "Sass with @use; measure performance; reduced motion always"
notes: |
  End of the CSS course. Introduce the course project: style ShopLite (milestone 2) using the whole course.
```

::: discussion
1. Where is motion genuinely useful in an e-commerce site, and where is it just decoration?
2. Why name tokens by their role instead of their colour?
3. Native CSS now has nesting and variables. What would make you still choose Sass on a new React project?
4. Which single change would most improve the performance of a typical page, and how would you prove it?
:::

::: quiz
1. When do you use a transition, and when a keyframe animation?
2. What does `@starting-style` solve?
3. Name the eight `animation-*` properties.
4. How do custom properties differ from Sass variables?
5. What does `subgrid` make possible?
6. What's the difference between `filter` and `backdrop-filter`?
7. Write a Sass mixin for a `min-width` breakpoint that accepts content.
8. Why are `transform` and `opacity` cheaper to animate than `top` or `width`?
:::

::: answers
1. A transition for a change between two states caused by the user or the app (hover, open/close); a keyframe animation for a scripted sequence that runs on its own, loops, or follows scrolling.
2. It gives newly added (or newly displayed) elements a starting value, so they can transition in instead of appearing instantly.
3. `animation-name`, `-duration`, `-timing-function`, `-delay`, `-iteration-count`, `-direction`, `-fill-mode`, `-play-state`.
4. Custom properties live in the browser, cascade, inherit, change at run time and are visible to JavaScript; Sass variables exist only at compile time and become fixed values.
5. A grid item's children can line up with the parent grid's tracks, so content inside separate cards (titles, prices) aligns across cards.
6. `filter` applies effects to the element itself; `backdrop-filter` applies them to what's behind the element.
7. `@mixin up($bp) { @media (width >= $bp) { @content; } }`, used as `@include up(48rem) { … }`.
8. They can be handled in the composite step without recalculating layout or repainting; `top` and `width` trigger layout on every frame.
:::
