---
track: React Track
course: HTML5 Essentials
courseShort: HTML5
courseNo: "02"
session: 2
title: Useful Tags
subtitle: Templates, images, links, everyday tags, accessibility, validation and publishing
glyph: "<img>"
version: "1.0"
objectives:
  - Create a reusable page template and a VS Code snippet for it
  - Add images with the right format, size, `srcset`, `<picture>` and `<figure>`
  - Write good alternative text for informative, decorative, functional and complex images
  - Create absolute, relative, in-page, email, phone and download links with good link text
  - Use lists, tables, quotes, code, `details`, `dialog` and other useful tags correctly
  - Apply core accessibility practices, validate a page, and publish a site for free
prerequisites:
  - "Session 1: page structure, syntax and semantic tags"
  - VS Code with Live Server
materials:
  - "`slides.pptx`: presentation deck"
  - "`code/examples/`: template, images, accessible images, links, useful tags, accessible web, validation, hosting, demo"
  - "`code/tasks/` and `code/solutions/`: Lab 1 (product page) and Lab 2 (fix and validate)"
  - "`code/assignments/multi-page-site/`: a small site published online"
outline:
  - Template Page in Visual Studio Code
  - Images
  - Accessible Images
  - Hyperlinks
  - Useful Tags
  - Accessible Web
  - Validating Your Site
  - Hosting Your Site
  - Demo
flow:
  - "Review: Session 1 assignment"
  - Template page
  - Images and alt text
  - Links and useful tags
  - "Demo: product page"
  - "Lab 1: product page"
  - Accessibility and validation
  - "Lab 2: fix and validate"
  - Hosting, quiz and recap
titleNotes: |
  Start with two or three profile pages from the Session 1 assignment. Praise good semantic structure and point out
  one common issue (for example skipped heading levels). Today we add images, links and the tags that real pages use,
  then learn to check our work and put it online.
agendaNotes: |
  Nine parts today, but they build on each other: a template, then content (images, links, tags), then quality
  (accessibility and validation), then publishing. The demo in the middle brings everything together.
---

# Useful Tags

Session 1 covered how a page is structured. This session fills it with real content: images, links, lists, tables and
more. Then it covers how to check that the page is **accessible** and **valid**, and how to **publish** it so anyone
can visit it.

::: tip
Show two or three profile pages from the Session 1 assignment. Point out good semantic structure, and one common issue
such as skipped heading levels or a missing `lang` attribute. Keep it positive and quick.
:::

::: ar
ابدأ بعرض صفحتين أو ثلاث من واجب السيشن الأولى. امدح البنية الجيدة ونبّه على خطأ شائع واحد مثل تخطي مستويات العناوين أو نسيان `lang`.
اليوم نملأ الصفحة بمحتوى حقيقي: صور وروابط وجداول، ثم نتعلم كيف نتأكد أنها accessible وvalid، وأخيرًا كيف ننشرها على الإنترنت مجانًا.
:::

```slide
type: section
title: Template Page in Visual Studio Code
subtitle: Start every page from a solid base
```

## Template Page in Visual Studio Code

Most sites have the same structure on every page: the same `<head>`, header, navigation and footer. Instead of
rewriting it each time, keep a **template page** and start every new page from it.

### What a good template contains

```html title=index.html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="description" content="One sentence that describes this page." />
    <title>Page title | My site</title>
    <link rel="icon" href="images/favicon.svg" type="image/svg+xml" />
  </head>
  <body>
    <a class="skip-link" href="#main">Skip to main content</a>
    <header>
      <a href="index.html"><img src="images/logo.svg" alt="ShopLite home" width="160" height="38" /></a>
      <nav aria-label="Main">
        <ul>
          <li><a href="index.html" aria-current="page">Home</a></li>
          <li><a href="products.html">Products</a></li>
        </ul>
      </nav>
    </header>
    <main id="main">
      <h1>Page title</h1>
    </main>
    <footer>
      <p><small>© 2026 ShopLite</small></p>
    </footer>
  </body>
</html>
```

New things compared with Session 1:

- **Favicon**: the small icon in the browser tab, linked with `<link rel="icon">`. SVG favicons stay sharp at any size.
- **Skip link**: the first link on the page jumps to `<main>`, so keyboard users don't have to Tab through the menu on
  every page. It is usually hidden until it receives focus (done with CSS).
- **`aria-current="page"`**: tells screen readers which nav link is the current page (and lets CSS style it).
- **Title pattern**: `Page name | Site name`. The specific part comes first, because tab titles get cut off.

### Make VS Code type your template

Emmet's `!` gives a minimal skeleton. A **snippet** gives *your* full template. In VS Code:
*File → Preferences → Configure User Snippets → html.json* (or a project file `.vscode/html.code-snippets`) and add:

```json title=html.code-snippets
{
  "HTML5 page template": {
    "prefix": "page",
    "body": [
      "<!DOCTYPE html>",
      "<html lang=\"${1:en}\">",
      "  <head>",
      "    <meta charset=\"utf-8\" />",
      "    <title>${2:Page title} | ${3:My site}</title>",
      "  </head>",
      "  <body>",
      "    <main id=\"main\"><h1>$2</h1>$0</main>",
      "  </body>",
      "</html>"
    ]
  }
}
```

Now type `page` + Tab in any HTML file. `${1:en}` is a placeholder you Tab through; `$0` is where the cursor ends up.
The full snippet is in `code/examples/01-template/vscode/html.code-snippets` (rename the folder to `.vscode` to use it as a project snippet).

```slide
type: code
title: A reusable page template
lang: html
file: index.html
steps:
  - caption: "A complete `<head>`: description, a `Page | Site` title and a **favicon**."
    highlight: "4-7"
    code: |
      <!DOCTYPE html>
      <html lang="en">
        <head>
          <meta charset="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <meta name="description" content="One sentence about this page." />
          <title>Page title | My site</title>
          <link rel="icon" href="images/favicon.svg" />
        </head>
  - caption: "A **skip link**, then the header with the logo and a nav marking the **current page**."
    highlight: "2,6"
    code: |
      <body>
        <a class="skip-link" href="#main">Skip to main content</a>
        <header>
          <a href="index.html"><img src="logo.svg" alt="ShopLite home" /></a>
          <nav aria-label="Main">
            <ul><li><a href="index.html" aria-current="page">Home</a></li></ul>
          </nav>
        </header>
  - caption: "`<main id=\"main\">` (the skip link's target) and a `<footer>`."
    highlight: "1-3"
    code: |
      <main id="main">
        <h1>Page title</h1>
      </main>
      <footer>
        <p><small>© 2026 ShopLite</small></p>
      </footer>
notes: |
  Explain the skip link by tabbing through a big site (for example a news site): you hit dozens of menu links before
  the content. The skip link fixes that. The full template is code/examples/01-template/index.html.
