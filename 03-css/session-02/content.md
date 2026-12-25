---
track: React Track
course: CSS Essentials
courseShort: CSS
courseNo: "03"
session: 2
title: Building Responsive and Accessible Layouts
subtitle: Browser support, backgrounds, the box model, positioning, pseudo-elements, transitions and transforms
glyph: "[ ]"
version: "1.0"
objectives:
  - Write CSS that works across browsers with fallbacks, `@supports` and Autoprefixer
  - Use background images, gradients and overlays, and know the difference between `opacity` and a transparent colour
  - Design for accessibility: focus, contrast, target size, motion and colour preferences
  - Explain the box model, `box-sizing`, margin collapsing and logical properties
  - Position elements with `relative`, `absolute`, `fixed` and `sticky`, and control stacking with `z-index`
  - Use pseudo-classes and pseudo-elements, style images, and add transitions and transforms that respect reduced motion
prerequisites:
  - "Session 1: selectors, the cascade, colours, text, display, Grid and Flexbox"
materials:
  - "`slides.pptx`: presentation deck"
  - "`code/examples/`: browser support (with an Autoprefixer project), backgrounds, accessibility, box model, positioning, pseudo-classes and elements, images, transitions, transforms"
  - "`code/activity/` and `code/activity-solution/`: accessible navigation activity"
  - "`code/tasks/` and `code/solutions/`: product card"
  - "`code/assignments/homework-two/`: hero banner and product section"
outline:
  - Browser Capabilities
  - Background Images and Opacity
  - Designing For Accessibility
  - Box Model
  - Positioning
  - Pseudo Classes and Elements
  - Styling Images with Pseudo-classes
  - Transitions
  - Transforms
  - Accessible Navigation Activity
  - Homework Two Description
flow:
  - "Review: homework one"
  - Browser capabilities
  - Backgrounds and opacity
  - Designing for accessibility
  - Box model and positioning
  - Pseudo-classes, pseudo-elements and images
  - Transitions and transforms
  - Accessible navigation activity
  - Product card task, quiz and homework two
titleNotes: |
  Show two or three homework-one profile pages. Praise good contrast and focus styles; point out one shared problem
  (often a removed focus outline or fixed px font sizes) and fix it live in DevTools.
agendaNotes: |
  The session's thread is "it looks good AND works for everyone". Every visual technique comes with its accessibility
  rule: overlays need contrast, motion needs reduced-motion support, hidden things need the right method.
---

# Building Responsive and Accessible Layouts

Session 1 gave students colours, text and the two layout systems. This session fills in how boxes are sized and
positioned, how to decorate them (backgrounds, pseudo-elements, image effects) and how to make them move, always
checking that the result works across browsers and for people who use a keyboard, a screen reader, zoom, high
contrast or reduced motion.

::: ar
اعرض بعض واجبات السيشن الأولى، وامدح التباين الجيد وحلقات التركيز، وصحح مشكلة مشتركة مباشرة في DevTools (غالبًا إزالة الـ outline أو أحجام خطوط بالـ px).
فكرة السيشن: الصفحة يجب أن تبدو جميلة وتعمل للجميع. كل تقنية بصرية تأتي مع قاعدة الوصولية الخاصة بها.
:::

```slide
type: section
title: Browser Capabilities
subtitle: Writing CSS that works everywhere
```

## Browser Capabilities

Students' users have Chrome, Edge, Safari on iPhones, Firefox, Samsung Internet, and sometimes older versions of each.
New CSS features arrive in different browsers at different times.

### Checking support

- **MDN** pages show a compatibility table and a **Baseline** badge: *Baseline widely available* means it has worked in
  all major browsers for at least 30 months (safe to use); *newly available* means it works in the latest versions of all of
  them.
- **caniuse.com** shows support per browser version and global usage.
- The project's **browserslist** (in `package.json`) describes which browsers you support; tools read it.

### CSS fails gracefully

A browser that doesn't understand a property or value **ignores that declaration** and keeps going. That makes
fallbacks easy: write the safe value first and the modern value after it.

```css
.box {
  background: #ffd3c2;                                   /* every browser */
  background: color-mix(in oklch, #ff6b3d 35%, white);   /* newer browsers override it */
}
```

### Feature queries: @supports

`@supports` applies rules only when the browser supports something:

```css
@supports (display: grid) { … }
@supports not (aspect-ratio: 1) { … }        /* a fallback for older browsers */
@supports selector(:has(img)) { … }          /* test a selector */
```

### Progressive enhancement

Start from something that works everywhere and add layers:

1. Semantic HTML, readable without CSS.
2. Basic CSS every browser supports.
3. Modern features as enhancements, with `@supports` or natural fallbacks.

The opposite, "graceful degradation", builds for the newest browser and patches older ones afterwards. Progressive
enhancement is easier and safer.

### Resets and normalising

Browsers have slightly different default styles. Projects either use a small **modern reset** (Session 1) or a library
like `modern-normalize`. Frameworks such as Bootstrap include their own ("Reboot").

::: deprecated Hand-written vendor prefixes → Autoprefixer
#### What it is
Browsers used to ship experimental features behind a **prefix**: `-webkit-` (Chrome, Safari), `-moz-` (Firefox),
`-ms-` (Internet Explorer), `-o-` (old Opera). Developers wrote every version by hand:

```css
.box {
  -webkit-border-radius: 8px;
  -moz-border-radius: 8px;
  border-radius: 8px;
  display: -webkit-box;    /* the 2009 flexbox syntax */
  display: -ms-flexbox;    /* the 2012 IE10 syntax */
  display: flex;
}
```

#### Why it's deprecated
Prefixes meant writing the same thing several times, and the prefixed versions often behaved differently. Sites kept
prefixes years after they were needed. Browsers now ship new features behind settings flags instead, and release them
unprefixed.

#### What replaced it
Write only the standard property and let **Autoprefixer** (a PostCSS plugin) add the prefixes your browserslist
still needs. Vite, Next.js and most build tools run it for you. See `code/examples/01-browser-support/prefixes/`.

#### Where you'll still see it
Old stylesheets, CSS copied from old tutorials, and a few properties that still need one in some browsers (for example
`-webkit-background-clip: text` and `-webkit-line-clamp`). Autoprefixer handles them.
:::

```slide
type: bullets
title: Check support, then enhance
items:
  - "**MDN Baseline**: widely available = safe to use"
  - "**caniuse.com** for browser versions and usage"
  - "Unknown CSS is **ignored**: write a fallback first"
  - "**@supports** for whole blocks of modern CSS"
  - "**Progressive enhancement**: works everywhere, better in new browsers"
visual:
  code: |
    .box {
      background: #ffd3c2;
      background: color-mix(
        in oklch, #ff6b3d 35%, white);
    }
    @supports selector(:has(img)) {
      .card:has(img) { outline: 3px solid; }
    }
  lang: css
  file: styles.css
notes: |
  Open MDN for :has() and point at the Baseline badge. Then open code/examples/01-browser-support.
```

```slide
type: compare
title: Vendor prefixes then and now
left:
  label: Deprecated
  color: danger
  title: Written by hand
  items:
    - "`-webkit-`, `-moz-`, `-ms-`, `-o-`"
    - "Same property 3 or 4 times"
    - "Left in code for years"
right:
  label: Modern
  color: teal
  title: Autoprefixer
  items:
    - "Write the **standard** property only"
    - "browserslist says which browsers"
    - "Vite and Next.js run it for you"
notes: |
  Run the prefixes demo: npm install, npm run build, compare src/ and dist/. Change the browserslist and rebuild.
```

