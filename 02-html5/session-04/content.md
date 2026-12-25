---
track: React Track
course: HTML5 Essentials
courseShort: HTML5
courseNo: "02"
session: 4
title: Advanced HTML5 Features
subtitle: Graphics, location, offline apps, storage, drag and drop, and background work
glyph: "<svg>"
version: "1.0"
objectives:
  - Draw shapes, text and images on a canvas, and animate them with `requestAnimationFrame`
  - Build accessible SVG graphics and icons, and choose between canvas and SVG
  - Get the user's location with the Geolocation API, with permission and error handling, and show it on a map
  - Make a page work offline with a service worker and a web app manifest, and recognise the old AppCache
  - Store data in the browser with localStorage and sessionStorage, and know when to use IndexedDB instead
  - Build drag and drop with a keyboard alternative, and run heavy work in a web worker
prerequisites:
  - "Sessions 1–3: structure, semantic tags, forms and media"
  - "Basic JavaScript reading (variables, functions, events). Students won't write much JavaScript from scratch yet"
  - "VS Code with Live Server (or Python's `http.server`): today's APIs don't work from `file://`"
materials:
  - "`slides.pptx`: presentation deck"
  - "`code/examples/`: canvas, animation, SVG, geolocation, offline (service worker), web storage, drag and drop, web workers"
  - "`code/tasks/lab-offline-drawing/` and `code/solutions/`: the practical lab"
  - "`code/assignments/offline-task-board/`: offline task board"
outline:
  - HTML5 Canvas for Graphics and Animation
  - Using SVG (Scalable Vector Graphics)
  - Geolocation and Mapping with HTML5
  - Offline Web Applications with AppCache
  - "Web Storage: Local Storage and Session Storage"
  - Drag and Drop API in HTML5
  - Integrating Web Workers for Background Processing
  - "Practical Lab: Implementing Canvas Graphics and Offline Web Features"
flow:
  - "Review: Session 3 surveys"
  - Canvas and animation
  - SVG
  - Geolocation and maps
  - Offline apps (service workers)
  - Web storage
  - Drag and drop
  - Web workers
  - "Practical lab: offline drawing app"
  - Quiz and recap
titleNotes: |
  Open one or two feedback surveys from the Session 3 assignment and submit them live.
  Then show a quick "wow" page: the bouncing ball (02-canvas-animation) or the drawing lab solution, and ask
  "Is this a picture, a video, or HTML?" Today is about the browser features that make pages behave like apps.
agendaNotes: |
  Seven features, each small. Students don't need to memorise the JavaScript: they need to know what each API is for,
  how to use the basics, and the rules (permissions, HTTPS, accessibility). The lab combines canvas, storage and offline.
---

# Advanced HTML5 Features

HTML5 isn't only tags. It came with a set of **browser APIs**: JavaScript features that let a page draw graphics, find
the user's location, work without a connection, remember data, handle drag and drop, and do heavy work in the
background. Together they turned websites into **web apps**. React apps use every one of them.

::: tip
Run every example through **Live Server** (or `python -m http.server` in the `code` folder). Geolocation, service
workers and web workers don't work when you double-click an HTML file (`file://`). They need `http://localhost` or
`https://`.
:::

::: ar
ابدأ بعرض استبيانين من واجب السيشن الثالثة. ثم اعرض مثال الكرة المتحركة أو تطبيق الرسم واسأل: هل هذه صورة أم فيديو أم HTML؟
اليوم نتعرف على واجهات المتصفح (browser APIs) التي جعلت المواقع تعمل كتطبيقات: الرسم، والموقع الجغرافي، والعمل بدون إنترنت، والتخزين، والسحب والإفلات، والعمل في الخلفية.
مهم: كل الأمثلة يجب تشغيلها عبر Live Server وليس بفتح الملف مباشرة، لأن كثيرًا من هذه الواجهات لا تعمل من `file://`.
:::

```slide
type: section
title: HTML5 Canvas for Graphics and Animation
subtitle: A blank bitmap you paint with JavaScript
```

## HTML5 Canvas for Graphics and Animation

`<canvas>` is a rectangle of pixels. HTML only creates the empty area; **JavaScript draws** on it through a "context"
object. Canvas is used for games, charts with many data points, image editors, signatures, and visual effects.

```html title=index.html
<canvas id="art" width="600" height="360">
  A drawing of a ShopLite shop sign: an orange circle, a dark rectangle and the word ShopLite.
</canvas>
```

- `width` and `height` set the **drawing size in pixels** (default 300 × 150). Resizing the canvas with CSS stretches the
  bitmap, so set the real size with the attributes, and use CSS only for `max-width: 100%`.
- The content between the tags is shown if canvas isn't supported, and it's what **screen readers** get. Describe the
  picture there, or give the canvas `role="img"` and an `aria-label`.

### The context and coordinates

```js
const canvas = document.getElementById("art");
const ctx = canvas.getContext("2d");   // the 2D drawing API
```

(0, 0) is the **top-left** corner. x grows to the right and y grows **down** (the opposite of school maths).

### Drawing

| What | Methods |
|---|---|
| Rectangles | `fillRect(x, y, w, h)`, `strokeRect(...)`, `clearRect(...)` |
| Paths (any shape) | `beginPath()`, `moveTo(x, y)`, `lineTo(x, y)`, `closePath()`, then `fill()` or `stroke()` |
| Circles and arcs | `arc(x, y, radius, startAngle, endAngle)`. Angles are in radians: a full circle is `Math.PI * 2` |
| Colours and lines | `fillStyle`, `strokeStyle`, `lineWidth`, `lineCap`, `lineJoin` |
| Gradients | `createLinearGradient(x0, y0, x1, y1)` + `addColorStop(offset, colour)` |
| Text | `font`, `fillText(text, x, y)`, `textAlign` |
| Images | `drawImage(img, x, y, w, h)`, after the image has **loaded** |

You set a style **before** drawing: `fillStyle` is like dipping the brush in paint. Always call `beginPath()` before a
new shape, or the new shape joins the old path.

```slide
type: code
title: Drawing on a canvas
lang: javascript
file: index.html
steps:
  - caption: "Get the **2D context**: the object you draw with."
    code: |
      const canvas = document.getElementById("art");
      const ctx = canvas.getContext("2d");
  - caption: "**Rectangles**: set the colour first, then fill. (0, 0) is top-left."
    highlight: "4-5"
    code: |
      const canvas = document.getElementById("art");
      const ctx = canvas.getContext("2d");

      ctx.fillStyle = "#14162b";
      ctx.fillRect(20, 20, 260, 140);
  - caption: "**Circles** are paths: beginPath, arc, fill."
    highlight: "7-10"
    code: |
      const canvas = document.getElementById("art");
      const ctx = canvas.getContext("2d");

      ctx.fillStyle = "#14162b";
      ctx.fillRect(20, 20, 260, 140);

      ctx.beginPath();
      ctx.arc(150, 260, 70, 0, Math.PI * 2);
      ctx.fillStyle = "#ff6b3d";
      ctx.fill();
  - caption: "**Text** and **images** (wait for the image to load)."
    highlight: "12-16"
    code: |
      const canvas = document.getElementById("art");
      const ctx = canvas.getContext("2d");

      ctx.fillStyle = "#14162b";
      ctx.fillRect(20, 20, 260, 140);

      ctx.beginPath();
      ctx.arc(150, 260, 70, 0, Math.PI * 2);
      ctx.fillStyle = "#ff6b3d";
      ctx.fill();

      ctx.font = "bold 40px system-ui";
      ctx.fillText("ShopLite", 52, 102);
      const img = new Image();
      img.onload = () => ctx.drawImage(img, 480, 200);
      img.src = "mouse.jpg";
notes: |
  Open code/examples/01-canvas-basics and change numbers live: move the circle, change colours. Point out that once
  something is drawn, the canvas forgets it: there is no "circle object" to move later, only pixels.
```