```

```slide
type: code
title: "Your own snippet: type page + Tab"
lang: json
file: html.code-snippets
steps:
  - caption: "A **snippet** has a name, a **prefix** you type, and a **body**."
    code: |
      {
        "HTML5 page template": {
          "prefix": "page",
          "body": ["<!DOCTYPE html>", "..."]
        }
      }
  - caption: "`${1:en}` is a placeholder you Tab through; `$0` is where the cursor ends."
    highlight: "5-6"
    code: |
      {
        "HTML5 page template": {
          "prefix": "page",
          "body": [
            "<html lang=\"${1:en}\">",
            "<title>${2:Page title} | ${3:My site}</title>",
            "<main id=\"main\"><h1>$2</h1>$0</main>"
          ]
        }
      }
notes: |
  Open code/examples/01-template in VS Code, create a new file, type page and press Tab. Then show where user snippets
  live (File → Preferences → Configure User Snippets).
```

::: ar
أغلب صفحات الموقع لها نفس الـ head والهيدر والقائمة والفوتر، لذلك نحتفظ بـ template ونبدأ منه كل صفحة جديدة.
اشرح الإضافات الجديدة: الـ favicon، والـ skip link (أول رابط في الصفحة يقفز للمحتوى ليوفر على مستخدمي الكيبورد المرور على كل القائمة)، و`aria-current="page"` لتحديد الصفحة الحالية.
ثم اعرض الـ snippet: الطالب يكتب `page` ثم Tab فيظهر القالب كاملًا. افتح مجلد `01-template` وجرّبه أمامهم.
:::

```slide
type: section
title: Images
subtitle: The right file, the right size, the right element
```

## Images

### The basics

```html
<img src="images/mouse-400.jpg" alt="White wireless mouse" width="400" height="300" />
```

| Attribute | Why |
|---|---|
| `src` | The image file (relative or absolute URL) |
| `alt` | The text alternative (next section). **Required.** |
| `width`, `height` | The image's real size in pixels. The browser reserves the space before the image loads, so the page doesn't jump ("layout shift"). CSS can still resize it. |
| `loading="lazy"` | Download only when the user scrolls near it. Use it for images **below the fold**, not for the first big image. |

### Choosing a format

| Format | Best for |
|---|---|
| **JPEG** | Photos |
| **PNG** | Screenshots, graphics that need transparency |
| **WebP / AVIF** | Photos and graphics: much smaller files than JPEG/PNG at the same quality |
| **SVG** | Logos, icons, simple illustrations: a vector format that stays sharp at any size |
| GIF | Old animations; use a short video instead |

Always resize and compress images before publishing. A 4000-pixel photo from a phone shown 400 pixels wide wastes the
visitor's data and time. Free tools: Squoosh (squoosh.app), or export settings in any image editor.

### Responsive images: `srcset` and `sizes`

Phones don't need the same big file as a desktop screen. With `srcset` you list several files and their widths;
with `sizes` you tell the browser how wide the image will be shown. The browser picks the best file.

```html
<img
  src="images/hub-800.jpg"
  srcset="images/hub-400.jpg 400w, images/hub-800.jpg 800w"
  sizes="(max-width: 600px) 100vw, 400px"
  alt="USB-C hub with four ports"
  width="400" height="300" />
```

Read `sizes` as: "on screens up to 600px wide, the image fills the screen width (`100vw`); otherwise it's 400px wide."

### Modern formats with a fallback: `<picture>`

```html
<picture>
  <source type="image/webp" srcset="images/mouse-400.webp 400w, images/mouse-800.webp 800w" sizes="400px" />
  <img src="images/mouse-400.jpg" alt="White wireless mouse" width="400" height="300" />
</picture>
```

The browser uses the first `<source>` it supports, otherwise the `<img>`. The `<img>` is **required**: it carries the
`alt`, `width` and `height`, and it's the fallback.

### Images with a caption: `<figure>`

```html
<figure>
  <img src="images/keyboard-400.jpg" alt="Mechanical keyboard with white keys" width="400" height="300" />
  <figcaption>The KX-80 keyboard: quiet switches, aluminium frame.</figcaption>
</figure>
```

`<figure>` is for self-contained content referenced from the text: images, charts, diagrams, code samples.

```slide
type: code
title: The img element
lang: html
file: images.html
steps:
  - caption: "`src` is the file; `alt` is the text alternative (always required)."
    code: |
      <img src="images/mouse-400.jpg" alt="White wireless mouse" />
  - caption: "`width` and `height` reserve the space, so the page **doesn't jump** while loading."
    highlight: "3"
    code: |
      <img src="images/mouse-400.jpg"
           alt="White wireless mouse"
           width="400" height="300" />
  - caption: "`loading=\"lazy\"` downloads images **below the fold** only when needed."
    highlight: "4"
    code: |
      <img src="images/mouse-400.jpg"
           alt="White wireless mouse"
           width="400" height="300"
           loading="lazy" />
notes: |
  Demonstrate layout shift: throttle the network in DevTools (Slow 3G) and load a page with and without width/height.
  The text jumps down when the image arrives if the size isn't set.
```

```slide
type: cards
title: Choosing an image format
cards:
  - title: JPEG
    text: "Photos."
    icon: "J"
  - title: PNG
    text: "Screenshots and graphics with transparency."
    icon: "P"
  - title: WebP / AVIF
    text: "Photos and graphics, **much smaller** files."
    icon: "W"
    color: teal
  - title: SVG
    text: "Logos and icons. **Sharp at any size.**"
    icon: "S"
notes: |
  Show the size difference: in code/examples/02-images/images, compare mouse-800.jpg and mouse-800.webp.
  Mention Squoosh (squoosh.app) for compressing images for free.
```

```slide
type: code
title: Responsive images with srcset
lang: html
file: images.html
steps:
  - caption: "**srcset** lists the files and their real widths."
    highlight: "3"
    code: |
      <img
        src="images/hub-800.jpg"
        srcset="images/hub-400.jpg 400w, images/hub-800.jpg 800w"
        alt="USB-C hub with four ports"
        width="400" height="300" />
  - caption: "**sizes** says how wide it's shown: full width on small screens, 400px otherwise. The browser picks the best file."
    highlight: "4"
    code: |
      <img
        src="images/hub-800.jpg"
        srcset="images/hub-400.jpg 400w, images/hub-800.jpg 800w"
        sizes="(max-width: 600px) 100vw, 400px"
        alt="USB-C hub with four ports"
        width="400" height="300" />
notes: |
  In DevTools → Network, filter by Img and switch the device toolbar between a phone and desktop width. Reload and
  show which file was downloaded. (Clear the cache between tries: the browser keeps the bigger file if it already has it.)
