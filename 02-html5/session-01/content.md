---
track: React Track
course: HTML5 Essentials
courseShort: HTML5
courseNo: "02"
session: 1
title: Introduction to HTML5
subtitle: How the web works, your tools, the DOM, and writing clean, semantic HTML
glyph: "<h1>"
version: "1.0"
objectives:
  - Describe how HTML evolved into today's HTML5 Living Standard
  - Explain what happens between typing a URL and seeing a page
  - Compare the main browsers and their engines, and use DevTools
  - Create, save and open an HTML file with a text editor and with VS Code
  - Explain the DOM and inspect it in DevTools
  - Write valid HTML5 with correct syntax, and structure a page with semantic tags
prerequisites:
  - Basic computer skills (files, folders, installing software)
  - "A computer with VS Code and a modern browser (Chrome, Edge or Firefox)"
materials:
  - "`slides.pptx`: presentation deck"
  - "`code/examples/`: first page, page requests, DOM, tags and syntax, semantic vs non-semantic, VS Code setup"
  - "`code/tasks/` and `code/solutions/`: Lab 1 (About me page) and Lab 2 (semantic rewrite)"
  - "`code/assignments/profile-page/`: personal profile page"
outline:
  - The Evolution of HTML
  - 'How it Works: The "Magic" of Page Requests'
  - Looking at Your Browser Options
  - "Editors: How to Use an Editor to Create an HTML File"
  - "Editors: How to use VS Code"
  - The Document Object Model (DOM)
  - HTML5 Tags and Syntax
  - Semantic Tags
flow:
  - "Warm-up: what is a web page?"
  - History and page requests
  - Browsers and editors
  - "Lab 1: About me page"
  - The DOM
  - Tags, syntax and semantic tags
  - "Lab 2: semantic rewrite"
  - Quiz and recap
titleNotes: |
  Welcome the group to the first technical course of the track. Ask: "When you open a website, what do you think
  actually arrives on your computer?" Collect answers. By the end of today they will know exactly.
agendaNotes: |
  Today has two halves. First, how the web works and the tools we use: browsers, editors, VS Code. Second, HTML itself:
  the DOM, tags and syntax, and semantic tags. There are two labs, one in each half.
---

# Introduction to HTML5

**HTML** (HyperText Markup Language) describes the **structure and meaning** of a web page: this is a heading, this is a
paragraph, this is a navigation menu, this is a form. It is not a programming language; it is a **markup** language.
Every website, and every React app you will build later in this track, ends up as HTML in the browser.

The three core languages of the web each have one job:

| Language | Job | Example |
|---|---|---|
| **HTML** | Structure and meaning | "This is a heading" |
| **CSS** | Presentation | "Headings are orange and 32px" |
| **JavaScript** | Behaviour | "When you click, add the item to the cart" |

This course is about HTML. CSS and JavaScript have their own courses next.

::: ar
ابدأ بسؤال بسيط: عندما تفتح موقعًا، ما الذي يصل فعلًا إلى جهازك؟ اجمع الإجابات ولا تصححها الآن.
وضّح أن HTML ليست لغة برمجة بل لغة ترميز تصف بنية الصفحة ومعناها، وأن CSS للشكل وJavaScript للسلوك. كل تطبيق React سيبنونه لاحقًا يتحول في النهاية إلى HTML داخل المتصفح.
:::

```slide
type: cards
title: "HTML, CSS and JavaScript"
lead: Three languages, three jobs.
cards:
  - title: HTML
    text: "**Structure and meaning**: headings, paragraphs, links, forms."
    icon: "</>"
  - title: CSS
    text: "**Presentation**: colours, fonts, layout, animation."
    icon: "#"
    color: teal
  - title: JavaScript
    text: "**Behaviour**: clicks, data, updating the page."
    icon: "JS"
notes: |
  Use a house analogy: HTML is the walls and rooms, CSS is the paint and furniture, JavaScript is the electricity.
  Today we only build the walls.
```

```slide
type: section
title: The Evolution of HTML
subtitle: From a physics lab to the Living Standard
```

## The Evolution of HTML

HTML has changed a lot since it was invented, but old pages still work. Browsers keep supporting old HTML so the web
doesn't break. Knowing the history explains why some things in HTML look strange, and why some tags you'll see online
are no longer used.

| Year | Version | What happened |
|---|---|---|
| 1989–1991 | First HTML | Tim Berners-Lee at CERN creates the Web: HTML, URLs and HTTP, to share documents between scientists |
| 1995 | HTML 2.0 | The first official standard |
| 1997 | HTML 3.2 / 4.0 | The "browser wars": browsers add presentational tags such as `<font>` and `<center>` |
| 1999 | HTML 4.01 | Separates structure (HTML) from presentation (CSS) |
| 2000 | XHTML 1.0 | HTML rewritten with the strict rules of XML |
| 2004 | WHATWG | Apple, Mozilla and Opera start work on what becomes HTML5 |
| 2014 | HTML5 | Official W3C Recommendation: semantic tags, audio and video, canvas, new form inputs |
| 2019 → today | HTML Living Standard | W3C and WHATWG agree on a single, continuously updated standard |

### What "HTML5" means today

There is no "HTML6" coming. Since 2019, HTML is a **Living Standard** maintained by the WHATWG: it is updated
continuously, and browsers add features when they are ready. People still say "HTML5" to mean **modern HTML**.
You check whether a feature works in browsers on sites such as **caniuse.com** or the browser-support tables on MDN.

### What HTML5 added

- **Semantic elements**: `<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>`, `<footer>`, `<figure>`, `<time>`
- **Multimedia**: `<audio>` and `<video>` without plugins
- **Graphics**: `<canvas>` and inline `<svg>`
- **Forms**: new input types (`email`, `date`, `number`, `range`, `color`…) and built-in validation
- **APIs**: geolocation, web storage, drag and drop, web workers, offline support

You'll use all of these in this course.

::: deprecated Presentational HTML → CSS and semantic elements
#### What it is
Tags and attributes that controlled **appearance** directly in HTML, from the browser-wars era:
`<font color="red">`, `<center>`, `<big>`, `<strike>`, `<marquee>`, `<frameset>`/`<frame>`,
and attributes such as `bgcolor`, `align` and `border`.

```html
<center><font color="red" size="5">Sale today!</font></center>
```

#### Why it's deprecated
It mixes content with design, so changing the look of a site means editing every page. It also carries no meaning:
a screen reader or search engine can't tell *why* the text is big and red. HTML5 made these tags obsolete.

#### What replaced it
HTML describes **meaning**; CSS describes **appearance**.

```html
<p class="sale"><strong>Sale today!</strong></p>
```