### Animation

To animate, you redraw the whole picture many times a second. Each **frame** does three things:

1. **Clear** the canvas (`clearRect`).
2. **Update** positions (move the ball a little).
3. **Draw** everything again.

`requestAnimationFrame(callback)` asks the browser to run your function just before the next screen refresh, usually 60
times a second. It's smoother than `setInterval`, and it **pauses automatically** when the tab is hidden, which saves
battery.

```js
function frame() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);   // 1. clear
  ball.x += ball.dx;                                    // 2. update
  if (ball.x + ball.r > canvas.width || ball.x - ball.r < 0) ball.dx *= -1;   // bounce
  ctx.beginPath();                                      // 3. draw
  ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
  ctx.fill();
  requestAnimationFrame(frame);                         // next frame
}
requestAnimationFrame(frame);
```

### Accessibility and motion

- Give every animation a **pause** button. Anything that moves for more than 5 seconds must be pausable.
- Respect **reduced motion**: some users set their system to reduce motion because animation makes them dizzy. Check it
  with `matchMedia("(prefers-reduced-motion: reduce)")` and start paused, or animate less.
- Canvas is a picture: put important information in real HTML text as well.

```slide
type: diagram
title: The animation loop
steps:
  - caption: "Every frame: **clear** the canvas…"
    nodes:
      - { id: clear, label: "1. Clear", x: 0.4, y: 1.2, w: 2.6, style: accent }
    edges: []
  - caption: "…**update** the positions…"
    nodes:
      - { id: clear, label: "1. Clear", x: 0.4, y: 1.2, w: 2.6, style: accent }
      - { id: update, label: "2. Update", x: 4.0, y: 1.2, w: 2.6, style: mist }
    edges:
      - [clear, update, ""]
  - caption: "…**draw** everything again, then requestAnimationFrame asks for the next frame (about 60 per second)."
    nodes:
      - { id: clear, label: "1. Clear", x: 0.4, y: 1.2, w: 2.6, style: accent }
      - { id: update, label: "2. Update", x: 4.0, y: 1.2, w: 2.6, style: mist }
      - { id: draw, label: "3. Draw", x: 7.6, y: 1.2, w: 2.6, style: teal }
      - { id: raf, label: "requestAnimationFrame", x: 3.2, y: 3.0, w: 4.2, style: ink }
    edges:
      - [clear, update, ""]
      - [update, draw, ""]
      - [draw, raf, ""]
      - [raf, clear, "next frame"]
notes: |
  Open code/examples/02-canvas-animation. Change the speed slider, press Pause. Then explain that games work the same
  way, just with many more objects.
```

```slide
type: bullets
title: Animation done right
items:
  - "**requestAnimationFrame**, not setInterval: smooth, pauses in hidden tabs"
  - "Always offer **Pause**: motion over 5 seconds must be stoppable"
  - "Respect **prefers-reduced-motion**"
  - "Fallback text inside `<canvas>` describes the picture"
  - "Set size with **width/height attributes**, not CSS"
visual:
  code: |
    const reduce = matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduce) running = false;
  lang: javascript
  file: animation.js
notes: |
  Show the reduced-motion setting: Windows Settings → Accessibility → Visual effects → Animation effects, or in
  DevTools → Rendering → "Emulate CSS media feature prefers-reduced-motion". Reload the example: it starts paused.
```

::: ar
الـ `<canvas>` مساحة من البكسلات نرسم عليها بـ JavaScript من خلال الـ context. نقطة (0,0) في الأعلى يسارًا، وy تزيد للأسفل.
نحدد اللون قبل الرسم (`fillStyle`)، ونبدأ كل شكل جديد بـ `beginPath()`. الصورة لا تُرسم إلا بعد تحميلها.
الحجم الحقيقي يُحدد بـ `width` و`height` كـ attributes، وليس بالـ CSS، وإلا ستصبح الصورة مشوشة.
الأنيميشن: في كل frame نمسح ثم نحدّث المواقع ثم نرسم، ونستخدم `requestAnimationFrame` بدل `setInterval`.
لا تنسَ: زر إيقاف لأي حركة، واحترام إعداد تقليل الحركة `prefers-reduced-motion`، ونص بديل داخل الـ canvas.
:::

```slide
type: section
title: Using SVG (Scalable Vector Graphics)
subtitle: Graphics written as markup, sharp at any size
```

## Using SVG (Scalable Vector Graphics)

SVG describes a picture as **shapes**, not pixels: "a circle here with this radius and colour". The browser draws it
fresh at any size, so it's always sharp. Logos, icons, illustrations, diagrams and simple charts are usually SVG.

### Basic shapes

```html title=index.html
<svg width="600" height="220" viewBox="0 0 600 220" role="img" aria-labelledby="shapes-title">
  <title id="shapes-title">Basic SVG shapes</title>
  <rect x="10" y="10" width="140" height="90" rx="12" fill="#14162b" />
  <circle cx="230" cy="55" r="45" fill="#ff6b3d" />
  <line x1="300" y1="15" x2="400" y2="95" stroke="#1fae9e" stroke-width="6" />
  <polyline points="420,95 460,20 500,80 540,30" fill="none" stroke="#14162b" />
  <path d="M10 200 C 100 120, 200 260, 300 180" fill="none" stroke="#ff6b3d" />
  <text x="300" y="150" font-size="28">Hello, SVG</text>
</svg>
```

| Element | Draws |
|---|---|
| `<rect>` | Rectangles (`rx` rounds the corners) |
| `<circle>`, `<ellipse>` | Circles and ovals |
| `<line>`, `<polyline>`, `<polygon>` | Straight lines and shapes made of points |
| `<path>` | Anything. The `d` attribute is a small drawing language: `M` move, `L` line, `C` curve, `Z` close |
| `<text>` | Real, selectable, searchable text |
| `<g>` | A group, to move or style several shapes together |

`fill` is the inside colour and `stroke` is the outline. Paths are usually drawn in a design tool (Figma, Illustrator,
Inkscape) and exported, not written by hand.

### The viewBox

`viewBox="0 0 100 100"` gives the drawing its **own coordinate system**: "my drawing is 100 units wide and 100 tall".
`width` and `height` then decide how big it's shown. The same SVG can be shown at 40 px or 400 px and stays sharp.

### Four ways to use SVG