```

```slide
type: code
title: "picture and figure"
lang: html
file: images.html
steps:
  - caption: "`<picture>`: the browser uses the first **source** it supports, otherwise the **img**."
    highlight: "2"
    code: |
      <picture>
        <source type="image/webp" srcset="images/mouse-400.webp" />
        <img src="images/mouse-400.jpg" alt="White wireless mouse"
             width="400" height="300" />
      </picture>
  - caption: "`<figure>` + `<figcaption>`: an image with a visible caption."
    highlight: "1,7-8"
    code: |
      <figure>
        <picture>
          <source type="image/webp" srcset="images/mouse-400.webp" />
          <img src="images/mouse-400.jpg" alt="White wireless mouse"
               width="400" height="300" />
        </picture>
        <figcaption>Silent clicks, 18-month battery.</figcaption>
      </figure>
notes: |
  The <img> inside <picture> is required: it carries alt, width and height and is the fallback.
  All examples are in code/examples/02-images/index.html.
```

::: ar
اشرح خصائص الصورة: `src` و`alt` (إجباري) و`width` و`height` (لحجز المساحة ومنع قفز الصفحة) و`loading="lazy"` للصور البعيدة عن أعلى الصفحة.
الصيغ: JPEG للصور، PNG للشفافية، WebP/AVIF أصغر بكثير، SVG للوجو والأيقونات. وضّح أهمية ضغط الصور قبل النشر.
`srcset` و`sizes` يجعلان المتصفح يختار الملف المناسب لحجم الشاشة، و`<picture>` يسمح بصيغة حديثة مع بديل احتياطي، و`<figure>` للصورة مع تعليق.
:::

```slide
type: section
title: Accessible Images
subtitle: Writing alt text that helps
```

## Accessible Images

Screen readers read the `alt` text aloud. It is also shown when the image fails to load, and search engines read it.
Good alt text depends on **why** the image is there. A useful test: *"If I were describing this page to someone on the
phone, what would I say about this image?"*

### Four kinds of images

| Kind | What the alt should say | Example |
|---|---|---|
| **Informative**: shows information | Describe the information, briefly | `alt="Red over-ear headphones with soft cushions"` |
| **Decorative**: only for looks | Nothing: an **empty** alt | `alt=""` |
| **Functional**: inside a link or button | Where it goes or what it does | `alt="ShopLite home page"`, `alt="Search"` |
| **Complex**: charts, diagrams | A short alt **plus** a full description nearby | `alt="Bar chart of orders, Jan–Apr"` + a caption or data table |

### Rules

- **Never leave `alt` out.** Without it, many screen readers read the file name ("IMG underscore 4032 dot jpg").
  Use `alt=""` for decorative images.
- **Don't start with "image of" or "picture of".** Screen readers already say "image".
- **Be concise**: usually one short sentence. Put long descriptions in a caption or nearby text.
- **Don't repeat** what the surrounding text already says.
- **Avoid text in images.** Prices, offers and button labels inside an image can't be resized, translated or searched.
  Use real HTML text and style it with CSS.
- **Context matters.** The same photo of a keyboard might be `alt="Mechanical keyboard with white keys"` on a product
  page, but `alt=""` if it's only decoration next to a heading that already says "Keyboards".

```html title=accessible-images.html
<!-- Informative -->
<img src="headphones.jpg" alt="Red over-ear headphones with soft cushions" width="400" height="300" />

<!-- Decorative -->
<img src="divider.svg" alt="" width="400" height="12" />

<!-- Functional -->
<a href="index.html"><img src="logo.svg" alt="ShopLite home page" width="200" height="48" /></a>

<!-- Complex -->
<figure>
  <img src="orders-chart.png" alt="Bar chart of orders per month, January to April" width="800" height="450" />
  <figcaption>Orders grew from 40 in January to 90 in April, with a dip in March (52).</figcaption>
</figure>
```

```slide
type: cards
title: Four kinds of images
cards:
  - title: Informative
    text: "Describe the information. *\"Red over-ear headphones\"*"
    icon: "i"
  - title: Decorative
    text: "Empty alt: `alt=\"\"`. Screen readers skip it."
    icon: "∅"
  - title: Functional
    text: "Say what it does. *\"ShopLite home page\"*, *\"Search\"*"
    icon: "→"
    color: teal
  - title: Complex
    text: "Short alt **plus** a caption or data table."
    icon: "▤"
notes: |
  For each kind, show the example in code/examples/03-accessible-images. Ask the group to write alt text for a photo
  you show on screen, then compare answers.
```

```slide
type: compare
title: Alt text, bad and good
left:
  label: Bad
  color: danger
  items:
    - "No `alt` at all (file name is read out)"
    - "`alt=\"image\"`, `alt=\"photo.jpg\"`"
    - "`alt=\"Picture of headphones\"`"
    - "A logo link with `alt=\"logo\"`"
    - "A 3-line description in the alt"
right:
  label: Good
  color: teal
  items:
    - "`alt=\"Red over-ear headphones\"`"
    - "Decorative: `alt=\"\"`"
    - "Logo link: `alt=\"ShopLite home page\"`"
    - "Chart: short alt + `<figcaption>`"
    - "Real text instead of text in images"
notes: |
  The phone test: "If you described this page to a friend on the phone, what would you say about this image?"
```

```slide
type: quiz
question: "A logo image is the link to the home page. What is the best `alt`?"
options:
  - "`alt=\"logo\"`"
  - "`alt=\"\"`"
  - "`alt=\"ShopLite home page\"`"
  - "`alt=\"Orange circle with a shopping bag and the word ShopLite\"`"
answer: 2
explain: "It's a functional image: describe where the link goes, not what the picture looks like."
```

::: ar
الـ alt يُقرأ بصوت عالٍ لمستخدمي قارئ الشاشة، ويظهر لو الصورة لم تُحمّل. الاختبار السهل: لو تصف الصفحة لصديق على التليفون، ماذا ستقول عن هذه الصورة؟
أربعة أنواع: صورة معلوماتية (نصف المعلومة)، وصورة زخرفية (`alt=""` فارغ)، وصورة وظيفية داخل رابط أو زر (نصف ما تفعله)، وصورة معقدة مثل الرسوم البيانية (alt قصير مع وصف كامل بجانبها).
قاعدة مهمة: لا نحذف الـ alt أبدًا، ولا نبدأ بـ "صورة لـ". اطلب من الطلاب كتابة alt لصورة تعرضها عليهم ثم قارن الإجابات.
:::

```slide
type: section
title: Hyperlinks
subtitle: The "hyper" in HyperText
```

## Hyperlinks

Links are what make the web a *web*. The `<a>` (anchor) element creates a link; `href` says where it goes.

### Kinds of URLs

| Kind | Example | Use |
|---|---|---|
| **Absolute** | `https://developer.mozilla.org/` | Other websites |
| **Relative** (same folder) | `about.html` | Pages in your own site |
| **Relative** (into a folder) | `pages/about.html` | |
| **Relative** (up a folder) | `../index.html` | `..` means "go up one folder" |
| **Root-relative** | `/products/keyboard.html` | From the site root; works on a server, not with `file://` |