```css
.sale { text-align: center; color: red; font-size: 1.5rem; }
```

#### Where you'll still see it
Very old websites, old tutorials, and HTML emails (some email programs still need old-style HTML).
Browsers still display these tags, but you should never write them in new code.
:::

```slide
type: diagram
title: How HTML evolved
steps:
  - caption: "1991: Tim Berners-Lee creates HTML at CERN to share documents."
    nodes:
      - { id: h1, label: "1991 HTML", x: 0, y: 1, w: 2.1, style: mist }
    edges: []
  - caption: "The browser wars add presentational tags; HTML 4 and XHTML move design out to CSS."
    nodes:
      - { id: h1, label: "1991 HTML", x: 0, y: 1, w: 2.1, style: mist }
      - { id: h4, label: "1999 HTML 4.01", x: 2.6, y: 1, w: 2.1, style: mist }
      - { id: xh, label: "2000 XHTML", x: 5.2, y: 1, w: 2.1, style: mist }
    edges:
      - [h1, h4, ""]
      - [h4, xh, ""]
  - caption: "HTML5 (2014) adds semantics, media, canvas and APIs. Since 2019: one Living Standard."
    nodes:
      - { id: h1, label: "1991 HTML", x: 0, y: 1, w: 2.1, style: mist }
      - { id: h4, label: "1999 HTML 4.01", x: 2.6, y: 1, w: 2.1, style: mist }
      - { id: xh, label: "2000 XHTML", x: 5.2, y: 1, w: 2.1, style: mist }
      - { id: h5, label: "2014 HTML5", x: 7.8, y: 1, w: 2.1, style: accent }
      - { id: ls, label: "Living Standard", x: 7.8, y: 2.8, w: 2.1, style: teal }
    edges:
      - [h1, h4, ""]
      - [h4, xh, ""]
      - [xh, h5, ""]
      - [h5, ls, "2019"]
notes: |
  Keep the history short: the point is that old HTML still works, and that "HTML5" today simply means modern HTML.
  There is no HTML6 coming; the standard is updated continuously.
```

```slide
type: compare
title: Presentational HTML vs modern HTML
left:
  label: Deprecated
  title: Design inside HTML
  file: old.html
  code: |
    <center>
      <font color="red" size="5">
        Sale today!
      </font>
    </center>
right:
  label: Modern
  title: Meaning in HTML, design in CSS
  file: new.html
  code: |
    <p class="sale">
      <strong>Sale today!</strong>
    </p>

    <!-- style.css -->
    .sale { color: red; text-align: center; }
notes: |
  This is the most important lesson from the history: HTML says what something IS, CSS says how it LOOKS.
  Students will still find <center> and <font> in old tutorials; they should never copy them.
```

::: ar
اختصر التاريخ: المهم أن HTML القديمة ما زالت تعمل، وأن "HTML5" اليوم تعني ببساطة HTML الحديثة، ولا يوجد HTML6 لأن المعيار يتحدث باستمرار (Living Standard).
أهم درس: HTML تصف معنى المحتوى، وCSS تصف شكله. الطلاب سيجدون وسوم مثل `<center>` و`<font>` في شروحات قديمة على الإنترنت، ويجب ألا يستخدموها أبدًا.
:::

```slide
type: section
title: 'How it Works: The "Magic" of Page Requests'
subtitle: From a URL to a page on your screen
```

## How it Works: The "Magic" of Page Requests

When you type a URL and press Enter, a lot happens in less than a second.

### The parts of a URL

```text
https://www.shoplite.com:443/products/keyboard.html?color=black#reviews
└─┬─┘   └──────┬───────┘ └┬┘ └──────────┬─────────┘ └────┬────┘ └──┬──┘
scheme       host        port          path            query    fragment
```

- **scheme**: the protocol (`https` = HTTP with encryption)
- **host**: the server's name
- **port**: usually hidden (443 for https, 80 for http)
- **path**: which file or page on the server
- **query**: extra information sent to the server
- **fragment**: a place inside the page (never sent to the server)

### The steps

1. **DNS lookup.** The browser asks a DNS server: "What is the IP address of `www.shoplite.com`?"
   It's like looking up a phone number by name.
2. **Connect.** The browser opens a connection to that IP address. With `https`, it also sets up encryption (TLS).
3. **HTTP request.** The browser sends a request, for example `GET /products/keyboard.html`.
4. **HTTP response.** The server sends back a **status code**, some **headers**, and the **HTML**.
5. **Parse and request more.** The browser reads the HTML from top to bottom. When it finds a stylesheet, script or
   image, it sends **more requests** for those files.
6. **Render.** The browser builds the **DOM** (from HTML) and applies CSS, works out the layout, and **paints** the page.

### Status codes you'll meet

| Code | Meaning |
|---|---|
| **200** OK | Here is what you asked for |
| **301 / 302** Redirect | It moved; go to this other URL |
| **304** Not Modified | Use your cached copy |
| **404** Not Found | There is nothing at this path |
| **500** Server Error | The server failed |

You'll often see a **404 for `favicon.ico`** in DevTools: browsers automatically ask for a tab icon. It's harmless.
Session 2's page template adds a favicon so the error goes away.

### Opening a file vs visiting a site

When you double-click an HTML file, the address bar shows `file:///C:/Users/...`: there's no server and no HTTP.
That's fine for simple pages, but some features (fetching data, service workers, some media features) only work over
`http://` or `https://`. That's why we use **Live Server** in VS Code: it runs a small web server on your computer at
`http://localhost`.

```slide
type: diagram
title: What happens when you press Enter
steps:
  - caption: "1. DNS: the browser looks up the server's IP address."
    nodes:
      - { id: browser, label: "Browser", x: 0, y: 1.3, w: 2.4, style: accent }
      - { id: dns, label: "DNS server", x: 4.6, y: 0, w: 2.4, style: mist }
    edges:
      - [browser, dns, "shoplite.com?"]
  - caption: "2–4. The browser sends an HTTP request; the server replies with a status code and the HTML."
    nodes:
      - { id: browser, label: "Browser", x: 0, y: 1.3, w: 2.4, style: accent }
      - { id: dns, label: "DNS server", x: 4.6, y: 0, w: 2.4, style: mist }
      - { id: server, label: "Web server", x: 9.2, y: 1.3, w: 2.4, style: ink }
    edges:
      - [browser, dns, "shoplite.com?"]
      - [browser, server, "GET /index.html"]
  - caption: "5–6. It requests the CSS, images and scripts it finds, builds the DOM and paints the page."
    nodes:
      - { id: browser, label: "Browser", x: 0, y: 1.3, w: 2.4, style: accent }
      - { id: dns, label: "DNS server", x: 4.6, y: 0, w: 2.4, style: mist }
      - { id: server, label: "Web server", x: 9.2, y: 1.3, w: 2.4, style: ink }
      - { id: page, label: "DOM → page on screen", x: 0, y: 3.2, w: 3.4, style: teal }
    edges:
      - [browser, dns, "shoplite.com?"]
      - [browser, server, "GET /index.html"]
      - [browser, page, "render"]
notes: |
  Use the phone-book analogy for DNS. Stress step 5: one page = many requests. That leads straight into the demo.
```