| How | Example | Can CSS/JS change it? |
|---|---|---|
| Inline in the HTML | `<svg>…</svg>` | Yes |
| As an image | `<img src="logo.svg" alt="ShopLite">` | No (but it's cached) |
| As a CSS background | `background-image: url(pattern.svg)` | No |
| A sprite, reused with `<use>` | `<svg><use href="#icon-cart" /></svg>` | Colour with `currentColor` |

Inline SVG elements are part of the DOM, so you can style them with CSS (`fill`, `stroke`, hover effects) and listen for
clicks on each shape.

### Accessible SVG

- **Meaningful graphic**: `role="img"` plus a `<title>` (linked with `aria-labelledby`) or an `aria-label`.
- **Decorative icon** next to visible text: `aria-hidden="true"` (and `focusable="false"` for older browsers), so
  screen readers don't read it twice.
- **Icon-only button**: hide the icon and give the **button** an accessible name: `<button aria-label="Search">`.

```slide
type: code
title: SVG shapes and viewBox
lang: html
file: index.html
steps:
  - caption: "**viewBox** = the drawing's own coordinates; width/height = display size."
    highlight: "1"
    code: |
      <svg width="200" height="200" viewBox="0 0 100 100">

      </svg>
  - caption: "Shapes are **elements**: fill is the inside, stroke the outline."
    highlight: "2-4"
    code: |
      <svg width="200" height="200" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="46" fill="#ff6b3d" />
        <rect x="30" y="38" width="40" height="28"
              rx="4" fill="#fff" />
      </svg>
  - caption: "**role=\"img\"** and a **title** give it an accessible name."
    highlight: "1-3"
    code: |
      <svg width="200" height="200" viewBox="0 0 100 100"
           role="img" aria-labelledby="logo-title">
        <title id="logo-title">ShopLite logo</title>
        <circle cx="50" cy="50" r="46" fill="#ff6b3d" />
        <rect x="30" y="38" width="40" height="28"
              rx="4" fill="#fff" />
      </svg>
notes: |
  Open code/examples/03-svg and zoom the browser to 400%: the SVG logo stays sharp while a bitmap would blur.
  Right-click an SVG shape → Inspect: it's a normal element in the DOM.
```

```slide
type: code
title: Icons with a sprite and currentColor
lang: html
file: index.html
steps:
  - caption: "Define each icon once as a **symbol**."
    code: |
      <svg width="0" height="0" aria-hidden="true">
        <symbol id="icon-cart" viewBox="0 0 24 24">
          <path d="M3 4h2l2.4 10.5h10L20 8H6"
                stroke="currentColor" fill="none" />
        </symbol>
      </svg>
  - caption: "Reuse it with **use**. Decorative next to text → **aria-hidden**."
    code: |
      <button type="button">
        <svg width="20" height="20" aria-hidden="true">
          <use href="#icon-cart" />
        </svg>
        Add to cart
      </button>
  - caption: "Icon-only button → the **button** needs a name."
    highlight: "1"
    code: |
      <button type="button" aria-label="Search">
        <svg width="20" height="20" aria-hidden="true">
          <use href="#icon-search" />
        </svg>
      </button>
notes: |
  currentColor means "use the text colour", so the icon follows the button's colour, including on hover and in dark mode.
  In React, icon libraries work exactly like this.
```

```slide
type: compare
title: Canvas or SVG?
left:
  label: Canvas
  color: accent
  title: Pixels, painted with JS
  items:
    - "Games, many moving objects"
    - "Photo editing, drawing apps"
    - "Charts with **thousands** of points"
    - "Needs fallback text for accessibility"
right:
  label: SVG
  color: teal
  title: Shapes, written as markup
  items:
    - "Logos, icons, illustrations"
    - "Sharp at **any size**"
    - "CSS styling, events on each shape"
    - "Real text; `<title>` for a name"
notes: |
  Rule of thumb: if you'd draw it in a design tool, it's SVG. If it's computed and changes every frame, it's canvas.
  Many chart libraries offer both.
```

::: ar
الـ SVG يصف الرسم كأشكال وليس كبكسلات، لذلك يظل حادًا بأي حجم. يُستخدم للشعارات والأيقونات والرسوم التوضيحية.
الـ `viewBox` يعطي الرسم نظام إحداثيات خاصًا به، و`width` و`height` يحددان حجم العرض.
الـ SVG داخل الصفحة جزء من الـ DOM، فيمكن تنسيقه بالـ CSS والتفاعل معه بالـ JavaScript.
الوصولية: رسم له معنى ← `role="img"` و`<title>`. أيقونة زخرفية بجانب نص ← `aria-hidden="true"`. زر بأيقونة فقط ← الزر نفسه يحتاج `aria-label`.
متى نختار؟ الرسم الذي يُصمم في برنامج تصميم ← SVG. الرسم المحسوب الذي يتغير كل frame ← canvas.
:::

```slide
type: section
title: Geolocation and Mapping with HTML5
subtitle: Where is the user? (Only if they agree)
```

## Geolocation and Mapping with HTML5

The **Geolocation API** asks the device for its position: GPS on phones, or an estimate from Wi-Fi and the network on
laptops. Shops use it for "stores near me", delivery apps for the address, maps for directions.

### The rules

- The browser **always asks the user** for permission. The user can say no, and your page must still work.
- It only works on **secure origins**: `https://` or `http://localhost`.
- Ask **when the user does something** ("Find stores near me" button), never as soon as the page loads. A permission
  popup with no context usually gets "Block", and then you can't ask again.
- Location is **personal data**: say why you need it, use it only for that, and don't store it without consent.

### Getting the position

```js
navigator.geolocation.getCurrentPosition(
  (position) => {
    const { latitude, longitude, accuracy } = position.coords;
    // accuracy is in metres
  },
  (error) => {
    // error.code: 1 = PERMISSION_DENIED, 2 = POSITION_UNAVAILABLE, 3 = TIMEOUT
  },
  { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 }
);
```

| Option | Meaning |
|---|---|
| `enableHighAccuracy` | Ask for GPS-level accuracy (slower, uses more battery) |
| `timeout` | Give up after this many milliseconds |
| `maximumAge` | Accept a saved position up to this old (milliseconds) |

`watchPosition()` takes the same arguments and calls your function **every time the position changes** (for navigation
or live delivery tracking). It returns an id: stop it with `clearWatch(id)`.

### Showing a map

The API gives you numbers. To show them on a map you use a map service:

- **OpenStreetMap** has a free embed you can use with an `<iframe>`, no account or key. The example uses it.
- **Leaflet** (free, open source) builds interactive maps on top of OpenStreetMap data.
- **Google Maps** and **Mapbox** need an API key and have usage limits.

```html
<iframe title="Map of your location" width="600" height="360" loading="lazy"
        src="https://www.openstreetmap.org/export/embed.html?bbox=29.90,31.19,29.93,31.21&marker=31.20,29.92"></iframe>
```

Remember the `title` on the iframe (Session 3) and `loading="lazy"` so the map loads only when scrolled into view.

```slide
type: code
title: Asking for the user's location
lang: javascript
file: index.html
steps:
  - caption: "Check support, and ask only after a **click**."
    code: |
      button.addEventListener("click", () => {
        if (!("geolocation" in navigator)) return;

      });
  - caption: "**Success**: latitude, longitude and accuracy (metres)."
    highlight: "3-6"
    code: |
      button.addEventListener("click", () => {
        if (!("geolocation" in navigator)) return;
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            const { latitude, longitude } = pos.coords;
            showMap(latitude, longitude);
          },

        );
      });
  - caption: "**Error**: the user said no (1), unavailable (2), timeout (3)."
    highlight: "8-10"
    code: |
      button.addEventListener("click", () => {
        if (!("geolocation" in navigator)) return;
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            const { latitude, longitude } = pos.coords;
            showMap(latitude, longitude);
          },
          (err) => {
            status.textContent = messages[err.code];
          },
          { timeout: 10000 }
        );
      });
notes: |
  Demo on localhost: click, allow, see the map. Then reset the permission (padlock icon in the address bar) and block
  it to show the friendly error. DevTools → More tools → Sensors lets you fake a location (try Alexandria or Tokyo).
```

```slide
type: demo
title: "Find stores near me"
steps:
  - "Open `04-geolocation` on **localhost**"
  - "Click the button, **Allow**: coordinates, distance, map"
  - "Padlock → reset permission, click again, **Block**"
  - "The page explains and still works"
  - "DevTools → **Sensors**: fake a location"
terminal: |
  cd code/examples
  npx live-server --port=5500
  Serving "code/examples" at http://127.0.0.1:5500
notes: |
  The distance uses the haversine formula: don't explain the maths, just say it's the standard formula for distance on
  a sphere. The point is the permission flow and the error handling.
```

::: ar
الـ Geolocation API يطلب موقع الجهاز (GPS في الموبايل أو تقدير من الواي فاي). المتصفح يطلب إذن المستخدم دائمًا، ويعمل فقط على `https` أو `localhost`.
اطلب الموقع عند ضغط المستخدم على زر وليس عند فتح الصفحة، ووضّح لماذا تحتاجه. ولو رفض المستخدم يجب أن تظل الصفحة تعمل.
`getCurrentPosition` تأخذ دالة للنجاح ودالة للخطأ (1 رفض، 2 غير متاح، 3 انتهى الوقت) وخيارات. و`watchPosition` لمتابعة الموقع باستمرار.
لعرض الخريطة نستخدم OpenStreetMap بـ iframe مجانًا بدون مفتاح، أو Leaflet، أو Google Maps التي تحتاج مفتاح API.
في الديمو استخدم Sensors في DevTools لتغيير الموقع.
:::

```slide
type: section
title: Offline Web Applications with AppCache
subtitle: "AppCache is gone: today we use service workers"
```

## Offline Web Applications with AppCache

A normal web page needs the network every time. An **offline web app** saves its files on the device so it opens and
works with a bad connection or none at all, like an installed app. HTML5's first answer was **AppCache**. It was
removed from browsers, and the modern answer is the **service worker**. You'll learn what AppCache was, then build
offline support the modern way.

::: deprecated AppCache → Service Workers
#### What it is
The **Application Cache**: a text file (the cache manifest) linked from the `<html>` tag, listing the files the browser
should save for offline use.

```html
<html manifest="offline.appcache">
```

```text
CACHE MANIFEST
# v1
CACHE:
index.html
style.css
NETWORK:
*
FALLBACK:
/ offline.html
```

#### Why it's deprecated
It was famously hard to control. Pages were always loaded from the cache first, so users saw old content until a second
reload. Changing any file meant editing the manifest. One missing file broke the whole cache. There was no way to decide
in code what to do with each request. Browsers deprecated it and then removed it (Chrome, Edge and Firefox around
2020–2021; Safari has removed it too).

#### What replaced it
**Service workers** with the **Cache Storage API**: you write the caching rules in JavaScript and decide for every request
whether to use the network, the cache or both. Add a **web app manifest** and the site can be installed (a PWA).

#### Where you'll still see it
Old tutorials, old books and very old projects. If you find a `manifest="…"` attribute on `<html>` or an `.appcache`
file, it does nothing in today's browsers: remove it and add a service worker. A reading-only copy is in
`code/examples/05-offline/appcache-legacy/`.
:::

### Service workers

A **service worker** is a JavaScript file that the browser runs **in the background, between your page and the
network**. Every request the page makes (pages, CSS, images, API calls) passes through it, and it decides how to answer.

It has a **life cycle** of three events:

| Event | When | What you usually do |
|---|---|---|
| `install` | The first time, or when `sw.js` changes | Open a cache and save the app's files |
| `activate` | After install, when the new version takes over | Delete caches from older versions |
| `fetch` | Every request from the page | Answer from the cache, the network, or both |

Rules: service workers need **HTTPS** (or localhost), they have **no access to the DOM**, and they keep running after the
page is closed (that's how push notifications work).

### Registering

```js
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js");
}
```

### Caching strategies

| Strategy | How | Good for |
|---|---|---|
| **Cache first** | Look in the cache; use the network only if missing | Files that rarely change: CSS, JS, icons, fonts |
| **Network first** | Try the network; use the cache if offline | Pages and data that should be fresh |
| **Stale-while-revalidate** | Answer from the cache now, update the cache in the background | Things that can be slightly old: avatars, product lists |

The example uses network first for pages (with an offline page as the last fallback) and cache first for everything else.

### Updating

Browsers check `sw.js` for changes. Change the cache name (`shoplite-v1` → `shoplite-v2`) when files change: the new
worker installs, and `activate` deletes the old cache. While developing, tick **Update on reload** in DevTools →
Application → Service workers, or you may keep seeing old files.

### The web app manifest

A JSON file that describes the app so it can be **installed** on the home screen or desktop:

```json title=manifest.webmanifest
{
  "name": "ShopLite",
  "short_name": "ShopLite",
  "start_url": "./index.html",
  "display": "standalone",
  "theme_color": "#14162b",
  "background_color": "#ffffff",
  "icons": [{ "src": "icons/icon-192.png", "sizes": "192x192", "type": "image/png" }]
}
```

```html
<link rel="manifest" href="manifest.webmanifest" />
<meta name="theme-color" content="#14162b" />
```

A site that is served over HTTPS, has a manifest and a service worker is a **Progressive Web App (PWA)**. In real
projects, tools generate the service worker for you (Workbox, or the Vite PWA plugin in React apps), but they all do
exactly what you write by hand today.

```slide
type: compare
title: AppCache vs service workers
left:
  label: Deprecated
  color: danger
  title: AppCache
  items:
    - "`<html manifest=\"offline.appcache\">`"
    - "A fixed list of files"
    - "Old content until a 2nd reload"
    - "**Removed** from browsers"
right:
  label: Modern
  color: teal
  title: Service worker
  items:
    - "`navigator.serviceWorker.register()`"
    - "Rules written in JavaScript"
    - "You choose per request: cache or network"
    - "Works everywhere; powers PWAs"
notes: |
  Spend little time on AppCache: students only need to recognise it. Show the legacy folder for a moment, then move on.
```

```slide
type: diagram
title: The service worker sits in the middle
steps:
  - caption: "Without a service worker, every request goes to the **network**."
    nodes:
      - { id: page, label: "Page", x: 0.4, y: 1.2, w: 2.4, style: accent }
      - { id: net, label: "Network", x: 7.8, y: 1.2, w: 2.4, style: mist }
    edges:
      - [page, net, "request"]
  - caption: "The **service worker** catches every request…"
    nodes:
      - { id: page, label: "Page", x: 0.4, y: 1.2, w: 2.4, style: accent }
      - { id: sw, label: "Service worker", x: 4.0, y: 1.2, w: 2.8, style: ink }
      - { id: net, label: "Network", x: 7.8, y: 1.2, w: 2.4, style: mist }
    edges:
      - [page, sw, "fetch"]
      - [sw, net, ""]
  - caption: "…and answers from the **cache** when it can: the page works offline."
    nodes:
      - { id: page, label: "Page", x: 0.4, y: 1.2, w: 2.4, style: accent }
      - { id: sw, label: "Service worker", x: 4.0, y: 1.2, w: 2.8, style: ink }
      - { id: net, label: "Network", x: 7.8, y: 1.2, w: 2.4, style: mist }
      - { id: cache, label: "Cache storage", x: 4.0, y: 3.0, w: 2.8, style: teal }
    edges:
      - [page, sw, "fetch"]
      - [sw, net, "if needed"]
      - [sw, cache, "cached?"]
notes: |
  The service worker is like a receptionist: every request asks it first, and it decides whether to fetch from the
  network or hand over a saved copy.
```

```slide
type: code
title: A service worker in three events
lang: javascript
file: sw.js
steps:
  - caption: "**install**: save the app's files in a cache."
    code: |
      const CACHE = "shoplite-v1";
      const FILES = ["./", "index.html", "app.css"];

      self.addEventListener("install", (event) => {
        event.waitUntil(
          caches.open(CACHE).then((c) => c.addAll(FILES))
        );
      });
  - caption: "**activate**: delete caches from older versions."
    code: |
      self.addEventListener("activate", (event) => {
        event.waitUntil(
          caches.keys().then((keys) => Promise.all(
            keys.filter((k) => k !== CACHE)
                .map((k) => caches.delete(k))
          ))
        );
      });
  - caption: "**fetch**: cache first, then the network."
    code: |
      self.addEventListener("fetch", (event) => {
        event.respondWith(
          caches.match(event.request)
            .then((cached) => cached || fetch(event.request))
        );
      });
notes: |
  event.waitUntil tells the browser "don't finish installing until this is done". event.respondWith replaces the
  normal network answer. The full sw.js in code/examples/05-offline also handles pages with network first.
```

```slide
type: demo
title: Going offline
steps:
  - "Open `05-offline` on localhost"
  - "Application → **Service workers**: activated"
  - "Application → **Cache storage**: the files"
  - "Network → **Offline**, reload: it still works"
  - "Open an uncached page: the **offline page**"
  - "Change the cache to **v2**: old cache deleted"
terminal: |
  cd code/examples/05-offline
  python -m http.server 8000
  Serving HTTP on :: port 8000 (http://[::]:8000/) ...
notes: |
  If changes don't appear, tick "Update on reload" or click "Unregister" and reload. Also show the Install button
  in the address bar (Chrome/Edge): that comes from the manifest.
```

::: ar
تطبيقات الويب التي تعمل بدون إنترنت تحفظ ملفاتها على الجهاز. أول طريقة في HTML5 كانت AppCache، وقد أُزيلت من المتصفحات لأنها صعبة التحكم وكانت تعرض محتوى قديمًا. اعرضها سريعًا ليتعرف عليها الطلاب فقط.
البديل الحديث هو الـ service worker: ملف JavaScript يعمل في الخلفية بين الصفحة والشبكة، وكل طلب يمر عليه.
له ثلاثة أحداث: `install` لحفظ الملفات في الكاش، و`activate` لحذف الكاش القديم، و`fetch` للرد على كل طلب من الكاش أو الشبكة.
الاستراتيجيات: cache first للملفات الثابتة، وnetwork first للصفحات والبيانات، وstale-while-revalidate لما يمكن أن يكون قديمًا قليلًا.
عند التحديث نغيّر اسم الكاش. وفي التطوير فعّل Update on reload في DevTools.
ملف الـ manifest يجعل الموقع قابلًا للتثبيت كتطبيق (PWA). في React نستخدم أدوات مثل Vite PWA plugin لكنها تفعل نفس الشيء.
:::

```slide
type: section
title: "Web Storage: Local Storage and Session Storage"
subtitle: Remembering things in the browser
```

## Web Storage: Local Storage and Session Storage

Web Storage lets a page save small pieces of data **in the browser**, as key–value pairs. Typical uses: a theme
preference, a shopping cart before login, a form draft, "don't show this again", the last search.

### localStorage and sessionStorage

| | `localStorage` | `sessionStorage` |
|---|---|---|
| Lasts | Until the user or your code deletes it | Until the **tab** is closed |
| Shared between tabs | Yes, every tab of the same site | No, each tab has its own |
| Good for | Preferences, cart, saved drafts | One-tab flows: a multi-step form, a wizard |

Both belong to one **origin** (protocol + domain + port): `https://shoplite.com` can't read another site's storage.

### The API

Both have the same methods:

```js
localStorage.setItem("theme", "dark");     // save
localStorage.getItem("theme");             // "dark"  (null if missing)
localStorage.removeItem("theme");          // delete one
localStorage.clear();                      // delete everything for this site
```

### Only strings

Storage saves **strings only**. A number comes back as a string, and an object becomes `"[object Object]"`. Save arrays and
objects as **JSON**:

```js
const cart = [{ id: "mouse", qty: 2 }];
localStorage.setItem("cart", JSON.stringify(cart));
const saved = JSON.parse(localStorage.getItem("cart")) || [];
```

Wrap reading in `try/catch`: the data may be damaged, edited by the user in DevTools, or storage may be blocked (some
private modes and strict privacy settings throw errors).

### Syncing tabs

When one tab changes `localStorage`, the **other** tabs of the same site get a `storage` event:

```js
window.addEventListener("storage", (event) => {
  if (event.key === "cart") renderCart();
});
```

### Limits and security

- About **5 MB per site** (it varies by browser). Storage is **synchronous**: big reads and writes block the page.
- **Never store secrets**: passwords, card numbers, or login tokens if you can avoid it. Any JavaScript running on the page
  (including a malicious script injected through an XSS bug) can read it.
- The user can see, edit and delete it in DevTools → Application. Never trust it like server data.

### Other storage options

| Option | Use for |
|---|---|
| **Cookies** | Small data the **server** needs on every request (a login session). Sent with every request, about 4 KB |
| **IndexedDB** | Large or structured data in the browser: thousands of products, offline orders, files. Asynchronous, works in workers |
| **Cache Storage** | Saved network responses for offline apps (the service worker section) |

::: deprecated Web SQL Database → IndexedDB
#### What it is
An early HTML5-era API that gave the browser a real SQL database (`openDatabase()` and SQL queries). Chrome and Safari
supported it; Firefox never did.

#### Why it's deprecated
It was never standardised: the specification was abandoned because every browser would have had to ship the same
version of one database engine (SQLite). Browsers have since been removing it.

#### What replaced it
**IndexedDB** for structured data, usually through a small library such as `idb` or Dexie that makes its API easier.
For simple key–value data, `localStorage`.

#### Where you'll still see it
Old tutorials and old mobile web apps. If you see `openDatabase(`, plan to move that data to IndexedDB.
:::

```slide
type: compare
title: localStorage vs sessionStorage
left:
  label: localStorage
  color: accent
  title: Stays until deleted
  items:
    - "Shared by **all tabs** of the site"
    - "Survives closing the browser"
    - "Theme, cart, saved drafts"
    - "`storage` event syncs tabs"
right:
  label: sessionStorage
  color: teal
  title: Gone when the tab closes
  items:
    - "**One tab** only"
    - "Survives a reload"
    - "Multi-step forms, wizards"
    - "Same methods as localStorage"
notes: |
  Open code/examples/06-web-storage in two tabs. Add a note in one: it appears in the other (storage event). Type a
  draft, reload: still there. Close the tab, reopen: the draft is gone, the notes are not.
```

```slide
type: code
title: Saving objects with JSON
lang: javascript
file: notes.js
steps:
  - caption: "Storage holds **strings only**: an object becomes \"[object Object]\"."
    code: |
      localStorage.setItem("cart", [{ id: "mouse" }]);
      localStorage.getItem("cart"); // "[object Object]"
  - caption: "**JSON.stringify** to save, **JSON.parse** to read."
    code: |
      const KEY = "shoplite.cart";
      const save = (cart) =>
        localStorage.setItem(KEY, JSON.stringify(cart));
      const load = () => JSON.parse(localStorage.getItem(KEY));
  - caption: "**try/catch** and a default: data can be damaged or blocked."
    highlight: "4-7"
    code: |
      const KEY = "shoplite.cart";
      const save = (cart) =>
        localStorage.setItem(KEY, JSON.stringify(cart));
      const load = () => {
        try { return JSON.parse(localStorage.getItem(KEY)) || []; }
        catch { return []; }
      };
notes: |
  Prefix keys with the app name ("shoplite.cart") so different apps on localhost don't clash. Show the stored
  values in DevTools → Application → Local storage, and edit one by hand to show why we can't trust it.
```

```slide
type: cards
title: Where should this data live?
cards:
  - title: localStorage
    text: "Small preferences and drafts. Strings, about 5 MB."
    icon: "L"
  - title: sessionStorage
    text: "Data for this tab only: a wizard's steps."
    icon: "S"
    color: teal
  - title: IndexedDB
    text: "Lots of structured data, offline orders, files."
    icon: "DB"
  - title: "Never in storage"
    text: "Passwords, card numbers, secrets: any script can read them."
    icon: "!"
    color: danger
notes: |
  Cookies are for data the server needs on every request; they're covered again in the Node.js course.
  Mention Web SQL quickly as deprecated (the PDF box).
```

::: ar
الـ Web Storage يحفظ بيانات صغيرة في المتصفح على شكل مفتاح وقيمة. `localStorage` تبقى حتى نحذفها وتُشارك بين كل التبويبات، و`sessionStorage` تختفي عند غلق التبويب.
الدوال: `setItem` و`getItem` و`removeItem` و`clear`. والتخزين يقبل نصوصًا فقط، فنحوّل الكائنات والمصفوفات بـ `JSON.stringify` ونقرأها بـ `JSON.parse` داخل `try/catch`.
حدث `storage` يصل للتبويبات الأخرى عند التغيير، فنستخدمه للمزامنة.
الحد حوالي 5 ميجا، ولا نخزن أبدًا كلمات مرور أو أرقام بطاقات لأن أي سكريبت في الصفحة يستطيع قراءتها.
للبيانات الكبيرة نستخدم IndexedDB. أما Web SQL فهو قديم ولم يصبح معيارًا، وبديله IndexedDB.
:::

```slide
type: section
title: Drag and Drop API in HTML5
subtitle: Moving things with the mouse, and always with the keyboard too
```

## Drag and Drop API in HTML5

HTML5 drag and drop lets users drag an element (or a file from their computer) and drop it somewhere on the page: task
boards, reordering lists, uploading files, building a cart.

### The parts

| Step | Where | Event / attribute |
|---|---|---|
| Make it draggable | The item | `draggable="true"` (links and images are draggable already) |
| Start dragging | The item | `dragstart`: save what's being dragged with `event.dataTransfer.setData()` |
| Moving over a target | The drop zone | `dragover`: **call `event.preventDefault()`** to allow dropping |
| Leaving a target | The drop zone | `dragleave`: remove the highlight |
| Dropping | The drop zone | `drop`: read `event.dataTransfer.getData()` and move the item |
| Finished | The item | `dragend`: clean up (fires even if the drop was cancelled) |

The most common bug: forgetting `preventDefault()` in `dragover`. By default, elements **don't accept drops**, so the
`drop` event never fires.

```js
card.addEventListener("dragstart", (event) => {
  event.dataTransfer.setData("text/plain", card.id);
});
column.addEventListener("dragover", (event) => event.preventDefault());
column.addEventListener("drop", (event) => {
  event.preventDefault();
  const card = document.getElementById(event.dataTransfer.getData("text/plain"));
  column.querySelector("ul").append(card);   // moving an element = appending it somewhere else
});
```

### Dropping files

Files dragged from the desktop arrive in `event.dataTransfer.files`, a list of `File` objects with `name`, `size` and
`type`. Call `preventDefault()` on `dragover` and `drop`, or the browser opens the file and leaves your page. Always
keep a normal `<input type="file">` as well.

### Accessibility: drag and drop is not enough

Drag and drop needs a mouse or touch, and precise movement. Keyboard users, screen-reader users and people with motor
difficulties **can't drag**. Every drag-and-drop feature needs another way to do the same thing:

- **Move buttons** (◀ ▶, "Move up/down") or a "Move to…" menu on each item.
- **Announce** the result in a `role="status"` region: "Moved 'Write descriptions' to Doing".
- Keep focus on the moved item or its button, so the user doesn't lose their place.

HTML5 drag and drop also works poorly on many **touch** devices. Production apps (including React apps) usually use a
library such as dnd-kit or SortableJS, which adds touch and keyboard support on top of these ideas.

```slide
type: code
title: The three drag-and-drop events
lang: javascript
file: board.js
steps:
  - caption: "**dragstart**: remember what is being dragged (`draggable=\"true\"` in HTML)."
    code: |
      card.addEventListener("dragstart", (e) => {
        e.dataTransfer.setData("text/plain", card.id);
      });
  - caption: "**dragover**: preventDefault means \"you may drop here\". Forget it and drop never fires."
    highlight: "5-7"
    code: |
      card.addEventListener("dragstart", (e) => {
        e.dataTransfer.setData("text/plain", card.id);
      });

      column.addEventListener("dragover", (e) => {
        e.preventDefault();
      });
  - caption: "**drop**: read the id and move the element."
    highlight: "9-13"
    code: |
      card.addEventListener("dragstart", (e) => {
        e.dataTransfer.setData("text/plain", card.id);
      });

      column.addEventListener("dragover", (e) => {
        e.preventDefault();
      });

      column.addEventListener("drop", (e) => {
        e.preventDefault();
        const id = e.dataTransfer.getData("text/plain");
        column.querySelector("ul").append(document.getElementById(id));
      });
notes: |
  Demo code/examples/07-drag-and-drop. Remove the preventDefault in dragover in DevTools Sources (or in the file)
  to show that dropping stops working. Then drag an image file from the desktop to the drop zone.
```

```slide
type: bullets
title: "Drag and drop must have a keyboard alternative"
items:
  - "Keyboard, screen-reader and many motor-impaired users **can't drag**"
  - "Add **Move buttons** or a \"Move to…\" menu"
  - "**Announce** the result in a `role=\"status\"` region"
  - "Keep **focus** on the moved item"
  - "Touch support is weak: real apps use **dnd-kit** or SortableJS"
visual:
  code: |
    <button type="button"
      aria-label="Move 'Write descriptions' right">
      Move right
    </button>
    <p role="status">Moved to Doing.</p>
  lang: html
  file: board.html
notes: |
  Tab through the example board with the keyboard only and use the ▶ buttons. If you have a screen reader, the status
  message is read aloud after each move.
```

::: ar
السحب والإفلات: العنصر يحتاج `draggable="true"`، وفي `dragstart` نحفظ ما يُسحب بـ `dataTransfer.setData`، وفي منطقة الإفلات لازم `preventDefault()` في `dragover` وإلا لن يعمل `drop` أبدًا (أشهر خطأ)، وفي `drop` نقرأ البيانات وننقل العنصر.
الملفات من سطح المكتب تصل في `dataTransfer.files`، ونحتفظ دائمًا بـ `<input type="file">` كبديل.
مهم جدًا: مستخدمو الكيبورد وقارئات الشاشة لا يستطيعون السحب، فنضيف أزرار نقل، ونعلن النتيجة في `role="status"`، ونحافظ على التركيز.
الدعم على شاشات اللمس ضعيف، لذلك في React نستخدم مكتبات مثل dnd-kit.
:::

```slide
type: section
title: Integrating Web Workers for Background Processing
subtitle: Heavy work without freezing the page
```

## Integrating Web Workers for Background Processing

JavaScript in a page runs on **one thread**, the **main thread**, which also handles clicks, typing, scrolling and
drawing the page. A long calculation there blocks everything: the page **freezes** until it finishes.

A **web worker** runs a JavaScript file on **another thread**, in the background. The page stays smooth while the worker
does the heavy work, and they talk by sending **messages**.

### Using a worker

```js title=main page
const worker = new Worker("worker.js");
worker.postMessage(20_000_000);                  // send work
worker.addEventListener("message", (event) => {  // receive the result
  result.textContent = event.data;
});
```

```js title=worker.js
self.addEventListener("message", (event) => {
  const count = countPrimes(event.data);         // the slow part
  self.postMessage(count);                       // send the result back
});
```

- Messages are **copied** (the "structured clone" algorithm): numbers, strings, arrays, objects, files. Functions and DOM
  elements can't be sent.
- Stop a worker with `worker.terminate()`; handle failures with the `error` event.
- Modern browsers also support module workers: `new Worker("worker.js", { type: "module" })`, which can use `import`.

### What a worker can't do

A worker has **no access to the DOM**: no `document`, no `window`, no `alert`. It can use `fetch`, timers, IndexedDB,
`importScripts()` and some other APIs. The worker calculates; the page updates the screen.

### When to use one

- Processing big data: parsing a large CSV or JSON file, filtering thousands of products.
- Image work: filters, resizing, reading pixels from a canvas.
- Heavy calculations: encryption, compression, search indexes.

Not for everything: starting a worker and copying data has a cost, so small tasks are faster on the main thread.

### Three kinds of worker

| Worker | Lives | Used for |
|---|---|---|
| **Dedicated worker** | As long as its page | Heavy calculations (today's example) |
| **Shared worker** | Shared by several tabs of the site | Sharing one connection between tabs (less common) |
| **Service worker** | In the background, even with the page closed | Offline, caching, push notifications |

```slide
type: diagram
title: Main thread and worker
steps:
  - caption: "The page sends work to the worker with **postMessage**."
    nodes:
      - { id: main, label: "Main thread (page)", x: 0.4, y: 1.2, w: 3.4, style: accent }
      - { id: worker, label: "Web worker", x: 6.8, y: 1.2, w: 3.4, style: ink }
    edges:
      - [main, worker, "postMessage(20000000)"]
  - caption: "The worker calculates in the background. The page keeps handling clicks and typing."
    nodes:
      - { id: main, label: "Main thread (page)", x: 0.4, y: 1.2, w: 3.4, style: accent }
      - { id: worker, label: "Web worker", x: 6.8, y: 1.2, w: 3.4, style: ink }
      - { id: ui, label: "Clicks, typing, drawing", x: 0.4, y: 3.0, w: 3.4, style: mist }
      - { id: calc, label: "countPrimes()", x: 6.8, y: 3.0, w: 3.4, style: teal }
    edges:
      - [main, worker, "postMessage(20000000)"]
      - [main, ui, ""]
      - [worker, calc, ""]
  - caption: "The worker sends the result back; the **page** updates the DOM."
    nodes:
      - { id: main, label: "Main thread (page)", x: 0.4, y: 1.2, w: 3.4, style: accent }
      - { id: worker, label: "Web worker", x: 6.8, y: 1.2, w: 3.4, style: ink }
      - { id: ui, label: "Clicks, typing, drawing", x: 0.4, y: 3.0, w: 3.4, style: mist }
      - { id: calc, label: "countPrimes()", x: 6.8, y: 3.0, w: 3.4, style: teal }
    edges:
      - [worker, main, "postMessage(1270607)"]
      - [main, ui, ""]
      - [worker, calc, ""]
notes: |
  Workers can't touch the DOM: only the page updates the screen. That's why results come back as messages.
```

```slide
type: code
title: Moving work to a worker
lang: javascript
file: index.html + worker.js
steps:
  - caption: "**Page**: create the worker and send it work."
    code: |
      const worker = new Worker("worker.js");
      worker.postMessage(20_000_000);
  - caption: "**worker.js**: receive, calculate, send back. No DOM here."
    code: |
      // worker.js
      importScripts("primes.js");
      self.addEventListener("message", (event) => {
        const count = countPrimes(event.data);
        self.postMessage(count);
      });
  - caption: "**Page**: show the result when the message arrives."
    highlight: "3-5"
    code: |
      const worker = new Worker("worker.js");
      worker.postMessage(20_000_000);
      worker.addEventListener("message", (event) => {
        result.textContent = `${event.data} primes`;
      });
notes: |
  Demo code/examples/08-web-workers: click "Count on the main thread" and try typing in the box and watch the spinner:
  everything freezes. Then "Count in a worker": the spinner keeps going and typing works.
```

::: ar
الـ JavaScript في الصفحة تعمل على خيط واحد (main thread) هو نفسه المسؤول عن الضغطات والكتابة والرسم، فالعمليات الثقيلة تجمّد الصفحة.
الـ web worker يشغّل ملف JavaScript في خيط آخر في الخلفية، ونتواصل معه بالرسائل: `postMessage` للإرسال وحدث `message` للاستقبال.
الـ worker لا يستطيع الوصول للـ DOM إطلاقًا: هو يحسب، والصفحة تعرض النتيجة.
نستخدمه للبيانات الكبيرة ومعالجة الصور والحسابات الثقيلة، وليس للمهام الصغيرة.
في الديمو اضغط زر الحساب في الصفحة واطلب من الطلاب الكتابة في الحقل: ستتجمد الصفحة. ثم جرّب الـ worker: الصفحة تظل تعمل.
:::

```slide
type: section
title: "Practical Lab: Implementing Canvas Graphics and Offline Web Features"
subtitle: "ShopLite Sketch: draw, save, work offline"
```

## Practical Lab: Implementing Canvas Graphics and Offline Web Features

Students build **ShopLite Sketch**, a small drawing app for sketching product ideas. It uses **canvas** for drawing,
**localStorage** to keep the drawing between visits, and a **service worker** plus a **manifest** so it opens with no
internet and can be installed.

- Starter: `code/tasks/lab-offline-drawing/` (the HTML, CSS, manifest and icons are ready; five TODOs in `app.js` and `sw.js`)
- Solution: `code/solutions/lab-offline-drawing/`
- Run with Live Server or `python -m http.server 8000`, and open `http://localhost:8000`

### New in the lab: pointer events

Pointer events (`pointerdown`, `pointermove`, `pointerup`) work for **mouse, pen and touch** with the same code. Two extra
details make drawing work properly:

- `touch-action: none` on the canvas (already in the CSS) stops the page from scrolling while you draw with a finger.
- The canvas is 900 × 520 pixels but may be shown smaller. The provided `point()` function converts the pointer
  position on screen into canvas pixels.

### Saving a canvas

`canvas.toDataURL("image/png")` turns the drawing into a long text string (a **data URL**). That string can be saved in
`localStorage`, and loaded back into an `Image` and drawn with `drawImage`. The same string, used as a link's `href`
with a `download` attribute, downloads the picture.

```slide
type: lab
title: "Lab: ShopLite Sketch"
goal: A drawing app that remembers your drawing and works offline.
tasks:
  - "Serve `code/tasks/lab-offline-drawing` on **localhost**"
  - "**TODO 1:** draw with pointer events, colour and size"
  - "**TODO 2:** save with `toDataURL` to localStorage; restore on load"
  - "**TODO 3:** Clear and Download (stretch: Undo)"
  - "**TODO 4–5:** register `sw.js`; cache the files; cache first"
starter: code/tasks/lab-offline-drawing/
done:
  - "Reload: the drawing is still there"
  - "Network → Offline, reload: it still works"
  - "Download gives a PNG"
notes: |
  Most common problems: forgetting ctx.beginPath() (every line joins the last stroke), a missing file in the FILES list
  (cache.addAll fails completely if one file is missing), and old service workers (tick "Update on reload").
  Solution: code/solutions/lab-offline-drawing/.
```

::: lab Practical lab: ShopLite Sketch
**What to check while walking around:**
- The page runs on `http://localhost`, not `file://` (the service worker won't register otherwise).
- `pointerdown` calls `beginPath()` and `moveTo()`; `pointermove` only draws while `drawing` is true.
- `save()` is called on `pointerup`, inside `try/catch`.
- On load, the saved image is drawn **inside** `img.onload`.
- Every file in `FILES` exists. If one is missing, `cache.addAll()` fails and nothing is cached: check the Console.
- DevTools → Application shows the service worker *activated* and the files in Cache storage.

**Extension for fast students:** add Undo (snapshots in an array), an eraser (`globalCompositeOperation =
"destination-out"`), or move the drawing to IndexedDB so it isn't limited by localStorage's size.
:::

::: solution
```js title=app.js (drawing and saving)
canvas.addEventListener("pointerdown", (event) => {
  drawing = true;
  canvas.setPointerCapture(event.pointerId);
  const { x, y } = point(event);
  ctx.strokeStyle = document.getElementById("color").value;
  ctx.lineWidth = Number(document.getElementById("size").value);
  ctx.beginPath();
  ctx.moveTo(x, y);
});

canvas.addEventListener("pointermove", (event) => {
  if (!drawing) return;
  const { x, y } = point(event);
  ctx.lineTo(x, y);
  ctx.stroke();
});

const stop = () => { if (drawing) { drawing = false; save(); } };
canvas.addEventListener("pointerup", stop);
canvas.addEventListener("pointercancel", stop);

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, canvas.toDataURL("image/png"));
    status.textContent = "Saved";
  } catch {
    status.textContent = "Couldn't save (storage full or blocked)";
  }
}

const saved = localStorage.getItem(STORAGE_KEY);
if (saved) {
  const img = new Image();
  img.onload = () => ctx.drawImage(img, 0, 0);
  img.src = saved;
}

if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js");
```

```js title=sw.js
const CACHE = "sketch-v1";
const FILES = ["./", "index.html", "app.css", "app.js", "manifest.webmanifest",
  "icons/icon.svg", "icons/icon-192.png", "icons/icon-512.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES)));
});

self.addEventListener("fetch", (event) => {
  event.respondWith(caches.match(event.request).then((cached) => cached || fetch(event.request)));
});
```
:::

::: ar
في اللاب يبني الطلاب تطبيق رسم اسمه ShopLite Sketch: الرسم على canvas، وحفظ الرسمة في localStorage، وservice worker وmanifest ليعمل بدون إنترنت ويمكن تثبيته.
نستخدم pointer events لأنها تعمل مع الماوس والقلم واللمس بنفس الكود. ونحوّل الرسمة إلى نص بـ `toDataURL` لنحفظها ونعيد رسمها لاحقًا.
أثناء المرور تأكد من: التشغيل على localhost، واستدعاء `beginPath()` عند بداية كل خط، والحفظ عند رفع الإصبع أو الماوس، ورسم الصورة المحفوظة داخل `onload`، وأن كل الملفات في قائمة الكاش موجودة فعلًا لأن ملفًا واحدًا ناقصًا يفشل الكاش كله.
للطلاب السريعين: زر تراجع، أو ممحاة، أو نقل الحفظ إلى IndexedDB.
:::

::: mistakes
- Opening the page from `file://`: geolocation, service workers and workers fail.
- Styling the canvas size with CSS instead of the `width`/`height` attributes: a blurry drawing.
- Forgetting `beginPath()`: new shapes join the previous path.
- Asking for the location as soon as the page loads.
- Saving objects in `localStorage` without `JSON.stringify`, or storing secrets there.
- No `preventDefault()` in `dragover`; no keyboard alternative to drag and drop.
- Trying to use `document` inside a web worker or service worker.
- A missing file in the service worker's cache list; never changing the cache version.
:::

```slide
type: quiz
question: "Your drop zone never receives the `drop` event. What is the most likely cause?"
options:
  - "The item has no `id`"
  - "`dragover` doesn't call `event.preventDefault()`"
  - "`dataTransfer` only works with files"
  - "Drop zones must be `<div>` elements"
answer: 1
explain: "By default elements don't accept drops. Calling preventDefault() in dragover allows the drop."
```

```slide
type: quiz
question: "Which is the right place to keep a user's theme choice (light/dark) between visits?"
options:
  - "sessionStorage"
  - "A web worker"
  - "localStorage"
  - "The service worker's cache"
answer: 2
explain: "localStorage keeps small values until deleted and shares them between tabs. sessionStorage ends with the tab."
```

```slide
type: quiz
question: "An old project has `<html manifest=\"offline.appcache\">`. What should you do?"
options:
  - "Nothing: it still makes the site work offline"
  - "Rename the file to `.webmanifest`"
  - "Remove it and add a service worker"
  - "Move it to a web worker"
answer: 2
explain: "AppCache has been removed from browsers, so the attribute does nothing. Service workers replace it."
```

```slide
type: recap
items:
  - "Canvas: pixels painted with JS; animate with requestAnimationFrame, with a pause"
  - "SVG: shapes as markup, sharp at any size, accessible with title/role"
  - "Geolocation: ask on a click, handle a no; OpenStreetMap shows the map"
  - "Offline: service workers and Cache Storage replaced AppCache; a manifest makes a PWA"
  - "localStorage stays, sessionStorage ends with the tab; JSON, no secrets"
  - "Drag and drop needs a keyboard alternative; workers keep the page smooth"
notes: |
  Introduce the assignment, then the course project (ShopLite milestone 1) which is due at the end of this course.
```

## Assignment

Students build an **offline task board** for the ShopLite team. Full brief and grading:
`code/assignments/offline-task-board/README.md`.

1. Add tasks with an accessible, validated form.
2. Move tasks between To do / Doing / Done with drag and drop **and** Move buttons, announcing each move.
3. Save and restore the board with `localStorage` (robust to bad data).
4. Accessible SVG icons for the buttons.
5. A small canvas chart showing the number of tasks in each column, updated on every change.
6. Works offline (service worker + manifest); no validator errors.

::: discussion
1. A news site shows a location popup the moment it loads. Why do most users block it, and what would be better?
2. When would you choose SVG for a chart, and when canvas?
3. Which data on an e-commerce site could be stored in `localStorage`, and which must never be?
4. Why can't a web worker update the page directly? What problem does that rule prevent?
:::

::: quiz
1. Why should a canvas's size be set with attributes and not with CSS?
2. What does `viewBox` do in an SVG?
3. Name the three possible geolocation error codes.
4. What are the three main events in a service worker's life cycle, and what does each do?
5. What is the difference between `localStorage` and `sessionStorage`?
6. Why must every drag-and-drop interface have another way to do the same thing?
7. What can't a web worker access?
:::

::: answers
1. The attributes set the bitmap's real pixel size. CSS only stretches the bitmap, which makes the drawing blurry.
2. It defines the drawing's own coordinate system, so the drawing scales to any `width`/`height` and stays sharp.
3. 1 `PERMISSION_DENIED` (the user said no), 2 `POSITION_UNAVAILABLE`, 3 `TIMEOUT`.
4. `install` (cache the app's files), `activate` (delete old caches), `fetch` (answer each request from the cache or the network).
5. `localStorage` stays until deleted and is shared by all tabs of the site; `sessionStorage` is per tab and is deleted when the tab closes.
6. Keyboard users, screen-reader users and many people with motor difficulties can't drag, and touch support is weak.
7. The DOM: `document`, `window` and the page's elements. It communicates with the page only through messages.
:::