```slide
type: demo
title: Autoprefixer in action
steps:
  - "Open `prefixes/src/styles.css`: standard CSS only"
  - "`npm install`, then `npm run build`"
  - "Compare with `dist/styles.css`: prefixes added"
  - "Change browserslist to `last 1 Chrome version`"
  - "Build again: the prefixes disappear"
terminal: |
  npm run build
  > postcss src/styles.css -u autoprefixer --no-map -o dist/styles.css
notes: |
  The point: prefixes are a build step, not something you type.
```

::: ar
المستخدمون لديهم متصفحات مختلفة وإصدارات مختلفة، والميزات الجديدة تصل للمتصفحات في أوقات مختلفة.
نتحقق من الدعم عبر MDN (شارة Baseline) وcaniuse.com، والـ browserslist في المشروع يحدد المتصفحات المستهدفة.
المتصفح يتجاهل أي CSS لا يفهمه، فنكتب القيمة الآمنة أولًا ثم الحديثة بعدها. و`@supports` يطبق القواعد فقط عند دعم الميزة.
الـ progressive enhancement: نبدأ بشيء يعمل في كل مكان ثم نضيف التحسينات.
الـ vendor prefixes المكتوبة يدويًا deprecated، والبديل Autoprefixer الذي يضيفها تلقائيًا حسب الـ browserslist. اعرض مثال prefixes.
:::

```slide
type: section
title: Background Images and Opacity
subtitle: Images, gradients, overlays and transparency
```

## Background Images and Opacity

Use **`<img>`** for images that are content (a product photo, with `alt` text). Use **CSS backgrounds** for decoration:
patterns, hero banners behind a heading, textures. Background images have no alt text and are invisible to screen readers.

### Background properties

| Property | Example | Does |
|---|---|---|
| `background-color` | `#14162b` | A colour under everything; also the fallback while the image loads |
| `background-image` | `url("hero.jpg")`, `linear-gradient(…)` | One or more images or gradients |
| `background-size` | `cover`, `contain`, `200px auto` | `cover` fills and crops; `contain` shows all of it |
| `background-position` | `center`, `top right`, `30% 50%` | Where the image sits |
| `background-repeat` | `no-repeat`, `repeat-x` | Tiling |
| `background-attachment` | `fixed` | Stays still while scrolling (heavy on phones; use sparingly) |
| `background-clip` | `text`, `padding-box` | Where the background is painted |
| `background` | `url("hero.jpg") center / cover no-repeat` | The shorthand |

### Gradients

Gradients are images generated by CSS: `linear-gradient(135deg, #ff6b3d, #ffd166)`,
`radial-gradient(circle, …)`, `conic-gradient(…)`, and `repeating-*` versions for stripes and patterns.

### Multiple backgrounds and overlays

List several backgrounds separated by commas; **the first is on top**. The classic hero banner puts a dark gradient
over a photo so white text stays readable:

```css
.hero {
  background:
    linear-gradient(rgb(20 22 43 / 70%), rgb(20 22 43 / 40%)),
    url("hero.jpg") center / cover no-repeat;
  background-color: #14162b;
  color: #fff;
}
```

Check the contrast on the **lightest part** of the image, not the average.

### Opacity

| | `opacity: 0.6` | `background: rgb(255 255 255 / 60%)` |
|---|---|---|
| Affects | The whole element: background, text, borders, children | Only that colour |
| Text readability | The text fades too | The text stays solid |
| Use for | Fading in/out, disabled looks | Translucent panels, overlays |

Bigger images slow pages down: compress them, use WebP or AVIF, and for very large heroes consider `image-set()` to
serve different sizes.

```slide
type: code
title: A hero banner with an overlay
lang: css
file: styles.css
steps:
  - caption: "A **photo** that covers the box."
    code: |
      .hero {
        background: url("hero.jpg") center / cover no-repeat;
        color: #fff;
      }
  - caption: "A **gradient on top** (listed first) keeps the text readable."
    highlight: "3"
    code: |
      .hero {
        background:
          linear-gradient(rgb(20 22 43 / 70%), rgb(20 22 43 / 40%)),
          url("hero.jpg") center / cover no-repeat;
        color: #fff;
      }
  - caption: "A **colour fallback** while the image loads, or if it fails."
    highlight: "5"
    code: |
      .hero {
        background:
          linear-gradient(rgb(20 22 43 / 70%), rgb(20 22 43 / 40%)),
          url("hero.jpg") center / cover no-repeat;
        background-color: #14162b;
        color: #fff;
      }
notes: |
  Open code/examples/02-backgrounds. Turn off the gradient in DevTools to see how much harder the text is to read.
  Block the image in the Network tab: the fallback colour keeps the text readable.
```

```slide
type: compare
title: opacity vs a transparent colour
left:
  label: "opacity: 0.6"
  color: accent
  title: The whole element fades
  items:
    - "Background, text and children"
    - "Fading in and out"
    - "Text can lose contrast"
right:
  label: "rgb(… / 60%)"
  color: teal
  title: Only that colour fades
  items:
    - "Text stays solid"
    - "Translucent panels, overlays"
    - "Also hex: #ffffff99"
notes: |
  Section 5 of the example shows both side by side on a photo.
```

::: ar
نستخدم `<img>` للصور التي هي محتوى (مع alt)، والخلفيات للزينة فقط لأنها بدون نص بديل.
خصائص الخلفية: اللون (وهو أيضًا البديل أثناء تحميل الصورة)، والصورة، و`background-size` (`cover` يملأ ويقص، و`contain` يعرض الصورة كاملة)، والموضع، والتكرار.
التدرجات صور يولدها الـ CSS. ويمكن وضع عدة خلفيات والأولى تكون في الأعلى، فنضع تدرجًا داكنًا فوق الصورة لتظل الكتابة البيضاء مقروءة، ونختبر التباين على أفتح جزء.
`opacity` تجعل العنصر كله شفافًا بما فيه النص، أما اللون الشفاف فيؤثر على الخلفية فقط.
:::

```slide
type: section
title: Designing For Accessibility
subtitle: CSS choices that include everyone
```

## Designing For Accessibility

CSS decides much of how accessible a page is. The main rules (from WCAG 2.2):

| Need | What CSS must do |
|---|---|
| **Keyboard users** | A visible focus indicator on every interactive element; never remove outlines without a replacement |
| **Low vision** | Text contrast 4.5:1 (large text 3:1); UI parts and focus rings 3:1; text that resizes to 200% without breaking |
| **Motor difficulties** | Click/tap targets at least **24 × 24 px**; 44 × 44 px is better on touch screens |
| **Colour blindness** | Never colour alone: errors need text or an icon; links in text need an underline |
| **Vestibular disorders** (motion sickness) | Respect `prefers-reduced-motion`; no large flashing or parallax by default |
| **High contrast users** | Don't rely on backgrounds alone; test with `forced-colors: active` |
| **Reading** | Line length, line height and spacing that can be increased (WCAG asks that text survive 1.5× line height and extra letter spacing) |

### User preference media queries