```slide
type: code
title: The parts of a URL
lang: text
file: url.txt
steps:
  - caption: "**Scheme** and **host**: which protocol, which server."
    highlight: "1"
    code: |
      https://www.shoplite.com
  - caption: "**Path**: which page or file on that server."
    highlight: "1"
    code: |
      https://www.shoplite.com/products/keyboard.html
  - caption: "**Query** sends extra data to the server; the **fragment** jumps to a place in the page and is never sent."
    highlight: "1"
    code: |
      https://www.shoplite.com/products/keyboard.html?color=black#reviews
notes: |
  Ask: "Which part does the server never see?" (the fragment). Students will use fragments for in-page links in Lab 2
  and the assignment.
```

```slide
type: cards
title: Status codes you'll meet
cards:
  - title: "200 OK"
    text: "Here is what you asked for."
    icon: "✓"
    color: teal
  - title: "301 / 302"
    text: "It moved. The browser follows the new address."
    icon: "↪"
  - title: "404 Not Found"
    text: "Nothing at this path. Often a typo in a file name."
    icon: "?"
    color: danger
  - title: "500 Error"
    text: "The server failed. Not your HTML's fault."
    icon: "!"
    color: danger
notes: |
  404 is the one students will cause most often: a wrong file name or path in an src or href.
```

```slide
type: demo
title: Watch the requests in DevTools
steps:
  - "Open `examples/02-page-requests` with **Live Server**"
  - "DevTools (F12) → **Network**, tick *Disable cache*, reload"
  - "One request for the HTML, then one each for CSS, script and image"
  - "Click the HTML request → **Headers**: method, URL, status"
  - "Break the image path and reload: **404**"
terminal: |
  1  index.html   document    200
  2  style.css    stylesheet  200
  3  app.js       script      200
  4  mouse.jpg    jpeg        200
notes: |
  Then open a real site such as wikipedia.org and show how many requests a real page makes.
  Full steps are in code/examples/02-page-requests/README.md.
```

::: demo Watch the requests in DevTools
1. Open `code/examples/02-page-requests/index.html` with **Live Server**.
2. DevTools (F12) → **Network**. Tick **Disable cache**. Reload with Ctrl+R.
3. Point out the four requests: the HTML document first, then `style.css`, `app.js` and `mouse.jpg`.
   The browser only knew about the last three after reading the HTML.
4. Click the HTML request → **Headers**: `Request Method: GET`, `Status Code: 200 OK`.
5. Change `images/mouse.jpg` to `images/mouse2.jpg` in the HTML and save. The image row turns red: **404**.
6. Change it back. Open a real site and compare the number of requests.
:::

::: ar
اشرح أجزاء الـ URL ثم الخطوات: DNS مثل دليل التليفون، ثم الاتصال بالسيرفر، ثم طلب HTTP، ثم الرد ومعه الـ status code والـ HTML، ثم يطلب المتصفح ملفات CSS والصور والسكريبتات، وأخيرًا يبني الـ DOM ويرسم الصفحة.
في الديمو، تبويب Network هو أهم أداة: الطلاب سيرون أن الصفحة الواحدة = طلبات كثيرة. أكثر خطأ سيقابلونه هو 404 بسبب خطأ في اسم ملف أو مسار.
وضّح الفرق بين فتح الملف مباشرة (`file:///`) وفتحه عبر Live Server (`http://localhost`).
:::

```slide
type: section
title: Looking at Your Browser Options
subtitle: Browsers, engines and DevTools
```

## Looking at Your Browser Options

A browser's job is to request pages and turn HTML, CSS and JavaScript into what you see. The part that does the
turning is the **rendering engine**. Many browsers share the same engine, so there are really only three families:

| Engine | Browsers | Notes |
|---|---|---|
| **Blink** | Chrome, Edge, Opera, Brave, Samsung Internet | Most users worldwide |
| **Gecko** | Firefox | Independent engine; excellent developer tools |
| **WebKit** | Safari (Mac, iPhone, iPad) | On iPhone and iPad, most browsers use WebKit |

### What this means for you

- **Test in more than one engine.** At least a Chromium browser and Firefox; Safari if you can.
  A page that works in Chrome usually works in Edge, because they share Blink.
- **Check support before using new features.** Use **caniuse.com** or the "Browser compatibility" table at the bottom
  of every MDN page.
- **Keep browsers updated.** Modern browsers update automatically.

### Developer tools (DevTools)

Every modern browser has DevTools. Open them with **F12** or right-click → **Inspect**. The panels you'll use most:

| Panel | Use it to |
|---|---|
| **Elements** (Inspector in Firefox) | see and edit the DOM and CSS live |
| **Console** | see errors, and run JavaScript |
| **Network** | see every request, its status and timing |
| **Application** (Storage in Firefox) | see local storage, cookies, service workers (Session 4) |
| **Lighthouse** (Chrome/Edge) | audit accessibility, performance and SEO (Session 2) |
| **Device toolbar** (Ctrl+Shift+M) | preview the page at phone and tablet sizes |

```slide
type: cards
title: Three browser engines
cards:
  - title: Blink
    text: "Chrome, Edge, Opera, Brave, Samsung Internet. Most users worldwide."
    icon: "B"
  - title: Gecko
    text: "Firefox. Independent engine with excellent DevTools."
    icon: "G"
    color: teal
  - title: WebKit
    text: "Safari on Mac, iPhone and iPad. On iPhone, most browsers use WebKit."
    icon: "W"
notes: |
  The point: test in at least two engines. Chrome and Edge usually behave the same because both use Blink.
```

```slide
type: bullets
title: DevTools panels you'll use
items:
  - "**Elements**: see and edit the DOM and CSS live"
  - "**Console**: errors and JavaScript"
  - "**Network**: every request, status and timing"
  - "**Application**: storage and service workers"
  - "**Lighthouse**: accessibility, performance, SEO audits"
  - "**Device toolbar**: phone and tablet previews"
visual:
  callout: "F12"
  caption: "or right-click → Inspect"
  mono: true
  size: 72
notes: |
  Have everyone open DevTools now on any page and find each panel. Mention caniuse.com and the MDN compatibility
  tables for checking feature support.
```

