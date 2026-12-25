---
track: React Track
course: Principles of UX/UI Design
courseShort: UX/UI
courseNo: "04"
session: 2
title: Information Architecture and Interaction Design
subtitle: Structure, wireframes and prototypes, interaction principles, usability testing and UI elements
glyph: "▦"
version: "1.0"
objectives:
  - "Organise content with information architecture: schemes, navigation, labels, sitemaps, user flows, card sorting"
  - Choose the right fidelity, and build wireframes and a clickable prototype
  - "Apply interaction design principles: affordances, feedback, constraints, Fitts's and Hick's laws, states"
  - Plan and run a usability test, rate problems by severity, score SUS, and iterate
  - Use layout, typography, colour and imagery to build clear, accessible interfaces, and explain WCAG 2.2
prerequisites:
  - "Session 1: personas, empathy maps and the ShopLite research (Layla and Omar)"
  - "ShopLite milestone 2 running locally, for the heuristic evaluation"
materials:
  - "`slides.pptx`: presentation deck"
  - "`code/examples/`: sitemap and user flow, card sort, wireframes, clickable prototype, interaction demos, UI elements, usability kit"
  - "`code/tasks/` and `code/solutions/`: card sort and navigation, heuristic evaluation, lab: track and return an order"
  - "`code/assignments/homework-two/`: wireframe, prototype and test the homework-one idea"
outline:
  - Information architecture fundamentals
  - Wireframing and prototyping
  - Interaction design principles
  - Usability testing and iteration
  - User interface design elements (layout, typography, color, imagery)
flow:
  - "IA: organisation, navigation, labels, sitemaps, flows"
  - "Task: card sort and navigation"
  - Fidelity, wireframes, prototypes, tools and handoff
  - "Interaction principles, laws and states"
  - "Usability testing, severity, SUS, iteration; task: heuristic evaluation"
  - "UI elements: layout, type, colour, imagery; WCAG 2.2"
  - "Practical lab, quiz and homework two"
titleNotes: |
  Recap Session 1 in one minute: Layla and Omar, and the top research themes (full price early, no forced account,
  trust, plain words, a person to ask). Today we design for them: structure first, then screens, then we test.
agendaNotes: |
  This session climbs Garrett's planes: structure (IA and interaction), skeleton (wireframes), surface (UI elements),
  with testing all the way through. The practical lab at the end uses everything.
---

# Information Architecture and Interaction Design

In Session 1 students learned who ShopLite's users are and what they need. This session turns that understanding into
a design: how the content is organised (**information architecture**), how screens are sketched and tested
(**wireframes and prototypes**), how the interface responds (**interaction design**), how to check it works
(**usability testing**), and how it looks (**UI design elements**).

For React developers this session is very practical: sitemaps become routes, wireframes become components, interaction
states become props and conditional rendering, and design decisions become design tokens.

::: tip
Keep the two personas visible (print `persona-omar.html` and the Layla solution from Session 1). Every design decision
in this session should answer "how does this help Layla or Omar?"
:::

::: ar
في السيشن الأولى عرفنا مستخدمي ShopLite واحتياجاتهم، والآن نحول هذا الفهم إلى تصميم: تنظيم المحتوى (IA)، ثم الـ wireframes والـ prototypes، ثم الـ interaction design، ثم اختبار الاستخدام، ثم عناصر الـ UI.
اشرح لمطوري React أن الـ sitemap تتحول إلى routes، والـ wireframes إلى components، والـ states إلى props.
اترك الـ personas (ليلى وعمر) أمام الطلاب طوال السيشن، وكل قرار تصميم يجب أن يجيب: كيف يساعد هذا ليلى أو عمر؟
:::

```slide
type: section
title: Information Architecture
subtitle: Helping people find things and understand where they are
```

## Information architecture fundamentals

**Information architecture (IA)** is the structural design of information: how content is organised, labelled and
connected so people can find it and understand where they are. Louis Rosenfeld and Peter Morville describe four
systems:

| System | Question | ShopLite |
|---|---|---|
| **Organisation** | How is content grouped? | Products by category; help by topic |
| **Labelling** | What is each group called? | "Track an order", not "Order management" |
| **Navigation** | How do people move around? | Header menu, breadcrumbs, filters, footer |
| **Search** | How do people look for something specific? | Search box with suggestions and a useful "no results" page |

Good IA is invisible: people find things without thinking. Bad IA shows up as "I can't find…", "where am I?" and
support calls, and no amount of visual design fixes it.

```slide
type: cards
title: The four systems of IA
cards:
  - title: Organisation
    text: "How content is grouped."
    icon: "▦"
    color: teal
  - title: Labelling
    text: "What groups are called, in users' words."
    icon: "Aa"
  - title: Navigation
    text: "How people move and know where they are."
    icon: "↹"
  - title: Search
    text: "How people find something specific."
    icon: "⌕"
    color: teal
notes: |
  Rosenfeld and Morville, "Information Architecture for the Web and Beyond" (the "polar bear book").
```

### Organisation schemes and structures

An **organisation scheme** is the rule for grouping:

- **Exact schemes**, where every item has one obvious place: *alphabetical* (a glossary, a list of brands),
  *chronological* (order history, a blog archive), *geographical* (store locations, delivery areas).
- **Ambiguous schemes**, which need judgement: by *topic* (product type), by *task* ("Set up a home office"), by
  *audience* ("For students", "For businesses"). These are harder to design but usually more useful.

An **organisation structure** is the shape:

- **Hierarchy (tree)**: categories and subcategories. The default for most sites. Balance breadth and depth: a few
  clear top-level groups beat ten vague ones; two or three levels beat six.
- **Sequential**: steps in order (checkout, onboarding).
- **Matrix / faceted**: the same items reached in several ways (filter products by type, price, brand, rating).
- **Database / hub-and-spoke**: content assembled from data (product pages generated from `products.json`, which is
  exactly what React will do later in the track).

```slide
type: bullets
title: Organisation schemes and structures
items:
  - "**Exact**: alphabetical, chronological, geographical"
  - "**Ambiguous**: by topic, task or audience"
  - "**Hierarchy**: a few clear groups, 2–3 levels"
  - "**Sequential**: checkout, onboarding"
  - "**Faceted**: filter by type, price, brand"
  - "**Database**: pages generated from data"
visual:
  code: |
    // one page per item
    [
      { "id": "mouse",
        "price": 350 },
      { "id": "lamp",
        "price": 650 }
    ]
  lang: js
  file: products.json
notes: |
  The database structure is what React does later: one ProductPage component, data from products.json.
```

### Navigation

| Type | Purpose | ShopLite |
|---|---|---|
| **Global** | The main sections, on every page | Products, Track an order, Help, Cart |
| **Local** | Within a section | Categories inside Products |
| **Contextual** | Related links inside content | "You may also like", "Fits with this keyboard" |
| **Breadcrumbs** | Where am I, and how do I go up? | Home › Products › Glide M2 |
| **Utility** | Tools, not content | Account, language switch (English / العربية) |
| **Faceted filters** | Narrow a big list | Category, price, in stock |
| **Footer** | Secondary pages, legal, contact | About, Delivery and returns, Contact |

On **mobile**, a bottom **tab bar** with 3–5 labelled items keeps the main sections visible. A hamburger menu hides
them; it saves space but makes the options less discoverable, so put only secondary items behind it.

**Wayfinding** questions every page should answer: *Where am I? Where can I go? Where have I been? How do I get back?*
Highlight the current page in the navigation (`aria-current="page"`, which students styled in the CSS course), and
use clear page titles.

```slide
type: diagram
title: Navigation on one page
steps:
  - caption: "**Global** navigation on every page, **utility** links beside it."
    nodes:
      - { id: g, label: "Global · Products · Track · Help · Cart", x: 0, y: 0, w: 8.0, h: 0.7, style: ink }
      - { id: u, label: "Utility · Account · العربية", x: 8.4, y: 0, w: 3.8, h: 0.7, style: mist }
    edges: []
  - caption: "**Breadcrumbs** and **local** navigation say where you are."
    nodes:
      - { id: g, label: "Global · Products · Track · Help · Cart", x: 0, y: 0, w: 8.0, h: 0.7, style: ink }
      - { id: u, label: "Utility · Account · العربية", x: 8.4, y: 0, w: 3.8, h: 0.7, style: mist }
      - { id: b, label: "Breadcrumb · Home › Products › Mice", x: 0, y: 0.9, w: 6.0, h: 0.5, style: mist }
      - { id: l, label: "Local · categories and filters", x: 0, y: 1.6, w: 3.4, h: 2.0, style: teal }
    edges: []
  - caption: "**Contextual** links inside content; **footer** for the rest."
    nodes:
      - { id: g, label: "Global · Products · Track · Help · Cart", x: 0, y: 0, w: 8.0, h: 0.7, style: ink }
      - { id: u, label: "Utility · Account · العربية", x: 8.4, y: 0, w: 3.8, h: 0.7, style: mist }
      - { id: b, label: "Breadcrumb · Home › Products › Mice", x: 0, y: 0.9, w: 6.0, h: 0.5, style: mist }
      - { id: l, label: "Local · categories and filters", x: 0, y: 1.6, w: 3.4, h: 2.0, style: teal }
      - { id: c, label: "Content · product cards · contextual “You may also like”", x: 3.8, y: 1.6, w: 8.4, h: 2.0, style: accent }
      - { id: f, label: "Footer · About · Delivery and returns · Contact", x: 0, y: 3.8, w: 12.2, h: 0.5, style: mist }
    edges: []
notes: |
  Open ShopLite milestone 2 and point at each type. Ask: which questions does each one answer? (Where am I, where can
  I go, how do I get back.)
```