| Query | When it matches |
|---|---|
| `prefers-reduced-motion: reduce` | The user turned on "reduce motion" in their system |
| `prefers-color-scheme: dark` | The system is in dark mode |
| `prefers-contrast: more` | The user asked for more contrast |
| `forced-colors: active` | Windows high contrast mode: the system replaces your colours |

`color-scheme: light dark` on `:root` lets the browser draw form controls and scrollbars in the matching theme.

### Order and meaning

CSS can make the visual order differ from the HTML order (`order`, Grid placement, absolute positioning, `row-reverse`).
Keyboard and screen-reader users follow the **HTML** order, so the two must match. Generated content (`::before`) is
read by many screen readers, so don't put important information there, and don't put text in background images.

```slide
type: cards
title: Four CSS accessibility checks
cards:
  - title: Focus
    text: "A visible ring on every link, button and field."
    icon: "◎"
    color: teal
  - title: Contrast
    text: "Text 4.5:1, large text and UI 3:1."
    icon: "◐"
  - title: Target size
    text: "24 × 24 px minimum, 44 × 44 px on touch."
    icon: "☝"
  - title: Not colour alone
    text: "Errors need text or an icon too."
    icon: "⚠"
    color: danger
notes: |
  Use code/examples/03-accessibility: tab through, compare the tiny and the good close buttons, look at the error.
```

```slide
type: code
title: Respecting user preferences
lang: css
file: styles.css
steps:
  - caption: "**Reduced motion**: switch animations off."
    code: |
      @media (prefers-reduced-motion: reduce) {
        .spinner { animation: none; }
      }
  - caption: "**Dark mode**: follow the system setting."
    highlight: "5-7"
    code: |
      @media (prefers-reduced-motion: reduce) {
        .spinner { animation: none; }
      }

      @media (prefers-color-scheme: dark) {
        body { background: #14162b; color: #e8e9f2; }
      }
  - caption: "**High contrast**: keep borders when backgrounds disappear."
    highlight: "9-11"
    code: |
      @media (prefers-reduced-motion: reduce) {
        .spinner { animation: none; }
      }

      @media (prefers-color-scheme: dark) {
        body { background: #14162b; color: #e8e9f2; }
      }

      @media (forced-colors: active) {
        .pill { border-color: ButtonText; }
      }
notes: |
  DevTools → More tools → Rendering lets you emulate prefers-reduced-motion, prefers-color-scheme and forced-colors
  without changing your system settings.
```

```slide
type: demo
title: Emulating preferences in DevTools
steps:
  - "DevTools → ⋮ → More tools → **Rendering**"
  - "Emulate **prefers-reduced-motion: reduce**: the spinner stops"
  - "Emulate **prefers-color-scheme: dark**"
  - "Emulate **forced-colors: active**: the pill keeps its border"
  - "Zoom to 200%: nothing is cut off"
notes: |
  Students should test every assignment this way from now on.
```

::: ar
الـ CSS يحدد جزءًا كبيرًا من وصولية الصفحة: حلقة تركيز واضحة لكل عنصر تفاعلي، وتباين 4.5:1 للنص و3:1 للعناصر وحلقات التركيز، ومساحة ضغط 24×24 على الأقل (44×44 أفضل للمس).
لا تعتمد على اللون وحده، واحترم `prefers-reduced-motion` لمن يعانون من دوار الحركة، واختبر وضع التباين العالي `forced-colors`.
الـ media queries الخاصة بتفضيلات المستخدم: تقليل الحركة، والوضع الداكن، والتباين الأعلى، والألوان الإجبارية.
الترتيب المرئي يجب أن يطابق ترتيب الـ HTML لأن الكيبورد وقارئات الشاشة يتبعون الكود. واعرض محاكاة التفضيلات من DevTools → Rendering.
:::

```slide
type: section
title: Box Model
subtitle: Content, padding, border, margin
```

## Box Model

Every element is a rectangular box with four layers, from the inside out:

1. **Content**: the text or image, sized by `width`/`height` (or by its content).
2. **Padding**: space inside the border. The background shows through it.
3. **Border**: the line around the padding.
4. **Margin**: space outside the border, between this box and others. Always transparent.

DevTools → **Computed** draws the box model with its numbers; hover each layer to highlight it on the page.

### box-sizing

By default (`content-box`), `width` sets the **content** only, so padding and border are added on top: a
`width: 200px` box with 20 px padding and a 5 px border is **250 px** wide. With `border-box`, `width` includes padding
and border, which is what everyone expects. Every modern project starts with:

```css
*, *::before, *::after { box-sizing: border-box; }
```

### Shorthands

`margin: 10px` (all sides) · `margin: 10px 20px` (top/bottom, left/right) · `margin: 10px 20px 30px` (top,
left/right, bottom) · `margin: 10px 20px 30px 40px` (top, right, bottom, left: clockwise). `margin: 0 auto` centres a
block that has a width.

### Margin collapsing

Vertical margins between blocks **collapse**: a 2rem bottom margin followed by a 1rem top margin gives a 2rem gap, not
3rem. It also happens between a parent and its first or last child. It doesn't happen in Flexbox or Grid containers,
which is one reason `gap` is easier.

### Logical properties

`margin-left` always means left. **Logical properties** follow the reading direction, so a layout flips correctly in
Arabic with no extra CSS:

| Physical | Logical |
|---|---|
| `margin-left` / `margin-right` | `margin-inline-start` / `margin-inline-end` |
| `margin-top` / `margin-bottom` | `margin-block-start` / `margin-block-end` |
| `padding-left` + `padding-right` | `padding-inline` |
| `width` / `height` | `inline-size` / `block-size` |
| `left` / `right` (positioning) | `inset-inline-start` / `inset-inline-end` |

### Sizing and overflow

- `min-width`, `max-width`, `min-height`, `max-height` set limits. `max-width: 100%` keeps images inside their box.
- Avoid fixed `height` on boxes with text: when text grows (zoom, translation) it overflows. Use `min-height`.
- `overflow`: `visible` (default), `hidden`, `auto` (scrollbar only if needed), `clip`.
- `aspect-ratio: 16 / 9` keeps a shape while the width changes.
- `outline` is drawn outside the border and takes **no space**, which is why focus rings use it.

```slide
type: diagram
title: The four layers of a box
steps:
  - caption: "**Content**: the text or image."
    nodes:
      - { id: c, label: "content", x: 3.7, y: 1.5, w: 3.0, h: 1.0, style: ink }
    edges: []
  - caption: "**Padding** inside the border; the background shows through it."
    nodes:
      - { id: p, label: "", x: 2.9, y: 0.9, w: 4.6, h: 2.2, style: mist }
      - { id: c, label: "content", x: 3.7, y: 1.5, w: 3.0, h: 1.0, style: ink }
    edges: []
  - caption: "**Border**, then **margin**: space between this box and the next."
    nodes:
      - { id: m, label: "margin", x: 1.3, y: 0.0, w: 7.8, h: 4.0, style: teal }
      - { id: b, label: "border", x: 2.3, y: 0.45, w: 5.8, h: 3.1, style: accent }
      - { id: p, label: "", x: 2.9, y: 0.9, w: 4.6, h: 2.2, style: mist }
      - { id: c, label: "content", x: 3.7, y: 1.5, w: 3.0, h: 1.0, style: ink }
    edges: []
notes: |
  Open DevTools → Computed on any element and hover each layer of the box diagram.
```