::: ar
المتصفحات كثيرة لكن المحركات ثلاثة فقط: Blink (كروم وإيدج وأوبرا)، وGecko (فايرفوكس)، وWebKit (سفاري). لذلك يكفي الاختبار على محركين على الأقل.
اطلب من كل طالب فتح DevTools الآن بالضغط على F12 والتعرف على كل تبويب. اذكر موقع caniuse.com وجداول التوافق في MDN للتأكد من دعم أي ميزة جديدة.
:::

```slide
type: section
title: "Editors: How to Use an Editor to Create an HTML File"
subtitle: Any plain-text editor will do
```

## Editors: How to Use an Editor to Create an HTML File

An HTML file is just **plain text** saved with the `.html` extension. You can write one in any plain-text editor.

### Step by step with a basic editor

1. Open a plain-text editor: **Notepad** on Windows, or **TextEdit** on Mac (choose *Format → Make Plain Text* first).
2. Type a minimal page:

```html title=index.html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>My first page</title>
  </head>
  <body>
    <h1>Hello, HTML5!</h1>
    <p>This is my first web page.</p>
  </body>
</html>
```

3. **Save** it as `index.html`. In Notepad choose *Save as type: All files* and *Encoding: UTF-8*, or Windows saves it as
   `index.html.txt`.
4. **Open** it: double-click the file, or drag it into a browser window.
5. **Edit and reload**: change the text, save, then press F5 in the browser.

### Rules for files and folders

- Name the home page `index.html`: web servers show it by default.
- Use **lowercase** names with no spaces: `about-us.html`, not `About Us.html`. Servers are often case-sensitive.
- Keep related files together: `images/`, `css/`, `js/` folders.
- **Don't** use word processors (Word, Google Docs). They add hidden formatting and "smart quotes" that break HTML.

### Why use a code editor?

A basic editor works, but a **code editor** helps you: colours the code (syntax highlighting), closes tags for you,
shows errors, completes code, and manages whole folders. The most popular one is VS Code.

```slide
type: code
title: Your first HTML file
lang: html
file: index.html
steps:
  - caption: "The **doctype** says \"this is HTML5\"; `<html lang>` wraps everything."
    highlight: "1-2,11"
    code: |
      <!DOCTYPE html>
      <html lang="en">
        <head>
          <meta charset="utf-8" />
          <title>My first page</title>
        </head>
        <body>
          <h1>Hello, HTML5!</h1>
          <p>This is my first web page.</p>
        </body>
      </html>
  - caption: "`<head>` is information **about** the page: character set and the tab title."
    highlight: "3-6"
    code: |
      <!DOCTYPE html>
      <html lang="en">
        <head>
          <meta charset="utf-8" />
          <title>My first page</title>
        </head>
        <body>
          <h1>Hello, HTML5!</h1>
          <p>This is my first web page.</p>
        </body>
      </html>
  - caption: "`<body>` is everything the user **sees**."
    highlight: "7-10"
    code: |
      <!DOCTYPE html>
      <html lang="en">
        <head>
          <meta charset="utf-8" />
          <title>My first page</title>
        </head>
        <body>
          <h1>Hello, HTML5!</h1>
          <p>This is my first web page.</p>
        </body>
      </html>
notes: |
  Type this live in Notepad first (not VS Code) to show that HTML is just text. Save it with UTF-8 and "All files",
  then double-click it. The full commented version is code/examples/01-first-page/index.html.
```

```slide
type: bullets
title: Files and folders, the right way
items:
  - "Save as **`.html`** with **UTF-8** encoding"
  - "Home page = **`index.html`**"
  - "**lowercase-with-dashes**, no spaces: `about-us.html`"
  - "Group files: `images/`, `css/`, `js/`"
  - "**Never** use Word or Google Docs for code"
visual:
  code: |
    my-site/
    ├── index.html
    ├── about-us.html
    ├── css/
    │   └── style.css
    └── images/
        └── logo.svg
  lang: text
  file: folder structure
notes: |
  The "index.html.txt" problem in Notepad catches many beginners: show "Save as type: All files".
  Servers on Linux are case-sensitive: Logo.png and logo.png are different files.
```

::: ar
ملف HTML هو مجرد نص عادي محفوظ بامتداد `.html`. اكتب الصفحة الأولى أمام الطلاب في Notepad (وليس VS Code) لتوضيح ذلك.
نبّه على مشكلة الحفظ في Notepad: يجب اختيار All files وترميز UTF-8 وإلا سيُحفظ الملف باسم `index.html.txt`.
قواعد مهمة: الصفحة الرئيسية اسمها `index.html`، والأسماء بحروف صغيرة بدون مسافات، وعدم استخدام Word أبدًا لكتابة الكود.
:::

```slide
type: section
title: "Editors: How to use VS Code"
subtitle: The editor we'll use for the whole track
```

## Editors: How to use VS Code

**Visual Studio Code** (VS Code) is a free, open-source code editor from Microsoft for Windows, Mac and Linux. It's
the editor we'll use for the whole track, from HTML to React and Node.js.

### Getting started

1. Download it from **code.visualstudio.com** and install it.
2. **Open a folder**, not a single file: *File → Open Folder*. The folder becomes your project.
3. Create a file in the **Explorer** (the first icon on the left) and name it `index.html`.
4. Type `!` and press **Tab**. **Emmet**, which is built into VS Code, writes the whole HTML5 skeleton for you.

### Extensions

Install from the Extensions view (Ctrl+Shift+X):

| Extension | What it does |
|---|---|
| **Live Server** | Opens your page at `http://localhost` and reloads it on every save |
| **Prettier** | Formats your code neatly when you save |
| **html-validate** (or HTMLHint) | Underlines HTML mistakes as you type |

`code/examples/vscode/` has a ready `settings.json` and `extensions.json`.

### Emmet: write HTML faster

| Type, then Tab | You get |
|---|---|
| `!` | full page skeleton |
| `ul>li*3` | a list with three items |
| `nav>ul>li*3>a` | navigation with three links |
| `section#about` | `<section id="about"></section>` |
| `p.lead` | `<p class="lead"></p>` |
| `lorem20` | 20 words of placeholder text |

### Shortcuts worth learning on day one

| Action | Windows | Mac |
|---|---|---|
| Quick open a file | Ctrl+P | Cmd+P |
| Command palette | Ctrl+Shift+P | Cmd+Shift+P |
| Comment a line | Ctrl+/ | Cmd+/ |
| Format the file | Shift+Alt+F | Shift+Option+F |
| Select the next match | Ctrl+D | Cmd+D |
| Move a line | Alt+↑/↓ | Option+↑/↓ |