Use relative links inside your own site: they keep working when you move the site to another domain.

### Special links

```html
<!-- Jump to an element with id="faq" on the same page -->
<a href="#faq">FAQ</a>

<!-- Open in a new tab -->
<a href="https://www.w3.org/" target="_blank" rel="noopener noreferrer">W3C (opens in a new tab)</a>

<!-- Email, with a subject (spaces are written %20) -->
<a href="mailto:support@shoplite.example?subject=Order%20question">Email support</a>

<!-- Phone: opens the dialler on phones -->
<a href="tel:+201000000000">+20 100 000 0000</a>

<!-- Download instead of opening -->
<a href="files/price-list.txt" download>Download the price list (TXT, 1 KB)</a>
```

### New tabs

Only open a new tab when there's a good reason (for example, leaving a form half-filled). New tabs can confuse users,
especially screen-reader users, so **say so** in the link text. Add `rel="noopener noreferrer"`: `noopener` stops the
new page from controlling yours (modern browsers now do this by default for `target="_blank"`, but older ones don't),
and `noreferrer` doesn't tell the other site which page the visitor came from.

### Good link text

Screen-reader users often bring up a **list of all links** on the page. "Click here", "read more" and "link" repeated ten
times tell them nothing.

- Bad: To see our keyboards, <u>click here</u>.
- Good: <u>See all our keyboards</u>.

Mention the file type and size for downloads: "Price list (PDF, 200 KB)".

```slide
type: code
title: Kinds of links
lang: html
file: links.html
steps:
  - caption: "**Absolute** for other sites; **relative** for pages in your own site."
    code: |
      <a href="https://developer.mozilla.org/">MDN</a>
      <a href="about.html">About</a>
      <a href="pages/team.html">Team</a>
      <a href="../index.html">Home</a>
  - caption: "`#id` jumps **inside a page**; `mailto:` and `tel:` start an email or a call."
    highlight: "5-7"
    code: |
      <a href="https://developer.mozilla.org/">MDN</a>
      <a href="about.html">About</a>
      <a href="pages/team.html">Team</a>
      <a href="../index.html">Home</a>
      <a href="#faq">FAQ</a>
      <a href="mailto:support@shoplite.example">Email us</a>
      <a href="tel:+201000000000">Call us</a>
  - caption: "**New tab** with `rel=\"noopener noreferrer\"`, and **download** instead of opening."
    highlight: "8-10"
    code: |
      <a href="https://developer.mozilla.org/">MDN</a>
      <a href="about.html">About</a>
      <a href="pages/team.html">Team</a>
      <a href="../index.html">Home</a>
      <a href="#faq">FAQ</a>
      <a href="mailto:support@shoplite.example">Email us</a>
      <a href="tel:+201000000000">Call us</a>
      <a href="https://www.w3.org/" target="_blank"
         rel="noopener noreferrer">W3C (opens in a new tab)</a>
      <a href="files/price-list.txt" download>Price list (TXT, 1 KB)</a>
notes: |
  Open code/examples/04-links and click each link. Draw the folder tree on the board to explain ../ and pages/.
```

```slide
type: compare
title: Link text
left:
  label: Bad
  color: danger
  items:
    - "To see our keyboards, **click here**."
    - "**Read more**"
    - "**https://shoplite.example/p?id=42**"
    - "A link that opens a new tab without warning"
right:
  label: Good
  color: teal
  items:
    - "**See all our keyboards**"
    - "**Read the KX-80 review**"
    - "**KX-80 keyboard**"
    - "**W3C website (opens in a new tab)**"
notes: |
  Show a screen reader's links list if you can (NVDA: Insert+F7; VoiceOver: rotor). A page full of "click here" is
  useless in that list.
```

::: ar
الرابط يُكتب بـ `<a href>`. اشرح الأنواع: absolute لمواقع أخرى، وrelative لصفحات موقعك (و`../` تعني الصعود مجلدًا)، و`#id` للقفز داخل الصفحة، و`mailto:` و`tel:` للبريد والهاتف، و`download` للتحميل.
فتح تبويب جديد: فقط عند الحاجة، مع إخبار المستخدم في نص الرابط، وإضافة `rel="noopener noreferrer"`.
نص الرابط مهم جدًا: "اضغط هنا" لا يعني شيئًا لمستخدم قارئ الشاشة الذي يستعرض قائمة الروابط.
:::

```slide
type: section
title: Useful Tags
subtitle: The everyday tags real pages use
```

## Useful Tags

### Lists

| Element | Use it for |
|---|---|
| `<ul>` + `<li>` | Items where order doesn't matter (features, navigation) |
| `<ol>` + `<li>` | Steps or rankings, where order matters. `start` and `reversed` attributes are available |
| `<dl>` + `<dt>` + `<dd>` | Terms and their descriptions (specs, glossary, FAQ) |

Lists can be nested: put a new `<ul>` **inside** an `<li>`.

### Tables (for data only)

```html
<table>
  <caption>Delivery times</caption>
  <thead>
    <tr><th scope="col">City</th><th scope="col">Days</th><th scope="col">Cost</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Cairo</th><td>1–2</td><td>Free</td></tr>
    <tr><th scope="row">Aswan</th><td>3–5</td><td>50 EGP</td></tr>
  </tbody>
  <tfoot>
    <tr><td colspan="3">Free delivery on orders over 500 EGP.</td></tr>
  </tfoot>
</table>
```

- `<caption>` gives the table a title, read first by screen readers.
- `<th>` is a header cell; `scope="col"` or `scope="row"` says what it's the header of.
- `<thead>`, `<tbody>`, `<tfoot>` group rows.
- `colspan` / `rowspan` merge cells.
- **Never use tables for page layout.** That's CSS's job (Flexbox and Grid, next course).

### Quotes, code and more

| Element | Use it for |
|---|---|
| `<blockquote cite="…">` | A long quote from another source |
| `<q>` | A short inline quote (the browser adds quote marks) |
| `<cite>` | The title of a work or the source |
| `<code>` | Code inside text |
| `<pre>` | Preformatted text: spaces and line breaks are kept |
| `<kbd>` | Keyboard input: <kbd>Ctrl</kbd> + <kbd>S</kbd> |
| `<abbr title="…">` | An abbreviation with its full form |
| `<time datetime="…">` | A date or time, machine-readable |
| `<mark>` | Highlighted text, e.g. a search match |
| `<small>` | Side comments, legal text |
| `<sub>`, `<sup>` | Subscript (H₂O) and superscript (mc²) |
| `<del>`, `<ins>` | Removed and inserted text (old and new price) |
| `<strong>` / `<em>` | Importance / stress emphasis (meaning) |
| `<b>` / `<i>` | Bold / italic **without** extra importance (terms, names) |
| `<address>` | Contact information |
| `<hr />` | A thematic break between topics |

### Interactive elements without JavaScript

```html
<details>
  <summary>What is your return policy?</summary>
  <p>You can return any product within 14 days.</p>
</details>
```

`<details>`/`<summary>` creates a show/hide section that works with the keyboard and screen readers, with no
JavaScript. Add `open` to start expanded.

`<dialog>` is a built-in pop-up window. Opening it as a modal needs one line of JavaScript (`dialog.showModal()`), and
a `<form method="dialog">` inside closes it.

::: deprecated Old text and layout tags → semantic elements and CSS
#### What it is
Tags and attributes from older HTML versions: `<acronym>`, `<tt>` (teletype text), `<big>`, `<strike>`, tables used to
lay out whole pages, and attributes such as `border`, `align`, `cellpadding` and `bgcolor` on tables and images.

```html
<table border="1" align="center" cellpadding="10">
  <tr><td><acronym title="HyperText Markup Language">HTML</acronym></td></tr>
</table>
```

#### Why it's deprecated
They mix presentation with content, or duplicate other elements. Layout tables are especially bad for accessibility:
screen readers announce "table, 3 columns" for a page that isn't a table, and layouts can't adapt to phone screens.

#### What replaced it
`<abbr>` instead of `<acronym>`; `<code>`, `<kbd>` or `<samp>` instead of `<tt>`; `<del>` or `<s>` instead of `<strike>`;
CSS for borders, alignment, spacing and page layout.

```html
<table>
  <tr><td><abbr title="HyperText Markup Language">HTML</abbr></td></tr>
</table>
```

#### Where you'll still see it
Old websites and HTML emails, where table layouts are still common because email programs support so little CSS.
:::

```slide
type: cards
title: Three kinds of lists
cards:
  - title: "<ul>"
    text: "Order doesn't matter: features, navigation."
    icon: "•"
  - title: "<ol>"
    text: "Order matters: steps, rankings."
    icon: "1."
    color: teal
  - title: "<dl>"
    text: "Terms and descriptions: specs, glossary."
    icon: "dt"
notes: |
  Navigation menus are lists of links: screen readers announce "list, 3 items", which helps users know how many
  options there are.
```

```slide
type: code
title: A table done right
lang: html
file: table.html
steps:
  - caption: "A **caption** names the table; **thead** holds the column headers."
    highlight: "2-5"
    code: |
      <table>
        <caption>Delivery times</caption>
        <thead>
          <tr><th scope="col">City</th><th scope="col">Days</th></tr>
        </thead>
      </table>
  - caption: "In **tbody**, `<th scope=\"row\">` makes the first cell a row header."
    highlight: "6-9"
    code: |
      <table>
        <caption>Delivery times</caption>
        <thead>
          <tr><th scope="col">City</th><th scope="col">Days</th></tr>
        </thead>
        <tbody>
          <tr><th scope="row">Cairo</th><td>1–2</td></tr>
          <tr><th scope="row">Aswan</th><td>3–5</td></tr>
        </tbody>
      </table>
notes: |
  Tables are for data, never for layout. Show the full example with tfoot and colspan in code/examples/05-useful-tags.
```

```slide
type: cards
title: Small tags, real meaning
cards:
  - title: "<time>"
    text: "`datetime=\"2026-11-24\"`: a date machines can read."
    icon: "⏱"
  - title: "<abbr>"
    text: "`title=\"HyperText Markup Language\"` for HTML."
    icon: "Ab"
  - title: "<code> / <kbd>"
    text: "Code in text; keys to press: Ctrl + S."
    icon: "</>"
  - title: "<del> / <ins>"
    text: "Old and new price: 1,600 → 1,450 EGP."
    icon: "±"
    color: teal
notes: |
  Also mention strong vs b and em vs i: strong and em add meaning (importance, stress); b and i are just styling for
  names or terms.
```

```slide
type: code
title: Interactive without JavaScript
lang: html
file: details.html
steps:
  - caption: "`<details>` + `<summary>`: a show/hide section, keyboard-accessible, **no JavaScript**."
    code: |
      <details>
        <summary>What is your return policy?</summary>
        <p>You can return any product within 14 days.</p>
      </details>
  - caption: "`<dialog>`: a built-in pop-up. One line of JS opens it; a `method=\"dialog\"` form closes it."
    highlight: "6-9"
    code: |
      <details>
        <summary>What is your return policy?</summary>
        <p>You can return any product within 14 days.</p>
      </details>

      <dialog id="info">
        <p>Get 10% off your first order.</p>
        <form method="dialog"><button>Close</button></form>
      </dialog>
notes: |
  Open code/examples/05-useful-tags and use details with the keyboard (Tab, then Enter or Space).
  Then click "Open dialog" and close it with the button or the Escape key.
```

::: ar
القوائم ثلاثة: `<ul>` عندما لا يهم الترتيب، و`<ol>` للخطوات، و`<dl>` للمصطلحات والأوصاف مثل المواصفات.
الجداول للبيانات فقط وليس للتصميم: نستخدم `<caption>` و`<th scope>` و`thead/tbody/tfoot`.
اعرض الوسوم الصغيرة ذات المعنى مثل `<time>` و`<abbr>` و`<kbd>` و`<del>/<ins>`، والفرق بين strong/em (معنى) وb/i (شكل فقط).
`<details>` يعمل بدون JavaScript ويدعم الكيبورد، و`<dialog>` نافذة منبثقة مدمجة في المتصفح.
:::

```slide
type: section
title: Demo
subtitle: "Building a product page, start to finish"
```

## Demo: building a product page

The instructor builds a complete product page live, using everything from Sessions 1 and 2. The finished page is in
`code/examples/demo/product.html`, and Lab 1 asks students to build the same page themselves.

::: demo Building a product page from scratch
1. New file `product.html`; type `page` + Tab (the snippet). Title: *Mechanical keyboard KX-80 | ShopLite*; write a
   one-sentence description.
2. Header with the logo as a **functional image** (`alt="ShopLite home"`) and a nav list.
3. A **breadcrumb**: `<nav aria-label="Breadcrumb">` containing an `<ol>` (Home → Products → KX-80).
4. `<article>` with the `<h1>`.
5. `<figure>` with `<picture>`: WebP source, JPEG `<img>` fallback, `srcset` with 400w and 800w, `width`/`height`,
   a descriptive `alt`, and a `<figcaption>`.
6. Price in `<strong>`, old price in `<del>`.
7. Specifications **table**: `<caption>` and `<th scope="row">`.
8. "In the box" list and an FAQ with two `<details>`.
9. `<aside>` "You may also like" with descriptive link text.
10. Footer with `<address>`, `mailto:` and `tel:` links.
11. **Validate** (`npx html-validate product.html` or validator.w3.org), then **Lighthouse → Accessibility**.
12. *Optional:* drag the folder onto Netlify Drop and open the live URL on a phone.
:::

```slide
type: demo
title: Building a product page
steps:
  - "Template snippet: title, description"
  - "Header + nav, breadcrumb"
  - "`<article>`, `<figure>` + `<picture>` with srcset"
  - "Price, specs table, \"In the box\", FAQ"
  - "Aside with related links, footer with address"
  - "Validate, Lighthouse, (optional) publish"
terminal: |
  # validate the finished page
  npx html-validate product.html

  # publish (optional)
  # drag the folder onto app.netlify.com/drop
notes: |
  Build it live and narrate every decision: why article, why figure, why th scope="row", why that alt text.
  The finished file is code/examples/demo/product.html.
```

```slide
type: lab
title: "Lab 1: Product page"
goal: Build the KX-80 product page yourself, from the content provided.
tasks:
  - "Open `code/tasks/01-product-page`; content is in `content.md`"
  - "Template, header with logo link, nav"
  - "`<article>` with `<figure>` + `<picture>` (WebP + JPEG, srcset)"
  - "Price with `<del>`, specs table, list, two `<details>` FAQs"
  - "`<aside>` related products, footer with `mailto:` and `tel:`"
starter: code/tasks/01-product-page/
done:
  - "No validator errors"
  - "Works with the keyboard only"
  - "Every image has good alt text"
notes: |
  Model answer: code/solutions/01-product-page/product.html (the same as the demo page).
```

::: lab Lab 1: Product page
Students build the KX-80 product page from `content.md` and the images provided.
Model answer: `code/solutions/01-product-page/product.html`.

**Check while walking around:** `<picture>` has an `<img>` with `alt`, `width` and `height`; the specs table has a
`<caption>` and row headers; FAQ uses `<details>`; links have descriptive text.
:::

::: ar
في الديمو ابنِ صفحة منتج كاملة أمام الطلاب واشرح سبب كل اختيار: لماذا article، ولماذا figure، ولماذا `th scope="row"`، ولماذا هذا الـ alt.
في النهاية شغّل الـ validator ثم Lighthouse، ويمكنك نشرها على Netlify Drop وفتحها من الموبايل ليرى الطلاب الرحلة كاملة.
في اللاب الأول يبني الطلاب نفس الصفحة بأنفسهم من ملف `content.md`.
:::

```slide
type: section
title: Accessible Web
subtitle: Pages that work for everyone
```

## Accessible Web

**Web accessibility** (often written **a11y**: "a", 11 letters, "y") means people with disabilities can use your site:
people who are blind or have low vision, who can't use a mouse, who are deaf or hard of hearing, or who have cognitive
disabilities. It also helps everyone else: older users, people on a phone in bright sunlight, people with a broken arm.
In many countries accessibility is also a legal requirement.

The international standard is the **Web Content Accessibility Guidelines (WCAG)**. Its four principles are **POUR**:

| Principle | Means | Examples |
|---|---|---|
| **Perceivable** | Users can see or hear the content | alt text, captions, enough colour contrast |
| **Operable** | Users can use it with any input | keyboard access, skip links, no time limits |
| **Understandable** | Content and behaviour are clear | `lang`, clear labels and errors, consistent navigation |
| **Robust** | Works with assistive technology | valid, semantic HTML |

### What HTML does for accessibility

Most accessibility comes **free with correct HTML**:

1. **`lang` on `<html>`**: screen readers use the right pronunciation.
2. **Landmarks**: `<header>`, `<nav>`, `<main>`, `<footer>` let users jump between regions.
3. **Headings in order**: users navigate by headings.
4. **Alt text** on every image.
5. **Real buttons and links**: `<button>` and `<a href>` work with the keyboard and are announced correctly.
   A `<div onclick>` does neither.
6. **Labels on form fields** (Session 3).
7. **Descriptive link text.**
8. **A skip link** to the main content.
9. **Colour contrast**: normal text needs at least **4.5:1** contrast with its background (WCAG AA). Light grey on
   white usually fails. Don't use colour alone to carry meaning ("fields in red are required").

### The first rule of ARIA

**ARIA** attributes (`aria-label`, `aria-current`, `role`…) add accessibility information to HTML. The first rule of
ARIA is: **if a native HTML element does the job, use it instead.** A `<button>` is always better than
`<div role="button">`. Use ARIA only to fill gaps, such as `aria-label` to tell two `<nav>`s apart.

### How to test

- **Keyboard only**: put the mouse away. Can you reach and use everything with Tab, Shift+Tab, Enter and Space?
  Can you always see where the focus is?
- **Lighthouse** in Chrome/Edge DevTools: *Accessibility* audit.
- **Screen reader**: NVDA (Windows, free), Narrator (Windows), VoiceOver (Mac and iPhone, built in).
- **Browser extensions**: axe DevTools, WAVE.

Automated tools find only part of the problems. Always test with the keyboard too.

```slide
type: cards
title: "WCAG: the POUR principles"
cards:
  - title: Perceivable
    text: "Users can see or hear it: alt text, captions, contrast."
    icon: "P"
  - title: Operable
    text: "Works with any input: keyboard, skip links."
    icon: "O"
  - title: Understandable
    text: "Clear: `lang`, labels, consistent navigation."
    icon: "U"
  - title: Robust
    text: "Works with assistive tech: valid, semantic HTML."
    icon: "R"
    color: teal
notes: |
  Ask: "Who benefits from accessibility?" Collect answers: blind users, keyboard users, older users, people in bright
  sunlight, people with a broken arm, slow connections... It's everyone.
```

```slide
type: bullets
title: Accessibility comes free with good HTML
items:
  - "`lang` on `<html>`, landmarks, **headings in order**"
  - "**Alt text** on every image"
  - "**Real** `<button>` and `<a href>`, never `<div onclick>`"
  - "**Labels** on every form field"
  - "**Descriptive** link text and a **skip link**"
  - "**Contrast** of at least 4.5:1 for normal text"
visual:
  callout: "Use native HTML first"
  caption: "The first rule of ARIA: a <button> beats <div role=\"button\">"
  size: 34
notes: |
  Open code/examples/06-accessible-web/bad.html and good.html. Tab through both with the keyboard. On bad.html you
  can't reach the nav or the subscribe "button".
```

```slide
type: compare
title: Same page, bad and good
left:
  label: Bad
  color: danger
  title: bad.html
  code: |
    <span onclick="location='cart.html'">Cart</span>
    <div style="font-size:32px">Keyboards</div>
    <img src="keyboard.jpg" />
    <input placeholder="Email" />
    <div onclick="subscribe()">Subscribe</div>
right:
  label: Good
  color: teal
  title: good.html
  code: |
    <nav><ul><li><a href="cart.html">Cart</a></li></ul></nav>
    <h1>Keyboards</h1>
    <img src="keyboard.jpg" alt="Mechanical keyboard" />
    <label for="email">Email</label>
    <input id="email" type="email" />
    <button type="submit">Subscribe</button>
notes: |
  Run Lighthouse → Accessibility on both and compare the scores. The README in that folder lists every fix and who it helps.
```

```slide
type: demo
title: Test accessibility in 3 minutes
steps:
  - "**Keyboard**: Tab through `bad.html`, then `good.html`"
  - "Can you see the focus? Reach every control?"
  - "**Lighthouse** → Accessibility → Analyze, on both pages"
  - "**Screen reader** (NVDA / VoiceOver): list headings and links"
terminal: |
  Keyboard:  Tab / Shift+Tab / Enter / Space
  NVDA:      Insert+F7  (elements list)
  VoiceOver: Cmd+F5 on, Ctrl+Option+U (rotor)
lang: text
file: Shortcuts
notes: |
  If no screen reader is available, the keyboard test plus Lighthouse is enough for today.
```

::: ar
الـ accessibility تعني أن الموقع يعمل للجميع، بما فيهم ذوو الإعاقة البصرية أو الحركية أو السمعية، وتفيد الجميع أيضًا. المعيار الدولي WCAG ومبادئه الأربعة POUR.
أغلب الـ accessibility مجانية مع HTML صحيحة: `lang`، والعناصر الدلالية، والعناوين المرتبة، والـ alt، والأزرار والروابط الحقيقية، والـ labels، والتباين الكافي.
قاعدة ARIA الأولى: لو يوجد عنصر HTML يؤدي الغرض فاستخدمه بدلًا من ARIA.
اختبر أمام الطلاب بالكيبورد فقط ثم Lighthouse على الصفحتين bad وgood.
:::

```slide
type: section
title: Validating Your Site
subtitle: Let tools find the mistakes
```

## Validating Your Site

Browsers are forgiving: they display broken HTML by guessing what you meant. Different browsers can guess differently,
screen readers may get confused, and later CSS and JavaScript may not work as expected. A **validator** checks your
HTML against the standard and lists the mistakes.

### Three ways to validate

| Tool | How |
|---|---|
| **W3C Markup Validation Service** | validator.w3.org → *Validate by URI*, *File Upload* or *Direct Input* |
| **html-validate** (command line, offline) | `npx html-validate "*.html"`. Also catches accessibility and best-practice issues |
| **VS Code extension** | html-validate or HTMLHint: mistakes are underlined while you type |

### Common errors and fixes

| Error | Fix |
|---|---|
| Unclosed element (`<h1>Title` with no `</h1>`) | Close it |
| Elements closed in the wrong order | Close in reverse order |
| `<img>` without `alt` | Add `alt` (empty for decorative images) |
| `<p>` or `<div>` directly inside `<ul>` | Only `<li>` can be a direct child of a list |
| Duplicate `id` | Make every `id` unique |
| A button or link inside a link | Interactive elements can't be nested |
| Obsolete elements (`<center>`, `<font>`) | Use CSS |

### Reading validator messages

Fix errors **from the top down**: one unclosed tag near the top can cause many errors further down. Re-validate after
each fix. Line numbers point to where the validator *noticed* the problem, which can be a little after the real mistake.

### Beyond HTML validity

- **Lighthouse**: accessibility, SEO, best practices and performance in one report.
- **Broken links**: click through every link, or use a link-checker extension.
- **Real devices**: open the page on an actual phone.

```slide
type: cards
title: Three ways to validate
cards:
  - title: W3C validator
    text: "validator.w3.org: by URL, file upload or paste."
    icon: "W3C"
  - title: html-validate
    text: "Command line, offline. Also checks accessibility."
    icon: ">_"
    color: teal
  - title: In VS Code
    text: "An extension underlines mistakes as you type."
    icon: "~"
notes: |
  Run all three on code/examples/07-validate/broken.html. The README there lists every mistake and its fix.
```

```slide
type: code
title: What validators catch
lang: html
file: broken.html
steps:
  - caption: "An **unclosed** heading, and tags closed in the **wrong order**."
    highlight: "1-2"
    code: |
      <h1>Our products
      <p>Welcome to <strong>ShopLite</p></strong>
  - caption: "A missing `alt`, and a `<p>` that isn't allowed directly inside `<ul>`."
    highlight: "3-6"
    code: |
      <h1>Our products
      <p>Welcome to <strong>ShopLite</p></strong>
      <img src="mouse.jpg" />
      <ul>
        <p>Mouse</p>
      </ul>
  - caption: "A **button inside a link**, a **duplicate id** and an **obsolete** tag."
    highlight: "7-10"
    code: |
      <h1>Our products
      <p>Welcome to <strong>ShopLite</p></strong>
      <img src="mouse.jpg" />
      <ul>
        <p>Mouse</p>
      </ul>
      <a href="about.html"><button>About us</button></a>
      <p id="intro">First</p>
      <p id="intro">Second</p>
      <center>Sale!</center>
notes: |
  Tip for students: fix the first error, then validate again. One unclosed tag at the top can cause a cascade of errors.
```

```slide
type: lab
title: "Lab 2: Fix and validate"
goal: A "best sellers" page looks OK but is invalid and inaccessible. Fix it.
tasks:
  - "Open `code/tasks/02-fix-and-validate`; run `npm install` then `npm run validate`"
  - "Fix every validator error"
  - "Then work through the accessibility checklist in the README"
  - "Run Lighthouse → Accessibility. Aim for 100"
starter: code/tasks/02-fix-and-validate/
done:
  - "`npm run validate` shows no errors"
  - "Every checklist item done"
  - "Keyboard-only test passes"
notes: |
  If npm isn't available, use validator.w3.org with Direct Input. Model answer and a list of every fix:
  code/solutions/02-fix-and-validate/.
```

::: lab Lab 2: Fix and validate
Students fix `index.html` until `npm run validate` (html-validate) passes, then complete the accessibility checklist
and check Lighthouse. Model answer: `code/solutions/02-fix-and-validate/index.html`, with every fix explained in
`FIXES.md`.
:::

::: mistakes
- Fixing errors from the bottom up instead of the top down.
- Silencing the validator by deleting content instead of fixing the HTML.
- Thinking "it looks fine in Chrome" means the HTML is correct.
- Running Lighthouse once and ignoring the keyboard test.
:::

::: ar
المتصفح متسامح ويعرض الـ HTML المكسورة بالتخمين، لكن النتائج قد تختلف بين المتصفحات وقارئات الشاشة. لذلك نستخدم validator.
ثلاث طرق: موقع W3C، وأداة html-validate من سطر الأوامر، وإضافة داخل VS Code.
نصيحة مهمة: نصلح الأخطاء من الأعلى للأسفل، لأن وسمًا واحدًا غير مغلق في الأعلى قد يسبب أخطاء كثيرة بعده.
في اللاب الثاني، لو npm غير متاح عند طالب، يستخدم validator.w3.org مباشرة.
:::

```slide
type: section
title: Hosting Your Site
subtitle: Put it online for free
```

## Hosting Your Site

**Hosting** means putting your files on a server that's always connected to the internet, so anyone can visit your site.
A site made of HTML, CSS, JavaScript and images is a **static site**, and many services host static sites **for free**,
with HTTPS included.

| Service | How it works | Good for |
|---|---|---|
| **GitHub Pages** | Upload files to a public GitHub repository, turn on Pages | Portfolios, projects; you'll use Git later in the track |
| **Netlify** | Drag your folder onto app.netlify.com/drop | The fastest way to get a live URL |
| **Vercel** | Import a GitHub repository; it redeploys on every change | Later, React and Next.js apps |

### GitHub Pages, step by step

1. Create a free account on github.com.
2. New repository → name it (e.g. `my-site`) → **Public** → Create.
3. *Add file → Upload files* → drag in your site files. `index.html` must be at the top level → Commit changes.
4. *Settings → Pages* → Source: *Deploy from a branch* → Branch: `main`, folder `/ (root)` → Save.
5. After a minute the site is live at `https://<username>.github.io/my-site/`.

### Before you publish

- [ ] The home page is `index.html`.
- [ ] File names are lowercase, with no spaces.
- [ ] All links and image paths are **relative** and work. Servers are **case-sensitive**: `Logo.png` ≠ `logo.png`.
- [ ] Every page passes the validator and has a real `<title>` and description.
- [ ] Images are resized and compressed.
- [ ] Nothing private is in the files: everything you upload is public.

### Domains

The free address works fine for learning and portfolios. You can also buy your own domain (like `yourname.com`) from a
domain registrar and connect it in the host's *Custom domain* settings. The host provides HTTPS automatically.

```slide
type: cards
title: Free hosting for static sites
cards:
  - title: GitHub Pages
    text: "Upload to a public repo, turn on Pages. **username.github.io/site**"
    icon: "GH"
  - title: Netlify Drop
    text: "Drag your folder onto app.netlify.com/drop. **Live in seconds.**"
    icon: "N"
    color: teal
  - title: Vercel
    text: "Import a GitHub repo; redeploys on every change. Great for React later."
    icon: "▲"
notes: |
  Do a live Netlify Drop of the demo folder if you have internet. It takes about 20 seconds and students love seeing
  their page on their phone.
```

```slide
type: bullets
title: Checklist before you publish
items:
  - "Home page is **`index.html`**"
  - "**lowercase** file names, no spaces"
  - "**Relative** paths that work, and **case** matches exactly"
  - "**Valid** HTML, real `<title>` and description"
  - "Images **resized and compressed**"
  - "**Nothing private**: everything you upload is public"
visual:
  code: |
    https://mina.github.io/my-site/
                  │         │
             username   repository
  lang: text
  file: GitHub Pages URL
notes: |
  The case-sensitivity problem is the most common "works on my computer, broken online" bug: Windows ignores case,
  servers don't.
```

::: ar
الموقع المكوّن من HTML وCSS وJavaScript وصور اسمه static site، ويمكن استضافته مجانًا مع HTTPS على GitHub Pages أو Netlify أو Vercel.
اشرح خطوات GitHub Pages، ولو عندك إنترنت اعمل Netlify Drop لمجلد الديمو أمام الطلاب وافتحه من الموبايل.
أهم مشكلة سيقابلونها: Windows لا يفرّق بين الحروف الكبيرة والصغيرة في أسماء الملفات، لكن السيرفر يفرّق، فالصورة تعمل على جهازهم ولا تعمل أونلاين.
:::

```slide
type: quiz
question: "Your site works on your laptop, but online the logo is missing. The file is `Logo.PNG`; the HTML says `logo.png`. Why?"
options:
  - "Online hosts don't support PNG"
  - "Web servers are case-sensitive: `Logo.PNG` and `logo.png` are different files"
  - "The image needs `loading=\"lazy\"`"
  - "You need a custom domain"
answer: 1
explain: "Windows ignores letter case in file names; most web servers don't. Use lowercase names everywhere."
```

```slide
type: recap
items:
  - "Start every page from a template; make it a VS Code snippet"
  - "Images: right format, width/height, srcset, picture, figure"
  - "Alt text depends on the image's purpose; decorative = alt=\"\""
  - "Relative links in your site; descriptive link text"
  - "Lists, tables (data only), details, time, abbr, code..."
  - "Accessible HTML, validate it, publish it for free"
notes: |
  Ask: "What will you check before you publish your next page?" Then introduce the assignment.
```

## Assignment

Students build a **three-page site** about a topic they like and **publish** it.
Full brief and grading: `code/assignments/multi-page-site/README.md`.

1. Three linked pages sharing the same header, nav (with `aria-current`) and footer.
2. Images with `<figure>`, `<picture>`/`srcset` and a decorative image; good alt text everywhere.
3. A data table and at least five useful tags.
4. Email and external links done correctly.
5. No validator errors; Lighthouse accessibility ≥ 90.
6. Published on GitHub Pages or Netlify; submit the URL.

::: discussion
1. Why does the same image sometimes need alt text and sometimes `alt=""`?
2. "My site looks fine, so the HTML must be fine." What's wrong with this idea?
3. Who benefits from accessibility, apart from people with disabilities?
:::

::: quiz
1. Why should `<img>` have `width` and `height` attributes?
2. What is the difference between `srcset` and `<picture>`?
3. Write the alt text for a decorative divider image.
4. What does `rel="noopener noreferrer"` do?
5. Give three things the W3C validator or html-validate would report.
6. Name the four WCAG principles.
:::

::: answers
1. So the browser reserves space before the image loads and the page doesn't jump (layout shift).
2. `srcset` offers the same image in different sizes; `<picture>` can offer different formats (or different images) with a fallback `<img>`.
3. `alt=""` (an empty alt, not a missing one).
4. `noopener` stops the new page from controlling the original page; `noreferrer` doesn't send the original page's address.
5. Any three: unclosed or misnested elements, missing `alt`, invalid children (e.g. `<p>` in `<ul>`), duplicate `id`s, nested interactive elements, obsolete elements.
6. Perceivable, Operable, Understandable, Robust (POUR).
:::