```slide
type: compare
title: box-sizing
left:
  label: content-box
  color: accent
  title: "width = content only"
  items:
    - "200 + 2×20 padding + 2×5 border"
    - "= 250px on screen"
    - "The browser default"
right:
  label: border-box
  color: teal
  title: "width = the whole box"
  items:
    - "200px on screen"
    - "Padding fits inside"
    - "Set it on everything"
notes: |
  Section 2 of code/examples/04-box-model shows both boxes. Measure them with the DevTools ruler.
```

```slide
type: code
title: Logical properties flip in Arabic
lang: css
file: styles.css
steps:
  - caption: "**Physical**: always left, even in right-to-left text."
    code: |
      .note {
        padding-left: 1rem;
        border-left: 4px solid #1fae9e;
      }
  - caption: "**Logical**: the start side of the line: left in English, right in Arabic."
    code: |
      .note {
        padding-inline-start: 1rem;
        border-inline-start: 4px solid #1fae9e;
      }
notes: |
  For bilingual Egyptian sites this is a big win: one stylesheet for both directions. React apps with i18n rely on it.
```

::: ar
كل عنصر صندوق من أربع طبقات: المحتوى، ثم الـ padding داخل الحد (تظهر فيه الخلفية)، ثم الـ border، ثم الـ margin خارج الحد وهو شفاف دائمًا.
افتراضيًا `width` يحدد المحتوى فقط فيُضاف الـ padding والـ border فوقه. مع `box-sizing: border-box` يشمل العرض كل شيء، ونضعه على كل العناصر.
الـ margins الرأسية بين العناصر تندمج في الأكبر منها، ولا يحدث ذلك داخل Flexbox وGrid.
الـ logical properties مثل `padding-inline-start` تتبع اتجاه القراءة فتنقلب تلقائيًا في العربية: ستايل واحد للغتين.
تجنب الارتفاع الثابت للصناديق التي بها نص واستخدم `min-height`، و`aspect-ratio` للحفاظ على الشكل، والـ outline لا يأخذ مساحة.
:::

```slide
type: section
title: Positioning
subtitle: relative, absolute, fixed, sticky and z-index
```

## Positioning

`position` takes an element out of the normal flow, fully or partly, and places it with `top`, `right`, `bottom`,
`left` (or `inset`, and logical `inset-inline-start`…).

| Value | Positioned relative to | Keeps its space? | Typical use |
|---|---|---|---|
| `static` | (not positioned: the default) | Yes | Everything |
| `relative` | Its own normal position | **Yes** | Small nudges; making a parent the reference for `absolute` children |
| `absolute` | The nearest **positioned** ancestor (or the page) | No | Badges on cards, icons in inputs, dropdowns, tooltips |
| `fixed` | The browser window | No | Chat buttons, cookie banners, modal backdrops |
| `sticky` | Normal flow until a threshold, then sticks inside its parent | Yes | Sticky headers, table headers, section titles |

### The relative + absolute pattern

To place a badge in the corner of a card, make the **card** `position: relative` (it becomes the containing block) and
the badge `position: absolute; top: …; inset-inline-end: …`. Without a positioned ancestor, the badge jumps to the corner
of the page.

### Sticky gotchas

`position: sticky` needs a threshold (`top: 0`), and stops working if an ancestor has `overflow: hidden`. It only sticks
within its parent's box.

### z-index and stacking contexts

`z-index` decides which of two overlapping elements is in front, but only for positioned elements (and flex/grid
items). Bigger numbers are in front... **within the same stacking context**. A new stacking context is created by
`position` + `z-index`, `opacity` below 1, `transform`, `filter`, `isolation: isolate` and a few others. A child can
never escape its parent's context: `z-index: 9999` inside a parent with `z-index: 1` still stays behind a sibling with
`z-index: 2`. Use a small, documented scale (for example 10 header, 20 dropdown, 30 modal).

### Fixed and sticky elements and accessibility

Fixed headers and banners must not cover the element that has keyboard focus (WCAG 2.2 "focus not obscured"). Add
`scroll-padding-top` on `html` equal to the header's height so links to `#sections` and focused elements land below it.

```slide
type: diagram
title: Where does an absolute element go?
steps:
  - caption: "The badge is **position: absolute**..."
    nodes:
      - { id: page, label: "", x: 0.5, y: 0.0, w: 9.4, h: 4.0, style: mist }
      - { id: pl, label: "page", x: 0.7, y: 3.25, w: 1.4, h: 0.55, style: mist }
      - { id: badge, label: "badge", x: 8.2, y: 0.2, w: 1.5, h: 0.6, style: accent }
    edges: []
  - caption: "...with no positioned ancestor it goes to the **page** corner."
    nodes:
      - { id: page, label: "", x: 0.5, y: 0.0, w: 9.4, h: 4.0, style: mist }
      - { id: pl, label: "page", x: 0.7, y: 3.25, w: 1.4, h: 0.55, style: mist }
      - { id: card, label: "card", x: 2.6, y: 0.7, w: 3.8, h: 2.6, style: ink }
      - { id: badge, label: "badge", x: 8.2, y: 0.2, w: 1.5, h: 0.6, style: accent }
    edges: []
  - caption: "Give the card **position: relative**: now the badge sits in the card's corner."
    nodes:
      - { id: page, label: "", x: 0.5, y: 0.0, w: 9.4, h: 4.0, style: mist }
      - { id: pl, label: "page", x: 0.7, y: 3.25, w: 1.4, h: 0.55, style: mist }
      - { id: card, label: "card (relative)", x: 2.6, y: 0.7, w: 3.8, h: 2.6, style: ink }
      - { id: badge, label: "badge", x: 4.7, y: 0.9, w: 1.5, h: 0.6, style: accent }
    edges: []
notes: |
  Demo in code/examples/05-positioning: remove position: relative from .card in DevTools and watch the badge jump.
```

```slide
type: code
title: Three positioning patterns
lang: css
file: styles.css
steps:
  - caption: "**Badge**: absolute inside a relative card."
    code: |
      .card { position: relative; }
      .badge {
        position: absolute;
        top: 1rem;
        inset-inline-end: 1rem;
      }
  - caption: "**Sticky header**: scrolls until top: 0, then sticks."
    code: |
      .site-header {
        position: sticky;
        top: 0;
        z-index: 10;
      }
      html { scroll-padding-top: 4rem; }
  - caption: "**Fixed button**: always in the window's corner."
    code: |
      .help {
        position: fixed;
        bottom: 1rem;
        right: 1rem;
      }
notes: |
  scroll-padding-top stops anchor links and focused elements from hiding under the sticky header.
```

```slide
type: bullets
title: z-index without surprises
items:
  - "Works on **positioned** elements and flex/grid items"
  - "Bigger is in front, but only **inside the same stacking context**"
  - "opacity, transform, filter create new contexts"
  - "A child can't escape its parent's context"
  - "Keep a small scale: 10 header, 20 dropdown, 30 modal"
visual:
  code: |
    :root {
      --z-header: 10;
      --z-dropdown: 20;
      --z-modal: 30;
    }
    .site-header { z-index: var(--z-header); }
  lang: css
  file: styles.css
notes: |
  The "z-index: 9999 doesn't work" question always comes up. The answer is always a stacking context.
```

