---
track: React Track
course: CSS Essentials
courseShort: CSS
courseNo: "03"
session: 1
title: Introduction to CSS3
subtitle: The cascade, colour, text, display, Grid, Flexbox and selectors
glyph: "{ }"
version: "1.0"
objectives:
  - Add CSS to a page the right way and explain how the cascade picks a winning declaration
  - Use colours (hex, `rgb()`, `hsl()`, `oklch()`) with enough contrast, and style text with relative units
  - Explain `display`, the difference between block and inline, and the four ways to hide an element
  - Build simple layouts with Grid (two directions) and Flexbox (one direction)
  - Style links (all states, including focus), lists and a navigation bar
  - Target elements precisely with combinators, pseudo-classes and attribute selectors
prerequisites:
  - "HTML5 Essentials: semantic tags, lists, links, forms"
  - "VS Code with Live Server; Chrome, Edge or Firefox DevTools"
materials:
  - "`slides.pptx`: presentation deck"
  - "`code/examples/`: three ways to add CSS, cascade, colours, text, display, Grid, Flexbox, links and lists, selectors, attribute selectors, navigation"
  - "`code/tasks/` and `code/solutions/`: style an article; navigation and product grid"
  - "`code/assignments/homework-one/`: style your profile page"
outline:
  - Cascading Style Sheets
  - Reviewing the "Cascading" of CSS
  - Colors
  - Styling Your Text
  - Applying Style
  - Display and Visibility
  - The Display Property
  - "Display: Grid"
  - "Display: Flex"
  - Styling Links and Lists
  - Advanced Selectors
  - Attribute Selectors
  - Navigation
  - Homework One Description
flow:
  - What CSS is and how to add it
  - The cascade
  - Colours and text
  - Applying style (classes, units, DevTools)
  - Display and visibility
  - Grid and Flexbox
  - Links, lists and navigation
  - Selectors and attribute selectors
  - Tasks, quiz and homework one
titleNotes: |
  Open ShopLite milestone 1 (plain HTML) next to the finished milestone 2 (styled). Same HTML, different CSS:
  that's the whole course in one picture. Ask "what changed?" and list the answers: colours, fonts, layout, spacing.
agendaNotes: |
  This session is wide: it gives students the vocabulary for everything else. Keep each topic practical, always with
  DevTools open. Grid and Flexbox come back in Session 3 (responsive) and Session 4 (advanced).
---

# Introduction to CSS3

HTML describes **what** content is. CSS (Cascading Style Sheets) describes **how it looks**: colours, fonts,
spacing, layout and animation. The same HTML can look completely different with another stylesheet. In this course
students style **ShopLite**, the store they built in plain HTML.

::: tip
Keep DevTools open all session (F12 → **Elements** → **Styles**). Students should click an element and read its rules
before writing new ones. DevTools is the best CSS teacher there is.
:::

::: ar
افتح نسخة ShopLite من كورس HTML (بدون تنسيق) بجانب النسخة المنسقة في نهاية هذا الكورس: نفس الـ HTML بالضبط، والفرق كله في الـ CSS.
الـ HTML يصف ماهية المحتوى، والـ CSS يصف شكله: الألوان والخطوط والمسافات والتخطيط والحركة.
اجعل الطلاب يفتحون DevTools طوال السيشن ويقرأون القواعد قبل كتابة أي قاعدة جديدة.
:::

```slide
type: section
title: Cascading Style Sheets
subtitle: What CSS is, and how to add it to a page
```

## Cascading Style Sheets

A stylesheet is a list of **rules**. Each rule has a **selector** (which elements) and a block of **declarations**
(which properties get which values):

```css
h1 {                    /* selector */
  color: #14162b;       /* declaration: property: value; */
  font-size: 2.5rem;
}
```

- A **property** is what you change (`color`, `margin`, `display`); a **value** is how (`red`, `1rem`, `flex`).
- Each declaration ends with a semicolon. Comments are `/* … */`.
- An invalid declaration is simply **ignored**: the browser skips it and carries on. DevTools shows it with a warning icon.

### CSS3 and "CSS4"