```slide
type: statement
text: "Out of sight is out of mind."
sub: "Options hidden behind a menu, a hover or an unlabelled icon get used less."
notes: |
  Leads into the mobile tab bar and the deprecated box on hidden navigation.
```

### Labels

Labels are the words on links, buttons and headings. Use **the users' words**, not internal jargon: the interviews
said "track my order", "returns", "delivery fee"; nobody said "fulfilment status" or "logistics". Keep labels short,
specific and consistent (if the menu says "Cart", the button shouldn't say "Basket"). Icons need a text label: very
few icons (search, home, close) are universally understood.

### Sitemaps and user flows

- A **content inventory** lists every page and piece of content that exists. Start here when redesigning.
- A **sitemap** shows the structure: every page and where it sits. See `code/examples/01-sitemap/index.html`: ShopLite's
  sitemap with three pages proposed by the research (track an order, start a return, help).
- A **user flow** shows one persona's path through the site for one task, including decisions. See
  `code/examples/01-sitemap/user-flow.html`: Layla buying a mouse, and the two places the current site loses her.

![ShopLite's sitemap (code/examples/01-sitemap/index.html)](images/sitemap.png)

```slide
type: bullets
title: Sitemap and user flow
items:
  - "**Sitemap**: everything that exists, and where"
  - "**User flow**: one persona, one task, every decision"
  - "Proposed from research: **Track an order**, **Returns**, **Help**"
  - "Any product two clicks from home, or one with search"
  - "Sitemap → React Router routes, later in the track"
visual:
  image: images/sitemap.png
  alt: "ShopLite sitemap drawn as a tree, with proposed pages in dashed boxes"
notes: |
  Open code/examples/01-sitemap/index.html, then user-flow.html. In the flow, the two decision points ("Is the full
  price clear?" and "Account required?") are exactly the two biggest reasons for abandoned carts in the survey.
```

### Card sorting and tree testing

How do you know which grouping and labels match users' mental models? Ask them.

- **Card sorting**: participants group cards (topics or products) and name the groups. *Open* sorts (they create the
  groups) discover categories; *closed* sorts (you give the groups) check them; *hybrid* allows both. Use 15–20
  participants online for stable patterns, or 5–8 in person to hear the reasons.
- **Tree testing** (reverse card sorting): participants use a text-only version of the menu to find things ("Where would
  you find a webcam?"). It tests the structure without any visual design.
- **First-click testing**: where do people click first for a task? If the first click is right, they usually succeed.

`code/examples/02-card-sort/` has 30 cards for a bigger ShopLite catalogue and results from 12 participants: half
grouped by device type, a third by need ("Video calls", "Work setup"). The answer is often both: a device-type menu
plus need-based collections as cross-links.

```slide
type: compare
title: Card sorting vs tree testing
left:
  label: Generate
  color: teal
  title: Card sorting
  items:
    - "Users **group and name** cards"
    - "Open, closed or hybrid"
    - "Finds categories and labels"
    - "Before the structure exists"
right:
  label: Evaluate
  color: accent
  title: Tree testing
  items:
    - "Users **find items** in a text-only menu"
    - "Measures success and directness"
    - "Tests the structure, no visuals"
    - "After you propose a structure"
notes: |
  Tools: OptimalSort and Treejack (Optimal Workshop), Maze, UXtweak, or paper and a spreadsheet.
```

```slide
type: lab
label: Task
title: "Task: card sort, then a navigation"
goal: Sort cards with classmates, then design ShopLite's product menu.
tasks:
  - "Groups of 4: one facilitator, three participants"
  - "Sort cards 1–20, think aloud, name the groups"
  - "Compare: where do people agree?"
  - "Use the 12-participant results to propose 5–7 categories"
  - "Decide where the split cards go"
  - "Write two tree-test tasks"
starter: code/tasks/01-card-sort/
done:
  - "Every card has a home, labels in users' words"
  - "Two tree-test tasks"
notes: |
  Solution in code/solutions/01-card-sort/. Push for cross-links (collections) instead of forcing one scheme.
```

::: task Task: Card sort, then a navigation
In groups of four, run a short open card sort with cards 1–20 from `code/examples/02-card-sort/cards.html`. Then use
`results.html` (12 participants) to propose 5–7 product categories, decide where split cards go, and write two
tree-test tasks. Instructions: `code/tasks/01-card-sort/README.md`.
:::

::: solution
`code/solutions/01-card-sort/README.md`. One good answer: Keyboards and mice · Audio and video · Connect and charge ·
Desk and comfort · Bags · Gifts, with need-based collections ("Video calls", "Work from home setup", "For students")
as cross-links. Webcam and microphone stay together (11 of 12 participants grouped them); the ring light goes in Audio
and video, cross-linked from lighting. "Other" is never a category. Tree-test tasks such as "You look dark on video
calls. Where would you find something to help?"
:::

::: deprecated Hover-only menus, hamburgers on desktop and "mystery meat" icons → visible, labelled navigation
#### What it is
Navigation that hides the options: menus that open only on mouse hover, a hamburger icon on a wide desktop screen with
plenty of room, and icon-only buttons whose meaning you discover by hovering ("mystery meat navigation", Vincent
Flanders' term).

```html
<!-- Old pattern: icons with no text, the menu opens on hover only -->
<nav class="icons">
  <a href="/products"><img src="box.svg" alt=""></a>
  <a href="/track"><img src="truck.svg" alt=""></a>
</nav>
<style> .submenu { display: none; } nav li:hover .submenu { display: block; } </style>
```

#### Why it's deprecated
Out of sight is out of mind: hidden options are used less. Hover doesn't exist on touch screens, and hover-only menus
fail for keyboard and screen-reader users. Icons without text are guessed wrong, and `alt=""` on a link's only content
leaves it with no accessible name at all.

#### What replaced it
Visible text labels for the main sections; on mobile, a bottom tab bar or a few visible links plus a menu button for
the rest; disclosure menus that open on click or tap and work with the keyboard (`aria-expanded`), like the menu
students built in the CSS course.

```html
<nav aria-label="Main">
  <ul>
    <li><a href="/products" aria-current="page">Products</a></li>
    <li><a href="/track">Track an order</a></li>
    <li><button type="button" aria-expanded="false" aria-controls="help-menu">Help</button>
      <ul id="help-menu" hidden>…</ul></li>
  </ul>
</nav>
```

#### When students will still meet it
Older sites and themes, some apps that copy mobile patterns to desktop, and mega-menus that still open on hover. If
you keep a hover menu, it must also open on click and with the keyboard, and stay open long enough to reach.
:::

::: ar
الـ Information Architecture هو تنظيم المحتوى وتسميته وربطه حتى يجد الناس ما يبحثون عنه ويعرفوا أين هم، وأنظمته أربعة: التنظيم والتسمية والتنقل والبحث.
اشرح أنواع التنظيم (دقيقة مثل الأبجدي والزمني، وغامضة مثل الموضوع والمهمة والجمهور) وأشكاله (هرمي ومتسلسل ومتعدد الأوجه).
اشرح أنواع التنقل: global و local و contextual والـ breadcrumbs والـ footer، وأسئلة الـ wayfinding: أين أنا؟ إلى أين أذهب؟ كيف أرجع؟
التسميات بكلمات المستخدم نفسه وليس مصطلحات الشركة.
الـ card sorting يكتشف كيف يجمع المستخدمون الأشياء، والـ tree testing يختبر الهيكل بدون تصميم.
مربع الـ Deprecated: القوائم التي تفتح بالـ hover فقط والأيقونات بدون نص استُبدلت بتنقل ظاهر وله تسميات.
:::

```slide
type: compare
title: Hidden vs visible navigation
left:
  label: Deprecated
  color: danger
  title: Hidden
  items:
    - "Hover-only menus"
    - "Hamburger on a wide desktop"
    - "Icons with no text"
right:
  label: Modern
  color: teal
  title: Visible and labelled
  items:
    - "Text labels for main sections"
    - "Mobile tab bar with labels"
    - "Click/tap menus with **aria-expanded**"
notes: |
  Hover doesn't exist on touch screens and fails for keyboard users. The CSS course's disclosure menu is the modern
  pattern.
```

```slide
type: section
title: Wireframing and Prototyping
subtitle: Cheap, fast, testable versions of the design
```

## Wireframing and prototyping

### Fidelity

**Fidelity** is how close a design artefact looks and behaves to the final product. Start low and go up only when the
earlier questions are answered.

| Level | What it looks like | Answers | Time |
|---|---|---|---|
| **Sketch** | Pen on paper, boxes and scribbles | Many ideas fast; which direction? | Minutes |
| **Low-fidelity wireframe** | Grey boxes, real labels, no colour | What goes where, in what order of importance? | An hour |
| **Mid-fidelity** | Real content, spacing, components, still grey | Does the layout work with real text and data? | Hours |
| **High-fidelity mock-up** | Final colours, type, images | Does it look right and on brand? | Days |
| **Prototype** | Linked screens you can click (any fidelity) | Can people complete the task? | Hours to days |

Low fidelity has two big advantages: it's **cheap to throw away**, and people give **honest feedback** on something
that looks unfinished. Show a polished mock-up too early and people comment on colours ("I don't like the orange") and
hold back real criticism because it "looks finished".

```slide
type: diagram
title: From sketch to prototype
steps:
  - caption: "**Sketch** and **low-fi wireframe**: structure and priority, fast."
    nodes:
      - { id: s, label: "Sketch · minutes", x: 0, y: 1.0, w: 2.2, h: 1.2, style: mist }
      - { id: l, label: "Low-fi wireframe", x: 2.6, y: 1.0, w: 2.2, h: 1.2, style: mist }
    edges:
      - [s, l]
  - caption: "**Mid-fi** with real content, then **hi-fi** with the visual design."
    nodes:
      - { id: s, label: "Sketch · minutes", x: 0, y: 1.0, w: 2.2, h: 1.2, style: mist }
      - { id: l, label: "Low-fi wireframe", x: 2.6, y: 1.0, w: 2.2, h: 1.2, style: mist }
      - { id: m, label: "Mid-fi · real content", x: 5.2, y: 1.0, w: 2.2, h: 1.2, style: teal }
      - { id: h, label: "Hi-fi mock-up", x: 7.8, y: 1.0, w: 2.2, h: 1.2, style: accent }
    edges:
      - [s, l]
      - [l, m]
      - [m, h]
  - caption: "**Prototypes** can be made at any level. Test at every step."
    nodes:
      - { id: s, label: "Sketch · minutes", x: 0, y: 1.0, w: 2.2, h: 1.2, style: mist }
      - { id: l, label: "Low-fi wireframe", x: 2.6, y: 1.0, w: 2.2, h: 1.2, style: mist }
      - { id: m, label: "Mid-fi · real content", x: 5.2, y: 1.0, w: 2.2, h: 1.2, style: teal }
      - { id: h, label: "Hi-fi mock-up", x: 7.8, y: 1.0, w: 2.2, h: 1.2, style: accent }
      - { id: p, label: "Prototype · click through", x: 10.4, y: 1.0, w: 2.2, h: 1.2, style: ink }
      - { id: t, label: "Test with users", x: 3.9, y: 3.0, w: 4.8, h: 0.7, style: mist }
    edges:
      - [s, l]
      - [l, m]
      - [m, h]
      - [h, p]
      - [p, t]
      - [t, l, "iterate"]
notes: |
  A paper prototype is a prototype. So is a set of linked HTML pages. Fidelity and interactivity are separate choices.
```

### Wireframes

A **wireframe** is the skeleton of a screen: the content blocks, their order, and their relative importance. Rules:

- **Grey boxes, no colour, no real images.** The cross-in-a-box means "image here".
- **Real labels and real content where possible.** *Lorem ipsum* hides problems: a product name that wraps to three lines,
  an Arabic translation that's 30% longer, an error message nobody wrote.
- **Mobile first**: the small screen forces you to decide what really matters, in order.
- **Annotate** decisions, and link each one to research ("Delivery fee on the product page: top theme in interviews,
  9 of 25 cart abandonments").
- Draw **all the states** that matter: empty cart, loading, error, out of stock, long names.

`code/examples/03-wireframes/` has a sketch sheet with six phone frames, an annotated product-page wireframe and a
one-page checkout, built in HTML with a small wireframe stylesheet (`wire.css`). Resize the window: wireframes in HTML
are responsive for free, and their structure turns into real components later.

```slide
type: bullets
title: An annotated wireframe
items:
  - "Grey boxes, real labels, **no colour**"
  - "**Real content**, not lorem ipsum"
  - "Mobile first: decide what matters"
  - "**Annotations** link to the research"
  - "Draw the **states**: empty, loading, error"
visual:
  image: images/wireframe-product.png
  alt: "Low-fidelity wireframe of the ShopLite product page with numbered annotations"
notes: |
  Open code/examples/03-wireframes/product.html and resize the window. Read annotation 3: the delivery fee and date on
  the product page, from the top research theme.
```

### Prototypes

A **prototype** lets people experience the design before it's built. Types:

- **Paper prototype**: sketches on paper; the facilitator swaps sheets as the participant "taps". Surprisingly effective
  for the first round.
- **Clickable prototype**: linked screens in Figma, Penpot or plain HTML. `code/examples/04-prototype/` is a seven-page
  low-fidelity prototype of Layla's purchase, ready for a usability test.
- **Coded prototype**: real HTML/CSS/JavaScript or React. Best for complex interactions, real data, accessibility
  testing with a screen reader, and performance. Front-end developers can prototype very fast.
- **Wizard of Oz**: the user thinks it's automatic, but a person is doing the work behind the scenes (useful for testing
  "smart" features before building them).

A prototype only needs the paths the test tasks use. Make it realistic enough that participants believe in the task,
and no more.

```slide
type: cards
title: Kinds of prototype
cards:
  - title: Paper
    text: "Sketches; you swap the sheets."
    icon: "✎"
  - title: Clickable
    text: "Linked screens in Figma, Penpot or HTML."
    icon: "⇥"
    color: teal
  - title: Coded
    text: "Real HTML or React: data, states, a11y."
    icon: "</>"
  - title: Wizard of Oz
    text: "A person fakes the 'smart' part."
    icon: "?"
notes: |
  Show code/examples/04-prototype/ on a phone-sized window. Point out that only the links needed for the task work.
```

```slide
type: demo
title: "Demo: test the prototype"
steps:
  - "Open `04-prototype/index.html` at about 390 px wide"
  - "Read the scenario: buy a mouse under 500 EGP, cash"
  - "A volunteer thinks aloud; you stay silent"
  - "Note where they hesitate"
  - "Ask the SUS questions at the end"
notes: |
  Use the observation sheet from Session 1 and sus.html from the usability kit. This rehearses the lab at the end.
```

### Tools

| Tool | Notes |
|---|---|
| **Paper and pen** | The fastest tool for the first ideas. Seriously. |
| **Figma** | The industry standard: collaborative design in the browser, components, variables (design tokens), auto layout, prototyping, and **Dev Mode** for developers. Free plan for students. |
| **Penpot** | Open-source and free, works in the browser or self-hosted, built on web standards (CSS Grid and Flex layout, native design tokens). A good choice for teams that want to own their tools. |
| **Balsamiq** | Deliberately sketchy wireframes; great for keeping the conversation on structure. |
| **FigJam / Miro** | Whiteboards for affinity maps, flows and workshops. |
| **HTML/CSS** | A developer's wireframing and prototyping tool, as in this session's examples. |

**AI tools.** Design tools now generate screens and even working code from a prompt (Figma Make, for example, builds
interactive prototypes and connects to real code). They are useful for exploring ideas quickly. They don't replace
research, and the output still needs checking against the personas, accessibility and real content: an AI can
produce a confident, polished design for the wrong problem.

### Handoff and design systems

**Handoff** is how a design becomes code. Modern teams don't "throw it over the wall"; developers join early and the
design file is the shared source:

- Developers **inspect** spacing, sizes, colours and assets in Figma's Dev Mode or Penpot's inspect tab, and copy
  CSS values.
- **Design tokens** (colours, spacing, type, radius) are defined once as variables and exported to code: the custom
  properties and Sass maps students wrote in the CSS course.
- **Components** in the design file (Button, Card, Field) match components in code (React components later in the
  track), with the same names and variants (primary/secondary, sizes, states).
- **Specs include behaviour**: every state, responsive rules, motion, error messages and accessibility notes.

```slide
type: cards
title: Public design systems to learn from
cards:
  - title: Material 3
    text: "Google: components, tokens, motion."
    icon: "M"
  - title: Apple HIG
    text: "Platform conventions for iOS and macOS."
    icon: "A"
  - title: Fluent
    text: "Microsoft: Windows and web."
    icon: "F"
  - title: GOV.UK
    text: "Plain forms and accessibility, tested."
    icon: "G"
    color: teal
notes: |
  Also IBM Carbon. GOV.UK's form patterns are the best free reference for accessible forms.
```

A **design system** collects all of this: principles, tokens, components, patterns and guidelines. Public examples:
Google's **Material Design 3**, Apple's **Human Interface Guidelines**, Microsoft's **Fluent**, IBM's **Carbon**, the UK
government's **GOV.UK Design System** (excellent for forms and accessibility).

```slide
type: bullets
title: Handoff today
items:
  - "Developers join **early**, not at the end"
  - "Inspect values in **Dev Mode** (Figma) or Penpot"
  - "**Tokens** in design = custom properties in code"
  - "Same **component names and variants** in both"
  - "Specs include **states, responsive rules, a11y**"
visual:
  code: |
    /* tokens exported from the design file */
    :root {
      --color-ink: #14162b;
      --color-accent: #c2410c;
      --space-2: 0.5rem;
      --radius-control: 8px;
    }
  lang: css
  file: tokens.css
notes: |
  Connect back to the CSS course: ShopLite's scss/abstracts/_tokens.scss is exactly this. In the React course,
  components will carry the same names as in the design file.
```

::: deprecated Adobe XD, Sketch + InVision + Zeplin handoff → Figma and Penpot with shared files and Dev Mode
#### What it is
For most of the 2010s, a typical workflow was: design in **Sketch** (Mac only) or **Adobe XD**, upload screens to
**InVision** for clickable prototypes and comments, and export to **Zeplin** so developers could read "redlines"
(measurements and colours). Files were emailed or synced as `design-final-v7-REAL.sketch`.

```text
Sketch file (designer's Mac) → export → InVision (prototype, comments) → export → Zeplin (specs) → developer
                         every change = export again, and versions drift apart
```

#### Why it's deprecated
Several tools meant several copies of the truth, constant re-exporting and out-of-date specs. Only designers could open
the source file. **Adobe XD** has been in maintenance mode since 2023 (bug and security fixes only, no new features),
and **InVision** shut down its design collaboration services at the end of 2024.

#### What replaced it
One shared, browser-based file that designers, developers and product managers open at the same time: **Figma** (with
Dev Mode, variables and components) or the open-source **Penpot**. Prototypes, comments, inspection and tokens live
in the same place, and many teams sync tokens straight into code.

```text
Figma / Penpot file (everyone, in the browser)
  ├─ prototype and comments
  ├─ Dev Mode / Inspect: CSS values, assets
  └─ variables / tokens → tokens.css in the repository
```

#### When students will still meet it
Sketch is still maintained and used by some Mac-based teams. Older projects may have XD or Sketch files, and agencies
may share Zeplin links for legacy work. The skills (artboards, symbols/components, redlines) transfer directly.
:::

::: ar
الـ Fidelity هي مدى قرب التصميم من الشكل النهائي: sketch ثم low-fi wireframe ثم mid-fi ثم hi-fi mockup، والـ prototype ممكن يكون بأي مستوى.
ابدأ بمستوى منخفض لأنه رخيص في التغيير والناس يعطون رأياً صادقاً في شيء يبدو غير مكتمل.
قواعد الـ wireframe: مربعات رمادية بدون ألوان، ومحتوى حقيقي وليس lorem ipsum، والموبايل أولاً، وملاحظات تربط كل قرار بالبحث، ورسم كل الحالات.
اشرح أنواع الـ prototype: ورقي و clickable و coded و Wizard of Oz، والأدوات: Figma و Penpot و Balsamiq وأيضاً HTML.
أدوات الذكاء الاصطناعي مفيدة لاستكشاف الأفكار لكنها لا تستبدل البحث.
الـ handoff الحديث: المطور يشارك مبكراً، والـ tokens في التصميم هي نفسها الـ custom properties في الكود.
مربع الـ Deprecated: سلسلة Sketch و InVision و Zeplin و Adobe XD استُبدلت بملف واحد مشترك في Figma أو Penpot.
:::

```slide
type: compare
title: Design tools then and now
left:
  label: Deprecated
  color: danger
  title: Export chains
  items:
    - "Sketch / XD → InVision → Zeplin"
    - "Re-export on every change"
    - "XD in maintenance mode; InVision closed"
right:
  label: Modern
  color: teal
  title: One shared file
  items:
    - "**Figma** or **Penpot** in the browser"
    - "Prototype, comments, inspect in one place"
    - "**Variables / tokens** synced to code"
notes: |
  Sketch is still maintained and used by some Mac teams; the concepts transfer. Penpot is open source and free.
```

```slide
type: section
title: Interaction Design Principles
subtitle: How the interface responds, and why it feels right or wrong
```

## Interaction design principles

**Interaction design (IxD)** is about the conversation between a person and a product: what you can do, how you know
you can do it, what happens when you do, and how you recover when things go wrong. Don Norman's *The Design of
Everyday Things* gives the core vocabulary.

### Norman's principles

| Principle | Meaning | ShopLite example |
|---|---|---|
| **Affordance** | What an object lets you do | A button can be pressed; a field can be typed in |
| **Signifier** | The visible clue that shows the affordance | The button looks raised and says "Add to cart"; a link is underlined |
| **Feedback** | Immediate, clear response to an action | "✓ Added to cart. Cart: 1 item, 350 EGP" |
| **Mapping** | The relationship between controls and their effect | The quantity "+" is on the right, "−" on the left; a slider moves the price filter in the same direction |
| **Constraints** | Limits that prevent errors | Quantity can't go below 1; a date picker can't choose a past delivery day |
| **Conceptual model / consistency** | A clear mental picture of how the system works | Every product page works the same way; the cart always shows the total |

Most "the user did something stupid" stories are really missing signifiers, feedback or constraints.

```slide
type: cards
title: Norman's interaction principles
cards:
  - title: Affordance
    text: "What you can do with it."
    icon: "A"
  - title: Signifier
    text: "The clue that shows it."
    icon: "S"
    color: teal
  - title: Feedback
    text: "A clear response, right away."
    icon: "F"
  - title: Mapping
    text: "Controls match their effect."
    icon: "M"
  - title: Constraints
    text: "Limits that prevent errors."
    icon: "C"
    color: danger
notes: |
  From "The Design of Everyday Things". Ask for a door they always push when it should be pulled: an affordance with
  the wrong signifier.
```

### Laws of UX that developers should know

- **Fitts's law**: the time to reach a target depends on its **distance** and **size**. Make important buttons big
  and close (full-width "Place order" in thumb reach on mobile); put destructive actions away from primary ones.
  WCAG 2.2 asks for targets of at least 24 × 24 CSS px; 44 × 44 is the comfortable size for touch.
- **Hick's law**: decision time grows with the number and complexity of choices. Fewer, well-grouped options help;
  for long lists, help people narrow down (search, filters, recommendations).
- **Jakob's law** (Session 1): users expect your site to work like the others they use.
- **Miller's "7 ± 2"**: about short-term memory, often misused for menus. Don't cap menus at seven; instead, don't make
  people *remember* things between screens (show the order summary during checkout).
- **Tesler's law** (conservation of complexity): some complexity can't be removed, only moved. Move it from the user to
  the system: the code should normalise "010 1234 5678" so the user doesn't have to.
- **Response-time limits** (Nielsen): about **0.1 s** feels instant; about **1 s** keeps the user's flow (show that
  something is happening); about **10 s** is the limit of attention (show progress, let people do something else).

```slide
type: bullets
title: Laws of UX for developers
items:
  - "**Fitts**: big and close is fast; 24px minimum, 44px for touch"
  - "**Hick**: fewer, grouped choices decide faster"
  - "**Jakob**: work like the sites people know"
  - "**Tesler**: move complexity from the user to the code"
  - "**0.1 s / 1 s / 10 s**: instant, flow, attention limit"
visual:
  callout: "44px"
  caption: "comfortable touch target · WCAG 2.2 minimum is 24 × 24 CSS px"
notes: |
  Open code/examples/05-interaction/: demo 5 (two phones) for Fitts, demo 6 for response times.
```

### States, feedback and microinteractions

Every interactive element has **states**, and a design isn't finished until all of them are drawn and built:

- **Buttons and links**: default, hover, focus, pressed, disabled, loading.
- **Screens and lists**: empty ("Your cart is empty. Popular products: …"), loading (skeleton or spinner),
  partial, error ("We couldn't load your orders. Try again."), success, offline.
- **Fields**: empty, focused, filled, invalid (with a message), disabled, read-only.

```slide
type: cards
title: Design every state
cards:
  - title: Loading
    text: "Skeleton or spinner; say what's happening."
    icon: "◌"
  - title: Empty
    text: "Explain, and offer a next step."
    icon: "∅"
  - title: Error
    text: "What went wrong, and a retry."
    icon: "!"
    color: danger
  - title: Success
    text: "Confirm what happened."
    icon: "✓"
    color: teal
  - title: Offline
    text: "Keep what works; queue the rest."
    icon: "⌁"
notes: |
  In React these become conditional rendering: if (loading) … if (error) … if (items.length === 0) … Designers often
  forget them, so developers must ask.
```

A **microinteraction** (Dan Saffer) is a small, single-purpose moment: liking, adding to cart, toggling dark mode.
It has a **trigger** (the tap), **rules** (what happens), **feedback** (the visible and announced response), and
**loops and modes** (what happens on the second tap, or after a time). Motion can explain changes (an item flying to
the cart), but it must be short (around 200–300 ms), purposeful, and turned off for people who set "reduce motion".

```slide
type: code
title: Feedback that everyone gets
lang: html
file: product.html
steps:
  - caption: "A button, and an empty **status** region."
    code: |
      <button type="button" id="add">Add to cart</button>
      <p role="status" id="status"></p>
  - caption: "While working: a **loading state**; `aria-disabled` keeps focus on the button."
    highlight: "1-3"
    code: |
      <button type="button" id="add" aria-disabled="true">
        <span class="spinner" aria-hidden="true"></span> Adding…
      </button>
      <p role="status" id="status"></p>
  - caption: "Done: the message appears **and** a screen reader announces it."
    highlight: "2"
    code: |
      <button type="button" id="add">Add to cart</button>
      <p role="status" id="status">✓ Added: Glide M2 wireless mouse. Cart: 1 item, 350 EGP.</p>
notes: |
  Live version: code/examples/05-interaction/ demo 2. role="status" is a polite live region: screen readers read the
  new text without moving focus.
```

### Error prevention and recovery

Errors are a design problem. In order of preference:

1. **Prevent** them: constraints, good defaults, accept many formats (spaces in phone numbers), autocomplete,
   confirm the amount on the button ("Place order · 410 EGP").
2. **Make them easy to undo**: an "Undo" message after removing a cart item is faster and kinder than "Are you sure?",
   which people click through without reading. Keep confirmations for actions that really can't be undone (deleting an
   account), and make them specific ("Delete account and 12 orders?").
3. **Explain them well**: say what went wrong and how to fix it, in plain words, next to the field, not only in red.
   Validate when the user **leaves** the field (not on every keystroke while they're still typing), and clear the error
   as soon as it's fixed. Don't use placeholder text as a label: it disappears when you type.

```slide
type: compare
title: Undo vs "Are you sure?"
left:
  label: Weaker
  color: danger
  title: Confirmation dialog
  items:
    - "Interrupts every time"
    - "People click \"OK\" without reading"
    - "Doesn't help after the fact"
right:
  label: Better
  color: teal
  title: Undo
  items:
    - "Action happens at once"
    - "\"Removed Glide M2 · **Undo**\""
    - "Confirm only what can't be undone"
notes: |
  Demo 3 in code/examples/05-interaction/: remove an item, then undo. Focus moves to the Undo button, so keyboard
  users can reach it immediately.
```

### Forms

Forms are where most money is made and lost. The ShopLite checkout examples in Session 1 showed the rules: visible
labels above fields, only the fields you need, sensible `type`, `inputmode` and `autocomplete` attributes, mark the
optional fields (or the required ones, consistently), one column, a clear primary button that says what happens
("Continue to payment"), and helpful errors. Baymard's checkout research finds that the average checkout asks for far
more fields than it needs, and every extra field costs completions.

```slide
type: bullets
title: Forms that people finish
items:
  - "**Visible labels** above fields; never placeholder-only"
  - "Only the fields you need; mark optional ones"
  - "Right **type, inputmode, autocomplete**"
  - "One column; one clear primary button"
  - "Errors next to the field, after leaving it"
visual:
  code: |
    <label for="phone">Mobile number</label>
    <p id="phone-hint">e.g. 010 1234 5678</p>
    <input id="phone" type="tel"
      inputmode="tel" autocomplete="tel"
      aria-describedby="phone-hint">
  lang: html
  file: checkout.html
notes: |
  Callback to Session 1's pretty-but-painful checkout. Baymard: most checkouts ask for more fields than they need.
```

::: ar
الـ Interaction design هو الحوار بين المستخدم والمنتج: ماذا يستطيع أن يفعل، وكيف يعرف، وماذا يحدث بعد الفعل، وكيف يصحح الخطأ.
اشرح مبادئ Don Norman: affordance و signifier و feedback و mapping و constraints والـ conceptual model.
قوانين مهمة للمطورين: Fitts (الهدف الكبير والقريب أسرع، 44 بكسل للمس)، و Hick (اختيارات أقل)، و Tesler (انقل التعقيد من المستخدم للكود)، وأزمنة الاستجابة 0.1 و 1 و 10 ثوانٍ.
كل عنصر له حالات: default و hover و focus و loading و empty و error، والتصميم لا يكتمل بدونها.
الـ undo أفضل من رسالة "هل أنت متأكد؟"، ورسالة الخطأ تقول ما المشكلة وكيف تُصلح، ولا تستخدم الـ placeholder بدلاً من الـ label.
اعرض المثال 05 بأمثلته الستة، مرة بالماوس ومرة بالكيبورد فقط.
:::

```slide
type: section
title: Usability Testing and Iteration
subtitle: Measure, find problems, fix them, test again
```

## Usability testing and iteration

Session 1 introduced usability testing as a research method. Here we use it the way product teams do: as a regular
loop of **test → find problems → rate them → fix → test again**.

### Planning a test

A one-page **test plan** (template in `code/examples/07-usability-kit/test-plan-and-findings.html`) answers:

- **Goals**: what do we want to learn, and what will we decide? ("Can guests find the delivery fee before checkout?")
- **Participants**: who (matching a persona), how many (about five per group), how recruited.
- **Method**: moderated or unmoderated, remote or in person, device, recording.
- **Tasks**: 3–5 scenarios with a goal and a reason, and a definition of success for each.
- **Metrics**: what you'll measure (below).
- **Roles**: facilitator, note-taker, observers (invite developers: watching a real user struggle changes minds faster
  than any report).

```slide
type: bullets
title: A one-page test plan
items:
  - "**Goal**: what we learn, what we decide"
  - "**Participants**: who, how many, how recruited"
  - "**Method**: moderated or not, device, recording"
  - "**Tasks**: 3–5 scenarios, success defined"
  - "**Metrics** and **roles**; invite developers to watch"
visual:
  callout: "1 page"
  caption: "Template: code/examples/07-usability-kit/test-plan-and-findings.html"
notes: |
  Watching one real user struggle changes a developer's mind faster than any report.
```

### What to measure

| Metric | What it tells you |
|---|---|
| **Task success rate** | Did they complete it (alone / with help / failed)? The most important number. |
| **Time on task** | How efficient it is (compare versions, not absolute times with five people). |
| **Errors** | Wrong paths, slips, form errors. |
| **Single Ease Question (SEQ)** | After each task: "How easy or difficult was this?" on a 1–7 scale. |
| **System Usability Scale (SUS)** | After the session: 10 statements, a score from 0 to 100. |
| **Qualitative observations** | Quotes, hesitations, confusion: the *why* behind the numbers. |

**SUS** (John Brooke, 1986) is the most widely used usability questionnaire. Participants rate ten statements from 1 to
5. Scoring: for odd items subtract 1; for even items subtract the answer from 5; add the ten results and multiply by
2.5. The result is a score from 0 to 100 (it is **not** a percentage). Across many published studies the average is
about **68**; above about 80 is excellent. `code/examples/07-usability-kit/` has the printable questionnaire and a
calculator with sample data.

```slide
type: code
title: Scoring the System Usability Scale
lang: js
file: sus.js
steps:
  - caption: "Ten answers from 1 (strongly disagree) to 5 (strongly agree)."
    code: |
      const answers = [4, 2, 5, 1, 4, 2, 5, 2, 4, 1];
  - caption: "**Odd items** (positive): answer − 1. **Even items** (negative): 5 − answer."
    highlight: "3-4"
    code: |
      const answers = [4, 2, 5, 1, 4, 2, 5, 2, 4, 1];
      const points = answers.map((a, i) =>
        i % 2 === 0 ? a - 1   // odd items
                    : 5 - a); // even items
  - caption: "Add them up and multiply by **2.5**: a score from 0 to 100. Average is about 68."
    highlight: "5"
    code: |
      const answers = [4, 2, 5, 1, 4, 2, 5, 2, 4, 1];
      const points = answers.map((a, i) =>
        i % 2 === 0 ? a - 1
                    : 5 - a);
      const sus = points.reduce((s, p) => s + p, 0) * 2.5; // 85
notes: |
  The calculator in code/examples/07-usability-kit/sus-calculator.html does this for several participants. Remind the
  class that with five participants the mean is a rough signal.
```

### Severity and reporting

Not every problem is equally important. Jakob Nielsen's **severity scale** rates each one from 0 to 4, based on how
**often** it happens, how much it **hurts** when it does, and whether people can **work around** it:

| Severity | Meaning | ShopLite example |
|---|---|---|
| 0 | Not a usability problem | — |
| 1 | Cosmetic: fix if there's time | Inconsistent capitalisation in the footer |
| 2 | Minor: low priority | Removing an item needs "quantity 0" and "Update cart" |
| 3 | Major: important to fix | The phone field rejects spaces; people retype or give up |
| 4 | Catastrophe: fix before release | A governorate is missing, so some customers can't order at all |

```slide
type: cards
title: Rating severity (Nielsen)
cards:
  - title: "1 · Cosmetic"
    text: "Fix if there's time."
    icon: "1"
  - title: "2 · Minor"
    text: "Low priority."
    icon: "2"
  - title: "3 · Major"
    text: "Phone field rejects spaces."
    icon: "3"
    color: danger
  - title: "4 · Catastrophe"
    text: "A governorate missing: can't order."
    icon: "4"
    color: danger
notes: |
  Rate by frequency, impact and persistence (can people work around it?). 0 means not a usability problem.
```

A good **findings report** is short: one row per problem, sorted by severity, with how many participants hit it,
evidence (a quote or a video clip), and a recommendation. Also list what **worked well**, so the next version doesn't
break it. A two-minute highlight video of real users struggling persuades better than twenty pages.

### Heuristic evaluation

A **heuristic evaluation** is an expert review: 3–5 evaluators go through the interface on their own and check it
against **Jakob Nielsen's 10 usability heuristics**, then merge their findings. It's quick and cheap, and finds many
problems before users see them, but it doesn't replace testing with real users.

1. Visibility of system status
2. Match between the system and the real world
3. User control and freedom
4. Consistency and standards
5. Error prevention
6. Recognition rather than recall
7. Flexibility and efficiency of use
8. Aesthetic and minimalist design
9. Help users recognise, diagnose and recover from errors
10. Help and documentation

```slide
type: bullets
title: Nielsen's 10 usability heuristics
numbered: true
items:
  - "Visibility of system status"
  - "Match with the real world"
  - "User control and freedom"
  - "Consistency and standards"
  - "Error prevention"
  - "Recognition rather than recall"
  - "Flexibility and efficiency"
  - "Aesthetic and minimalist design"
  - "Help users recover from errors"
  - "Help and documentation"
visual:
  callout: "0–4"
  caption: "Rate each problem: cosmetic (1) to catastrophe (4)"
notes: |
  The checklist with examples is code/examples/07-usability-kit/heuristic-evaluation.html. The task applies it to the
  real ShopLite.
```

```slide
type: lab
label: Task
title: "Task: heuristic evaluation of ShopLite"
goal: Find and rate real usability problems in milestone 2.
tasks:
  - "Run ShopLite; half the time at phone size"
  - "Do Layla's task, then Omar's (deliver to Tanta)"
  - "Alone, 15 min: problem, heuristic, severity"
  - "Merge in groups, agree severities, sort"
  - "Recommend a fix for the top 5"
starter: code/tasks/02-heuristic-evaluation/
done:
  - "At least 8 problems rated 0–4"
  - "Also list what works well"
notes: |
  Solution: code/solutions/02-heuristic-evaluation/. The severity-4 problem is a nice surprise: Gharbia (Tanta) isn't in
  the governorate list, so Omar can't order.
```

::: task Task: Heuristic evaluation of ShopLite
Start ShopLite milestone 2 (`cd shoplite`, `npm start`). Do Layla's task (a wireless mouse under 500 EGP, to the last
step of checkout) and Omar's (a gift for a teenager who studies, delivered to Tanta). Alone, list problems with the
heuristic checklist and rate their severity; then merge in groups and recommend fixes for the top five. Instructions:
`code/tasks/02-heuristic-evaluation/README.md`.
:::

::: solution
`code/solutions/02-heuristic-evaluation/README.md` lists ten real problems: (4) only 9 governorates, no Gharbia, so Omar
can't order; (3) the mobile field rejects spaces and +20; (3) the delivery cost isn't shown before the cart and the
cart says "Free" with no rule; (3) "Add to cart" gives no confirmation and the cart is static; (3) search doesn't
filter; (2) no order summary on the checkout page; (2) email is required; (2) removing an item needs quantity 0 and
"Update cart"; (2) jargon in specs; (1) no phone or WhatsApp contact. What works well: visible labels and required
markers, the mobile hint, cash on delivery as the default, the total on the "Place order" button, the FAQ on the
product page, breadcrumbs, and a clear focus ring.
:::

### Iteration

**Iterative design** means many small cycles. Classic advice from Nielsen: three rounds of five users, fixing between
rounds, find more problems than one round of fifteen, because each fix reveals the next problem and lets you check the
fix works. Teams also use:

- **RITE** (Rapid Iterative Testing and Evaluation): fix obvious problems *between participants* on the same day.
- **A/B testing** after launch: show version A and B to random halves of real visitors and compare a metric (orders,
  completion). It tells you *which* is better, not *why*, and needs enough traffic for a reliable result.
- **Analytics and funnels**: where do people drop out of checkout? That tells you where to test next.
- **Accessibility testing** as part of every round: keyboard only, a screen reader (NVDA, VoiceOver, TalkBack), zoom to
  200%, and automated checks (Lighthouse, axe). Automated tools find only part of the problems; testing with disabled
  people finds the rest.

```slide
type: diagram
title: The iteration loop
steps:
  - caption: "**Test** with about five users, then **rate** problems by severity."
    nodes:
      - { id: t, label: "Test · 5 users", x: 0, y: 1.2, w: 2.6, h: 1.0, style: teal, shape: ellipse }
      - { id: r, label: "Rate severity", x: 3.4, y: 1.2, w: 2.6, h: 1.0, style: mist, shape: ellipse }
    edges:
      - [t, r]
  - caption: "**Fix** the worst problems, then **test again** to check the fix."
    nodes:
      - { id: t, label: "Test · 5 users", x: 0, y: 1.2, w: 2.6, h: 1.0, style: teal, shape: ellipse }
      - { id: r, label: "Rate severity", x: 3.4, y: 1.2, w: 2.6, h: 1.0, style: mist, shape: ellipse }
      - { id: f, label: "Fix top problems", x: 6.8, y: 1.2, w: 2.6, h: 1.0, style: accent, shape: ellipse }
      - { id: n, label: "Next round", x: 10.2, y: 1.2, w: 2.6, h: 1.0, style: ink, shape: ellipse }
      - { id: loop, label: "3 rounds of 5 beat 1 round of 15", x: 3.4, y: 3.0, w: 6.0, h: 0.7, style: mist }
    edges:
      - [t, r]
      - [r, f]
      - [f, n]
      - [n, loop]
      - [loop, t]
notes: |
  After launch the loop continues with analytics and A/B tests, which tell you where and which, while usability tests
  tell you why.
```

::: ar
اختبار الاستخدام في فرق المنتجات دورة متكررة: اختبار ثم إيجاد المشاكل ثم تقييمها ثم الإصلاح ثم الاختبار من جديد.
خطة الاختبار صفحة واحدة: الأهداف، والمشاركون، والطريقة، والمهام، والمقاييس، والأدوار، وادعُ المطورين لمشاهدة المستخدمين.
المقاييس: نسبة نجاح المهمة (الأهم)، والوقت، والأخطاء، وسؤال SEQ بعد كل مهمة، ومقياس SUS في النهاية.
طريقة حساب SUS: البنود الفردية ناقص 1، والزوجية 5 ناقص الإجابة، ثم المجموع × 2.5، والمتوسط حوالي 68، وهي ليست نسبة مئوية.
قيّم كل مشكلة من 0 إلى 4 حسب مقياس Nielsen، واكتب تقريراً قصيراً مرتباً حسب الخطورة مع الدليل والتوصية وما نجح.
الـ heuristic evaluation مراجعة خبراء بمبادئ Nielsen العشرة، وفي التمرين يقيّمون ShopLite الحقيقي (ومنه مشكلة خطيرة: محافظة الغربية غير موجودة).
ثلاث جولات من خمسة مستخدمين أفضل من جولة واحدة من خمسة عشر، ولا تنسَ اختبار الإتاحة في كل جولة.
:::

```slide
type: section
title: User Interface Design Elements
subtitle: Layout, typography, colour and imagery
```

## User interface design elements (layout, typography, color, imagery)

The **surface** plane: how the interface looks. Good UI design is not decoration; it makes the structure and the
interactions **clear**. Four building blocks: layout, typography, colour and imagery.

### Layout

- **Visual hierarchy**: make the most important thing the most noticeable, using size, weight, colour, contrast,
  position and space. Each screen should have one clear focal point and one primary action.
- **Grids**: a column grid (often 12 columns on desktop, 4 on mobile) keeps elements aligned. In code, this is CSS Grid.
- **Spacing system**: use a fixed scale, often multiples of 4 or 8 px (4, 8, 16, 24, 32, 48). Consistent spacing makes a
  design look calm and intentional, and maps directly to spacing tokens.
- **Gestalt principles**: **proximity** (things close together look related: more space *between* groups than *inside*
  them), **similarity** (things that look alike seem to work alike), **alignment**, **common region** (a card groups
  its contents), **figure–ground**.
- **Scanning patterns**: on text-heavy pages people often scan in an **F-pattern** (along the top, then down the left);
  headings and the first words of lines carry the meaning. In right-to-left layouts the pattern mirrors.
- **White space** is not wasted space: it groups, separates and gives the eye a rest.
- **Responsive and RTL**: design the layout for small screens first, and mirror it for Arabic (logical properties in CSS
  do most of this automatically).

`code/examples/06-ui-elements/before-after.html` shows one product card twice: the same content and colours, only
hierarchy, spacing, alignment and the number of actions change.

![The same product card before and after (code/examples/06-ui-elements/before-after.html)](images/before-after.png)

```slide
type: bullets
title: Visual hierarchy, before and after
items:
  - "**One focal point**: name → price → button"
  - "**One primary action**; the rest moves away"
  - "**8-point spacing**; more space between groups"
  - "Left-aligned, sentence case, no shouting"
  - "A **type scale**: 3 sizes, 2 weights"
visual:
  image: images/before-after.png
  alt: "The same product card before (cluttered, many colours and buttons) and after (clear hierarchy, one button)"
notes: |
  Open code/examples/06-ui-elements/before-after.html. Ask the class to describe the eye's path on each card.
```

```slide
type: cards
title: Gestalt principles in UI
cards:
  - title: Proximity
    text: "Close together = related."
    icon: "⋮"
    color: teal
  - title: Similarity
    text: "Looks alike = works alike."
    icon: "≡"
  - title: Common region
    text: "A card groups its contents."
    icon: "▢"
  - title: Alignment
    text: "Edges line up; the eye follows."
    icon: "⊢"
  - title: Figure–ground
    text: "What's in front stands out."
    icon: "◐"
notes: |
  Point at examples on ShopLite: the footer columns (proximity), all primary buttons (similarity), product cards
  (common region).
```

### Typography

- **Readable body text**: about 16 px minimum on the web, line height around 1.5 (1.6–1.7 often works better for
  Arabic), and a line length (measure) of about **45–75 characters**.
- **A type scale**: a few sizes related by a ratio (for example 1.25: 16, 20, 25, 31 px) instead of random sizes.
- **Few fonts**: one or two families, two or three weights. A system font stack (`system-ui, "Segoe UI", Roboto…`) is
  fast, familiar and supports Arabic well. If you choose a web font, check its Arabic glyphs.
- **Hierarchy with type**: headings differ clearly from body text; don't rely on colour alone.
- **Avoid**: long passages in capitals or italics, justified text (uneven gaps), thin light-grey text, centred long
  paragraphs.
- **Arabic and bilingual text**: Arabic letters often need a slightly larger size or line height to read comfortably at
  the same visual size; numbers and Latin product names stay left-to-right inside Arabic text (the `dir` attribute
  and Unicode bidi handle this).

```slide
type: bullets
title: Typography that reads well
items:
  - "Body **16 px+**, line height **~1.5** (more for Arabic)"
  - "Line length **45–75 characters**"
  - "A **type scale** (e.g. ×1.25), not random sizes"
  - "One or two families, two or three weights"
  - "No long caps, italics, justified or thin grey text"
visual:
  callout: "1.25"
  caption: "16 · 20 · 25 · 31 px"
notes: |
  Show the type section of the style tile. Check Arabic glyphs before choosing a web font.
```

### Colour

- **A limited palette with roles**: neutrals for most of the UI, one primary colour for actions, one accent, and
  **semantic** colours for success, warning and error. A common guide is **60-30-10**: 60% dominant (background), 30%
  secondary (text, surfaces), 10% accent.
- **Contrast** (WCAG 2.2 AA): **4.5:1** for normal text, **3:1** for large text (about 24 px, or 18.7 px bold) and for UI
  parts such as field borders, icons and focus rings. Check with the DevTools colour picker or the WebAIM contrast
  checker. The ShopLite style tile lists every pair it uses.
- **Never colour alone**: about 1 in 12 men (8%) and 1 in 200 women have a colour-vision deficiency. Errors need a
  message or an icon too; links in text need an underline; charts need labels.
- **Meaning depends on culture and context**: red is "error" in an interface but also festive in many cultures; green
  has strong religious and national associations in parts of the Arab world. Test with your users.
- **Dark mode**: not just inverted colours. Use dark grey instead of pure black, reduce saturation, keep contrast, and
  define colours as tokens so a theme only swaps values (as ShopLite does with `prefers-color-scheme`).

```slide
type: bullets
title: Colour with a job
items:
  - "**60-30-10**: neutrals, text and surfaces, one accent"
  - "**Semantic** colours: success, warning, error"
  - "Contrast: **4.5:1** text, **3:1** large text and UI parts"
  - "**Never colour alone**: ~1 in 12 men has a colour-vision deficiency"
  - "Dark mode = swapped **tokens**, not inverted colours"
visual:
  image: images/style-tile.png
  alt: "ShopLite style tile with colour swatches and contrast ratios, a type scale, components and imagery rules"
notes: |
  Open code/examples/06-ui-elements/style-tile.html. Each swatch shows its contrast ratio against white text.
```

### Imagery

- **Purpose first**: every image should inform (the real product, from several angles), explain (a diagram), or set the
  mood (a hero). Decorative clutter slows the page and distracts.
- **Consistency**: product photos with the same background, light, angle and aspect ratio make a catalogue look
  trustworthy. Hana in the research: "I want to see the real colour, not a render."
- **People and stock photos**: prefer real use (hands on a keyboard) to generic smiling models; represent your actual
  users.
- **Icons**: one consistent set and style; always with a text label unless the meaning is universal (search, close).
- **Illustrations** can explain empty states and errors in a friendly way, but must not replace the text.
- **Accessibility and performance**: meaningful `alt` text (empty `alt=""` for decorative images), responsive sizes
  with `srcset`, modern formats (WebP/AVIF), fixed `width` and `height` to avoid layout shift: all covered in the
  HTML and CSS courses.

```slide
type: bullets
title: Imagery with a purpose
items:
  - "Inform, explain or set the mood; no clutter"
  - "**Consistent** product photos: light, angle, ratio"
  - "Real use over generic stock models"
  - "Icons from one set, **with text labels**"
  - "alt text, srcset, WebP/AVIF, width and height"
visual:
  callout: "real colour"
  caption: "Hana: \"I want to see the real colour, not a render.\""
notes: |
  The technical side (alt, srcset, formats) was covered in the HTML and CSS courses; here the focus is purpose and
  consistency.
```

A **style tile** puts these decisions on one page (colour, type, components, imagery) so the team agrees on the visual
language before designing twenty screens. In code, the same decisions become **design tokens**.

::: deprecated WCAG 2.0 / 2.1 → WCAG 2.2
#### What it is
The Web Content Accessibility Guidelines are the standard for accessible web content. **WCAG 2.0** (2008) and **WCAG
2.1** (2018, which added mobile, low-vision and cognitive criteria) were the versions most laws and company policies
pointed to for years.

```text
WCAG 2.1 AA checklist: … 1.4.3 Contrast · 2.4.7 Focus Visible · 2.5.5 Target Size (AAA only) · 4.1.1 Parsing …
```

#### Why it's deprecated
WCAG 2.1 left real gaps: focus indicators hidden behind sticky headers and cookie banners, interactions that need
dragging, tiny touch targets (only covered at AAA), logins that need you to memorise or transcribe codes, forms that
ask for the same information twice, and help links that move around from page to page. **4.1.1 Parsing** had also
become obsolete, because modern browsers handle invalid markup consistently.

#### What replaced it
**WCAG 2.2** (W3C Recommendation, October 2023; also published as the international standard ISO/IEC 40500:2025). It
keeps everything in 2.1 except 4.1.1 Parsing and adds nine success criteria, six of them at levels A and AA:

| New in 2.2 | Level | What it means for ShopLite |
|---|---|---|
| 2.4.11 Focus Not Obscured (Minimum) | AA | The sticky header must not cover the focused field |
| 2.5.7 Dragging Movements | AA | A price slider also needs a simple alternative (inputs or buttons) |
| 2.5.8 Target Size (Minimum) | AA | Targets at least 24 × 24 CSS px, or enough space around them |
| 3.2.6 Consistent Help | A | The Help/WhatsApp link stays in the same place on every page |
| 3.3.7 Redundant Entry | A | Don't make people type their address twice ("same as delivery" option) |
| 3.3.8 Accessible Authentication (Minimum) | AA | Allow paste and password managers; no puzzles to sign in |

The other three (2.4.12 Focus Not Obscured (Enhanced), 2.4.13 Focus Appearance, 3.3.9 Accessible Authentication
(Enhanced)) are AAA. **WCAG 3** is in development as a Working Draft with a different structure; it does not replace
WCAG 2.2, which remains the standard to follow.

#### When students will still meet it
Many laws, contracts and audit tools still reference WCAG 2.1 AA (for example, the current EU standard EN 301 549 used
for the European Accessibility Act, which is being updated to 2.2). Meeting 2.2 AA also meets 2.1 AA, so design to 2.2.
:::

```slide
type: compare
title: WCAG 2.1 → WCAG 2.2
left:
  label: Older
  color: danger
  title: WCAG 2.0 / 2.1
  items:
    - "Focus could hide under sticky headers"
    - "Target size only at AAA"
    - "Logins with puzzles and no paste"
right:
  label: Current
  color: teal
  title: WCAG 2.2 (2023)
  items:
    - "**Focus not obscured** (AA)"
    - "**Targets ≥ 24 × 24 px** (AA)"
    - "**Accessible authentication**, redundant entry, consistent help"
notes: |
  WCAG 2.2 removed 4.1.1 Parsing and added nine criteria (six at A/AA). WCAG 3 is a Working Draft and doesn't replace
  2.2. Meeting 2.2 AA also meets 2.1 AA.
```

::: ar
عناصر الـ UI الأربعة: التخطيط والخطوط والألوان والصور، والهدف هو الوضوح وليس الزينة.
التخطيط: تسلسل بصري بنقطة تركيز واحدة وزر رئيسي واحد، و grid، ومسافات من مضاعفات 8، ومبادئ Gestalt مثل التقارب والتشابه.
الخطوط: 16 بكسل على الأقل، وارتفاع سطر 1.5 (وأكبر قليلاً للعربي)، وطول سطر 45 إلى 75 حرفاً، وخط أو خطان فقط.
الألوان: قاعدة 60-30-10، وتباين 4.5:1 للنص و 3:1 للنص الكبير وعناصر الواجهة، ولا تعتمد على اللون وحده، والـ dark mode بتبديل الـ tokens.
الصور: لها هدف، ومتسقة في الإضاءة والزاوية، وأيقونات بنص، و alt مناسب.
مربع الـ Deprecated: WCAG 2.1 استُبدل بـ WCAG 2.2 (أكتوبر 2023) بمعايير جديدة مثل Focus Not Obscured وحجم الهدف 24 بكسل والدخول بدون ألغاز، و WCAG 3 ما زال مسودة.
:::

```slide
type: section
title: Practical Lab
subtitle: Track and return an order
```

## Practical lab: track and return an order

The research showed two worries after buying: "Where is my order?" (Omar called the courier three times) and "If it's
broken, who pays to send it back?" (P4). In groups of three, students design ShopLite's flow for both, using everything
from the course: flow, sketches, wireframes, a clickable prototype, a usability test with another group, and one round
of iteration. The brief and checklist are in `code/tasks/lab-track-and-return/README.md`; `template.html` and
`wire.css` give them a blank prototype page.

```slide
type: lab
title: "Practical lab: track and return an order"
goal: Design, prototype and test order tracking and returns for a guest who paid cash.
tasks:
  - "User flow on paper: entry points, steps, decisions"
  - "Crazy 8s for the order status page"
  - "5–7 linked pages with wire.css, annotated"
  - "Swap groups: 2 tasks × 2 participants, SEQ and SUS"
  - "Fix the top two problems; show before and after"
starter: code/tasks/lab-track-and-return/
done:
  - "No account needed; a delivery day; courier contact"
  - "Who pays for a return; refund for a cash order"
  - "Error states: order not found, window closed"
notes: |
  Solution prototype: code/solutions/lab-track-and-return/ (start at index.html, the SMS). Walk around during the
  testing step and make sure facilitators stay silent.
```

::: lab Practical lab: track and return an order
**What to check while walking around:**
- The flow works **without an account** (order number + phone number) and starts from the SMS link as well as the header.
- The status page leads with a **day**, not a range, and shows the courier's contact.
- The return flow answers **who pays** before the customer asks, and explains how a **cash** order is refunded.
- Every page has one primary action, a way back, and help; error states exist (order not found, return window closed).
- Wireframes stay low fidelity: no colours, no time spent on polish.
- During testing, facilitators read scenarios without button words and don't help.

**Extension for fast students:** add an Arabic (RTL) version of the status page, and check the layout mirrors correctly.
:::

::: solution
`code/solutions/lab-track-and-return/`: SMS → find order (order number + phone) → status ("Arrives Thursday 3 December",
steps, courier call/WhatsApp) → return reason → pickup and refund ("Free for you: it's faulty, so we pay the courier";
refund to a mobile wallet or bank for a cash order, or an exchange) → return booked; plus an "order not found" state and
a help page with WhatsApp and phone. The README lists which research finding each decision comes from.
:::

::: ar
في الـ lab يصمم الطلاب في مجموعات من ثلاثة رحلة تتبع الطلب وإرجاعه لعميل اشترى كضيف ودفع كاش.
الخطوات: user flow على الورق، ثم Crazy 8s لصفحة حالة الطلب، ثم من 5 إلى 7 صفحات مربوطة بـ wire.css، ثم اختبار مع مجموعة أخرى (SEQ و SUS)، ثم إصلاح أهم مشكلتين.
راقب أن الرحلة تعمل بدون حساب، وأن صفحة الحالة تبدأ بيوم محدد، وأن الإرجاع يوضح من يدفع وكيف يُرد المبلغ لطلب مدفوع كاش، وأن حالات الخطأ موجودة.
تأكد أن من يدير الاختبار لا يساعد المشارك ولا يستخدم كلمات الأزرار في السيناريو.
:::

```slide
type: section
title: Homework Two
subtitle: From research to a tested prototype
```

## Homework Two

Students continue with their homework-one topic (`code/assignments/homework-two/README.md`): a sitemap and user flow,
at least eight sketches, 4–6 annotated wireframes (mobile first), a clickable prototype, a usability test with three
participants (task success, SEQ, SUS), one round of iteration with before/after screens, and a style tile. Rubric:
25 points.

```slide
type: lab
label: Homework
title: "Homework two: design and test it"
goal: Turn your homework-one persona and insights into a tested prototype.
tasks:
  - "Sitemap and one user flow"
  - "8+ sketches; choose one and say why"
  - "4–6 annotated wireframes, mobile first"
  - "Clickable prototype"
  - "Test with 3 people: success, SEQ, SUS"
  - "Fix the top 2 problems; style tile"
starter: code/assignments/homework-two/
done:
  - "Findings sorted by severity, with evidence"
  - "Before/after screens"
notes: |
  Rubric in the README (25 points). Any tool is fine: paper, Figma, Penpot, Balsamiq, or HTML with wire.css.
```

::: mistakes
- Organising navigation by the company's departments instead of users' mental models; labels in internal jargon.
- Hiding the main sections behind a hamburger on desktop, or menus that only open on hover.
- Jumping to high-fidelity mock-ups before the structure is tested; polishing wireframes.
- Lorem ipsum everywhere, so long names, translations and error messages are never designed.
- Designing only the "happy path": no empty, loading, error or offline states.
- Placeholder text instead of labels; errors shown only in red; validation on every keystroke.
- "Are you sure?" dialogs for everything instead of undo.
- Tiny touch targets and primary actions far from the thumb.
- Treating a SUS score as a percentage, or five participants as statistics.
- Reporting problems without severity, evidence or recommendations, and never testing the fix.
- Low-contrast grey text and colour as the only signal.
- Inconsistent spacing and too many fonts, sizes and colours.
:::

::: discussion
1. ShopLite's card sort split between device types and needs. Which should be the main menu, and why?
2. When would you skip wireframes and go straight to a coded prototype?
3. An AI tool generates a polished checkout design in seconds. What do you still need to do before building it?
4. Where in ShopLite would an "Are you sure?" dialog still be the right choice?
5. A stakeholder wants the brand colour (a light orange) for all body text. How do you respond?
6. Your SUS score is 62 with five participants. What do you tell the team?
:::

::: quiz
1. Name the four systems of information architecture.
2. What's the difference between an exact and an ambiguous organisation scheme? Give an example of each.
3. What's the difference between a sitemap and a user flow?
4. When do you use an open card sort, and when a tree test?
5. Why start with low-fidelity wireframes?
6. What's the difference between an affordance and a signifier?
7. State Fitts's law and one design rule that follows from it.
8. Name six states a "Load orders" screen might need.
9. Why is undo often better than "Are you sure?"
10. How is a SUS score calculated, and what's the average?
11. What does severity 4 mean on Nielsen's scale?
12. What are the WCAG contrast requirements for normal text, large text and UI components?
13. Name three success criteria added in WCAG 2.2.
14. What is a style tile, and how does it relate to design tokens?
:::

::: answers
1. Organisation, labelling, navigation and search.
2. Exact schemes have one obvious place for each item (alphabetical, chronological, geographical: order history by date). Ambiguous schemes need judgement (by topic, task or audience: "Set up a home office").
3. A sitemap shows the whole structure (every page and where it sits). A user flow shows one persona's path through it for one task, including decisions.
4. An open card sort to discover how users group and name content, before the structure exists. A tree test to check a proposed structure: can users find items in a text-only menu?
5. They're quick and cheap to change, keep the discussion on structure and priority, and people give more honest feedback on something that looks unfinished.
6. An affordance is what an object lets you do (a button can be pressed); a signifier is the visible clue that tells you so (it looks like a button and has a label).
7. The time to reach a target depends on its distance and size. So: make important targets big and close (a full-width "Place order" button in thumb reach), at least 24 × 24 px (44 × 44 for touch).
8. For example: loading, loaded (with data), empty (no orders yet), partial, error (with retry), offline, and signed out.
9. The action happens at once and mistakes are easy to reverse; confirmation dialogs interrupt every time and people click through them without reading.
10. Odd items: answer − 1; even items: 5 − answer; add the ten results and multiply by 2.5, giving 0–100 (not a percentage). The average is about 68.
11. A usability catastrophe: it must be fixed before release (for example, some customers can't order at all).
12. 4.5:1 for normal text, 3:1 for large text (about 24 px, or 18.7 px bold), and 3:1 for UI components and graphics such as field borders and focus indicators.
13. Any three of: Focus Not Obscured (Minimum), Dragging Movements, Target Size (Minimum), Consistent Help, Redundant Entry, Accessible Authentication (Minimum) (plus the AAA ones: Focus Not Obscured (Enhanced), Focus Appearance, Accessible Authentication (Enhanced)).
14. A one-page summary of the visual language (colours, type, components, imagery) agreed before full mock-ups. Its decisions become design tokens in code: custom properties or Sass variables.
:::

```slide
type: quiz
question: "Half the card-sort participants grouped ShopLite's products by device type and a third by need (\"Video calls\"). What's the best navigation?"
options:
  - "Device type only; ignore the others"
  - "Need only, because it's more modern"
  - "Device-type categories, plus need-based collections that cross-link products"
  - "An alphabetical list of all 30 products"
answer: 2
explain: "Use the dominant scheme for the main menu and serve the other mental model with cross-links. A product lives in one category but can appear in several collections."
```

```slide
type: quiz
question: "A participant's SUS answers are 4, 2, 5, 1, 4, 2, 5, 2, 4, 1. What's the SUS score?"
options:
  - "30"
  - "68"
  - "85"
  - "100"
answer: 2
explain: "Odd items: 3+4+3+4+3 = 17. Even items: 3+4+3+3+4 = 17. (17 + 17) × 2.5 = 85, well above the average of about 68."
```

```slide
type: quiz
question: "Grey text #9a9cad on white has a contrast ratio of about 2.7:1. Is it OK for body text under WCAG 2.2 AA?"
options:
  - "Yes, any grey is fine"
  - "Yes, because it looks modern"
  - "No: normal text needs at least 4.5:1"
  - "Only on mobile"
answer: 2
explain: "Normal text needs 4.5:1; large text and UI components need 3:1. 2.7:1 fails both for text. ShopLite's muted grey #5d6279 is about 6:1."
```

```slide
type: recap
items:
  - "IA: organisation, labels, navigation, search; sitemaps and flows"
  - "Card sorting finds categories; tree testing checks them"
  - "Low fidelity first; prototypes at any level; one shared design file"
  - "Affordances, signifiers, feedback, constraints; Fitts and Hick"
  - "Design every state; undo beats \"Are you sure?\""
  - "Test, rate severity, SUS, fix, test again"
  - "Layout, type, colour, imagery; WCAG 2.2 AA"
notes: |
  Next course: JavaScript Fundamentals. ShopLite's cart, search and filters become real, guided by the research and the
  heuristic evaluation from this course. Remind students about the course project (ShopLite UX audit) and homework two.
```