::: ar
`position` يخرج العنصر من التدفق الطبيعي كليًا أو جزئيًا ونحدد مكانه بـ top/right/bottom/left أو inset.
`relative` يتحرك من مكانه ويحتفظ بمساحته، و`absolute` بالنسبة لأقرب أب له position، و`fixed` بالنسبة للنافذة، و`sticky` يتحرك طبيعيًا ثم يلتصق عند حد معين.
النمط الأشهر: الكارت `relative` والشارة `absolute` في ركنه. بدون أب له position تقفز الشارة لركن الصفحة.
الـ `z-index` يعمل فقط داخل نفس الـ stacking context، وopacity وtransform وfilter تنشئ contexts جديدة، فالـ 9999 لن يفيد أحيانًا.
الهيدر الثابت يجب ألا يغطي العنصر المركز عليه، فنضيف `scroll-padding-top`.
:::

```slide
type: section
title: Pseudo Classes and Elements
subtitle: States and parts, without extra HTML
```

## Pseudo Classes and Elements

- A **pseudo-class** (one colon) selects an element **in a state**: `:hover`, `:focus-visible`, `:checked`,
  `:disabled`, `:nth-child(2)`.
- A **pseudo-element** (two colons) selects a **part** of an element, or creates one: `::before`, `::after`,
  `::first-letter`, `::marker`.

### Pseudo-classes for forms and interaction

| Pseudo-class | Matches |
|---|---|
| `:hover`, `:active` | Mouse over, being pressed. Touch screens don't really hover: never hide essential things behind `:hover` |
| `:focus`, `:focus-visible`, `:focus-within` | Has focus; focus from the keyboard; the element or a descendant has focus |
| `:checked`, `:indeterminate` | Checked checkboxes and radio buttons |
| `:disabled`, `:enabled`, `:read-only` | Form control states |
| `:required`, `:optional` | Required fields |
| `:valid`, `:invalid`, `:user-invalid` | Validity; `:user-invalid` waits until the user has interacted |
| `:placeholder-shown` | The field is empty and shows its placeholder |
| `:target` | The element whose id is in the URL (`#delivery`) |

### Pseudo-elements

| Pseudo-element | Selects |
|---|---|
| `::before`, `::after` | A generated box at the start or end of the content (needs `content`) |
| `::first-letter`, `::first-line` | Drop caps, a bold first line |
| `::marker` | List bullets and numbers |
| `::placeholder` | Placeholder text (it still needs 4.5:1 contrast) |
| `::selection` | Selected text |
| `::file-selector-button` | The button of `<input type="file">` |
| `::backdrop` | The layer behind a `<dialog>` opened as a modal |

### ::before and ::after

- They need a `content` property, even an empty one: `content: ""`.
- They're **inline** by default; give them `display: block` or position them.
- They're for **decoration**: lines, icons, quote marks, a stretched link, tooltips. Screen readers often read their
  text, so give decorative text an empty alternative: `content: "★" / "";`.
- They don't work on **replaced elements** like `<img>`, `<input>` and `<br>`.

`content: attr(data-tip)` shows an attribute's value: a tooltip with no extra element.

```slide
type: compare
title: "Pseudo-class or pseudo-element?"
left:
  label: ":one colon"
  color: accent
  title: "Pseudo-class: a state"
  items:
    - "`:hover`, `:focus-visible`, `:checked`"
    - "`:nth-child(2)`, `:user-invalid`"
    - "The whole element"
right:
  label: "::two colons"
  color: teal
  title: "Pseudo-element: a part"
  items:
    - "`::before`, `::after`, `::marker`"
    - "`::first-letter`, `::placeholder`"
    - "A piece of the element, or a new box"
notes: |
  Old CSS wrote :before with one colon; it still works, but use two colons for pseudo-elements.
```

```slide
type: code
title: Decorations with ::before and ::after
lang: css
file: styles.css
steps:
  - caption: "An **accent line** under a heading."
    code: |
      .fancy::after {
        content: "";
        display: block;
        width: 3rem;
        height: 4px;
        background: #ff6b3d;
      }
  - caption: "A **label** from text; empty alt so it isn't read."
    code: |
      .required::after {
        content: " *" / "";
        color: #b91c1c;
      }
  - caption: "A **tooltip** from a data attribute."
    code: |
      .tip { position: relative; }
      .tip::after {
        content: attr(data-tip);
        position: absolute;
        bottom: calc(100% + 8px);
        opacity: 0;
      }
      .tip:hover::after,
      .tip:focus-visible::after { opacity: 1; }
notes: |
  Open code/examples/06-pseudo. The tooltip shows on hover AND keyboard focus. The text is also in a visually-hidden span
  linked with aria-describedby, so screen readers get it.
```

::: ar
الـ pseudo-class (نقطتان مفردتان) تختار العنصر في حالة معينة مثل `:hover` و`:checked` و`:user-invalid`. والـ pseudo-element (نقطتان مزدوجتان) تختار جزءًا من العنصر أو تنشئ صندوقًا جديدًا مثل `::before` و`::after`.
شاشات اللمس لا تدعم hover فعليًا، فلا تخفِ شيئًا مهمًا خلف `:hover`.
`::before` و`::after` تحتاجان `content` ولو فارغًا، وهما للزينة فقط، وقارئات الشاشة قد تقرأ نصهما فنعطيه بديلًا فارغًا. ولا تعملان على `<img>` و`<input>`.
`content: attr(data-tip)` يعرض قيمة attribute لعمل tooltip بدون عناصر إضافية.
:::

```slide
type: section
title: Styling Images with Pseudo-classes
subtitle: object-fit, avatars and hover effects
```

## Styling Images with Pseudo-classes

### Making photos fit

Product photos come in different shapes. To show them all at one size without stretching:

```css
.product img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;          /* fill the box and crop the edges */
  object-position: center;
}
```

`object-fit` works on `<img>` and `<video>` like `background-size` works on backgrounds: `cover` crops, `contain`
letterboxes, `fill` stretches (never what you want).

Always keep `width` and `height` attributes in the HTML (Session 2 of the HTML course): the browser reserves the
space, and the page doesn't jump while images load.

### Shapes and frames