CSS3 was the point where CSS stopped being one big specification and was split into **modules** (Colors, Fonts, Flexbox,
Grid, Selectors…), each with its own level. There will be no "CSS4": modules keep improving on their own, and
browsers add features every few months. Today "CSS3" simply means modern CSS. Check what browsers support on
[caniuse.com](https://caniuse.com) or the **Baseline** label on MDN (Session 2).

### Three ways to add CSS

| Way | Example | When |
|---|---|---|
| **External** stylesheet | `<link rel="stylesheet" href="styles.css" />` in the `<head>` | Always, for real sites: one file styles every page and is cached by the browser |
| Internal `<style>` block | `<style> h1 { color: red; } </style>` in the `<head>` | One-page demos, critical CSS |
| Inline `style` attribute | `<p style="color: red">` | Almost never: not reusable, and it beats your stylesheet |

The browser also has its own **default stylesheet** (the user-agent stylesheet): that's why headings are big and bold
and links are blue before you write any CSS.

```slide
type: code
title: Anatomy of a CSS rule
lang: css
file: styles.css
steps:
  - caption: "A **selector** picks the elements."
    code: |
      .price {

      }
  - caption: "**Declarations**: property, colon, value, semicolon."
    highlight: "2-3"
    code: |
      .price {
        color: #c2410c;
        font-weight: 700;
      }
  - caption: "One rule can target **several selectors**, separated by commas."
    highlight: "1-2"
    code: |
      .price,
      .sale-badge {
        color: #c2410c;
        font-weight: 700;
      }
notes: |
  Show an invalid declaration in DevTools (type "colr: red") to see the warning triangle. CSS fails silently: that's
  why DevTools matters so much.
```

```slide
type: code
title: Linking a stylesheet
lang: html
file: index.html
steps:
  - caption: "**External**: one file for the whole site. Use this."
    highlight: "3"
    code: |
      <head>
        <meta charset="utf-8" />
        <link rel="stylesheet" href="styles.css" />
      </head>
  - caption: "**Internal**: a style block, for one page only."
    highlight: "4-6"
    code: |
      <head>
        <meta charset="utf-8" />
        <link rel="stylesheet" href="styles.css" />
        <style>
          .internal { color: #1fae9e; }
        </style>
      </head>
  - caption: "**Inline**: on one element. Avoid it."
    code: |
      <p style="color: #c2410c;">Only this paragraph</p>
notes: |
  Open code/examples/01-three-ways. Point out the external file in the Network tab: on a second page it's served from
  the cache.
```

::: ar
ملف الـ CSS عبارة عن قواعد: كل قاعدة لها selector يحدد العناصر، ومجموعة declarations كل منها property وقيمة وتنتهي بفاصلة منقوطة.
أي declaration خاطئ يتجاهله المتصفح بصمت، لذلك DevTools مهم جدًا لاكتشاف الأخطاء.
لا يوجد CSS4: الـ CSS مقسم إلى modules تتطور كل منها على حدة، و"CSS3" اليوم تعني الـ CSS الحديث.
ثلاث طرق للإضافة: ملف خارجي بـ `<link>` (الطريقة الصحيحة دائمًا)، أو `<style>` داخل الصفحة، أو `style` على العنصر (تجنبها).
:::

```slide
type: section
title: Reviewing the "Cascading" of CSS
subtitle: When rules disagree, who wins?
```

## Reviewing the "Cascading" of CSS

Several rules often set the same property on the same element. The **cascade** is the algorithm that picks one winner.
It checks, in order:

1. **Origin and importance**: browser defaults < your styles < `!important` declarations.
2. **Cascade layers** (`@layer`): rules in a later layer beat rules in an earlier layer.
3. **Specificity**: the more specific selector wins.
4. **Source order**: if everything else is equal, the **last** rule wins.

### Specificity

Count the selector's parts in three columns: **(ids, classes/attributes/pseudo-classes, elements/pseudo-elements)**.
Compare column by column from the left.

| Selector | Specificity |
|---|---|
| `p` | (0, 0, 1) |
| `.price` | (0, 1, 0) |
| `.card .price` | (0, 2, 0) |
| `ul li a:hover` | (0, 1, 3) |
| `#total` | (1, 0, 0) |
| `style="…"` attribute | beats any selector |
| `:where(.card) p` | (0, 0, 1): `:where()` counts as zero |

One id beats any number of classes. That's why **we style with classes**: ids make rules hard to override later.
Hover a selector in DevTools to see its specificity.

### Inheritance

Some properties are passed down from parent to children: mostly **text** properties (`color`, `font-*`, `line-height`,
`text-align`, `visibility`). Box properties (`margin`, `padding`, `border`, `background`, `width`) are not inherited.
Form controls don't inherit fonts by default, so most projects add `button, input, select, textarea { font: inherit; }`.
The keywords `inherit`, `initial`, `unset` and `revert` control this per property.

### !important

`!important` jumps a declaration above all normal declarations. It hides problems instead of fixing them, and the
only way to beat it is another `!important`. Fix the specificity instead. Acceptable uses: utility classes that must
always win (`.visually-hidden`), and overriding third-party CSS you can't edit.

### Cascade layers

`@layer` lets you decide the order of whole groups of CSS, whatever their specificity. Frameworks use it so your styles
always win over theirs:

```css
@layer reset, base, components, utilities;   /* later layers win */

@layer components {
  .button { background: var(--accent); }
}
```

```slide
type: statement
text: "Origin → layers → specificity → order"
sub: "The cascade checks in this order, and stops at the first difference."
notes: |
  Write the four steps on the board and leave them there for the whole course.
```

```slide
type: code
title: Specificity in practice
lang: css
file: styles.css
steps:
  - caption: "Same specificity (0,1,0): the **later** rule wins."
    code: |
      .order { color: #ff6b3d; }
      .order { color: #1fae9e; }   /* wins */
  - caption: "An **id** (1,0,0) beats a class (0,1,0) and a type (0,0,1), wherever it is."
    code: |
      #special { color: #ff6b3d; }   /* wins */
      .note { color: #4338ca; }
      p { color: #14162b; }
  - caption: "**!important** beats both. Use it almost never."
    code: |
      .warn { color: #dc2626 !important; }   /* wins */
      #loud { color: #14162b; }
notes: |
  Open code/examples/02-cascade. For each paragraph, Inspect and read the crossed-out declarations. Hover the selector
  to show the specificity tooltip.
```

```slide
type: cards
title: Inherited or not?
cards:
  - title: Inherited
    text: "color, font-family, font-size, line-height, text-align, visibility"
    icon: "↓"
    color: teal
  - title: Not inherited
    text: "margin, padding, border, background, width, display"
    icon: "×"
  - title: "Form controls"
    text: "Don't inherit fonts: add font: inherit"
    icon: "⌨"
  - title: Keywords
    text: "inherit, initial, unset, revert"
    icon: "K"
notes: |
  A simple rule: text properties are inherited, box properties are not. Show it with the card in the cascade example.
```

::: ar
عندما تتعارض القواعد، الـ cascade يختار الفائز بالترتيب: المصدر وimportant، ثم الـ layers، ثم الـ specificity، ثم ترتيب الكود (الأخير يفوز).
الـ specificity تُحسب في ثلاث خانات: (id، class/attribute/pseudo-class، element). الـ id الواحد يغلب أي عدد من الـ classes، لذلك ننسق بالـ classes وليس بالـ ids.
الوراثة: خصائص النص تُورث (اللون والخط وارتفاع السطر)، وخصائص الصندوق لا تُورث (margin وpadding وborder وbackground).
`!important` يخفي المشكلة ولا يحلها، فلا تستخدمه إلا نادرًا. والـ `@layer` يرتب مجموعات كاملة من الـ CSS بغض النظر عن الـ specificity.
:::

```slide
type: section
title: Colors
subtitle: Ways to write colour, and how to keep text readable
```

## Colors

Colour is used by `color` (text), `background-color`, `border-color`, `outline-color`, `text-decoration-color`, SVG `fill`
and many more properties.

| Format | Example | Notes |
|---|---|---|
| Named | `tomato`, `white`, `transparent` | 148 names; fine for quick demos |
| Hex | `#ff6b3d`, `#f63`, `#ff6b3d80` | Most common in design files; the last two digits are transparency |
| `rgb()` | `rgb(255 107 61)`, `rgb(255 107 61 / 50%)` | Red, green, blue from 0 to 255 |
| `hsl()` | `hsl(14 100% 62%)` | **Hue** (0–360° on the colour wheel), **saturation**, **lightness**: easy to make lighter or darker shades |
| `oklch()` | `oklch(70% 0.19 40)` | Modern: lightness that matches how people see it, and access to more vivid screen colours |
| `currentColor` | `border: 2px solid currentColor` | "The current text colour": icons and borders follow the text |
| `color-mix()` | `color-mix(in oklch, #ff6b3d, white 40%)` | Mix two colours: tints, shades, hover states |

The modern syntax uses **spaces** and a slash for transparency: `rgb(255 107 61 / 50%)`. The older comma syntax
(`rgba(255, 107, 61, 0.5)`) still works everywhere; you'll see both.

### Transparency

- An alpha value in the colour (`rgb(0 0 0 / 50%)`) makes **only that colour** transparent.
- `opacity: 0.5` makes the **whole element** transparent, children included (Session 2).

### Contrast

Text must stand out from its background. WCAG asks for a contrast ratio of at least **4.5:1** for normal text and **3:1**
for large text (about 24 px, or 19 px bold) and for icons and borders that carry meaning. Light grey placeholder-style
text is the most common failure. DevTools shows the ratio when you click a colour swatch, with a ✓ or ✗.

Never use colour **alone** to carry meaning (red = error): add text or an icon too, for colour-blind users.

```slide
type: bullets
title: One orange, many ways
items:
  - "**Hex:** `#ff6b3d`, the usual format in design files"
  - "**rgb():** `rgb(255 107 61 / 50%)` adds transparency"
  - "**hsl():** hue, saturation, lightness: easy shades"
  - "**oklch():** modern, perceptually even lightness"
  - "**currentColor** and **color-mix()** for related colours"
visual:
  code: |
    .btn {
      background: hsl(14 100% 62%);
    }
    .btn:hover {
      background: hsl(14 100% 52%);
    }
  lang: css
  file: styles.css
notes: |
  Open code/examples/03-colors. In DevTools, shift-click a colour swatch to cycle through formats. Use the HSL scale to
  show that only the lightness changes.
```

```slide
type: compare
title: Contrast decides if text is readable
left:
  label: Fails
  color: danger
  title: "#bbb on white (2.3:1)"
  items:
    - "Hard to read in sunlight"
    - "Fails WCAG 4.5:1"
    - "Common in placeholders and footers"
right:
  label: Passes
  color: teal
  title: "#333 on white (12.6:1)"
  items:
    - "Readable for everyone"
    - "Large text needs only 3:1"
    - "Check in DevTools' colour picker"
notes: |
  Also mention: don't use colour alone to show meaning. A red border on an invalid field needs an error message too.
```

::: ar
الألوان تُكتب بعدة طرق: الأسماء، وhex (الأكثر انتشارًا في ملفات التصميم)، و`rgb()`، و`hsl()` (سهلة لعمل درجات أفتح وأغمق بتغيير الـ lightness فقط)، و`oklch()` الحديثة.
`currentColor` يعني لون النص الحالي، و`color-mix()` يمزج لونين.
الشفافية في اللون نفسه تؤثر على اللون فقط، أما `opacity` فتؤثر على العنصر كله بما فيه الأبناء.
التباين: النص العادي يحتاج 4.5:1 على الأقل، والنص الكبير 3:1. DevTools يعرض النسبة عند الضغط على مربع اللون.
لا تعتمد على اللون وحده لتوصيل معنى، وأضف نصًا أو أيقونة.
:::

```slide
type: section
title: Styling Your Text
subtitle: Fonts, sizes, spacing and readable lines
```

## Styling Your Text

### Font families

A **font stack** lists fonts in order; the browser uses the first one it has. Always end with a generic family
(`sans-serif`, `serif`, `monospace`):

```css
:root {
  font-family: system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans Arabic", sans-serif;
}
```

`system-ui` uses the operating system's own font: fast (nothing to download) and familiar. For a custom font, use
`@font-face` with a **WOFF2** file you host, and `font-display: swap` so text shows immediately in a fallback font.
Font services (Google Fonts, Adobe Fonts) generate this for you. Choose fonts that include **Arabic** when a site is
bilingual.

### Sizes and units

| Unit | Relative to | Use for |
|---|---|---|
| `rem` | The root (`html`) font size, usually 16 px | Font sizes, spacing: respects the user's browser setting |
| `em` | This element's own font size | Spacing that should grow with the text (padding on buttons, letter spacing) |
| `px` | Fixed pixels | Borders, small fixed details |
| `%` | The parent | Widths; `font-size: 100%` on the root |
| `ch` | The width of the "0" character | Line length: `max-width: 65ch` |

Never set the root font size in pixels: users who choose bigger text in their browser settings must get bigger text.

### Text properties

| Property | Example |
|---|---|
| `font-size` | `1.25rem` |
| `font-weight` | `400` normal, `600` semibold, `700` bold |
| `font-style` | `italic` |
| `line-height` | `1.6`, **unitless**, so it scales with each element's own size |
| `letter-spacing` | `0.1em` for small uppercase labels |
| `text-align` | `start`, `center`, `end` (`start`/`end` flip automatically in Arabic) |
| `text-transform` | `uppercase` |
| `text-decoration` | `underline dotted`, `none`; `text-underline-offset` |
| `text-wrap` | `balance` for headings, `pretty` for paragraphs |
| `text-overflow` | `ellipsis` (with `white-space: nowrap; overflow: hidden`) |

### Readability

- Body text at least 16 px (`1rem`), line height around 1.5–1.7.
- Line length about **45–75 characters**: `max-width: 65ch`.
- Text must still work when users zoom to **200%** (WCAG) or change spacing: avoid fixed heights on text boxes.

```slide
type: code
title: A readable text setup
lang: css
file: styles.css
steps:
  - caption: "A **font stack** on the root, ending with a generic family."
    code: |
      :root {
        font-family: system-ui, "Segoe UI", sans-serif;
      }
  - caption: "Keep the user's size; **unitless** line height."
    highlight: "3-4"
    code: |
      :root {
        font-family: system-ui, "Segoe UI", sans-serif;
        font-size: 100%;
        line-height: 1.6;
      }
  - caption: "**rem** for sizes, **ch** for line length, **balance** for headings."
    highlight: "7-14"
    code: |
      :root {
        font-family: system-ui, "Segoe UI", sans-serif;
        font-size: 100%;
        line-height: 1.6;
      }

      article { max-width: 65ch; }

      h1 {
        font-size: 2.5rem;
        line-height: 1.2;
        text-wrap: balance;
      }
notes: |
  Open code/examples/04-text. Change the browser's default font size (Settings → Appearance → Font size): rem
  sizes follow, px sizes wouldn't.
```

```slide
type: compare
title: rem or em?
left:
  label: rem
  color: accent
  title: Relative to the root
  items:
    - "Same everywhere on the page"
    - "Font sizes and spacing"
    - "Follows the user's setting"
right:
  label: em
  color: teal
  title: Relative to this element
  items:
    - "Grows with the element's text"
    - "Button padding, letter spacing"
    - "Nested em sizes multiply"
notes: |
  Show the em compounding problem: a list with font-size: 1.2em inside another one gets bigger at each level.
```

::: ar
مجموعة الخطوط (font stack): المتصفح يستخدم أول خط متاح، ونختم دائمًا بنوع عام مثل `sans-serif`. و`system-ui` يستخدم خط نظام التشغيل.
للخطوط الخاصة نستخدم `@font-face` بملف WOFF2 مع `font-display: swap`، ونختار خطوطًا تدعم العربية في المواقع ثنائية اللغة.
الوحدات: `rem` بالنسبة لحجم خط الصفحة (للأحجام والمسافات)، و`em` بالنسبة لخط العنصر نفسه، و`ch` لطول السطر، و`px` للحدود فقط.
لا تحدد حجم الخط الأساسي بالـ px حتى يحترم إعدادات المستخدم.
القراءة المريحة: 16px على الأقل، وline-height حوالي 1.6 بدون وحدة، وطول سطر حوالي 65 حرفًا، وتأكد أن الصفحة تعمل عند تكبير 200%.
:::

```slide
type: section
title: Applying Style
subtitle: Classes, a starting reset, units and DevTools
```

## Applying Style

### Style with classes

- Give elements **classes** that describe what they are (`.product-card`, `.price`), not how they look (`.orange-text`):
  the look can change, the meaning doesn't.
- Use **type selectors** for defaults (`body`, `a`, `h1`) and **classes** for components.
- Avoid ids for styling (too specific) and long chains like `header nav ul li a` (fragile).
- Multiple classes combine: `<button class="button button--primary">`. Naming conventions such as **BEM**
  (`block__element--modifier`) keep names predictable in larger projects.

### A small modern reset

Browsers' default styles differ a little. Most projects start with a few lines that make sizes predictable:

```css
*, *::before, *::after { box-sizing: border-box; }   /* width includes padding and border (Session 2) */
body { margin: 0; }
img, picture, video, svg { display: block; max-width: 100%; height: auto; }
button, input, select, textarea { font: inherit; }
```

### Custom properties (CSS variables), first look

Repeat a colour twenty times and changing it means twenty edits. Store it once:

```css
:root {
  --accent: #ff6b3d;
  --ink: #14162b;
}
.price { color: var(--accent); }
```

Session 4 covers them in depth (themes, dark mode).

### Working with DevTools

| What | Where |
|---|---|
| See which rules apply and which lose (crossed out) | Elements → **Styles** |
| See the final values | Elements → **Computed** |
| Edit values live, toggle declarations | Click a value; tick or untick the checkbox |
| Force `:hover`, `:focus` | **:hov** button in the Styles pane |
| See Grid and Flexbox lines | The **grid** / **flex** badges in the Elements tree |
| Check contrast | Click a colour swatch |

Changes in DevTools are temporary. Copy what works into your file.

```slide
type: bullets
title: Applying style the maintainable way
items:
  - "**Classes** that name what things are: `.price`, not `.orange`"
  - "Type selectors for **defaults**, classes for **components**"
  - "No ids, no long selector chains"
  - "A small **reset**: box-sizing, images, form fonts"
  - "**Custom properties** for colours you repeat"
visual:
  code: |
    :root { --accent: #ff6b3d; }

    *, *::before, *::after {
      box-sizing: border-box;
    }
    .price { color: var(--accent); }
  lang: css
  file: styles.css
notes: |
  Explain that a class name is a contract between the HTML and the CSS. Name it after the content so a redesign only
  touches the CSS.
```

```slide
type: demo
title: DevTools for CSS
steps:
  - "Inspect an element: **Styles** and **Computed**"
  - "Crossed-out declarations lost the cascade"
  - "Edit a value; toggle a checkbox"
  - "**:hov** forces hover and focus states"
  - "The **grid** and **flex** badges draw the layout"
  - "Copy working CSS back into the file"
notes: |
  Five minutes on any page of code/examples. Students should leave able to answer "why is this text this colour?"
  using DevTools alone.
```

::: ar
ننسق بالـ classes التي تصف ماهية العنصر (`.price`) وليس شكله (`.orange-text`)، لأن الشكل يتغير والمعنى لا يتغير.
الـ type selectors للقيم الافتراضية، والـ classes للمكونات. تجنب الـ ids والسلاسل الطويلة. وأنظمة التسمية مثل BEM تساعد في المشاريع الكبيرة.
معظم المشاريع تبدأ بـ reset صغير: `box-sizing: border-box`، والصور بعرض أقصى 100%، و`font: inherit` لعناصر الفورم.
الـ custom properties تخزن القيمة مرة واحدة مثل `--accent`، وسنتعمق فيها في السيشن الرابعة.
اعرض DevTools: تبويب Styles وComputed، وتعديل القيم مباشرة، وزر :hov لفرض حالة hover وfocus، وشارات grid وflex.
:::

```slide
type: section
title: Display and Visibility
subtitle: Showing, hiding, and who can still perceive it
```

## Display and Visibility

There are several ways to hide something, and they behave very differently for layout, the mouse and **screen readers**:

| Method | Visible | Takes space | Clickable | Read by screen readers |
|---|---|---|---|---|
| `display: none` | No | No | No | No |
| HTML `hidden` attribute | No | No | No | No |
| `visibility: hidden` | No | Yes | No | No |
| `opacity: 0` | No | Yes | **Yes** | **Yes** |
| `.visually-hidden` class | No | No | No | **Yes** |

### When to use which

- **`display: none`** / `hidden`: content that isn't there yet (a closed menu, an inactive tab panel, an error message
  before an error).
- **`visibility: hidden`**: keep the layout from jumping while something is temporarily invisible; it can be animated
  with transitions (Session 2).
- **`opacity: 0`**: fading things in and out. Careful: it's still clickable and still read, so combine it with
  `visibility: hidden` when the element is truly hidden.
- **`.visually-hidden`**: text for screen readers only: a label for an icon-only button, a "(opens in a new tab)" note,
  a skip link until it's focused.

```css
.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
```

::: deprecated clip: rect() → clip-path
#### What it is
Older "visually hidden" snippets used the `clip` property: `clip: rect(0 0 0 0);` together with `position: absolute`.

#### Why it's deprecated
`clip` only worked on absolutely positioned elements, only with rectangles, and the specification marks it as deprecated.

#### What replaced it
`clip-path`, which works on any element and accepts any shape: `clip-path: inset(50%);` hides everything.

#### Where you'll still see it
Older versions of Bootstrap, WordPress themes and many copied snippets (`.sr-only`). Browsers still support `clip`, so
the old snippet works, but write `clip-path` in new code.
:::

```slide
type: compare
title: "display: none vs visibility: hidden"
left:
  label: "display: none"
  color: accent
  title: Gone completely
  items:
    - "No space in the layout"
    - "Not read by screen readers"
    - "Closed menus, inactive tabs"
right:
  label: "visibility: hidden"
  color: teal
  title: Invisible, keeps its place
  items:
    - "Space is reserved, no jump"
    - "Not read by screen readers"
    - "Can be transitioned"
notes: |
  Open code/examples/05-display: the A B C rows show the space difference instantly.
```

```slide
type: cards
title: Hiding for some, not for others
cards:
  - title: "opacity: 0"
    text: "Invisible but still clickable and read aloud. Careful."
    icon: "◌"
    color: danger
  - title: ".visually-hidden"
    text: "Hidden on screen, read by screen readers: icon labels, skip links."
    icon: "👁"
    color: teal
  - title: "hidden attribute"
    text: "HTML's own display: none. Easy to toggle from JavaScript."
    icon: "H"
notes: |
  The visually-hidden class is used in every project. Students will use it in the homework.
```

::: ar
طرق الإخفاء مختلفة جدًا: `display: none` والـ attribute `hidden` يزيلان العنصر تمامًا من الشاشة وقارئات الشاشة. `visibility: hidden` يخفيه مع الاحتفاظ بمكانه.
`opacity: 0` يجعله غير مرئي لكنه ما زال قابلًا للضغط وتقرأه قارئات الشاشة، فاحذر منه.
الـ class `.visually-hidden` يخفي النص عن الشاشة ويبقيه لقارئات الشاشة: لأزرار الأيقونات وروابط التخطي.
الطريقة القديمة كانت تستخدم `clip: rect()` وهي deprecated، والبديل `clip-path: inset(50%)`.
:::

```slide
type: section
title: The Display Property
subtitle: Block, inline, inline-block, and the layout modes
```

## The Display Property

Every element generates a **box**. `display` decides what kind of box it is, and how its children are laid out.

### Outer display: how the box sits among its neighbours

| Value | Behaviour | Default for |
|---|---|---|
| `block` | Starts on a new line, takes the full available width, accepts width/height/margins | `div`, `p`, `h1`–`h6`, `section`, `ul`, `li` |
| `inline` | Flows inside a line of text; **width and height are ignored**, vertical margins don't push lines apart | `span`, `a`, `strong`, `em`, `img`* |
| `inline-block` | Sits in the line like inline, but accepts width, height and padding like block | Badges, buttons in text |
| `none` | No box at all | `head`, `[hidden]` |

\* Images are "replaced elements": inline, but with their own size.

### Inner display: how children are laid out

`display: flex` and `display: grid` make the element a block box whose **children** become flex or grid items.
`inline-flex` and `inline-grid` do the same inside a line. Other values you'll meet: `list-item` (`li`),
`table` and `table-cell`, `contents` (the box disappears, its children stay).

Changing `display` changes **only the look**, never the meaning: a `<nav>` styled as a grid is still a navigation.

```slide
type: diagram
title: Block vs inline boxes
steps:
  - caption: "**Block** boxes stack, each on its own line, full width."
    nodes:
      - { id: b1, label: "div (block)", x: 0.4, y: 0.6, w: 9.6, h: 0.7, style: accent }
      - { id: b2, label: "p (block)", x: 0.4, y: 1.5, w: 9.6, h: 0.7, style: accent }
    edges: []
  - caption: "**Inline** boxes sit side by side inside a line of text."
    nodes:
      - { id: b1, label: "div (block)", x: 0.4, y: 0.6, w: 9.6, h: 0.7, style: accent }
      - { id: b2, label: "p (block)", x: 0.4, y: 1.5, w: 9.6, h: 0.7, style: accent }
      - { id: i1, label: "span", x: 0.4, y: 2.6, w: 1.6, h: 0.7, style: teal }
      - { id: i2, label: "a", x: 2.2, y: 2.6, w: 1.0, h: 0.7, style: teal }
      - { id: i3, label: "strong", x: 3.4, y: 2.6, w: 1.8, h: 0.7, style: teal }
    edges: []
  - caption: "**inline-block**: in the line, but with its own width and padding."
    nodes:
      - { id: b1, label: "div (block)", x: 0.4, y: 0.6, w: 9.6, h: 0.7, style: accent }
      - { id: b2, label: "p (block)", x: 0.4, y: 1.5, w: 9.6, h: 0.7, style: accent }
      - { id: i1, label: "span", x: 0.4, y: 2.6, w: 1.6, h: 0.7, style: teal }
      - { id: i2, label: "a", x: 2.2, y: 2.6, w: 1.0, h: 0.7, style: teal }
      - { id: i3, label: "strong", x: 3.4, y: 2.6, w: 1.8, h: 0.7, style: teal }
      - { id: ib, label: "badge (inline-block)", x: 5.4, y: 2.45, w: 3.4, h: 1.0, style: ink }
    edges: []
notes: |
  In code/examples/05-display, give the span a width: nothing happens. Change it to inline-block: now it works.
```

```slide
type: code
title: Changing the display
lang: css
file: styles.css
steps:
  - caption: "Links are **inline**: only the text is clickable."
    code: |
      .menu a {
        padding: 0.5rem 1rem;
      }
  - caption: "**display: block**: the whole padded area is clickable."
    highlight: "2"
    code: |
      .menu a {
        display: block;
        padding: 0.5rem 1rem;
      }
  - caption: "**inline-block** for a badge inside a sentence."
    code: |
      .badge {
        display: inline-block;
        min-width: 3rem;
        padding: 0.15rem 0.5rem;
        border-radius: 999px;
      }
notes: |
  Bigger click targets help everyone, especially on touch screens (Session 2 covers target sizes).
```

::: ar
كل عنصر يُنشئ صندوقًا، و`display` تحدد نوعه. الـ block يبدأ في سطر جديد ويأخذ العرض كله ويقبل العرض والارتفاع.
الـ inline يجلس داخل سطر النص ويتجاهل العرض والارتفاع. والـ inline-block في السطر لكنه يقبل العرض والـ padding (مثل الشارات).
`display: flex` و`display: grid` تحدد طريقة ترتيب الأبناء.
تغيير `display` يغير الشكل فقط وليس معنى العنصر.
:::

```slide
type: section
title: "Display: Grid"
subtitle: Layout in two directions, rows and columns
```

## Display: Grid

**CSS Grid** lays out children in **rows and columns at the same time**. It's the tool for page layouts and for any
grid of cards.

```css
.products {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}
```

### The vocabulary

| Term | Meaning |
|---|---|
| Grid container | The element with `display: grid` |
| Grid items | Its **direct** children |
| Tracks | Rows and columns |
| `fr` | A **fraction** of the free space: `1fr 2fr` = one third and two thirds |
| `gap` | Space between tracks (`row-gap`, `column-gap`) |
| Lines | The numbered lines between tracks, starting at 1 |

### Defining columns

| Value | Result |
|---|---|
| `200px 1fr` | A fixed sidebar and flexible content |
| `repeat(4, 1fr)` | Four equal columns |
| `minmax(200px, 1fr)` | At least 200 px, at most a share of the space |
| `repeat(auto-fill, minmax(200px, 1fr))` | **As many columns as fit**, each at least 200 px: responsive without media queries |

Rows are created automatically as items need them; `grid-auto-rows` sets their size.

### Placing items

- `grid-column: span 2` / `grid-row: span 2` make an item cover two tracks.
- `grid-column: 1 / -1` stretches from the first line to the last (full width).
- **Named areas** describe a whole layout as a picture:

```css
.page {
  display: grid;
  grid-template-columns: 200px 1fr;
  grid-template-areas:
    "header header"
    "nav    main"
    "footer footer";
}
.page > header { grid-area: header; }
```

Grid changes the **visual** order only. Keep the HTML in a logical order, because keyboard and screen-reader users follow
the source, not the screen.

```slide
type: code
title: A product grid
lang: css
file: styles.css
steps:
  - caption: "**display: grid** turns the children into grid items."
    code: |
      .products {
        display: grid;
      }
  - caption: "Three **equal** columns and a **gap**."
    highlight: "3-4"
    code: |
      .products {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 1rem;
      }
  - caption: "**As many columns as fit**, at least 220px each. No media queries."
    highlight: "3-4"
    code: |
      .products {
        display: grid;
        grid-template-columns:
          repeat(auto-fill, minmax(220px, 1fr));
        gap: 1rem;
      }
notes: |
  Open code/examples/06-grid, turn on the grid overlay (the "grid" badge in Elements) and resize the window.
```

```slide
type: code
title: A page layout with named areas
lang: css
file: styles.css
steps:
  - caption: "Draw the layout as a **picture** of names."
    code: |
      .page {
        display: grid;
        grid-template-columns: 160px 1fr 200px;
        grid-template-areas:
          "header header header"
          "nav    main   aside"
          "footer footer footer";
      }
  - caption: "Put each element in its **area**."
    highlight: "10-14"
    code: |
      .page {
        display: grid;
        grid-template-columns: 160px 1fr 200px;
        grid-template-areas:
          "header header header"
          "nav    main   aside"
          "footer footer footer";
      }

      .page > header { grid-area: header; }
      .page > nav { grid-area: nav; }
      .page > main { grid-area: main; }
      .page > aside { grid-area: aside; }
      .page > footer { grid-area: footer; }
notes: |
  In Session 3 students change grid-template-areas in a media query to rearrange the page for phones: one line of CSS.
```

::: ar
الـ Grid يرتب الأبناء في صفوف وأعمدة في نفس الوقت، وهو الأداة المناسبة لتخطيط الصفحة وشبكات الكروت.
`fr` جزء من المساحة الفارغة، و`gap` المسافة بين الصفوف والأعمدة، و`repeat(auto-fill, minmax(200px, 1fr))` تضع أكبر عدد ممكن من الأعمدة بدون media queries.
`grid-column: span 2` يجعل العنصر يمتد على عمودين، والـ named areas ترسم التخطيط كصورة بالأسماء.
الـ Grid يغير الترتيب المرئي فقط، فحافظ على ترتيب منطقي في الـ HTML لأن مستخدمي الكيبورد وقارئات الشاشة يتبعون الكود.
:::

```slide
type: section
title: "Display: Flex"
subtitle: Layout in one direction, a row or a column
```

## Display: Flex

**Flexbox** lays out children along **one axis**: a row (the default) or a column. It's the tool for navigation bars,
toolbars, centring things, and spacing items inside a component.

### The two axes

- The **main axis** follows `flex-direction` (`row` → left to right, or right to left in Arabic; `column` → top to bottom).
- The **cross axis** runs across it.

### On the container

| Property | Does |
|---|---|
| `display: flex` | Children become flex items, in a row |
| `flex-direction` | `row`, `column`, `row-reverse`, `column-reverse` |
| `justify-content` | Alignment along the **main** axis: `flex-start`, `center`, `space-between`, `space-around`, `space-evenly` |
| `align-items` | Alignment across: `stretch` (default), `center`, `flex-start`, `flex-end`, `baseline` |
| `flex-wrap` | `wrap` lets items move onto new lines instead of shrinking |
| `gap` | Space between items |

### On the items

| Property | Does |
|---|---|
| `flex: 1` | Grow to take the free space (shorthand for `flex-grow`, `flex-shrink`, `flex-basis`) |
| `flex: none` | Keep its natural size |
| `align-self` | Override `align-items` for one item |
| `margin-left: auto` | Push this item (and the ones after it) to the end: the cart in a header |
| `order` | Change the visual order. Avoid it: it breaks keyboard order |

### Flexbox or Grid?

| Flexbox | Grid |
|---|---|
| One direction | Two directions |
| Content decides the sizes ("content out") | The layout decides the sizes ("layout in") |
| Nav bars, button groups, centring, card internals | Page layouts, card grids, galleries, forms in columns |

They work together: a Grid of cards, each card a Flex column.

::: deprecated Floats for page layout → Flexbox and Grid
#### What it is
Before Flexbox and Grid, whole page layouts were built with `float`:

```css
.sidebar { float: left; width: 25%; }
.content { float: left; width: 75%; }
.clearfix::after { content: ""; display: table; clear: both; }
```

#### Why it's deprecated (for layout)
`float` was designed to wrap text around an image, not for layouts. Columns couldn't share the same height, centring
vertically was nearly impossible, containers collapsed and needed "clearfix" hacks, and any rounding error pushed a
column onto the next line.

#### What replaced it
Flexbox for one-direction layouts and Grid for two-direction layouts: equal-height columns, centring and gaps are one line each.

#### Where you'll still see it
Old themes, Bootstrap 3 (Bootstrap 4 moved to Flexbox), email templates, and old Stack Overflow answers. `float` is
still correct for its original job: letting text wrap around an image.
:::

```slide
type: diagram
title: Main axis and cross axis
steps:
  - caption: "**flex-direction: row**: the main axis runs across the page."
    nodes:
      - { id: a, label: "One", x: 1.0, y: 1.4, w: 2.0, style: accent }
      - { id: b, label: "Two", x: 4.2, y: 1.4, w: 2.0, style: accent }
      - { id: c, label: "Three", x: 7.4, y: 1.4, w: 2.0, style: accent }
    edges:
      - [a, b, "main axis"]
      - [b, c, ""]
  - caption: "**justify-content** aligns along the main axis; **align-items** across it."
    nodes:
      - { id: a, label: "One", x: 1.0, y: 1.4, w: 2.0, style: accent }
      - { id: b, label: "Two", x: 4.2, y: 1.4, w: 2.0, style: accent }
      - { id: c, label: "Three", x: 7.4, y: 1.4, w: 2.0, style: accent }
      - { id: j, label: "justify-content →", x: 3.3, y: 0.2, w: 3.8, h: 0.6, style: mist }
      - { id: al, label: "align-items ↓", x: 3.6, y: 3.0, w: 3.2, h: 0.6, style: teal }
    edges:
      - [a, b, "main axis"]
      - [b, c, ""]
notes: |
  Use code/examples/07-flex. Change justify-content and align-items live in DevTools: the flex badge has a visual editor.
```

```slide
type: code
title: Three everyday Flexbox patterns
lang: css
file: styles.css
steps:
  - caption: "**Centre** anything, both ways."
    code: |
      .center {
        display: flex;
        justify-content: center;
        align-items: center;
      }
  - caption: "**Grow**: the search box takes the free space."
    code: |
      .search { display: flex; gap: 0.5rem; }
      .search input { flex: 1; }
  - caption: "**Column card**: the link sticks to the bottom."
    code: |
      .card {
        display: flex;
        flex-direction: column;
      }
      .card a { margin-top: auto; }
notes: |
  The column-card pattern solves "my buttons don't line up" in every card grid. Students use it in Task 2's stretch goal.
```

```slide
type: compare
title: Flexbox or Grid?
left:
  label: Flexbox
  color: accent
  title: One direction
  items:
    - "Content decides the sizes"
    - "Nav bars, toolbars, centring"
    - "Inside a card"
right:
  label: Grid
  color: teal
  title: Two directions
  items:
    - "The layout decides the sizes"
    - "Page layouts, card grids"
    - "Forms in columns, galleries"
notes: |
  The best answer is often "both": a Grid of cards where every card is a Flex column.
```

::: ar
الـ Flexbox يرتب الأبناء في اتجاه واحد: صف أو عمود. مناسب للقوائم وأشرطة الأدوات والتوسيط والمسافات داخل المكونات.
`justify-content` للمحاذاة على المحور الرئيسي، و`align-items` على المحور العرضي، و`flex-wrap` للنزول لسطر جديد، و`gap` للمسافات.
`flex: 1` يجعل العنصر يأخذ المساحة المتبقية، و`margin-left: auto` يدفع العنصر لآخر الصف (مثل السلة في الهيدر).
الـ Flexbox لاتجاه واحد والمحتوى يحدد الأحجام، والـ Grid لاتجاهين والتخطيط يحدد الأحجام، وكثيرًا ما نستخدمهما معًا.
قديمًا كانت الصفحات تُبنى بـ `float` وهو deprecated للتخطيط بسبب مشاكل الارتفاع والتوسيط وclearfix، والبديل Flexbox وGrid. يبقى `float` صحيحًا للف النص حول صورة.
:::

```slide
type: section
title: Styling Links and Lists
subtitle: States, focus, markers and menus
```

## Styling Links and Lists

### Link states

Links have states, styled with pseudo-classes. Write them in the order **L**o**V**e **HA**te so later states override
earlier ones:

| Pseudo-class | When |
|---|---|
| `:link` | Not yet visited |
| `:visited` | Already visited (for privacy, only colours can change) |
| `:hover` | The mouse is over it |
| `:active` | While being clicked |
| `:focus` / `:focus-visible` | Has keyboard focus |

### Focus must stay visible

Keyboard users need to see where they are. **Never** write `outline: none` without a replacement. Use `:focus-visible`,
which shows a ring for keyboard focus but not after a mouse click:

```css
a:focus-visible {
  outline: 3px solid #1fae9e;
  outline-offset: 2px;
}
```

Keep links recognisable: underlined in text, or clearly styled as buttons or menu items. Colour alone is not enough
inside a paragraph.

### Lists

| Property | Example |
|---|---|
| `list-style-type` | `disc`, `square`, `decimal`, `decimal-leading-zero`, `none` |
| `list-style-position` | `inside`, `outside` |
| `::marker` | Style the bullet or number itself: `li::marker { color: #ff6b3d; }` |
| `::before` with `content` | A custom bullet: `content: "✓ "` |

### Lists as menus

Navigation menus are lists of links. Reset the list (`list-style: none; margin: 0; padding: 0`), lay it out with
Flexbox, and make each link `display: block` with padding so the whole area is clickable.

::: tip
Safari removes list semantics when you set `list-style: none`, so VoiceOver stops announcing "list, 4 items". Inside a
`<nav>` that's usually fine. If the list count matters, add `role="list"` to the `<ul>`.
:::

```slide
type: code
title: Link states in order
lang: css
file: styles.css
steps:
  - caption: "**L**o**V**e: unvisited and visited links."
    code: |
      a:link { color: #c2410c; }
      a:visited { color: #9a3412; }
  - caption: "**HA**te: hover and active."
    highlight: "3-4"
    code: |
      a:link { color: #c2410c; }
      a:visited { color: #9a3412; }
      a:hover { text-decoration-thickness: 3px; }
      a:active { color: #14162b; }
  - caption: "**Focus**: always visible for keyboard users."
    highlight: "6-9"
    code: |
      a:link { color: #c2410c; }
      a:visited { color: #9a3412; }
      a:hover { text-decoration-thickness: 3px; }
      a:active { color: #14162b; }

      a:focus-visible {
        outline: 3px solid #1fae9e;
        outline-offset: 2px;
      }
notes: |
  Open code/examples/08-links-lists and press Tab: the focus ring appears. Click with the mouse: it doesn't.
```

```slide
type: code
title: A list becomes a menu
lang: css
file: styles.css
steps:
  - caption: "**Reset** the list: no bullets, no indent."
    code: |
      .menu {
        list-style: none;
        margin: 0;
        padding: 0;
      }
  - caption: "**Flexbox** puts the items in a row."
    highlight: "5-6"
    code: |
      .menu {
        list-style: none;
        margin: 0;
        padding: 0;
        display: flex;
        gap: 0.5rem;
      }
  - caption: "**Block** links with padding: big click targets."
    highlight: "9-14"
    code: |
      .menu {
        list-style: none;
        margin: 0;
        padding: 0;
        display: flex;
        gap: 0.5rem;
      }

      .menu a {
        display: block;
        padding: 0.5rem 1rem;
        border-radius: 6px;
        text-decoration: none;
      }
notes: |
  The same three steps build almost every navigation bar students will write, in CSS, Bootstrap and React.
```

::: ar
حالات الرابط بالترتيب LoVe HAte: `:link` و`:visited` و`:hover` و`:active`، ثم حالة التركيز.
لا تكتب أبدًا `outline: none` بدون بديل. استخدم `:focus-visible` الذي يظهر حلقة التركيز لمستخدمي الكيبورد فقط.
القوائم: `list-style-type` لنوع العلامة، و`::marker` لتنسيق العلامة نفسها، و`::before` مع `content` لعلامة مخصصة.
القوائم كقائمة تنقل: نلغي العلامات والمسافات، ثم Flexbox، ثم نجعل الروابط block مع padding لتكبير مساحة الضغط.
:::

```slide
type: section
title: Advanced Selectors
subtitle: Combinators and pseudo-classes
```

## Advanced Selectors

### Combinators

| Selector | Matches | Example |
|---|---|---|
| `A B` (space) | B anywhere **inside** A | `.card p` |
| `A > B` | B that is a **direct child** of A | `.menu > li` |
| `A + B` | B **immediately after** A (same parent) | `h2 + p` |
| `A ~ B` | Every B **after** A (same parent) | `h2 ~ p` |

### Structural pseudo-classes

| Selector | Matches |
|---|---|
| `:first-child`, `:last-child`, `:only-child` | By position among siblings |
| `:nth-child(2)`, `:nth-child(odd)`, `:nth-child(3n+1)` | Every nth sibling: zebra rows, every third card |
| `:nth-of-type()`, `:first-of-type` | The same, counting only one element type |
| `:empty` | Elements with no children |

### Logical pseudo-classes

| Selector | Matches |
|---|---|
| `:not(.sale)` | Everything except |
| `:is(h1, h2, h3)` | Any of these (takes the specificity of the most specific) |
| `:where(h1, h2, h3)` | Any of these, with **zero** specificity: perfect for defaults that are easy to override |
| `:has(img)` | Elements that **contain** a match: the "parent selector" |

`:has()` is new and powerful: `.card:has(img)` styles a card that contains an image; `form:has(:user-invalid)` styles a
form with an invalid field; `label:has(input:checked)` styles the label of a checked box.

### State pseudo-classes

`:hover`, `:focus`, `:focus-visible`, `:focus-within` (the element or something inside it has focus), `:checked`,
`:disabled`, `:required`, `:valid`, `:invalid`, `:user-invalid` (invalid **after** the user interacted with it),
`:target` (the element whose id is in the URL after `#`).

Pseudo-**elements** (`::before`, `::after`, `::marker`, `::placeholder`, `::selection`) are covered in Session 2.

```slide
type: code
title: Combinators
lang: css
file: styles.css
steps:
  - caption: "**Descendant** (space): any p inside .post."
    code: |
      .post p { background: #f2f3f8; }
  - caption: "**Child** (>): only direct children."
    highlight: "2"
    code: |
      .post p { background: #f2f3f8; }
      .post > p { border-left: 4px solid #ff6b3d; }
  - caption: "**Siblings**: + the next one, ~ all the following ones."
    highlight: "3-4"
    code: |
      .post p { background: #f2f3f8; }
      .post > p { border-left: 4px solid #ff6b3d; }
      .post div + p { font-weight: 700; }
      .post div ~ p { color: #0f766e; }
notes: |
  Open code/examples/09-selectors and match each rule to its paragraph.
```

```slide
type: code
title: Pseudo-classes that save HTML
lang: css
file: styles.css
steps:
  - caption: "**nth-child**: zebra rows without extra classes."
    code: |
      tbody tr:nth-child(even) { background: #f2f3f8; }
  - caption: "**:not()** and **:where()** (zero specificity)."
    highlight: "2-3"
    code: |
      tbody tr:nth-child(even) { background: #f2f3f8; }
      .tags li:not(.sale) { background: #f2f3f8; }
      :where(h2) { margin-top: 2rem; }
  - caption: "**:has()** styles a parent by what it contains."
    highlight: "4-5"
    code: |
      tbody tr:nth-child(even) { background: #f2f3f8; }
      .tags li:not(.sale) { background: #f2f3f8; }
      :where(h2) { margin-top: 2rem; }
      .card:has(img) { background: #ffe6dc; }
      form:has(input:user-invalid) label { color: #dc2626; }
notes: |
  :has() works in all current browsers. Before it existed, this needed JavaScript.
```

::: ar
الـ combinators: المسافة لأي عنصر داخل، و`>` للابن المباشر، و`+` للأخ التالي مباشرة، و`~` لكل الإخوة التاليين.
الـ structural pseudo-classes مثل `:first-child` و`:nth-child(even)` للصفوف المخططة بدون classes إضافية.
`:not()` للاستثناء، و`:is()` للاختصار، و`:where()` مثلها لكن بـ specificity صفر فيسهل تجاوزها.
`:has()` جديد وقوي: ينسق العنصر الأب حسب ما يحتويه، مثل كارت فيه صورة أو فورم فيه حقل غير صالح.
حالات العناصر: `:checked` و`:disabled` و`:user-invalid` و`:focus-within` و`:target`.
:::

```slide
type: section
title: Attribute Selectors
subtitle: Select by any attribute and its value
```

## Attribute Selectors

Attribute selectors match elements by their attributes. They have the same specificity as a class (0,1,0).

| Selector | Matches | Example |
|---|---|---|
| `[attr]` | Has the attribute | `input[required]`, `button[disabled]` |
| `[attr="v"]` | Exactly `v` | `input[type="email"]`, `a[aria-current="page"]` |
| `[attr^="v"]` | Starts with `v` | `a[href^="https://"]`, `a[href^="mailto:"]` |
| `[attr$="v"]` | Ends with `v` | `a[href$=".pdf"]` |
| `[attr*="v"]` | Contains `v` | `a[href*="shoplite"]` |
| `[attr~="v"]` | Has the word `v` in a space-separated list | `[class~="tip"]` |
| `[attr\|="v"]` | Is `v` or starts with `v-` | `[lang\|="ar"]` matches `ar` and `ar-EG` |
| `[attr="v" i]` | Case-insensitive | `a[href$=".pdf" i]` matches `.PDF` |

### Styling from accessibility attributes

Styling **ARIA and state attributes** keeps the look and the meaning in sync: if the attribute is right, the style is
right.

```css
.nav a[aria-current="page"] { box-shadow: inset 0 -3px 0 var(--accent); }
button[aria-expanded="true"] .chevron { rotate: 180deg; }
[dir="rtl"] .icon-arrow { scale: -1 1; }
```

```slide
type: code
title: Attribute selectors on links
lang: css
file: styles.css
steps:
  - caption: "**^=** starts with: external, email and phone links."
    code: |
      a[href^="https://"]::after { content: " ↗"; }
      a[href^="mailto:"]::before { content: "✉ "; }
  - caption: "**$=** ends with; **i** ignores case."
    highlight: "3"
    code: |
      a[href^="https://"]::after { content: " ↗"; }
      a[href^="mailto:"]::before { content: "✉ "; }
      a[href$=".pdf" i]::after { content: " (PDF)"; }
  - caption: "**=** exact value: style from ARIA state."
    highlight: "4"
    code: |
      a[href^="https://"]::after { content: " ↗"; }
      a[href^="mailto:"]::before { content: "✉ "; }
      a[href$=".pdf" i]::after { content: " (PDF)"; }
      .nav a[aria-current="page"] { font-weight: 700; }
notes: |
  Open code/examples/10-attribute-selectors. Ask students to add a rule for links that open in a new tab.
```

::: ar
الـ attribute selectors تختار العناصر حسب الـ attributes، ولها نفس specificity الـ class.
`[attr]` للوجود، و`=` للقيمة الدقيقة، و`^=` يبدأ بـ، و`$=` ينتهي بـ، و`*=` يحتوي، و`~=` كلمة في قائمة، و`|=` للغة مثل ar وar-EG، و`i` لتجاهل حالة الأحرف.
فكرة مهمة: ننسق اعتمادًا على attributes الوصولية مثل `aria-current` و`aria-expanded`، فيبقى الشكل والمعنى متطابقين دائمًا.
:::

```slide
type: section
title: Navigation
subtitle: Putting it together in the ShopLite header
```

## Navigation

The ShopLite header combines everything in this session: a flex row, a reset list, block links, link states, focus
styles, an attribute selector for the current page, and a skip link.

```html title=index.html
<a href="#main" class="skip-link">Skip to main content</a>
<header class="site-header">
  <a href="index.html" class="logo"><img src="logo.svg" alt="ShopLite home" width="140" height="33" /></a>
  <nav aria-label="Main">
    <ul class="nav">
      <li><a href="index.html" aria-current="page">Home</a></li>
      <li><a href="products.html">Products</a></li>
    </ul>
  </nav>
  <a href="cart.html" class="cart">Cart <span class="count">2</span></a>
</header>
```

### Checklist for every navigation

- A `<nav>` with an `aria-label` when there's more than one navigation on the page.
- Links in a list; the current page marked with `aria-current="page"` and styled from it.
- Big click targets: at least 24 × 24 px (WCAG 2.2); 44 × 44 px is better on touch screens.
- Visible hover **and** focus styles, with enough contrast.
- A **skip link** as the first focusable element, visible when focused.
- The navigation still works at 200% zoom (Session 3 makes it collapse into a menu on small screens).

```slide
type: code
title: The ShopLite header
lang: css
file: styles.css
steps:
  - caption: "A **flex row**, items centred vertically."
    code: |
      .site-header {
        display: flex;
        align-items: center;
        gap: 2rem;
        padding: 0.75rem 1.5rem;
        background: var(--ink);
      }
  - caption: "The **current page**, styled from aria-current."
    code: |
      .nav a[aria-current="page"] {
        color: #fff;
        box-shadow: inset 0 -3px 0 var(--accent);
      }
  - caption: "The **cart** pushed right; a visible **focus** ring."
    code: |
      .cart { margin-left: auto; }

      .nav a:focus-visible,
      .cart:focus-visible {
        outline: 3px solid var(--accent);
        outline-offset: 2px;
      }
notes: |
  Open code/examples/11-navigation. Tab from the address bar: first the skip link appears, then the logo, the links and
  the cart, each with a ring.
```

```slide
type: code
title: A skip link
lang: css
file: styles.css
steps:
  - caption: "Off screen until it gets **focus**."
    code: |
      .skip-link {
        position: absolute;
        left: 1rem;
        top: -3rem;
      }
  - caption: "On focus, it **slides in**: the first thing keyboard users meet."
    highlight: "7-9"
    code: |
      .skip-link {
        position: absolute;
        left: 1rem;
        top: -3rem;
      }

      .skip-link:focus {
        top: 1rem;
      }
notes: |
  Positioning is covered properly in Session 2. Here it's enough that "absolute + top" moves it.
```

```slide
type: lab
label: Tasks
title: "Tasks: text and layout"
goal: Practise colours, text, Flexbox and Grid on real pages.
tasks:
  - "**Task 1:** style the unstyled article (colours and text only)"
  - "65ch line length, serif headings, a styled quote"
  - "**Task 2:** a flex navigation bar with aria-current"
  - "A product grid: `repeat(auto-fill, minmax(220px, 1fr))`"
  - "Stretch: flex-column cards with aligned prices"
starter: code/tasks/
done:
  - "No changes to the HTML"
  - "Sizes in rem/em; works at 200% zoom"
  - "Visible focus on every link"
notes: |
  Task 1 is pure typography and colour; Task 2 is layout. Solutions: code/solutions/. Walk around with DevTools open on
  students' screens and ask "which rule is winning here, and why?"
```

::: ar
هيدر ShopLite يجمع كل ما تعلمناه: صف Flexbox، وقائمة بدون علامات، وروابط block، وحالات الروابط، وحلقة التركيز، وattribute selector للصفحة الحالية، ورابط تخطي.
قائمة المراجعة: `<nav>` مع `aria-label`، والصفحة الحالية بـ `aria-current`، ومساحة ضغط 24×24 على الأقل، وhover وfocus واضحان، ورابط تخطي يظهر عند التركيز.
في التاسكات: الأولى تنسيق مقال بالألوان والنصوص فقط، والثانية قائمة تنقل بالـ Flexbox وشبكة منتجات بالـ Grid. اسأل الطلاب دائمًا: أي قاعدة تفوز هنا ولماذا؟
:::

::: task Task 1: Style the article
Style `code/tasks/01-style-the-article/index.html` with colours and text properties only:

1. A font stack, comfortable line height, near-black text.
2. Line length about 65 characters, centred.
3. Serif headings with tighter line height.
4. A small uppercase letter-spaced `.category` label in an accent colour.
5. A larger `.intro` paragraph.
6. A styled `blockquote` with a small grey `footer`.
7. Link colour, hover underline and `:focus-visible` outline.
:::

::: solution
See `code/solutions/01-style-the-article/styles.css`. Key parts:

```css
article { max-width: 65ch; margin: 3rem auto; padding: 0 1rem; }
h1, h2 { font-family: Georgia, "Times New Roman", serif; line-height: 1.2; }
.category { font-size: 0.8rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.12em; color: #c2410c; }
blockquote { border-left: 4px solid #ff6b3d; background: #fff1ea; font-style: italic; padding: 0.75rem 1rem; }
a:focus-visible { outline: 3px solid #1fae9e; outline-offset: 2px; }
```
:::

::: task Task 2: Navigation and product grid
Complete `code/tasks/02-cards-and-nav/styles.css`: a flex header with the cart pushed right, a reset navigation list
with an `aria-current` highlight, and a product grid with `repeat(auto-fill, minmax(220px, 1fr))`. Stretch: cards as
flex columns so the prices line up.
:::

::: solution
```css
.site-header { display: flex; align-items: center; gap: 1.5rem; padding: 0.75rem 1.5rem; background: #14162b; }
.nav { list-style: none; margin: 0; padding: 0; display: flex; gap: 0.25rem; }
.nav a { display: block; padding: 0.5rem 0.9rem; color: #dcdfea; text-decoration: none; }
.nav a[aria-current="page"] { color: #fff; box-shadow: inset 0 -3px 0 #ff6b3d; }
.cart { margin-left: auto; }
.products { list-style: none; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 1.25rem; }
.card { display: flex; flex-direction: column; border: 1px solid #dcdfea; border-radius: 12px; padding: 0.75rem; }
.price { margin: auto 0 0; font-weight: 700; color: #c2410c; }
```
:::

## Homework One Description

Students style the **profile page** from the HTML course's Session 1 assignment (a starter is provided if they don't
have it). Full brief and grading: `code/assignments/homework-one/README.md`.

1. One external stylesheet; no `style` attributes.
2. A palette of up to three colours plus neutrals, with every text colour above 4.5:1 contrast.
3. Typography: a font stack, `rem` sizes, comfortable line height, about 65 characters per line.
4. A horizontal Flexbox navigation from a `<ul>`, with hover, `:focus-visible` and `aria-current` styles.
5. A Grid section that fits as many columns as there is room for.
6. Styled links and lists, at least one attribute selector, and at least one of `:nth-child`, `:not()`, `:is()` or
   `:has()`.
7. A `.visually-hidden` helper used correctly.

```slide
type: lab
label: Homework one
title: "Homework one: style your profile page"
goal: Turn your plain HTML profile into a designed page with one stylesheet.
tasks:
  - "External stylesheet, no inline styles"
  - "3-colour palette, 4.5:1 contrast"
  - "Typography in rem, 65ch lines"
  - "Flexbox nav with hover, focus, aria-current"
  - "A Grid section; attribute and structural selectors"
starter: code/assignments/homework-one/
done:
  - "Works at 200% zoom"
  - "Every link has a visible focus style"
notes: |
  Grading table in the README. Encourage students to keep their HTML: they'll make this page responsive in Session 3.
```

::: ar
الواجب الأول: تنسيق صفحة البروفايل من كورس HTML (يوجد ملف بداية لمن لا يملكها).
المطلوب: ملف CSS خارجي، وثلاثة ألوان كحد أقصى بتباين 4.5:1، وخطوط بالـ rem وطول سطر 65 حرفًا، وقائمة Flexbox بحالات hover وfocus وaria-current، وقسم Grid، وattribute selector وstructural selector، واستخدام `.visually-hidden`.
اطلب من الطلاب الاحتفاظ بالصفحة لأنهم سيجعلونها responsive في السيشن الثالثة.
:::

::: mistakes
- Using `outline: none` on links and buttons without another focus style.
- Styling with ids, then fighting specificity with `!important`.
- Setting the root font size in `px`, or using `px` for all text.
- Forgetting that `display: none` also hides content from screen readers, or that `opacity: 0` doesn't.
- Using Flexbox for a two-direction card grid (cards in the last row stretch), or Grid for a simple row of links.
- Reordering items visually with `order` or Grid placement, so keyboard order no longer matches the screen.
- Expecting `width` to work on an inline element like `<a>` or `<span>`.
:::

```slide
type: quiz
question: "`#price { color: blue; }` is followed by `.price { color: orange; }`, on the same element. What colour is the text?"
options:
  - "Orange: the class comes second"
  - "Blue: the id is more specific"
  - "Whichever is in the external file"
  - "Neither: they cancel out"
answer: 1
explain: "Specificity is checked before source order: an id (1,0,0) beats a class (0,1,0), so the text is blue."
```

```slide
type: quiz
question: "You need a label that screen readers announce but that isn't visible. What do you use?"
options:
  - "display: none"
  - "visibility: hidden"
  - "A .visually-hidden class"
  - "color: transparent"
answer: 2
explain: "display: none and visibility: hidden also hide it from screen readers. The visually-hidden pattern keeps it readable."
```

```slide
type: quiz
question: "Which layout tool fits a row of navigation links with the cart pushed to the right?"
options:
  - "Grid with named areas"
  - "Flexbox with margin-left: auto on the cart"
  - "float: right on the cart"
  - "position: absolute on every link"
answer: 1
explain: "It's one direction, so Flexbox. margin-left: auto pushes the cart to the end of the row."
```

```slide
type: recap
items:
  - "CSS rules: selector + declarations; link one external stylesheet"
  - "Cascade: origin → layers → specificity → source order"
  - "Colours in hex, rgb, hsl, oklch; text at 4.5:1 contrast"
  - "Text in rem, unitless line height, 65ch lines"
  - "display: block, inline, inline-block; four ways to hide"
  - "Grid for two directions, Flexbox for one; visible focus always"
notes: |
  Next session: the box model, positioning, backgrounds, pseudo-elements, transitions and transforms.
```

::: discussion
1. Why do most teams style with classes rather than ids or element selectors?
2. A designer gives you a light grey text colour that fails contrast. What do you say, and what do you suggest?
3. When is `!important` acceptable?
4. Give an example where Flexbox and Grid work together on the same page.
:::

::: quiz
1. Name the four steps the cascade checks, in order.
2. What is the specificity of `.card a:hover`?
3. What's the difference between `rem` and `em`?
4. Why should `line-height` usually have no unit?
5. Which properties are inherited: `color`, `margin`, `font-family`, `border`?
6. What does `repeat(auto-fill, minmax(200px, 1fr))` do?
7. Why should you never remove the focus outline without a replacement?
8. Write a selector for links whose `href` ends with `.pdf`, ignoring case.
:::

::: answers
1. Origin and importance, cascade layers, specificity, source order.
2. (0, 2, 1): one class and one pseudo-class, one element.
3. `rem` is relative to the root font size; `em` is relative to the element's own font size, so nested `em` values multiply.
4. A unitless value is multiplied by each element's own font size, so headings and small text all get a proportional line height.
5. `color` and `font-family` are inherited; `margin` and `border` are not.
6. It creates as many columns as fit, each at least 200 px wide, sharing any leftover space equally.
7. Keyboard users rely on it to see which element has focus; without it they can't navigate the page.
8. `a[href$=".pdf" i]`
:::