```slide
type: cards
title: Set up VS Code
cards:
  - title: Open a folder
    text: "File → Open Folder. The folder is your project."
    icon: "1"
  - title: "Type ! + Tab"
    text: "Emmet (built in) writes the HTML5 skeleton."
    icon: "2"
  - title: Live Server
    text: "Opens `http://localhost` and reloads on save."
    icon: "3"
  - title: Prettier
    text: "Formats your code neatly on save."
    icon: "4"
    color: teal
notes: |
  Do this together: everyone installs Live Server and Prettier now. Copy settings.json from code/examples/vscode.
```

```slide
type: code
title: Emmet writes HTML for you
lang: html
file: emmet
steps:
  - caption: "Type `nav>ul>li*3>a` and press **Tab**…"
    code: |
      nav>ul>li*3>a
  - caption: "…and Emmet expands it into the full structure."
    highlight: "1-7"
    code: |
      <nav>
        <ul>
          <li><a href=""></a></li>
          <li><a href=""></a></li>
          <li><a href=""></a></li>
        </ul>
      </nav>
notes: |
  Show `!`, `ul>li*3`, `section#about` and `lorem20` live. `>` means "inside", `*3` means "three times",
  `#` is an id and `.` is a class, just like in CSS (next course).
```

```slide
type: lab
title: "Lab 1: About me page"
goal: Create your first page in VS Code and inspect it in DevTools.
tasks:
  - "Open `code/tasks/01-about-me` in VS Code"
  - "Type `!` + Tab, then set `lang` and the `<title>`"
  - "Add an `<h1>`, a paragraph, a `<ul>` of skills and an `<ol>` of goals"
  - "Add a link, and use `<strong>` and `<em>` once"
  - "Open with Live Server; find your `<ul>` in DevTools → Elements"
starter: code/tasks/01-about-me/
done:
  - "The page opens without errors"
  - "Every tag is closed"
  - "Neat indentation (Prettier)"
notes: |
  Walk around and check that everyone has Live Server working. Model answer: code/solutions/01-about-me/index.html.
```

::: lab Lab 1: About me page
Students create an "About me" page in VS Code using Emmet, open it with Live Server, and find their list in DevTools.
Model answer: `code/solutions/01-about-me/index.html`.

**Check while walking around:**
- Live Server is installed and the URL starts with `http://127.0.0.1` or `http://localhost`.
- The `lang` attribute and `<title>` are set (not left as "Document").
- Lists use `<li>` inside `<ul>`/`<ol>`, not lines of text.
:::

::: ar
VS Code هو المحرر الذي سنستخدمه في كل الكورسات. افتح مجلدًا وليس ملفًا، واكتب `!` ثم Tab لإنشاء الهيكل باستخدام Emmet المدمج.
اطلب من الجميع تثبيت Live Server وPrettier الآن، ونسخ ملف `settings.json` من مجلد الأمثلة.
في اللاب الأول تأكد أن Live Server يعمل عند كل طالب وأن الرابط يبدأ بـ `http://127.0.0.1`.
:::

```slide
type: section
title: The Document Object Model (DOM)
subtitle: How the browser sees your HTML
```

## The Document Object Model (DOM)

When the browser reads your HTML, it doesn't keep it as text. It builds a **tree of objects** in memory called the
**Document Object Model (DOM)**. Every element becomes a **node** in the tree. What you see on screen is drawn from the
DOM, not directly from your file.

```html title=index.html
<body>
  <header>
    <h1>Shopping list</h1>
  </header>
  <main>
    <ul id="list">
      <li>Milk</li>
      <li>Bread</li>
    </ul>
  </main>
</body>
```

```text title=DOM tree
body
├── header
│   └── h1 ── "Shopping list"
└── main
    └── ul#list
        ├── li ── "Milk"
        └── li ── "Bread"
```

### Words you'll hear

- **Node**: any item in the tree: an element, or a piece of text.
- **Parent / child**: `<ul>` is the parent of the `<li>`s; each `<li>` is a child of the `<ul>`.
- **Siblings**: the two `<li>`s are siblings.
- **Root**: the top of the tree, the `document`.

### Why it matters

1. **DevTools shows the DOM, not your file.** The Elements panel is a live view of the tree.
2. **The browser fixes mistakes.** If you forget a closing tag, the browser guesses and builds a DOM anyway. The DOM
   may then be different from what you meant. This is why valid HTML matters.
3. **JavaScript changes the DOM.** When JavaScript adds an item to a list, it changes the tree, and the page updates
   without changing your file. React, later in the track, is a smart way of updating the DOM.

```slide
type: diagram
title: From HTML to the DOM tree
steps:
  - caption: "The browser reads the HTML and builds a tree of nodes."
    nodes:
      - { id: body, label: "body", x: 4.4, y: 0, w: 2.2, h: 0.75, style: ink }
      - { id: header, label: "header", x: 1.6, y: 1.2, w: 2.2, h: 0.75, style: mist }
      - { id: main, label: "main", x: 7.2, y: 1.2, w: 2.2, h: 0.75, style: mist }
    edges:
      - [body, header, ""]
      - [body, main, ""]
  - caption: "Every element is a node with a parent, children and siblings."
    nodes:
      - { id: body, label: "body", x: 4.4, y: 0, w: 2.2, h: 0.75, style: ink }
      - { id: header, label: "header", x: 1.6, y: 1.2, w: 2.2, h: 0.75, style: mist }
      - { id: main, label: "main", x: 7.2, y: 1.2, w: 2.2, h: 0.75, style: mist }
      - { id: h1, label: "h1", x: 1.6, y: 2.4, w: 2.2, h: 0.75, style: outline }
      - { id: ul, label: "ul#list", x: 7.2, y: 2.4, w: 2.2, h: 0.75, style: outline }
      - { id: li1, label: "li  Milk", x: 5.6, y: 3.6, w: 2.0, h: 0.75, style: accent }
      - { id: li2, label: "li  Bread", x: 8.8, y: 3.6, w: 2.0, h: 0.75, style: accent }
    edges:
      - [body, header, ""]
      - [body, main, ""]
      - [header, h1, ""]
      - [main, ul, ""]
      - [ul, li1, ""]
      - [ul, li2, ""]
notes: |
  Point at ul: parent of the two li's. The li's are siblings. body is the parent of header and main.
```

```slide
type: bullets
title: Why the DOM matters
items:
  - "**DevTools shows the DOM**, a live view, not your file"
  - "**The browser fixes mistakes**, so a broken file can give a different DOM than you meant"
  - "**JavaScript changes the DOM**, and the page updates instantly"
  - "**React** (later in the track) is a smart way to update the DOM"
visual:
  callout: "HTML → DOM → screen"
  caption: The page you see is drawn from the DOM
  size: 34
notes: |
  The middle point justifies validating HTML (Session 2): a missing closing tag means the browser guesses.
```