- Circular avatars: equal width and height, `object-fit: cover`, `border-radius: 50%`.
- Rounded corners: `border-radius` on the image, or `overflow: hidden` on a rounded parent.
- A ring: `box-shadow: 0 0 0 2px #ff6b3d` (doesn't change the size).

### Hover and focus effects

- **Zoom:** `overflow: hidden` on the link, and `scale: 1.08` on the image on `:hover` **and** `:focus-visible`.
- **Caption overlay:** a positioned caption with a gradient background that slides in with `translate`.
- **Dim the others:** `.gallery:has(a:hover) .tile:not(:hover) img { opacity: 0.4; }`.

Rules: an effect on hover must also appear on keyboard focus; information must never exist **only** on hover (touch
users can't hover); and movement goes in a transition that `prefers-reduced-motion` turns off.

`::before` and `::after` don't work on `<img>`. Put overlays on a wrapper (`<a>`, `<figure>`) instead.

```slide
type: code
title: Same shape, any photo
lang: css
file: styles.css
steps:
  - caption: "A fixed **shape** with aspect-ratio."
    code: |
      .tile img {
        width: 100%;
        aspect-ratio: 4 / 3;
      }
  - caption: "**object-fit: cover** fills it without stretching."
    highlight: "4"
    code: |
      .tile img {
        width: 100%;
        aspect-ratio: 4 / 3;
        object-fit: cover;
      }
  - caption: "**Circle avatars**: square + cover + 50% radius."
    code: |
      .avatar {
        width: 72px;
        height: 72px;
        object-fit: cover;
        border-radius: 50%;
      }
notes: |
  Section 1 of code/examples/07-images compares fill, cover and contain on the same wide image.
```

```slide
type: code
title: A hover and focus zoom
lang: css
file: styles.css
steps:
  - caption: "The link **clips** the zoomed photo."
    code: |
      .tile a {
        display: block;
        overflow: hidden;
        border-radius: 12px;
      }
  - caption: "**Zoom** on hover AND keyboard focus."
    highlight: "7-12"
    code: |
      .tile a {
        display: block;
        overflow: hidden;
        border-radius: 12px;
      }

      .tile img { transition: scale 0.4s ease; }

      .tile a:hover img,
      .tile a:focus-visible img {
        scale: 1.08;
      }
  - caption: "**Dim the others** with :has()."
    code: |
      .gallery:has(a:hover) .tile:not(:hover) img {
        opacity: 0.4;
        filter: grayscale(1);
      }
notes: |
  Tab through the tiles in the example: the keyboard user gets the same effect as the mouse user.
```

::: ar
لعرض صور بأشكال مختلفة بنفس الحجم: `aspect-ratio` لتحديد الشكل و`object-fit: cover` للملء بدون تمطيط. واحتفظ بـ width وheight في الـ HTML لمنع قفز الصفحة.
الصور الدائرية: عرض وارتفاع متساويان مع cover و`border-radius: 50%`.
تأثيرات hover: تكبير الصورة داخل رابط عليه `overflow: hidden`، وتعليق ينزلق، وتعتيم الصور الأخرى بـ `:has()`.
القواعد: أي تأثير عند hover يظهر أيضًا عند التركيز بالكيبورد، ولا معلومة تظهر فقط عند hover، والحركة تتوقف مع reduced motion. و`::before` لا يعمل على `<img>`.
:::

```slide
type: section
title: Transitions
subtitle: Smooth changes between two states
```

## Transitions

A **transition** animates a property when its value changes, for example from the normal state to `:hover`.

```css
.btn {
  background: #14162b;
  transition: background-color 0.25s ease;   /* property, duration, timing function, delay */
}
.btn:hover { background: #ff6b3d; }
```

| Part | Example | Notes |
|---|---|---|
| `transition-property` | `background-color`, `translate`, `all` | Name the properties; `all` can animate things you didn't mean to |
| `transition-duration` | `0.2s`, `300ms` | UI feedback: 150–300 ms. Longer feels slow |
| `transition-timing-function` | `ease`, `linear`, `ease-in-out`, `cubic-bezier(…)`, `steps(4)` | The speed curve |
| `transition-delay` | `0.1s` | Wait before starting |

Put the transition on the **base** state, so it runs both ways (in and out).

### What can be transitioned

Properties with values in between: colours, lengths, `opacity`, `transform`/`translate`/`scale`/`rotate`, `box-shadow`,
`filter`. Not `display` or `height: auto` by default. Newer browsers can animate those with `transition-behavior:
allow-discrete`, `interpolate-size: allow-keywords` and `@starting-style`; older browsers just switch instantly, which
is a fine fallback.

### Performance

`transform` and `opacity` can be animated by the GPU without recalculating the layout, so they stay smooth. Animating
`width`, `height`, `top` or `margin` makes the browser lay out the page again on every frame. Prefer `translate` to
move and `scale` to grow.

### Reduced motion

Some users get dizzy or sick from movement. Remove or shorten movement when they ask for it:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    transition-duration: 0.01ms !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
  }
}
```

(One of the few good uses of `!important`.) Colour fades are usually fine to keep; it's movement that hurts.

```slide
type: code
title: A transition in four parts
lang: css
file: styles.css
steps:
  - caption: "Two **states**: the change is instant."
    code: |
      .btn { background: #14162b; }
      .btn:hover { background: #ff6b3d; }
  - caption: "A **transition** on the base state: property, duration, timing."
    highlight: "3"
    code: |
      .btn {
        background: #14162b;
        transition: background-color 0.25s ease;
      }
      .btn:hover { background: #ff6b3d; }
  - caption: "**Several properties**, each with its own duration."
    code: |
      .card {
        transition:
          translate 0.2s ease,
          box-shadow 0.2s ease,
          border-color 0.4s ease;
      }
      .card:hover {
        translate: 0 -4px;
        box-shadow: 0 10px 24px rgb(20 22 43 / 15%);
      }
notes: |
  Open code/examples/08-transitions and hover the grey tracks to compare timing functions.
```

```slide
type: compare
title: What to animate
left:
  label: Smooth
  color: teal
  title: transform and opacity
  items:
    - "`translate`, `scale`, `rotate`"
    - "`opacity`, `filter`"
    - "No layout recalculation"
right:
  label: Janky
  color: danger
  title: Layout properties
  items:
    - "`width`, `height`, `top`, `margin`"
    - "Page laid out on every frame"
    - "Stutters on slower phones"
notes: |
  Show DevTools → Performance or Rendering → "Paint flashing" if time allows.
```

::: ar
الـ transition يحرك التغيير في قيمة خاصية، مثل الانتقال من الحالة العادية إلى hover. أجزاؤه: الخاصية، والمدة (150 إلى 300 ميلي ثانية لتفاعلات الواجهة)، ومنحنى السرعة، والتأخير.
نضع الـ transition على الحالة الأساسية ليعمل في الاتجاهين. ونسمّي الخصائص بدل `all`.
لا يمكن تحريك `display` أو `height: auto` افتراضيًا، والمتصفحات الحديثة تدعمها بخصائص جديدة، والقديمة تتبدل فورًا وهذا مقبول.
`transform` و`opacity` سلسان لأنهما لا يعيدان حساب التخطيط، أما `width` و`top` فيسببان تقطيعًا.
مع `prefers-reduced-motion` نلغي الحركة لمن يعانون من الدوار.
:::

```slide
type: section
title: Transforms
subtitle: Move, rotate, scale and skew without moving the layout
```

## Transforms

Transforms change how an element is **drawn** without changing the layout: neighbours don't move, and the element's
original space stays reserved.

### Individual transform properties (modern)

```css
.box {
  translate: 20px -10px;     /* move */
  rotate: 15deg;             /* turn */
  scale: 1.2;                /* grow or shrink */
}
```

Each can be transitioned on its own, which avoids overwriting one transform with another.

### The transform property

`transform` takes a list of functions, applied **right to left**: `translateX()`, `translateY()`, `rotate()`,
`scale()`, `skewX()`, `skewY()`, `matrix()`, and 3D versions (`rotateY()`, `translateZ()`, `perspective()`). Order
matters: `rotate(45deg) translateX(100px)` is not the same as `translateX(100px) rotate(45deg)`.

| Function | Units |
|---|---|
| translate | Lengths or % (of the element's **own** size): `translate(-50%, -50%)` centres a positioned element |
| rotate | `deg`, `turn` (`0.25turn` = 90°) |
| scale | A number: `1` = normal, `1.1` = 10% bigger, `-1` = mirrored |
| skew | Angles |

### transform-origin

The point the transform happens around: `center` by default; `top left`, `bottom`, `20% 80%`.

### 3D

- `perspective` on the parent sets the "camera distance" (smaller = stronger effect).
- `transform-style: preserve-3d` keeps children in 3D space.
- `backface-visibility: hidden` hides the back of a flipped element: the card flip.

Mirror direction-sensitive icons in Arabic with `[dir="rtl"] .arrow { scale: -1 1; }`.

```slide
type: code
title: Transforms in practice
lang: css
file: styles.css
steps:
  - caption: "**Individual properties**: move, turn, grow."
    code: |
      .demo:hover .a { translate: 20px -15px; }
      .demo:hover .b { rotate: 25deg; }
      .demo:hover .c { scale: 1.3; }
  - caption: "**transform** with functions, applied right to left."
    code: |
      .demo:hover .d {
        transform: translateY(-10px) rotate(-6deg) scale(1.1);
      }
  - caption: "**transform-origin**: rotate around a corner."
    code: |
      .e { transform-origin: top left; }
      .demo:hover .e { rotate: 20deg; }
notes: |
  Open code/examples/09-transforms. Point out that the neighbouring boxes never move.
```

```slide
type: code
title: A 3D card flip
lang: css
file: styles.css
steps:
  - caption: "**perspective** on the parent: the camera distance."
    code: |
      .flip { perspective: 800px; }
      .flip-inner {
        transform-style: preserve-3d;
        transition: transform 0.6s ease;
      }
  - caption: "Hide the **back** of each face; turn the back face round."
    code: |
      .face { backface-visibility: hidden; }
      .back { transform: rotateY(180deg); }
  - caption: "Flip on **hover and focus**."
    code: |
      .flip:hover .flip-inner,
      .flip:focus-visible .flip-inner {
        transform: rotateY(180deg);
      }
notes: |
  The card is focusable (tabindex="0") and has an aria-label, so keyboard users can flip it too.
```

::: ar
الـ transforms تغير طريقة رسم العنصر بدون تغيير التخطيط: العناصر المجاورة لا تتحرك.
الخصائص الحديثة المنفصلة `translate` و`rotate` و`scale` يمكن تحريك كل منها وحده. والخاصية `transform` تأخذ دوال تُطبق من اليمين لليسار والترتيب مهم.
`translate` بالنسبة المئوية يكون من حجم العنصر نفسه، و`transform-origin` نقطة الدوران.
الـ 3D: `perspective` على الأب، و`preserve-3d`، و`backface-visibility: hidden` لعمل قلب الكارت.
في العربية نعكس الأيقونات الاتجاهية بـ `scale: -1 1`.
:::

```slide
type: section
title: Accessible Navigation Activity
subtitle: A menu that works for mouse, keyboard and screen readers
```

## Accessible Navigation Activity

Students work in pairs on `code/activity/accessible-nav/`. The HTML and a short `menu.js` are done: a **disclosure**
pattern, where a `<button>` with `aria-expanded` shows and hides a list of links. They write the CSS, then test the
menu four ways.

### Why a button, not a link or hover?

- Hover menus fail on touch screens and are hard for people with tremors (the menu closes when the pointer slips).
- A `<button>` is focusable, works with Enter and Space, and announces "collapsed / expanded" through `aria-expanded`.
- Escape closes the menu and returns focus to the button.

### What students style

1. Header and nav layout with Flexbox; links and the button with the same look and 44 px targets.
2. Hover, `:focus-visible` (3:1 contrast) and `aria-current="page"` styles.
3. The submenu positioned under its button with `position: absolute` and a `z-index`.
4. The chevron rotated from `button[aria-expanded="true"]`: CSS reads the ARIA state.
5. A skip link; reduced motion; a visible border in forced colours.

### Testing

Mouse; keyboard only (Tab, Enter, Escape); a screen reader (NVDA on Windows, VoiceOver on Mac/iPhone, Narrator);
200% zoom; contrast in DevTools.

::: tip
Pick one pair to demonstrate with a screen reader at the end. Hearing "Shop, button, collapsed" then "expanded"
makes ARIA states concrete in a way slides can't.
:::

```slide
type: code
title: The disclosure button
lang: html
file: index.html
steps:
  - caption: "A real **button** that controls the menu."
    code: |
      <button type="button" class="menu-button"
              aria-expanded="false" aria-controls="shop-menu">
        Shop <span class="chevron" aria-hidden="true">▾</span>
      </button>
  - caption: "The menu is **hidden** until the button opens it."
    code: |
      <ul class="submenu" id="shop-menu" hidden>
        <li><a href="/keyboards">Keyboards and mice</a></li>
        <li><a href="/audio">Audio</a></li>
      </ul>
notes: |
  menu.js toggles aria-expanded and the hidden attribute, and handles Escape and clicks outside.
```

```slide
type: code
title: CSS that reads ARIA states
lang: css
file: styles.css
steps:
  - caption: "**Position** the submenu under its button."
    code: |
      .has-menu { position: relative; }
      .submenu {
        position: absolute;
        top: calc(100% + 0.25rem);
        left: 0;
        z-index: 20;
      }
  - caption: "**Rotate the chevron** from aria-expanded: no extra class."
    code: |
      .chevron { transition: rotate 0.2s ease; }
      .menu-button[aria-expanded="true"] .chevron {
        rotate: 180deg;
      }
notes: |
  If the CSS uses the ARIA attribute, the visual state can never disagree with what screen readers announce.
```

```slide
type: lab
label: Activity
title: "Activity: accessible navigation"
goal: Style a disclosure menu that works for everyone, then prove it.
tasks:
  - "Flex header; links and button look the same, 44px tall"
  - "Hover, :focus-visible, aria-current styles"
  - "Submenu: absolute, z-index, shadow"
  - "Chevron rotates from aria-expanded"
  - "Skip link; reduced motion; forced colours"
starter: code/activity/accessible-nav/
done:
  - "Works with mouse, keyboard and a screen reader"
  - "Readable at 200% zoom"
notes: |
  Solution in code/activity-solution/accessible-nav/. Common slip: the submenu clipped by overflow: hidden on the header.
```

::: ar
في النشاط يعمل الطلاب في أزواج على قائمة تنقل بنمط disclosure: زر عليه `aria-expanded` يظهر ويخفي قائمة روابط. الـ HTML والـ JavaScript جاهزان والمطلوب الـ CSS.
لماذا زر وليس hover؟ قوائم الـ hover تفشل على اللمس وصعبة لمن لديهم رعشة، والزر يعمل بالكيبورد ويعلن "مطوي/مفتوح" لقارئات الشاشة، وEscape يغلق ويعيد التركيز للزر.
يختبر الطلاب بالماوس والكيبورد وقارئ الشاشة وتكبير 200%. اختر زوجًا في النهاية ليعرض بقارئ الشاشة، لأن سماع "collapsed" ثم "expanded" يوضح فكرة ARIA أكثر من أي شريحة.
:::

```slide
type: lab
label: Task
title: "Task: product card"
goal: One card that uses everything from today.
tasks:
  - "Box model: width, padding, radius, shadow"
  - "Image: aspect-ratio + object-fit"
  - "Badge: absolute in the corner"
  - "Stretched link with ::after; accent line under the name"
  - "Lift on :hover and :focus-within, with transitions"
starter: code/tasks/01-product-card/
done:
  - "The button still works over the stretched link"
  - "No movement with reduced motion"
notes: |
  The stretched-link pattern makes the whole card clickable while keeping one link in the HTML. The button needs
  position: relative and z-index: 1 to stay clickable.
```

::: task Task: Product card
Style `code/tasks/01-product-card/` without changing the HTML: box model, an image with `aspect-ratio` and
`object-fit`, an absolutely positioned badge, a stretched link (`::after` covering the card), an accent line with
`::after`, a lift effect on `:hover` and `:focus-within` with transitions, and reduced-motion support.
:::

::: solution
```css
.product-card { position: relative; width: 300px; padding: 0.75rem; border-radius: 14px; background: #fff;
  box-shadow: 0 2px 8px rgb(20 22 43 / 8%); transition: translate 0.2s ease, box-shadow 0.2s ease; }
.product-card:hover, .product-card:focus-within { translate: 0 -4px; box-shadow: 0 14px 28px rgb(20 22 43 / 16%); }
.product-link::after { content: ""; position: absolute; inset: 0; border-radius: inherit; }
.product-link:focus-visible { outline: none; }
.product-link:focus-visible::after { outline: 3px solid #1fae9e; outline-offset: 3px; }
.product-card img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; border-radius: 10px; }
.badge { position: absolute; top: 1.25rem; inset-inline-start: 1.25rem; z-index: 1; }
.add { position: relative; z-index: 1; min-height: 44px; }
@media (prefers-reduced-motion: reduce) { .product-card { transition: none; } }
```
Full file: `code/solutions/01-product-card/styles.css`.
:::

## Homework Two Description

Students build a ShopLite landing section: a hero banner and a product section. Full brief and grading:
`code/assignments/homework-two/README.md`.

1. A hero banner with a background photo, a gradient overlay for 4.5:1 text contrast, a colour fallback, and
   `background-size: cover`.
2. `box-sizing: border-box` everywhere, consistent spacing, logical properties on the cards.
3. A sticky header and a positioned sale badge.
4. At least four product cards: `aspect-ratio` and `object-fit` images, the stretched-link pattern, hover and focus effects
   with transforms and transitions.
5. At least two decorative pseudo-elements, plus `::selection` or `::placeholder`.
6. The accessible disclosure navigation from the activity.
7. `prefers-reduced-motion` and `forced-colors` support.

```slide
type: lab
label: Homework two
title: "Homework two: hero and products"
goal: A ShopLite landing section that looks good and works for everyone.
tasks:
  - "Hero: photo + overlay + fallback colour"
  - "Box model, logical properties, sticky header"
  - "4+ cards: object-fit, stretched link, hover/focus"
  - "Two pseudo-element decorations"
  - "Accessible menu; motion and contrast preferences"
starter: code/assignments/homework-two/
done:
  - "Text contrast 4.5:1 over the hero"
  - "Keyboard and reduced-motion tested"
notes: |
  Grading table in the README. Session 3 makes this page responsive, so ask students to keep it.
```

::: ar
الواجب الثاني: قسم رئيسي لـ ShopLite فيه بانر بصورة خلفية مع تدرج لضمان تباين 4.5:1 ولون بديل، وهيدر ثابت، وأربعة كروت منتجات على الأقل بصور متناسقة ورابط ممتد وتأثيرات hover وfocus، وزخرفتان بالـ pseudo-elements، وقائمة النشاط، ودعم تقليل الحركة والتباين العالي.
اطلب الاحتفاظ بالصفحة لأننا سنجعلها responsive في السيشن الثالثة.
:::

::: mistakes
- Forgetting `position: relative` on the parent of an absolutely positioned badge.
- Raising `z-index` to 9999 instead of finding the stacking context that traps the element.
- A fixed `height` on a text box, so the text overflows at 200% zoom.
- Text over a photo without an overlay, so contrast fails on light parts of the image.
- `transition: all`, or animating `width`/`top` instead of `translate`/`scale`.
- Effects or information that appear only on `:hover`, so keyboard and touch users miss them.
- Writing vendor prefixes by hand, or copying old prefixed code.
- Expecting `::before` to work on an `<img>`.
:::

```slide
type: quiz
question: "A card has width: 300px, padding: 20px and a 2px border, with the default box-sizing. How wide is it on screen?"
options:
  - "300px"
  - "320px"
  - "344px"
  - "304px"
answer: 2
explain: "content-box adds padding and border to the width: 300 + 2×20 + 2×2 = 344px. With border-box it would be 300px."
```

```slide
type: quiz
question: "A badge with position: absolute; top: 0; right: 0 appears in the corner of the page instead of its card. Why?"
options:
  - "The badge needs z-index"
  - "The card isn't positioned (needs position: relative)"
  - "absolute only works inside Grid"
  - "top and right must be in %"
answer: 1
explain: "An absolute element is placed inside its nearest positioned ancestor. Without one, it uses the page."
```

```slide
type: quiz
question: "Which properties are best to animate for smooth movement?"
options:
  - "top and left"
  - "width and height"
  - "translate and opacity"
  - "margin and padding"
answer: 2
explain: "transform/translate and opacity don't trigger layout, so the browser can animate them smoothly."
```

```slide
type: recap
items:
  - "Fallbacks, @supports and Autoprefixer, not hand-written prefixes"
  - "Backgrounds with overlays; opacity fades everything"
  - "Focus, contrast, 24px targets, motion and colour preferences"
  - "Box model with border-box; logical properties flip in Arabic"
  - "relative + absolute; sticky headers; stacking contexts"
  - "Pseudo-elements decorate; transitions and transforms respect reduced motion"
notes: |
  Next session: responsive design with media queries, fluid layouts, frameworks, and responsive images.
```

::: discussion
1. When is a CSS background image the right choice, and when should it be an `<img>`?
2. Why do hover-only menus cause problems, and for whom?
3. A designer wants a large parallax animation on the home page. How do you make it acceptable for everyone?
4. Why do bilingual (Arabic/English) sites benefit from logical properties?
:::

::: quiz
1. What does `@supports` do? Give an example.
2. What's the difference between `opacity: 0.5` and `background: rgb(0 0 0 / 50%)`?
3. Name four user-preference media queries.
4. What does `box-sizing: border-box` change?
5. When do vertical margins collapse?
6. How do `relative`, `absolute`, `fixed` and `sticky` differ?
7. Why might `z-index: 9999` not bring an element to the front?
8. What is the difference between a pseudo-class and a pseudo-element?
9. Why animate `translate` instead of `top`?
:::

::: answers
1. It applies rules only if the browser supports a feature: `@supports selector(:has(img)) { … }` or `@supports (display: grid) { … }`.
2. `opacity` makes the whole element (text and children too) transparent; the transparent colour affects only that background.
3. `prefers-reduced-motion`, `prefers-color-scheme`, `prefers-contrast`, `forced-colors`.
4. `width` and `height` include padding and border, so the box is exactly the size you set.
5. Between adjacent block siblings, and between a parent and its first/last child, in normal flow (not in Flexbox or Grid containers).
6. `relative` moves from its own place and keeps its space; `absolute` is placed in the nearest positioned ancestor and leaves the flow; `fixed` is placed in the window; `sticky` stays in the flow until a threshold, then sticks inside its parent.
7. It may be inside a stacking context (created by a parent with `z-index`, `opacity`, `transform`…) that is itself behind another element.
8. A pseudo-class selects an element in a state (`:hover`); a pseudo-element selects or creates a part of an element (`::before`).
9. `translate` doesn't trigger layout, so it's smooth; `top` makes the browser lay out the page on every frame.
:::