```slide
type: demo
title: Explore and change the DOM
steps:
  - "Open `examples/03-dom` → DevTools → **Elements**"
  - "Click **Add \"Eggs\"**: a new `<li>` appears in the tree"
  - "Edit \"Milk\" in Elements; reload: it's back"
  - "Console: `document.querySelectorAll(\"li\").length`"
terminal: |
  > document.querySelectorAll("li").length
  3
  > document.querySelector("h1").textContent = "My list"
  'My list'
lang: javascript
file: Console
notes: |
  The key moment: the file never changed, only the DOM. JavaScript is not taught yet; this is just a preview.
```

::: ar
المتصفح لا يحتفظ بالـ HTML كنص، بل يبني شجرة من العناصر اسمها DOM، وما نراه على الشاشة يُرسم من هذه الشجرة.
اشرح المصطلحات: node، وparent وchild، وsiblings. ثم ثلاث نقاط مهمة: DevTools يعرض الـ DOM وليس الملف، والمتصفح يصلح الأخطاء بالتخمين، وJavaScript تغيّر الـ DOM.
في الديمو، اللحظة الأهم: الملف لم يتغير، الـ DOM فقط هو الذي تغير. React لاحقًا ما هي إلا طريقة ذكية لتحديث الـ DOM.
:::

```slide
type: section
title: HTML5 Tags and Syntax
subtitle: The grammar of HTML
```

## HTML5 Tags and Syntax

### Elements, tags and attributes

An **element** is usually an opening tag, some content and a closing tag:

```html
<p class="intro">Welcome to ShopLite.</p>
```

- `<p>` is the **opening tag**; `</p>` is the **closing tag**.
- `class="intro"` is an **attribute**: extra information, written `name="value"` inside the opening tag.
- The text between is the **content**.

### Nesting

Elements go inside other elements. Close them in the **reverse order** you opened them:

```html
<p>This is <strong>very <em>important</em></strong>.</p>   <!-- correct -->
<p>This is <strong>very <em>important</strong></em>.</p>   <!-- wrong -->
```

### Void elements

Some elements have no content and no closing tag: `<br>`, `<hr>`, `<img>`, `<input>`, `<meta>`, `<link>`.
You can write them as `<br>` or `<br />`; both are valid. In this course we use `<br />`, which is what Prettier
produces and what JSX in React requires.

### Comments and entities

```html
<!-- A comment: the browser ignores it -->
<p>To show a tag as text, write &lt;p&gt;. Copyright &copy; 2026. 100&nbsp;EGP</p>
```

Entities write characters that have a special meaning in HTML (`&lt;` for `<`, `&amp;` for `&`) or that are hard to
type (`&copy;`, `&nbsp;` for a space that never breaks the line).

### Global attributes

These work on any element:

| Attribute | Purpose |
|---|---|
| `id` | A unique name for one element (for links, CSS and JavaScript) |
| `class` | One or more group names (mostly for CSS) |
| `lang`, `dir` | Language and direction, e.g. `lang="ar" dir="rtl"` |
| `title` | Extra information shown on hover |
| `hidden` | Hides the element |
| `data-*` | Your own data for JavaScript, e.g. `data-product-id="42"` |

### Block and inline

- **Block** elements start on a new line and take the full width: `<div>`, `<p>`, `<h1>`, `<ul>`, `<section>`.
- **Inline** elements sit inside a line of text: `<span>`, `<a>`, `<strong>`, `<em>`, `<img>`.

### The head

```html
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="description" content="Tech gear for everyday work." />
  <title>ShopLite | Home</title>
  <link rel="stylesheet" href="css/style.css" />
  <script src="js/app.js" defer></script>
</head>
```

| Element | Why |
|---|---|
| `charset` | Shows every language's characters correctly |
| `viewport` | Makes the page fit phone screens |
| `description` | The summary shown in search results |
| `title` | Tab title, bookmarks and search result title |
| `link rel="stylesheet"` | Loads a CSS file |
| `script defer` | Loads JavaScript without blocking the page |

### Good habits

- Write tags and attributes in **lowercase**; put attribute values in **double quotes**.
- **Indent** nested elements by two spaces.
- Extra spaces and line breaks in text collapse into one space; use elements (`<p>`, `<br />`) for structure.

```slide
type: code
title: Anatomy of an element
lang: html
file: element.html
steps:
  - caption: "An **element**: opening tag, content, closing tag."
    code: |
      <p>Welcome to ShopLite.</p>
  - caption: "An **attribute** adds information: `name=\"value\"` in the opening tag."
    highlight: "1"
    code: |
      <p class="intro">Welcome to ShopLite.</p>
  - caption: "Elements **nest**. Close them in the reverse order."
    highlight: "2-4"
    code: |
      <p class="intro">Welcome to ShopLite.</p>
      <p>
        This is <strong>very <em>important</em></strong>.
      </p>
  - caption: "**Void** elements have no content and no closing tag."
    highlight: "5-6"
    code: |
      <p class="intro">Welcome to ShopLite.</p>
      <p>
        This is <strong>very <em>important</em></strong>.
      </p>
      <img src="logo.svg" alt="ShopLite" />
      <br />
notes: |
  Draw the parts of an element on the board as well. The full example file with comments is
  code/examples/04-tags-syntax/index.html.
```

```slide
type: compare
title: Nesting
left:
  label: Wrong
  color: danger
  title: Tags overlap
  code: |
    <p>
      This is <strong>very
      <em>important</strong></em>
    </p>
right:
  label: Right
  color: teal
  title: Closed in reverse order
  code: |
    <p>
      This is <strong>very
      <em>important</em></strong>
    </p>
notes: |
  Tip: think of boxes inside boxes. The last box you opened is the first one you close.
```

```slide
type: cards
title: Global attributes
cards:
  - title: "id"
    text: "One unique element. For links (`#id`), CSS and JavaScript."
    icon: "#"
  - title: "class"
    text: "Group names, mostly for CSS. An element can have several."
    icon: "."
  - title: "lang / dir"
    text: "`lang=\"ar\" dir=\"rtl\"` for Arabic text."
    icon: "ع"
    color: teal
  - title: "data-*"
    text: "Your own data for JavaScript: `data-product-id=\"42\"`."
    icon: "{}"
notes: |
  Mention `hidden` and `title` too. Ask: "Why must an id be unique?" (links and JavaScript find exactly one element).
```

```slide
type: code
title: What goes in the head
lang: html
file: head.html
steps:
  - caption: "**charset** and **viewport**: on every page, always."
    highlight: "2-3"
    code: |
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
  - caption: "**description** and **title**: what search engines and browser tabs show."
    highlight: "4-5"
    code: |
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="Tech gear for everyday work." />
        <title>ShopLite | Home</title>
      </head>
  - caption: "Load **CSS** with `<link>` and **JavaScript** with `<script defer>`."
    highlight: "6-7"
    code: |
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="Tech gear for everyday work." />
        <title>ShopLite | Home</title>
        <link rel="stylesheet" href="css/style.css" />
        <script src="js/app.js" defer></script>
      </head>
notes: |
  Show what happens without the viewport line using the device toolbar (Ctrl+Shift+M): the page shrinks to a tiny
  desktop view on the phone preview.
```

::: mistakes
- Forgetting to close a tag, or closing nested tags in the wrong order.
- Missing quotes around attribute values that contain spaces: `class=big title` instead of `class="big title"`.
- Using the same `id` on two elements.
- Using `<br />` several times to make space. Spacing is CSS's job.
- Leaving the default `<title>Document</title>` from Emmet.
:::

::: ar
اشرح أجزاء العنصر: الوسم الافتتاحي والمحتوى والوسم الختامي، ثم الـ attributes بصيغة `name="value"`.
التداخل (nesting): آخر صندوق فتحناه هو أول صندوق نغلقه. والعناصر الفارغة مثل `<img />` و`<br />` ليس لها وسم ختامي.
في الـ head: السطران charset وviewport في كل صفحة دائمًا. وضّح أهمية viewport باستخدام وضع الموبايل في DevTools.
نبّه على الأخطاء الشائعة: تكرار نفس الـ id، واستخدام `<br />` للمسافات، وترك العنوان الافتراضي "Document".
:::

```slide
type: section
title: Semantic Tags
subtitle: Saying what each part of the page is
```

## Semantic Tags

**Semantic** means "having meaning". A semantic tag tells the browser, screen readers, search engines and other
developers **what** a part of the page is, not just that it's a box.

### The main semantic elements

| Element | Use it for |
|---|---|
| `<header>` | Intro content for the page or a section: logo, title, navigation |
| `<nav>` | A block of main navigation links |
| `<main>` | The main content of the page. **One per page.** |
| `<article>` | Self-contained content that makes sense on its own: a blog post, a product card, a comment |
| `<section>` | A themed group of content, usually with a heading |
| `<aside>` | Related but secondary content: a sidebar, "related products" |
| `<footer>` | Closing content: copyright, contact, links |
| `<figure>` + `<figcaption>` | An image, chart or code sample with a caption |
| `<time datetime="…">` | A date or time, in a machine-readable form |
| `<address>` | Contact information |
| `<mark>` | Highlighted text, e.g. a search match |

### Why bother?

1. **Accessibility.** Screen-reader users jump between landmarks (`header`, `nav`, `main`, `footer`) and headings.
   With only `<div>`s, the page is one long block of text.
2. **SEO.** Search engines understand the structure and the main content better.
3. **Maintainability.** `<nav>` is easier to read than `<div class="nav-wrapper-2">`.
4. **Built-in behaviour.** Many semantic elements come with useful defaults for free.

### Choosing between article, section and div

- Could it be shared or make sense **on its own** (a post, a product, a review)? → `<article>`
- Is it a **themed part** of the page **with a heading**? → `<section>`
- Do you need a box **only for styling**, with no meaning? → `<div>` (still fine for that)

### Headings

- One `<h1>` per page: the main topic.
- Then `<h2>` for sections, `<h3>` inside those. Don't skip levels to make text smaller; use CSS for size.
- Headings form the page's outline. Screen-reader users often navigate by headings.

```html title=semantic.html
<header>
  <p class="logo">ShopLite</p>
  <nav aria-label="Main">
    <ul>
      <li><a href="/">Home</a></li>
      <li><a href="/products.html">Products</a></li>
    </ul>
  </nav>
</header>

<main>
  <article>
    <h1>New: mechanical keyboards</h1>
    <p><time datetime="2026-11-24">24 November 2026</time></p>
    <p>Quiet, solid and in three colours.</p>
  </article>
  <aside>
    <h2>Popular</h2>
    <ul><li><a href="/mouse.html">Wireless mouse</a></li></ul>
  </aside>
</main>

<footer>
  <p><small>© 2026 ShopLite</small></p>
</footer>
```

```slide
type: diagram
title: A semantic page layout
steps:
  - caption: "`<header>` and `<nav>` at the top; `<footer>` at the bottom."
    nodes:
      - { id: header, label: "<header> + <nav>", x: 0, y: 0, w: 11.0, h: 0.8, style: ink }
      - { id: footer, label: "<footer>", x: 0, y: 3.9, w: 11.0, h: 0.7, style: ink }
    edges: []
  - caption: "One `<main>` holds the page's main content."
    nodes:
      - { id: header, label: "<header> + <nav>", x: 0, y: 0, w: 11.0, h: 0.8, style: ink }
      - { id: main, label: "<main>", x: 0, y: 1.05, w: 11.0, h: 2.6, style: mist }
      - { id: footer, label: "<footer>", x: 0, y: 3.9, w: 11.0, h: 0.7, style: ink }
    edges: []
  - caption: "Inside: `<article>`s and `<section>`s for content, `<aside>` for related content."
    nodes:
      - { id: header, label: "<header> + <nav>", x: 0, y: 0, w: 11.0, h: 0.8, style: ink }
      - { id: main, label: "", x: 0, y: 1.05, w: 11.0, h: 2.6, style: mist }
      - { id: art, label: "<article>", x: 0.3, y: 1.3, w: 7.0, h: 0.95, style: accent }
      - { id: sec, label: "<section>", x: 0.3, y: 2.45, w: 7.0, h: 0.95, style: accent }
      - { id: aside, label: "<aside>", x: 7.6, y: 1.3, w: 3.1, h: 2.1, style: teal }
      - { id: footer, label: "<footer>", x: 0, y: 3.9, w: 11.0, h: 0.7, style: ink }
    edges: []
notes: |
  Build the layout step by step. Ask students to name the semantic element for parts of a real site you open,
  for example a news site: header, nav, main, article, aside, footer.
```

```slide
type: compare
title: Div soup vs semantic HTML
left:
  label: Div soup
  color: danger
  title: Every box is a div
  code: |
    <div class="header">
      <div class="nav">...</div>
    </div>
    <div class="main">
      <div class="post">
        <div class="title">New keyboards</div>
      </div>
    </div>
    <div class="footer">© 2026</div>
right:
  label: Semantic
  color: teal
  title: Each part says what it is
  code: |
    <header>
      <nav>...</nav>
    </header>
    <main>
      <article>
        <h1>New keyboards</h1>
      </article>
    </main>
    <footer>© 2026</footer>
notes: |
  Open code/examples/05-semantic in two tabs. They look the same, but a screen reader finds landmarks and headings
  only in the semantic version.
```

```slide
type: cards
title: "article, section or div?"
cards:
  - title: "<article>"
    text: "Makes sense **on its own**: a post, a product, a review."
    icon: "A"
  - title: "<section>"
    text: "A **themed part** of the page, **with a heading**."
    icon: "S"
    color: teal
  - title: "<div>"
    text: "A box **only for styling**. No meaning. Still fine for that."
    icon: "D"
notes: |
  Quick test: "Could I put this on another site and it would still make sense?" Yes → article.
```

```slide
type: bullets
title: Headings make the outline
items:
  - "**One `<h1>`** per page: the main topic"
  - "`<h2>` for sections, `<h3>` inside them"
  - "**Don't skip levels** to change the size; that's CSS"
  - "Screen-reader users **navigate by headings**"
visual:
  code: |
    h1  ShopLite: Keyboards
      h2  Mechanical keyboards
        h3  Quiet switches
        h3  RGB lighting
      h2  Reviews
      h2  Related products
  lang: text
  file: page outline
notes: |
  Show the HeadingsMap browser extension or DevTools' accessibility tree on a real page to see the outline.
```

```slide
type: lab
title: "Lab 2: Semantic rewrite"
goal: Turn a recipe page made of divs into clean, semantic HTML.
tasks:
  - "Open `code/tasks/02-semantic-rewrite/div-soup.html`"
  - "Rewrite it in `semantic.html` with header, nav, main, article, aside, footer"
  - "One `<h1>`, then `<h2>`s. Lists instead of `<br />`"
  - "Use `<time>` for the date and `<figure>` for the image"
starter: code/tasks/02-semantic-rewrite/
done:
  - "No `<div>` or `<br />` left"
  - "Exactly one `<h1>`"
  - "Clean heading outline"
notes: |
  Model answer: code/solutions/02-semantic-rewrite/semantic.html. Ask two students to show their outline in DevTools.
```

::: lab Lab 2: Semantic rewrite
Students rewrite `div-soup.html` (a recipe page built from divs and `<br />`s) as semantic HTML.
Model answer: `code/solutions/02-semantic-rewrite/semantic.html`.

**Common questions:**
- *Is the site name an `<h1>`?* On a page whose main topic is the recipe, the recipe title is the `<h1>`; the site
  name can be a `<p>` (or a link to the home page).
- *Is the recipe an `<article>` or a `<section>`?* An `<article>`: it makes sense on its own.
- *Should the nav links be a list?* Yes: screen readers announce "list, 3 items", which helps users.
:::

::: ar
"semantic" يعني له معنى: الوسم يقول ما هو هذا الجزء من الصفحة، وليس مجرد صندوق.
اشرح الفوائد الأربع: الـ accessibility (قارئ الشاشة يتنقل بين الأجزاء والعناوين)، والـ SEO، وسهولة القراءة والصيانة، والسلوك الافتراضي المفيد.
قاعدة الاختيار: لو المحتوى له معنى وحده (منشور أو منتج) فهو article، ولو جزء له عنوان فهو section، ولو صندوق للتنسيق فقط فهو div.
العناوين: h1 واحد فقط في الصفحة، ولا نتخطى المستويات لتصغير الخط، فهذا دور CSS.
:::

```slide
type: quiz
question: "Which element should wrap a **product card** that makes sense on its own?"
options:
  - "`<div class=\"card\">`"
  - "`<section>`"
  - "`<article>`"
  - "`<aside>`"
answer: 2
explain: "Content that makes sense on its own (a post, a product, a review) is an `<article>`."
notes: |
  Some students will pick section. Ask: could you move this card to another page and it still makes sense? Yes, so article.
```

```slide
type: quiz
question: "You double-click `index.html` and the address bar shows `file:///C:/...`. What's missing?"
options:
  - "Nothing: this is exactly how websites work online"
  - "A web server: there's no HTTP request; use Live Server for `http://localhost`"
  - "The doctype"
  - "An internet connection"
answer: 1
explain: "file:// opens the file directly with no server. Live Server serves it over HTTP, like a real website."
```

```slide
type: recap
items:
  - "HTML = structure and meaning. HTML5 today = the Living Standard"
  - "URL → DNS → HTTP request → response → more requests → DOM → page"
  - "Three engines: Blink, Gecko, WebKit. DevTools is your best friend"
  - "VS Code + Emmet + Live Server + Prettier"
  - "The browser builds a DOM tree from your HTML"
  - "Valid syntax and semantic tags: header, nav, main, article, section, aside, footer"
notes: |
  Ask each student to name one semantic tag and what it's for. Then introduce the assignment.
```

## Assignment

Students build a **personal profile page** with semantic HTML only (no CSS yet).
Full brief and grading: `code/assignments/profile-page/README.md`.

1. Valid skeleton with `lang`, `charset`, `viewport` and a real title.
2. `<header>` with a `<nav>` linking to sections on the page (`href="#skills"`).
3. `<main>` with at least three `<section>`s, one `<article>`, and dates in `<time>`.
4. `<footer>` with an email link (`mailto:`).
5. Correct heading order, clean indentation, helpful comments.

::: discussion
1. Two pages look exactly the same in the browser. Why might one still be "better HTML" than the other?
2. Why do you think browsers still support `<center>` and `<font>` even though they're obsolete?
3. When is a `<div>` still the right choice?
:::

::: quiz
1. What is the difference between HTML, CSS and JavaScript?
2. Put these in order: render the page, DNS lookup, HTTP request, receive the HTML, request images and CSS.
3. Name the three browser engines and one browser for each.
4. What is the DOM?
5. Give four semantic elements and what each is for.
:::

::: answers
1. HTML gives structure and meaning, CSS controls presentation, JavaScript adds behaviour.
2. DNS lookup → HTTP request → receive the HTML → request images and CSS → render the page.
3. Blink (Chrome, Edge), Gecko (Firefox), WebKit (Safari).
4. The tree of objects the browser builds from the HTML. The page is drawn from it, and JavaScript can change it.
5. Any four, e.g. `<header>` intro/logo/nav; `<nav>` main links; `<main>` main content (one per page);
   `<article>` self-contained content; `<section>` themed group with a heading; `<aside>` related content;
   `<footer>` closing content.
:::
