---
track: React Track
course: Principles of UX/UI Design
courseShort: UX/UI
courseNo: "04"
session: 1
title: Understanding UX and UI
subtitle: Design thinking, user-centred design, user research, personas and empathy maps
glyph: "◐"
version: "1.0"
objectives:
  - Explain the difference between UX and UI, and why front-end developers need both
  - Describe the design thinking process and the Double Diamond, and use "How might we…" questions
  - Apply the principles of user-centred design, including accessibility and inclusive design
  - Choose a research method for a question, and plan interviews, surveys and usability tests
  - Turn research into an affinity map, a persona, an empathy map and a journey map
prerequisites:
  - "HTML5 and CSS Essentials: students can read and build simple pages (ShopLite milestone 2)"
  - "A browser and a printer, or a whiteboard tool (FigJam, Miro or Penpot) for sticky notes"
materials:
  - "`slides.pptx`: presentation deck"
  - "`code/examples/`: UX vs UI checkout pages, research kit, an example persona, teaching research data"
  - "`code/tasks/` and `code/solutions/`: fix interview questions, affinity map, persona and empathy map"
  - "`code/assignments/homework-one/`: a small research project with templates"
outline:
  - Introduction to UX and UI
  - The design thinking process
  - User-centered design principles
  - User research methodologies (interviews, surveys, usability testing)
  - Creating user personas and empathy maps
flow:
  - What UX and UI are, and why developers care
  - Design thinking and the Double Diamond
  - User-centred design, accessibility and ethics
  - Research methods; interviews, surveys and usability tests
  - "Task: fix the interview questions"
  - Affinity mapping, personas, empathy maps, journey maps
  - Tasks, quiz and homework one
titleNotes: |
  Start with a question: "Think of an app that annoyed you this week. What happened?" Collect three answers on the board.
  None of them will be about colours. That's UX. Then ask about an app they love using. That's where UX and UI meet.
agendaNotes: |
  This course is short and hands-on. Session 1 is about understanding people (research); Session 2 is about structuring
  and designing for them. The ShopLite store from the HTML and CSS courses is our case study all the way through.
---

# Understanding UX and UI

Students have built ShopLite in HTML and styled it with CSS. Now we ask a different question: **does it work for the
people who will use it?** This session is about understanding users: what UX and UI are, how designers think, and how
to learn about real people through research instead of guessing.

Front-end developers are the last people to touch a design before users see it. A developer who understands UX catches
problems early, asks better questions, builds the details designers forget (focus states, errors, empty states), and
works far better with designers. React teams look for exactly this person.

::: tip
Use **ShopLite** as the running case study. Every concept in this session ends with "what would this mean for
ShopLite?" The research data in `code/examples/04-research-data/` is about ShopLite's customers.
:::

::: ar
الطلاب بنوا ShopLite بالـ HTML ونسقوه بالـ CSS، والسؤال الآن مختلف: هل الموقع يعمل فعلاً مع الناس الذين سيستخدمونه؟
هذه السيشن عن فهم المستخدمين: ما هو الـ UX والـ UI، وكيف يفكر المصمم، وكيف نتعلم من أشخاص حقيقيين بالبحث بدلاً من التخمين.
اشرح لهم أن مطور الـ Front-end هو آخر شخص يلمس التصميم قبل المستخدم، والمطور الذي يفهم الـ UX مطلوب جداً في فرق React.
استخدم ShopLite كمثال في كل جزء.
:::

```slide
type: section
title: Introduction to UX and UI
subtitle: Two words everyone uses, and what they really mean
```

## Introduction to UX and UI

### User experience (UX)

**User experience** is everything a person feels and goes through when they use a product or service: before, during
and after. The term was popularised by Don Norman at Apple in the 1990s. He meant *all* of it: finding the product,
buying it, setting it up, using it, getting help, even returning it.

For ShopLite, UX includes: finding the store, understanding a product, trusting the price, checking out on a phone,
waiting for delivery, and returning something broken. Much of this isn't even on the screen.

ISO 9241-210 defines UX as "a person's perceptions and responses resulting from the use and/or anticipated use of a
product, system or service". Two words matter there: **perceptions** (how it feels) and **anticipated** (UX starts
before you touch the product).

### User interface (UI)

The **user interface** is the part you see and touch: screens, layout, buttons, forms, icons, typography, colour,
motion, sounds. UI design decides how each screen looks and behaves.

| | UX | UI |
|---|---|---|
| Question | *Can people do what they came for, and how do they feel?* | *How does each screen look and respond?* |
| Covers | The whole journey, across screens and outside them | One screen, one component, one state |
| Typical work | Research, flows, information architecture, wireframes, testing | Visual design, components, design systems, motion |
| Measured by | Task success, time, errors, satisfaction, conversion | Consistency, clarity, accessibility of each element |
| ShopLite example | "Show the delivery fee before checkout" | "The fee is bold, next to the total, in the same style on every page" |

A good UI can't save a bad UX: a beautiful checkout that hides a fee until the last step still loses customers. A good
UX with a weak UI works, but feels untrustworthy. You need both.

```slide
type: compare
title: UX and UI
left:
  label: UX
  color: teal
  title: The whole experience
  items:
    - "Can people **do what they came for**?"
    - "Research, flows, structure, testing"
    - "Across screens, and off-screen"
    - "Measured by success, time, errors, feelings"
right:
  label: UI
  color: accent
  title: What you see and touch
  items:
    - "How each **screen looks and responds**"
    - "Layout, type, colour, components, motion"
    - "One screen, one state at a time"
    - "Measured by clarity and consistency"
notes: |
  A metaphor that works: UX is the route and the trip, UI is the car's dashboard. A beautiful dashboard doesn't help
  if the road goes nowhere.
```

### Pretty but painful: a demo

Open `code/examples/01-ux-vs-ui/`. Both pages are the same ShopLite checkout step. The first has a polished UI and a
terrible UX: placeholders instead of labels, light grey text, no focus outline, a picky phone field, a forced account,
a hidden delivery fee and a **Reset** button next to **Submit**. The second is plain and easy.

Ask a volunteer to fill in the first page on the projector, thinking aloud, using the phone number `010 1234 5678`
(with spaces). Then the second. The README lists twelve differences. None of them is about taste.

```slide
type: demo
title: "Demo: the same checkout, twice"
steps:
  - "Open `pretty-but-painful.html`. Ask: does it look good?"
  - "A volunteer fills it in, thinking aloud"
  - "Phone: `010 1234 5678`, with spaces"
  - "Count the problems together"
  - "Repeat with `plain-but-usable.html`"
notes: |
  Expect the volunteer to lose the placeholder hints, fail the phone field, and discover the delivery fee is unknown.
  The answer key is in code/examples/01-ux-vs-ui/README.md.
```

### Usability, and the qualities of a good experience

**Usability** is one part of UX: how easily people can use something. Jakob Nielsen describes five components:

| Component | Question | ShopLite example |
|---|---|---|
| Learnability | Can a first-time visitor do the basics? | Find a mouse and add it to the cart without help |
| Efficiency | Once learned, how fast is it? | A returning customer reorders in seconds |
| Memorability | After a break, can they still use it? | Comes back after two months and still knows where things are |
| Errors | How many mistakes, how bad, how easy to recover? | The phone field accepts spaces; a mistake doesn't clear the form |
| Satisfaction | Is it pleasant to use? | Checkout feels quick and honest |

Peter Morville's **UX honeycomb** adds that a product must also be **useful** (it solves a real problem), **desirable**,
**findable**, **accessible**, **credible** (people trust it) and **valuable** (to the user and to the business).

```slide
type: cards
title: Five parts of usability
cards:
  - title: Learnable
    text: "First-timers can do the basics."
    icon: "1"
  - title: Efficient
    text: "Fast once you know it."
    icon: "2"
  - title: Memorable
    text: "Easy to return to after a break."
    icon: "3"
  - title: Error-tolerant
    text: "Few mistakes, easy recovery."
    icon: "4"
    color: danger
  - title: Satisfying
    text: "Pleasant to use."
    icon: "5"
    color: teal
notes: |
  Jakob Nielsen's five quality components. Ask for one ShopLite example for each.
```

### Jesse James Garrett's five planes

A classic way to see how UX decisions stack up, from abstract to concrete:

1. **Strategy**: user needs and business goals. *Who is ShopLite for, and what does the business need?*
2. **Scope**: features and content. *Guest checkout, cash on delivery, product comparison?*
3. **Structure**: information architecture and interaction design. *How are categories organised? What's the checkout flow?*
4. **Skeleton**: interface, navigation and information design: wireframes. *Where does the delivery fee sit on the page?*
5. **Surface**: the visual design. *Colours, type, imagery.*

Each plane depends on the one below it. Choosing colours (surface) before knowing who the users are (strategy) is
building the roof first. Session 1 is mostly about strategy; Session 2 covers structure, skeleton and surface.

```slide
type: diagram
title: Garrett's five planes
steps:
  - caption: "**Strategy** at the bottom: user needs and business goals."
    nodes:
      - { id: st, label: "Strategy · who and why", x: 2.6, y: 3.6, w: 7.2, h: 0.75, style: ink }
    edges: []
  - caption: "**Scope** and **structure**: what we build and how it fits together."
    nodes:
      - { id: st, label: "Strategy · who and why", x: 2.6, y: 3.6, w: 7.2, h: 0.75, style: ink }
      - { id: sc, label: "Scope · features and content", x: 2.6, y: 2.75, w: 7.2, h: 0.75, style: mist }
      - { id: sr, label: "Structure · IA and flows", x: 2.6, y: 1.9, w: 7.2, h: 0.75, style: mist }
    edges: []
  - caption: "**Skeleton** (wireframes) and **surface** (visual design) come last."
    nodes:
      - { id: st, label: "Strategy · who and why", x: 2.6, y: 3.6, w: 7.2, h: 0.75, style: ink }
      - { id: sc, label: "Scope · features and content", x: 2.6, y: 2.75, w: 7.2, h: 0.75, style: mist }
      - { id: sr, label: "Structure · IA and flows", x: 2.6, y: 1.9, w: 7.2, h: 0.75, style: mist }
      - { id: sk, label: "Skeleton · wireframes", x: 2.6, y: 1.05, w: 7.2, h: 0.75, style: teal }
      - { id: su, label: "Surface · visual design", x: 2.6, y: 0.2, w: 7.2, h: 0.75, style: accent }
    edges: []
notes: |
  From abstract (bottom) to concrete (top). Session 1 lives at the bottom; Session 2 climbs to the top.
```

### Who does what

On a real product team the work is shared:

- **UX researcher**: plans and runs research, shares insights.
- **UX / product designer**: flows, wireframes, prototypes, testing; often the visual design too.
- **UI / visual designer**: visual language, components, design system.
- **Content designer / UX writer**: words on the screen: labels, errors, help.
- **Product manager**: business goals, priorities.
- **Front-end developer**: builds it, and owns every state the design forgot: loading, empty, error, focus, long text,
  slow network, Arabic and English. Many accessibility problems are fixed (or created) in code.

In small companies one person may do several of these roles. A React developer who can run a quick usability test or
sketch a better flow is very valuable.

```slide
type: cards
title: Who does what on a product team
cards:
  - title: Researcher
    text: "Plans research, shares insights."
    icon: "R"
    color: teal
  - title: Product designer
    text: "Flows, wireframes, prototypes, tests."
    icon: "D"
  - title: UI designer
    text: "Visual language and design system."
    icon: "U"
  - title: UX writer
    text: "Labels, errors, help text."
    icon: "W"
  - title: Front-end dev
    text: "Every state: loading, empty, error, focus."
    icon: "</>"
    color: teal
notes: |
  Add the product manager (business goals, priorities). In small companies one person wears several hats. Ask: which
  of these jobs did you do while building ShopLite? (All of them, badly, without research.)
```

### Why it matters to the business

Good UX is not decoration; it pays:

- **Conversion**: fewer people abandon the cart. The Baymard Institute's large checkout studies have found that
  around 70% of online carts are abandoned, and that extra costs revealed late, forced account creation and long
  checkouts are among the top reasons.
- **Support costs**: fewer "where is my order?" calls when the order status is clear.
- **Development costs**: fixing a problem found in a paper sketch costs minutes; finding it after launch costs a
  sprint.
- **Reach and law**: accessible products serve more people, and laws now require it. The **European Accessibility
  Act** has applied to e-commerce sites selling to EU customers since 28 June 2025.

```slide
type: bullets
title: Why developers should care about UX
items:
  - "You build **every state**: loading, empty, error, focus"
  - "Bugs found in a sketch cost minutes; after launch, a sprint"
  - "Late fees and forced accounts lose **real orders**"
  - "Accessibility is mostly **in the code**"
  - "Teams hire developers who **ask good questions**"
visual:
  callout: "~70%"
  caption: "of online carts are abandoned (Baymard Institute research)"
notes: |
  Baymard's figure has been around 70% for years. Their research lists extra costs revealed late, forced account
  creation, slow delivery and long checkouts among the top reasons. ShopLite's own teaching data shows the same.
```

::: tip
Myths to retire early: **"the fold"** (people do scroll, if the top of the page tells them there's something worth
scrolling for) and **"the 3-click rule"** (people don't count clicks; they give up when they lose confidence that
they're on the right path). Both are better replaced by testing with real users.
:::

::: ar
عرّف الـ UX بأنه كل ما يمر به المستخدم ويشعر به قبل استخدام المنتج وأثناءه وبعده، وليس الشاشة فقط.
والـ UI هو ما نراه ونلمسه: التخطيط والأزرار والخطوط والألوان. الـ UI الجميل لا ينقذ تجربة سيئة.
اعرض المثال 01: نفس صفحة الـ checkout مرتين، واطلب من طالب أن يملأها ويتكلم بصوت عالٍ، ثم عدّوا المشاكل معاً.
اشرح مكونات الـ usability الخمسة عند Nielsen ومستويات Garrett الخمسة، وأكد أن الـ UX له قيمة تجارية حقيقية (التخلي عن السلة حوالي 70%).
:::

```slide
type: section
title: The Design Thinking Process
subtitle: A way to solve the right problem, then solve it well
```

## The design thinking process

**Design thinking** is a human-centred way to solve problems. It was popularised by IDEO and the Stanford d.school.
Its big idea: don't jump to a solution. First understand the people and the real problem, then try many ideas cheaply,
and test them with users before investing in building.

### The five stages (Stanford d.school)

| Stage | Question | Activities | ShopLite example |
|---|---|---|---|
| **Empathise** | Who are the users, what do they need? | Interviews, observation, surveys | Talk to six customers about their last purchase |
| **Define** | What is the real problem? | Affinity maps, personas, problem statements | "Layla needs to know the full price early because surprise fees make her feel tricked" |
| **Ideate** | What could we do? | Brainstorming, Crazy 8s, "How might we…" | 40 ideas: fee on the product page, free-delivery threshold, delivery calculator… |
| **Prototype** | What's the cheapest way to try it? | Paper sketches, wireframes, clickable mock-ups | A paper product page with the fee next to the price |
| **Test** | Does it work for users? | Usability tests, feedback | Five customers try it; we watch and learn |

The stages are **not a straight line**. Testing often sends you back to define the problem better, or to ideate again.
Teams loop many times.

```slide
type: diagram
title: Design thinking in five stages
steps:
  - caption: "**Empathise** and **define**: understand people, then name the real problem."
    nodes:
      - { id: e, label: "Empathise", x: 0, y: 1.6, w: 2.1, h: 1.0, style: teal, shape: ellipse }
      - { id: d, label: "Define", x: 2.6, y: 1.6, w: 2.1, h: 1.0, style: teal, shape: ellipse }
    edges:
      - [e, d]
  - caption: "**Ideate**, **prototype**, **test**: many ideas, cheap versions, real users."
    nodes:
      - { id: e, label: "Empathise", x: 0, y: 1.6, w: 2.1, h: 1.0, style: teal, shape: ellipse }
      - { id: d, label: "Define", x: 2.6, y: 1.6, w: 2.1, h: 1.0, style: teal, shape: ellipse }
      - { id: i, label: "Ideate", x: 5.2, y: 1.6, w: 2.1, h: 1.0, style: accent, shape: ellipse }
      - { id: p, label: "Prototype", x: 7.8, y: 1.6, w: 2.1, h: 1.0, style: accent, shape: ellipse }
      - { id: t, label: "Test", x: 10.4, y: 1.6, w: 2.1, h: 1.0, style: ink, shape: ellipse }
    edges:
      - [e, d]
      - [d, i]
      - [i, p]
      - [p, t]
  - caption: "It **loops**: tests send you back to redefine or to ideate again."
    nodes:
      - { id: e, label: "Empathise", x: 0, y: 1.6, w: 2.1, h: 1.0, style: teal, shape: ellipse }
      - { id: d, label: "Define", x: 2.6, y: 1.6, w: 2.1, h: 1.0, style: teal, shape: ellipse }
      - { id: i, label: "Ideate", x: 5.2, y: 1.6, w: 2.1, h: 1.0, style: accent, shape: ellipse }
      - { id: p, label: "Prototype", x: 7.8, y: 1.6, w: 2.1, h: 1.0, style: accent, shape: ellipse }
      - { id: t, label: "Test", x: 10.4, y: 1.6, w: 2.1, h: 1.0, style: ink, shape: ellipse }
      - { id: l1, label: "learn more", x: 5.2, y: 3.3, w: 2.1, h: 0.6, style: mist }
      - { id: l2, label: "new ideas", x: 7.8, y: 0.0, w: 2.1, h: 0.6, style: mist }
    edges:
      - [e, d]
      - [d, i]
      - [i, p]
      - [p, t]
      - [t, l1]
      - [l1, d]
      - [t, l2]
      - [l2, i]
notes: |
  Stress the loops. A team that runs the five stages once, in order, is doing waterfall with sticky notes.
```

### The Double Diamond

The UK Design Council describes the same idea as a **Double Diamond**: two rounds of opening up (diverging) and then
narrowing down (converging).

1. **Discover** (diverge): research widely; don't assume you know the problem.
2. **Define** (converge): choose the most important problem to solve.
3. **Develop** (diverge): explore many possible solutions.
4. **Deliver** (converge): test, choose and ship the best one.

The first diamond is about **designing the right thing**; the second about **designing the thing right**. Most
failed products skip the first diamond: they build a well-made solution to a problem nobody has.

```slide
type: diagram
title: The Double Diamond
steps:
  - caption: "First diamond: **discover** widely, then **define** one problem."
    nodes:
      - { id: dis, label: "Discover · diverge", x: 0, y: 0.6, w: 2.7, h: 1.4, style: teal, shape: ellipse }
      - { id: def, label: "Define · converge", x: 3.3, y: 0.6, w: 2.7, h: 1.4, style: teal, shape: ellipse }
      - { id: r1, label: "Design the right thing", x: 0, y: 2.5, w: 6.0, h: 0.6, style: mist }
    edges:
      - [dis, def]
  - caption: "Second diamond: **develop** many ideas, then **deliver** one."
    nodes:
      - { id: dis, label: "Discover · diverge", x: 0, y: 0.6, w: 2.7, h: 1.4, style: teal, shape: ellipse }
      - { id: def, label: "Define · converge", x: 3.3, y: 0.6, w: 2.7, h: 1.4, style: teal, shape: ellipse }
      - { id: r1, label: "Design the right thing", x: 0, y: 2.5, w: 6.0, h: 0.6, style: mist }
      - { id: dev, label: "Develop · diverge", x: 7.0, y: 0.6, w: 2.7, h: 1.4, style: accent, shape: ellipse }
      - { id: del, label: "Deliver · converge", x: 10.3, y: 0.6, w: 2.7, h: 1.4, style: accent, shape: ellipse }
      - { id: r2, label: "Design the thing right", x: 7.0, y: 2.5, w: 6.0, h: 0.6, style: mist }
    edges:
      - [dis, def]
      - [def, dev, "problem"]
      - [dev, del]
notes: |
  Draw the two diamonds on the board as well: the width is the number of options you're considering. It opens, closes,
  opens, closes. The problem statement sits in the middle, between the diamonds.
```

### Problem statements and "How might we…"

```slide
type: statement
text: "Layla needs to know the full price early, because surprise fees make her feel tricked."
sub: "[User] needs [need] because [insight]"
notes: |
  The point-of-view (POV) format. The user and the insight come from research, not from the team's imagination.
```


The **define** stage ends with a clear problem statement. A useful format is the **point of view (POV)**:

> **[User]** needs **[need]** because **[insight]**.
>
> *Layla, a remote worker who shops on her phone, needs to know the full price early because surprise fees at the end
> make her feel tricked, and she abandons the order.*

Then turn it into **"How might we…" (HMW)** questions, which open up ideation:

- How might we show the full price, including delivery, before the cart?
- How might we make free delivery feel achievable?
- How might we make the fee feel fair instead of hidden?

A good HMW is not too narrow ("How might we add a fee label?" already contains the solution) and not too broad ("How
might we fix online shopping?").

### Ideation methods

- **Brainstorming rules** (IDEO): defer judgement, go for quantity, build on others' ideas, encourage wild ideas, stay
  on topic, one conversation at a time, be visual.
- **Crazy 8s**: fold a sheet into 8 panels, sketch 8 different ideas in 8 minutes. Speed stops people from polishing
  the first idea.
- **Dot voting**: everyone gets 3 dots and votes; the team discusses the top ideas.
- **Impact / effort matrix**: plot ideas by value to users and effort to build; start with high impact, low effort.

```slide
type: bullets
title: From problem to ideas
lead: "Layla needs to know the full price early, because surprise fees make her feel tricked."
items:
  - "**How might we** show delivery cost before the cart?"
  - "**How might we** make free delivery feel achievable?"
  - "**Crazy 8s**: 8 sketches in 8 minutes"
  - "**Dot vote**, then impact vs effort"
visual:
  callout: "HMW"
  caption: "Not too narrow (contains the solution), not too broad (fix all of shopping)"
notes: |
  Run a 4-minute mini Crazy 8s on the first HMW if time allows. Collect the wildest idea, not only the safest.
```

::: deprecated "Big design up front" → iterative design thinking and Lean UX
#### What it is
In a **waterfall** project, a long requirements document and a complete, "pixel-perfect" design were written and signed
off before any development started. Changes after sign-off went through a formal change request.

```text
Requirements (3 months) → Full design (2 months) → Build (6 months) → Test (1 month) → Launch
                         ↑ users first see it here ............................................ ↑
```

#### Why it's deprecated
Users only saw the product at the end, when changes were the most expensive. Teams discovered too late that they had
built the wrong thing, or that a key assumption was false. Designs also went stale while waiting to be built.

#### What replaced it
**Design thinking** and **Lean UX** (Jeff Gothelf and Josh Seiden) work in short loops inside agile sprints: state your
assumptions as hypotheses, build the smallest thing that tests them (often a prototype, not code), learn from users,
and repeat. Design and development happen side by side.

```text
Hypothesis: "Showing the delivery fee on the product page will reduce cart abandonment."
Smallest test: a clickable prototype tested with 5 users this week, then an A/B test in production.
```

#### When students will still meet it
Government and large-company tenders, fixed-price contracts, and regulated industries (banking, medical devices) often
still require full specifications up front. Even there, good teams prototype and test early inside the formal phases.
:::

::: ar
الـ Design thinking طريقة لحل المشاكل تبدأ بفهم الناس قبل القفز إلى الحل، ومراحلها خمس: Empathise ثم Define ثم Ideate ثم Prototype ثم Test.
أكد أن المراحل ليست خطاً مستقيماً، فالاختبار يعيدنا كثيراً لتعريف المشكلة من جديد.
اشرح الـ Double Diamond: المعين الأول لتصميم الشيء الصحيح، والثاني لتصميمه بالطريقة الصحيحة.
درّبهم على صياغة الـ problem statement وأسئلة "How might we"، وعلى طريقة Crazy 8s.
مربع الـ Deprecated: أسلوب الـ waterfall الذي يكتمل فيه التصميم كله قبل البرمجة استُبدل بدورات قصيرة متكررة (Lean UX).
:::

```slide
type: compare
title: Big design up front vs iterative
left:
  label: Deprecated
  color: danger
  title: Waterfall design
  items:
    - "Full spec and pixel-perfect design first"
    - "Users see it **at the end**"
    - "Changes are expensive change requests"
right:
  label: Modern
  color: teal
  title: Design thinking and Lean UX
  items:
    - "Hypotheses, small tests, short loops"
    - "Users see a **prototype in week one**"
    - "Design and code side by side"
notes: |
  Where students still meet waterfall: tenders, fixed-price contracts, regulated industries. Even there, prototype early.
```

```slide
type: section
title: User-Centred Design Principles
subtitle: Design with people, not just for them
```

## User-centered design principles

**User-centred design (UCD)** puts users at the centre of every decision, at every stage. It is the foundation that
design thinking, Lean UX and agile UX all build on. (The outline spells it *centered*, the US spelling; the course
uses UK spelling elsewhere. Same thing.)

### The ISO 9241-210 principles

The international standard for human-centred design lists six principles:

1. **The design is based on an explicit understanding of users, tasks and environments.** Who are they, what are they
   trying to do, where and on what device? Layla checks out on a phone, at night, sometimes switching apps.
2. **Users are involved throughout design and development**, not only at the start or the end.
3. **The design is driven and refined by user-centred evaluation.** Decisions come from testing with users, not from
   opinions in a meeting.
4. **The process is iterative.** Design, test, learn, repeat.
5. **The design addresses the whole user experience**: including support, delivery, returns, documentation.
6. **The design team includes multidisciplinary skills and perspectives**: research, design, content, engineering,
   business.

```slide
type: cards
title: User-centred design in six principles
cards:
  - title: Context
    text: "Know users, tasks and context."
    icon: "1"
    color: teal
  - title: Involve
    text: "Users take part all the way through."
    icon: "2"
  - title: Evaluate
    text: "Test with users, not opinions."
    icon: "3"
  - title: Iterate
    text: "Design, test, learn, repeat."
    icon: "4"
  - title: Whole UX
    text: "Delivery, support and returns too."
    icon: "5"
  - title: Mixed team
    text: "Research, design, code, business."
    icon: "6"
    color: teal
notes: |
  ISO 9241-210 (human-centred design for interactive systems). Ask: which of these did ShopLite skip so far? (All of
  them: we built it without talking to a single customer.)
```

### You are not the user

The most important UCD rule. Developers and designers know the product too well, use fast laptops on good Wi-Fi, read
English easily and understand jargon. Real users don't share that context. What feels "obvious" to the team is often
invisible to a first-time visitor.

Related biases to watch for:

- **False-consensus effect**: assuming others think and behave like you.
- **Curse of knowledge**: once you know something, you can't imagine not knowing it ("everyone knows what 2.4 GHz means").
- **Confirmation bias**: noticing only the evidence that supports your idea.
- **HiPPO**: the Highest-Paid Person's Opinion wins the argument. Research gives the team evidence instead.

```slide
type: statement
text: "You are not the user."
sub: "You know the product too well, on a fast laptop, in perfect English. Your users don't."
notes: |
  The most important rule in this course. Ask a student who has never seen ShopLite's admin page to find "low stock
  products". Everyone else stays quiet and watches. They will see it immediately.
```

### Mental models

A **mental model** is what a user *believes* about how something works. Users bring mental models from other sites:
they expect the logo to go home, the cart to be at the top right, underlined blue text to be a link, and a basket icon
to show a count. **Jakob's law**: users spend most of their time on *other* sites, so they expect yours to work the same
way. Breaking a convention has a cost; do it only for a clear benefit.

```slide
type: bullets
title: Mental models and Jakob's law
items:
  - "A **mental model** is what users *believe* about how it works"
  - "Logo → home, cart top right, blue underline → link"
  - "**Jakob's law**: users spend most time on *other* sites"
  - "Break a convention only for a **clear benefit**"
visual:
  code: |
    <!-- what users expect -->
    <header>
      <a href="/">ShopLite</a>
      <nav>…</nav>
      <a href="/cart">Cart (2)</a>
    </header>
  lang: html
  file: header.html
notes: |
  Ask for an example of a site that broke a convention and annoyed them (a hamburger menu on desktop, a cart icon
  that isn't a cart, links that don't look like links).
```

### Accessibility and inclusive design

Accessibility (often written **a11y**) means people with disabilities can perceive, understand, navigate and interact
with the product. It is a core part of UCD, not an extra.

- About **1.3 billion people**, roughly 1 in 6 people worldwide, live with a significant disability (World Health
  Organization, 2023).
- The standard is **WCAG 2.2** (Web Content Accessibility Guidelines), level **AA** for most products. Its four
  principles, **POUR**, work as a UX checklist: **P**erceivable, **O**perable, **U**nderstandable, **R**obust.
- Students already met many techniques in the HTML and CSS courses: labels, alt text, contrast, focus, target sizes,
  reduced motion. Session 2 returns to WCAG 2.2.

**Inclusive design** (Microsoft's Inclusive Design toolkit) widens the view with the **persona spectrum**: a limitation
can be *permanent*, *temporary* or *situational*. Designing for one helps many.

| | Permanent | Temporary | Situational |
|---|---|---|---|
| Touch | One arm | Arm in a cast | Holding a baby or a bag |
| See | Blind | Eye infection | Bright sun on the phone screen |
| Hear | Deaf | Ear infection | Noisy café or metro |
| Speak | Non-verbal | Laryngitis | Heavy accent, or a second language |

Captions, large targets and high contrast were designed for disability, and they help *everyone*. This is sometimes
called the **curb-cut effect**, after the ramps cut into pavements for wheelchairs, which are also used by parents with
pushchairs and travellers with suitcases.

```slide
type: bullets
title: Accessibility is user-centred design
items:
  - "About **1 in 6 people** live with a significant disability (WHO)"
  - "**WCAG 2.2 AA** is the standard; POUR is a good checklist"
  - "Limits can be **permanent, temporary or situational**"
  - "Captions, contrast and big targets help **everyone**"
  - "Law: e.g. the **European Accessibility Act** for e-commerce"
visual:
  callout: "POUR"
  caption: "Perceivable · Operable · Understandable · Robust"
notes: |
  Ask: who in the room has used captions in a noisy place, or zoomed a page on a phone in the sun? Situational
  disability is universal.
```

```slide
type: diagram
title: The persona spectrum
steps:
  - caption: "One need, three situations: **permanent**, **temporary**, **situational**."
    nodes:
      - { id: need, label: "Using a phone with one hand", x: 3.8, y: 0.0, w: 4.8, h: 0.8, style: ink }
      - { id: p, label: "Permanent · one arm", x: 0.0, y: 2.0, w: 3.6, h: 0.9, style: accent }
      - { id: t, label: "Temporary · arm in a cast", x: 4.4, y: 2.0, w: 3.6, h: 0.9, style: mist }
      - { id: s, label: "Situational · holding a bag", x: 8.8, y: 2.0, w: 3.6, h: 0.9, style: teal }
    edges:
      - [need, p]
      - [need, t]
      - [need, s]
  - caption: "Design for the permanent case and **everyone** in the row benefits."
    nodes:
      - { id: need, label: "Using a phone with one hand", x: 3.8, y: 0.0, w: 4.8, h: 0.8, style: ink }
      - { id: p, label: "Permanent · one arm", x: 0.0, y: 2.0, w: 3.6, h: 0.9, style: accent }
      - { id: t, label: "Temporary · arm in a cast", x: 4.4, y: 2.0, w: 3.6, h: 0.9, style: mist }
      - { id: s, label: "Situational · holding a bag", x: 8.8, y: 2.0, w: 3.6, h: 0.9, style: teal }
      - { id: fix, label: "Big targets in thumb reach · no gestures needing two hands", x: 1.6, y: 3.6, w: 9.2, h: 0.8, style: mist }
    edges:
      - [need, p]
      - [need, t]
      - [need, s]
      - [p, fix]
      - [t, fix]
      - [s, fix]
notes: |
  From Microsoft's Inclusive Design toolkit. Ask the class for the same row for "seeing" and "hearing".
```

### Ethics and dark patterns

UCD also means designing *for* users' interests, not against them. **Dark patterns** (now often called **deceptive
patterns**, Harry Brignull's term) trick people into things they didn't mean to do:

| Pattern | Example | Honest alternative |
|---|---|---|
| Hidden costs | Delivery and "service fee" appear at the last step | Show the full price early |
| Forced continuity | Free trial turns into a paid plan without a reminder | Remind before charging; easy cancel |
| Confirmshaming | "No thanks, I don't like saving money" | "No thanks" |
| Roach motel | Signing up takes one click, cancelling needs a phone call | Cancel the same way you signed up |
| Fake urgency | "Only 2 left!" when there are hundreds | Real stock levels, or nothing |
| Sneak into basket | Insurance pre-ticked and added to the order | Opt-in, unticked |

Deceptive patterns may raise a number this month and destroy trust after that, and regulators increasingly fine them
(the EU’s Digital Services Act bans many of them on online platforms). The ShopLite research shows the same
thing from the user's side: "I felt tricked."

```slide
type: compare
title: Deceptive vs honest design
left:
  label: Deceptive
  color: danger
  title: Dark patterns
  items:
    - "Fees **revealed at the last step**"
    - "\"No thanks, I hate saving money\""
    - "Pre-ticked add-ons"
    - "Fake \"only 2 left!\""
right:
  label: Honest
  color: teal
  title: User-centred
  items:
    - "**Full price** shown early"
    - "\"No thanks\""
    - "Opt-in, unticked"
    - "Real stock, or nothing"
notes: |
  The term "dark patterns" was coined by Harry Brignull in 2010; he now prefers "deceptive patterns". deceptive.design
  has a large library of examples.
```

::: ar
الـ User-centred design يضع المستخدم في قلب كل قرار وفي كل مرحلة، واشرح مبادئ ISO 9241-210 الستة.
أهم قاعدة: أنت لست المستخدم، والفريق يعرف المنتج أكثر من اللازم، وانتبه للتحيزات مثل curse of knowledge والـ confirmation bias والـ HiPPO.
اشرح الـ mental models وقانون Jakob: المستخدم يتوقع أن يعمل موقعك مثل المواقع التي يستخدمها كل يوم.
الـ Accessibility جزء أساسي من الـ UCD، والمعيار هو WCAG 2.2 مستوى AA، ومثال الـ persona spectrum (دائم ومؤقت وظرفي) يوضح أن تصميم إتاحة واحد يفيد الجميع.
ناقش الـ dark patterns مثل الرسوم المخفية، وارجع لاقتباس من بحث ShopLite: "I felt tricked".
:::

```slide
type: section
title: User Research Methodologies
subtitle: Interviews, surveys, usability testing, and how to choose
```

## User research methodologies (interviews, surveys, usability testing)

User research replaces guesses with evidence. The question is never "should we do research?" but "what do we need to
learn, and what's the cheapest reliable way to learn it?"

### Three ways to classify methods

| Dimension | One end | Other end |
|---|---|---|
| **What data?** | **Qualitative**: words, observations, *why* (interviews, usability tests) | **Quantitative**: numbers, *how many* (surveys, analytics, A/B tests) |
| **What do we learn?** | **Attitudinal**: what people *say* (interviews, surveys) | **Behavioural**: what people *do* (usability tests, analytics) |
| **When?** | **Generative / discovery**: what problem to solve? (interviews, field visits) | **Evaluative**: does our solution work? (usability tests, A/B tests) |

The most important lesson in this table: **what people say and what they do are often different.** Someone says "I
always read the returns policy", then buys without opening it. Combine methods: interviews for *why*, surveys and
analytics for *how many*, usability tests for *what really happens*.

```slide
type: diagram
title: Choosing a research method
steps:
  - caption: "Two axes: **say vs do**, and **why vs how many**."
    nodes:
      - { id: tl, label: "Say · why", x: 0, y: 0, w: 5.6, h: 1.8, style: mist }
      - { id: tr, label: "Do · why", x: 6.0, y: 0, w: 5.6, h: 1.8, style: mist }
      - { id: bl, label: "Say · how many", x: 0, y: 2.2, w: 5.6, h: 1.8, style: mist }
      - { id: br, label: "Do · how many", x: 6.0, y: 2.2, w: 5.6, h: 1.8, style: mist }
    edges: []
  - caption: "Interviews ask; **usability tests watch**; surveys count opinions; **analytics** count actions."
    nodes:
      - { id: tl, label: "Interviews · focus groups", x: 0, y: 0, w: 5.6, h: 1.8, style: teal }
      - { id: tr, label: "Usability tests · field visits", x: 6.0, y: 0, w: 5.6, h: 1.8, style: accent }
      - { id: bl, label: "Surveys", x: 0, y: 2.2, w: 5.6, h: 1.8, style: teal }
      - { id: br, label: "Analytics · A/B tests", x: 6.0, y: 2.2, w: 5.6, h: 1.8, style: accent }
    edges: []
notes: |
  Based on the NN/g "landscape of user research methods". Top row: qualitative. Bottom row: quantitative. Left: what
  people say. Right: what people do.
```

### Interviews

One-to-one conversations, usually 30–60 minutes, to understand people's experiences, goals and problems. Best for
**discovery**: early, when you don't yet know what to build.

**Preparing**

- Write a **research goal** and 3–5 **research questions** (what you want to learn). Interview questions come from them.
- Write a **discussion guide** (see `code/examples/02-research-kit/interview-guide.html`): introduction, warm-up, core
  questions, wrap-up. Use it as a guide, not a script.
- **Recruit** with a short **screener** so you talk to the right people. Avoid experts and colleagues.
- Work in pairs: one interviewer, one note-taker.
- Ask for **informed consent**: what you'll record, how you'll store it, that they can stop at any time.

**Asking good questions**

- Ask about **specific past behaviour**: "Tell me about the last time you bought something for your desk." People
  describe real events accurately and predict the future badly.
- Ask **open** questions ("How did you decide?") not closed ones ("Did you compare prices?").
- Stay **neutral**: no leading ("Don't you think…?"), no double-barrelled questions ("price and design").
- Don't ask users to design ("What features should we add?"). Ask about problems; solutions are your job.
- Use probes: "Tell me more", "Why was that important?", "What happened next?", and **silence**: people fill it.

**During and after**

- Note what people say (quotes in quotation marks) and do, separately from your interpretation.
- Debrief with your note-taker straight after. Write the top 3 surprises while they're fresh.
- **Five to eight** interviews per user group usually reveal the main themes; stop when you keep hearing the same things.

```slide
type: compare
title: Interview questions
left:
  label: Avoid
  color: danger
  title: Weak questions
  items:
    - "\"Would you use a compare feature?\""
    - "\"Don't you think checkout is easy?\""
    - "\"Do you like the price and the design?\""
    - "\"What features should we add?\""
right:
  label: Ask
  color: teal
  title: Strong questions
  items:
    - "\"Tell me about the last time you compared two products.\""
    - "\"Walk me through your last checkout.\""
    - "\"What did you think of the price?\" … \"And the design?\""
    - "\"What was most frustrating?\""
notes: |
  Hypothetical, leading, double-barrelled, asks for solutions. The fixes are about past behaviour and are open and
  neutral. Task 01 practises exactly this.
```

```slide
type: lab
label: Task
title: "Task: fix the interview questions"
goal: Ten weak questions; name each problem and rewrite it.
tasks:
  - "Pairs: read the ten questions"
  - "Name the problem: leading, hypothetical, closed…"
  - "Rewrite as open, about past behaviour"
  - "Try your best three on your partner"
starter: code/tasks/01-fix-the-questions/
done:
  - "Every rewrite is open, neutral, single, past"
  - "You learned something real from your partner"
notes: |
  Solution in code/solutions/01-fix-the-questions/. Ten minutes. The partner test is the fun part: people discover that
  "Tell me about the last time…" gets a story, while "Would you…?" gets a guess.
```

::: task Task: Fix the interview questions
In pairs, open `code/tasks/01-fix-the-questions/README.md`. For each of the ten questions, name the problem and rewrite
it as an open, neutral question about past behaviour. Then interview your partner with your three best questions for
five minutes.
:::

::: solution
See `code/solutions/01-fix-the-questions/README.md`. Typical answers: (1) leading → "Walk me through your last
checkout"; (2) hypothetical → "Tell me about the last time you compared two products"; (3) double-barrelled → ask about
price and design separately; (4) closed → "Tell me about the last thing you bought online"; (5) jargon → "Tell me about
the mouse you use now"; (6) asks for solutions → "What was most frustrating?"; (7) "usually" → "Think about the last
time…"; (8) offers an answer and sounds like blame → "Tell me what happened at that point"; (9) loaded word → "How would
you describe ShopLite to a friend?"; (10) leading and hypothetical about money → "Tell me about the last time delivery
time mattered to you."
:::

### Surveys

Questionnaires answered by many people, usually online (Google Forms, Microsoft Forms, Typeform, SurveyMonkey). Good
for **how many**: measuring how common something is, comparing groups, tracking change over time. Bad for **why**:
you can't ask follow-up questions.

**Writing a good survey** (see `code/examples/02-research-kit/survey.html`, with a note on every question):

- Start from what you need to decide. Every question must earn its place; aim for **under 5 minutes**.
- Mostly **closed** questions (choices, scales), with clear, non-overlapping options plus "Other" and "Prefer not to say".
- Ask about **recent, real behaviour** in a fixed period ("In the last 6 months…"), not "usually".
- Use the same direction for every scale; label the ends ("Very difficult" … "Very easy").
- Put easy questions first, sensitive questions (age, income) last; use ranges, not exact numbers.
- Use **skip logic**: only people who abandoned a cart see "Why did you abandon it?"
- **Pilot** it with 2–3 people first. Their confusion is your bug report.

**Sample size and bias.** The people who answer are rarely a perfect sample: a survey posted on Instagram reaches
Instagram users. For a rough picture, 30–100 answers from the right people is useful; for precise percentages about a
large population you need hundreds and a proper sampling plan. Always report how many people answered and how they
were found.

```slide
type: code
title: Writing survey questions
lang: text
file: survey.txt
steps:
  - caption: "**Weak**: 'usually' invites a guess, and the options overlap."
    code: |
      How often do you usually shop online?
      ( ) Rarely  ( ) Sometimes  ( ) Often  ( ) A lot
  - caption: "**Better**: a fixed period, real behaviour, clear options."
    highlight: "1-2"
    code: |
      In the last 6 months, how many times did you buy
      something for your desk or computer online?
      ( ) Never  ( ) Once  ( ) 2–3 times  ( ) 4 or more times
  - caption: "**Skip logic**: only people who said 'yes' see the follow-up."
    highlight: "4-6"
    code: |
      In the last 3 months, did you leave an online cart without buying?
      ( ) Yes  ( ) No  ( ) Not sure

      → if Yes: What was the main reason? (one answer)
      ( ) Unexpected delivery fee  ( ) Had to create an account
      ( ) Not sure when it would arrive  ( ) Other: ______
notes: |
  The ShopLite survey with all ten questions is in code/examples/02-research-kit/survey.html.
```

### Usability testing

Watching real people try to complete real tasks with a design or product. It is **behavioural** and usually
**evaluative**: it tells you *where* people struggle and, with think-aloud, *why*.

**Types**

| Type | How | Good for |
|---|---|---|
| **Moderated** | A facilitator sits with the participant (in person or on a video call) | Asking follow-up questions; early prototypes |
| **Unmoderated** | Participants do tasks alone with a testing tool that records the screen | Speed, more participants, less facilitator bias |
| **Guerrilla** | Ask people in a café or office for 5–10 minutes | Very early, very cheap feedback |

**How to run one** (see `code/examples/02-research-kit/usability-test-script.html`):

1. Set a **goal**: "Can first-time visitors find a product and reach payment without help?"
2. Write **task scenarios** with a goal and a reason, not instructions: "Your mouse broke. Find a wireless mouse under
   500 EGP." Never use the words on the buttons, or you give the answer away.
3. Recruit **about five** participants per user group.
4. Welcome them: "We're testing the site, not you." Ask them to **think aloud**.
5. Watch and note: success, failure or assisted; where they hesitate; what they say. **Don't help**; answer questions
   with questions ("What would you do if I weren't here?").
6. After each task, ask a quick rating such as the **Single Ease Question** (1–7). Session 2 adds the System Usability
   Scale.
7. Sum up: list problems, how many people hit each one, how severe it is. Fix, then test again.

**Why five users?** Jakob Nielsen and Tom Landauer showed that a small test with about five users of one type finds
most of the usability problems. Three rounds of five, fixing between rounds, beat one big test with fifteen. Five is
for finding problems, not for measuring percentages.

```slide
type: bullets
title: Running a usability test
items:
  - "**Goal**, then 3–5 **task scenarios** (a goal and a reason)"
  - "**About five** participants per user group"
  - "\"We're testing the **site**, not you\" · think aloud"
  - "Watch, note, **don't help**"
  - "Rate each task, list problems by severity"
  - "Fix and **test again**"
visual:
  callout: "5"
  caption: "users per round find most problems (Nielsen & Landauer)"
notes: |
  Role-play one task with a volunteer if there's time: task 1 of the ShopLite test script, on the real ShopLite.
```

### Other methods worth knowing

| Method | What it is | When |
|---|---|---|
| **Contextual inquiry** / field study | Watch and interview people where they work or live | Discovery: real context, real workarounds |
| **Diary study** | Participants log experiences over days or weeks | Behaviour over time (e.g. a weekly grocery order) |
| **Card sorting** | Participants group topics into categories | Designing navigation (Session 2) |
| **Tree testing** | Find items in a text-only menu | Testing navigation (Session 2) |
| **Analytics** | Measure what everyone does on the live site | How many, where people drop off |
| **A/B testing** | Show two versions to random halves of real traffic, compare results | Choosing between two designs with enough traffic |
| **Heuristic evaluation** | Experts review the design against usability principles | Fast, cheap first check (Session 2) |
| **Competitive analysis** | Study how other shops solve the same problem | Learning conventions and gaps |

```slide
type: cards
title: More research methods
cards:
  - title: Field study
    text: "Watch people where they work or live."
    icon: "◎"
    color: teal
  - title: Diary study
    text: "Log experiences over days or weeks."
    icon: "✎"
  - title: Card sort
    text: "Users group topics into categories."
    icon: "▦"
  - title: Analytics
    text: "What everyone does on the live site."
    icon: "↗"
  - title: A/B test
    text: "Two versions, real traffic, compare."
    icon: "⇄"
    color: teal
notes: |
  Card sorting, tree testing and heuristic evaluation come back in Session 2. A/B tests need real traffic, so they
  come after launch.
```

### Bias, ethics and privacy

- Recruit from the real audience; don't test only with colleagues, friends or other developers.
- Don't lead, don't defend the design, don't explain how it works during a test.
- Get informed consent, store recordings safely, delete them when the project ends, anonymise quotes. Personal data
  is protected by law (in Egypt, the Personal Data Protection Law, No. 151 of 2020; in the EU, the GDPR).
- Pay people for their time if you can, and never make participants feel stupid.

```slide
type: bullets
title: Research ethics and privacy
items:
  - "**Informed consent**: what you record, how long, the right to stop"
  - "Anonymise quotes; store recordings safely; delete them later"
  - "Recruit real users, not only colleagues and friends"
  - "Never make participants feel stupid; pay for their time"
  - "Personal data is protected by law (Egypt: Law 151/2020; EU: GDPR)"
visual:
  callout: "consent"
  caption: "Template: code/examples/02-research-kit/screener-and-consent.html"
notes: |
  Show the screener and consent sheet. Point out the screener question that excludes people who work in UX or
  e-commerce: experts don't behave like customers.
```

::: ar
البحث يستبدل التخمين بالدليل، والسؤال الحقيقي: ما الذي نحتاج أن نعرفه، وما أرخص طريقة موثوقة لمعرفته؟
اشرح التقسيمات الثلاثة: Qualitative مقابل Quantitative، وما يقوله الناس مقابل ما يفعلونه، و Generative مقابل Evaluative.
أهم درس: ما يقوله الناس يختلف كثيراً عما يفعلونه، لذلك نجمع بين الطرق.
في الـ interviews: اسأل عن موقف حقيقي حدث مؤخراً، وأسئلة مفتوحة ومحايدة، ولا تطلب من المستخدم أن يصمم الحل.
في الـ surveys: أسئلة مغلقة واضحة، وفترة زمنية محددة، و skip logic، وجرّب الاستبيان أولاً على شخصين أو ثلاثة.
في الـ usability testing: سيناريوهات مهام بدون كلمات الأزرار، وحوالي خمسة مستخدمين في كل جولة، وفكّر بصوت عالٍ، ولا تساعد المشارك.
ذكّرهم بالموافقة المستنيرة وحماية البيانات الشخصية (قانون 151 لسنة 2020 في مصر).
:::

```slide
type: section
title: Personas and Empathy Maps
subtitle: From a pile of notes to people the whole team understands
```

## Creating user personas and empathy maps

Research produces a pile of notes. **Synthesis** turns them into something a team can use every day: themes, personas,
empathy maps and journey maps.

### Step 1: affinity mapping

An **affinity map** (or affinity diagram) groups research notes by similarity:

1. Write **one observation per sticky note**: a quote (in quotation marks) or a fact, with the participant code (P1, P2…).
2. Put all notes on a wall or a digital board (FigJam, Miro, Penpot).
3. **Silently** move notes that feel related next to each other. Anyone can move anyone's note.
4. **Name each group** with a sentence in the user's voice: *"I want to know the full price before I commit."*
5. Group the groups into a few big **themes**, then count how many participants are behind each one.

The ShopLite interviews in `code/examples/04-research-data/interview-notes.md` are printed as cut-out notes in
`code/tasks/02-affinity-map/`. Six participants produce five themes and one separate group (people buying for a
company), which becomes a different persona.

```slide
type: lab
label: Task
title: "Task: affinity map"
goal: Turn six ShopLite interviews into themes.
tasks:
  - "Print and cut the notes (or use FigJam/Miro)"
  - "Silently group related notes"
  - "Name each group in the user's voice"
  - "Group the groups into 3–4 themes"
  - "Check them against the survey CSV"
  - "Write 3 \"How might we…\" questions"
starter: code/tasks/02-affinity-map/
done:
  - "Every note is in a named group"
  - "Top theme backed by a quote and a survey number"
notes: |
  Groups of 3–4, 20 minutes. Solution: code/solutions/02-affinity-map/. Walk around and push groups to name clusters as
  needs ("I need to trust you") rather than topics ("Payment").
```

::: task Task: Affinity map
In groups of 3–4, cut out the notes in `code/tasks/02-affinity-map/notes-to-cut-out.html`. Group them silently, name
each group in the user's voice, combine groups into 3–4 themes, check the themes against
`code/examples/04-research-data/survey-results.csv`, and write three "How might we…" questions.
:::

::: solution
`code/solutions/02-affinity-map/affinity-map-solution.html` shows one good result: (1) "Tell me the full price and the
delivery day before I commit"; (2) "Let me pay without an account, and don't make me type twice"; (3) "I need to trust
you before I pay"; (4) "Explain the product in my words"; (5) "Let me ask a person, fast"; plus a separate group for
company buyers (P2's invoice, P6). The survey confirms the ranking: 70% bought on a phone, 55% paid cash on delivery,
25 of 40 abandoned a cart, and the main reason was an unexpected delivery fee (9 of 25), then a forced account (5).
:::

```slide
type: diagram
title: Affinity mapping in four moves
steps:
  - caption: "**One note** per observation, with the participant code."
    nodes:
      - { id: n1, label: "“Why tell me at the end?” P1", x: 0, y: 0, w: 2.8, h: 0.9, style: mist }
      - { id: n2, label: "Forced account → left · P2", x: 0, y: 1.1, w: 2.8, h: 0.9, style: mist }
      - { id: n3, label: "COD since card fraud · P1", x: 0, y: 2.2, w: 2.8, h: 0.9, style: mist }
      - { id: n4, label: "Wants the exact day · P1", x: 0, y: 3.3, w: 2.8, h: 0.9, style: mist }
    edges: []
  - caption: "**Group** silently, then **name** each group in the user's voice."
    nodes:
      - { id: n1, label: "“Why tell me at the end?” P1", x: 0, y: 0, w: 2.8, h: 0.9, style: mist }
      - { id: n2, label: "Forced account → left · P2", x: 0, y: 1.1, w: 2.8, h: 0.9, style: mist }
      - { id: n3, label: "COD since card fraud · P1", x: 0, y: 2.2, w: 2.8, h: 0.9, style: mist }
      - { id: n4, label: "Wants the exact day · P1", x: 0, y: 3.3, w: 2.8, h: 0.9, style: mist }
      - { id: g1, label: "“Tell me the full price and day first”", x: 4.2, y: 0.5, w: 3.6, h: 1.0, style: teal }
      - { id: g2, label: "“Let me pay without an account”", x: 4.2, y: 1.7, w: 3.6, h: 0.9, style: teal }
      - { id: g3, label: "“I need to trust you before I pay”", x: 4.2, y: 2.9, w: 3.6, h: 0.9, style: teal }
    edges:
      - [n1, g1]
      - [n4, g1]
      - [n2, g2]
      - [n3, g3]
  - caption: "Combine into **themes**, count participants, write **How might we…**"
    nodes:
      - { id: n1, label: "“Why tell me at the end?” P1", x: 0, y: 0, w: 2.8, h: 0.9, style: mist }
      - { id: n2, label: "Forced account → left · P2", x: 0, y: 1.1, w: 2.8, h: 0.9, style: mist }
      - { id: n3, label: "COD since card fraud · P1", x: 0, y: 2.2, w: 2.8, h: 0.9, style: mist }
      - { id: n4, label: "Wants the exact day · P1", x: 0, y: 3.3, w: 2.8, h: 0.9, style: mist }
      - { id: g1, label: "“Tell me the full price and day first”", x: 4.2, y: 0.5, w: 3.6, h: 1.0, style: teal }
      - { id: g2, label: "“Let me pay without an account”", x: 4.2, y: 1.7, w: 3.6, h: 0.9, style: teal }
      - { id: g3, label: "“I need to trust you before I pay”", x: 4.2, y: 2.9, w: 3.6, h: 0.9, style: teal }
      - { id: th, label: "Theme: an honest, quick checkout · 5 of 6 people", x: 9.0, y: 1.2, w: 3.6, h: 1.4, style: accent }
    edges:
      - [n1, g1]
      - [n4, g1]
      - [n2, g2]
      - [n3, g3]
      - [g1, th]
      - [g2, th]
      - [g3, th]
notes: |
  The labels are real notes from the ShopLite teaching data. Naming groups as needs ("I need…") keeps the team focused
  on users rather than on features.
```

### Step 2: personas

A **persona** is a realistic description of a group of users, based on research, written as one person so the team
can remember and discuss them: "Would Layla understand this?" Personas were popularised by Alan Cooper in *The Inmates
Are Running the Asylum* (1999).

A good persona contains:

- A **name** and a short description (role, situation), plus the facts that matter for this product (devices, context).
- A short **quote** that sums them up, taken from a real participant.
- **Goals**: what they are trying to achieve.
- **Frustrations** (pain points): what gets in the way.
- **Behaviours**: what they actually do today.
- **What would help**: needs the product can meet.
- Optional **scales** ("price first ↔ trust first") to compare personas.
- A line on what it's **based on**: which participants, how many survey answers.

**Primary and secondary.** A product usually has one *primary* persona (the main target; the design must work for
them) and a few *secondary* ones (served, but not at the expense of the primary). For ShopLite: **Layla** (primary,
the remote worker on her phone), **Omar** (secondary, the careful gift buyer, see `code/examples/03-persona/`), and
possibly a company buyer.

**Persona mistakes**

- Invented details that come from no research ("loves yoga and lattes"). They distract and mislead.
- A stock photo: it adds bias (age, gender, looks) and nothing useful. Initials or a simple drawing are enough.
- Mixing two groups into one "average" persona who matches nobody.
- Making it once and never using it. Put personas on the wall and use their names in meetings.

![The top of Omar's persona sheet (code/examples/03-persona/persona-omar.html)](images/persona-omar-top.png)

```slide
type: bullets
title: What a persona contains
items:
  - "**Name**, role, context, devices"
  - "A real **quote**"
  - "**Goals**, **frustrations**, **behaviours**"
  - "**What would help**"
  - "**Based on**: which research"
  - "No invented hobbies, no stock photo"
visual:
  image: images/persona-omar-top.png
  alt: "Example persona sheet for Omar, the careful gift buyer"
notes: |
  Show the full sheet: code/examples/03-persona/persona-omar.html. Omar is a secondary persona; the class builds the
  primary one from the research data.
```

### Proto-personas and Jobs to Be Done

When there's no time or budget for research, teams sometimes write **proto-personas**: the team's best guess, written
down so it can be challenged. They are useful as a starting point *only* if they're labelled as assumptions and then
checked with real users.

**Jobs to Be Done (JTBD)** focuses on the situation and motivation rather than on who the person is:

> When **[situation]**, I want to **[motivation]**, so I can **[expected outcome]**.
>
> *When my mouse breaks before a week of client calls, I want to get a reliable replacement delivered quickly, so I can
> work without worrying.*

Personas and job stories work well together: the persona tells you who, the job story tells you what they're trying
to get done right now.

```slide
type: code
title: A job story
lang: text
file: job-story.txt
steps:
  - caption: "**When** the situation…"
    code: |
      When my mouse breaks before a week of client calls,
  - caption: "**I want** the motivation…"
    highlight: "2"
    code: |
      When my mouse breaks before a week of client calls,
      I want a reliable replacement delivered quickly,
  - caption: "**So I can** the outcome. The persona says *who*; the job says *what now*."
    highlight: "3"
    code: |
      When my mouse breaks before a week of client calls,
      I want a reliable replacement delivered quickly,
      so I can work without worrying.
notes: |
  Jobs to Be Done (Clayton Christensen, Alan Klement's job stories). Ask the class to write one job story for Omar.
```

::: deprecated Marketing personas and "the average user" → research-based personas and Jobs to Be Done
#### What it is
Personas made up in a meeting from demographics and marketing segments, often with a stock photo and invented hobbies:

```text
"Sara, 32, female, middle income, urban, loves yoga, coffee and travel, active on Instagram."
```

Or no persona at all: designing for "the average user", who is really the team's picture of themselves.

#### Why it's deprecated
Demographics rarely predict behaviour in a product: two 32-year-olds can shop in completely different ways. Invented
details make the persona feel real while being wrong, so the team trusts it too much. "The average user" hides the
differences that matter (phone vs laptop, first-time vs returning, with or without a disability).

#### What replaced it
**Research-based personas** built from patterns in real behaviour, goals and frustrations, saying what they're based on;
**proto-personas** clearly labelled as assumptions to test; and **Jobs to Be Done** job stories that describe the
situation and motivation:

```text
Layla (from P1, P3, P4 and 40 survey answers): shops on her phone at night, pays cash on delivery,
abandons when fees appear late. Job: "When my mouse breaks before a week of calls, I want a reliable
replacement delivered fast, so I can work without worrying."
```

#### When students will still meet it
Marketing and brand decks, older design documents, and teams that skipped research. When you see one, ask: "What is
this based on?" If the answer is "nothing", treat it as a proto-persona and test it.
:::

```slide
type: compare
title: Personas then and now
left:
  label: Deprecated
  color: danger
  title: Marketing persona
  items:
    - "Demographics: age, income, city"
    - "Invented hobbies, stock photo"
    - "Made in a meeting"
right:
  label: Modern
  color: teal
  title: Research-based
  items:
    - "**Goals, frustrations, behaviours**"
    - "Real quote, \"based on P1, P3, P4\""
    - "Plus job stories: **When… I want… so I can…**"
notes: |
  Ask: which details in a marketing persona would change a single design decision on ShopLite? Usually none.
```

### Step 3: empathy maps

An **empathy map** (from Dave Gray, XPLANE) captures what one persona experiences in one scenario, in four quadrants:

| Quadrant | Contains | Source |
|---|---|---|
| **Says** | Direct quotes | Observed |
| **Does** | Actions and behaviour | Observed |
| **Thinks** | Worries, beliefs, questions they may not say aloud | Interpretation |
| **Feels** | Emotions | Interpretation |

Below the quadrants, list **pains** (fears, frustrations, obstacles) and **gains** (what success looks like). Contradictions
are gold: Omar *says* "I don't mind paying more" but *thinks* "am I being cheated?" That tension points to a design
opportunity (show clear guarantees next to the price).

```slide
type: diagram
title: The empathy map
steps:
  - caption: "**Says** and **does**: what you observed."
    nodes:
      - { id: says, label: "Says · quotes", x: 0, y: 0, w: 5.4, h: 1.6, style: teal }
      - { id: thinks, label: "Thinks", x: 6.4, y: 0, w: 5.4, h: 1.6, style: mist }
      - { id: does, label: "Does · actions", x: 0, y: 2.0, w: 5.4, h: 1.6, style: teal }
      - { id: feels, label: "Feels", x: 6.4, y: 2.0, w: 5.4, h: 1.6, style: mist }
      - { id: p, label: "Persona", x: 5.15, y: 1.25, w: 1.5, h: 1.1, style: ink, shape: ellipse }
    edges: []
  - caption: "**Thinks** and **feels**: your interpretation. Then **pains** and **gains**."
    nodes:
      - { id: says, label: "Says · quotes", x: 0, y: 0, w: 5.4, h: 1.6, style: teal }
      - { id: thinks, label: "Thinks · worries", x: 6.4, y: 0, w: 5.4, h: 1.6, style: accent }
      - { id: does, label: "Does · actions", x: 0, y: 2.0, w: 5.4, h: 1.6, style: teal }
      - { id: feels, label: "Feels · emotions", x: 6.4, y: 2.0, w: 5.4, h: 1.6, style: accent }
      - { id: p, label: "Persona", x: 5.15, y: 1.25, w: 1.5, h: 1.1, style: ink, shape: ellipse }
      - { id: pain, label: "Pains", x: 0, y: 3.9, w: 5.4, h: 0.7, style: danger }
      - { id: gain, label: "Gains", x: 6.4, y: 3.9, w: 5.4, h: 0.7, style: teal }
    edges: []
notes: |
  Show code/examples/03-persona/empathy-map-omar.html. Point at the contradiction between "says" and "thinks".
```

### Step 4: customer journey maps

A **journey map** follows one persona through one scenario, stage by stage, with rows for what they **do**, **think**
and **feel**, and the **opportunities** for the design. The emotional line shows where the experience hurts most: that's
where design work pays off. `code/examples/03-persona/journey-map-omar.html` maps Omar buying headphones as a gift,
from "she needs them for exams" to the day they arrive. Notice how much of the journey happens **off the website**:
asking his son on WhatsApp, calling the courier.

![Omar's journey map (code/examples/03-persona/journey-map-omar.html)](images/journey-map-omar.png)

A related tool, the **service blueprint**, adds the backstage: what staff and systems do at each step (for example,
the warehouse and courier). It's how UX connects to operations.

```slide
type: bullets
title: The customer journey map
items:
  - "**One persona**, **one scenario**, five or so stages"
  - "Rows: **doing**, **thinking**, **feeling**, **opportunities**"
  - "The lowest emotional points are the best opportunities"
  - "Much of the journey happens **off the screen**"
visual:
  image: images/journey-map-omar.png
  alt: "Journey map: Omar buys a gift, five stages with doing, thinking, feeling and opportunities"
notes: |
  Walk through Omar's journey. Ask: which opportunities could ShopLite build? Which need the courier or support team?
```

```slide
type: lab
label: Task
title: "Task: persona and empathy map"
goal: Build ShopLite's primary persona from your affinity map.
tasks:
  - "Pick the biggest group of similar participants"
  - "Fill in the persona template from the data"
  - "Use a real quote; say what it's based on"
  - "Write a scenario; fill in the empathy map"
  - "Compare with Omar's example"
starter: code/tasks/03-persona-and-empathy-map/
done:
  - "Every line traces back to a note or a number"
  - "Company buyers kept separate"
notes: |
  Solution: Layla, in code/solutions/03-persona-and-empathy-map/. Reveal it only after groups present theirs.
```

::: task Task: Persona and empathy map
Using your affinity map, fill in `code/tasks/03-persona-and-empathy-map/persona-template.html` for ShopLite's primary
persona, then write one scenario and fill in `empathy-map-template.html`. Each group presents its persona in one minute.
:::

::: solution
`code/solutions/03-persona-and-empathy-map/persona-layla.html` and `empathy-map-layla.html`: **Layla Hassan**, 25–34, works
remotely, Alexandria, shops on her phone in the evening, pays cash on delivery. Quote (P1): "Why do you tell me at the end?
I felt tricked." Goals: a comfortable home office bit by bit, a fair price, knowing the full cost and delivery day.
Frustrations: late delivery fees, forced accounts, picky forms that clear on mobile, unclear returns. What would help:
total price and delivery day on the product page, guest checkout that remembers her address, forgiving fields,
plain-language specs and a clear returns promise. Based on P1, P3, P4 (parts of P2 and P5) and the survey.
:::

::: ar
البحث ينتج كومة ملاحظات، والـ synthesis يحولها إلى أدوات يستخدمها الفريق: affinity map ثم persona ثم empathy map ثم journey map.
في الـ affinity map: ملاحظة واحدة في كل ورقة، ثم تجميع صامت، ثم تسمية كل مجموعة بجملة على لسان المستخدم.
الـ persona وصف واقعي لمجموعة من المستخدمين مبني على البحث: الأهداف والإحباطات والسلوك وما يساعدهم، واقتباس حقيقي، وعلى أي بحث بُنيت.
ممنوع التفاصيل المخترعة والصور الجاهزة، وممنوع دمج مجموعتين في شخص "متوسط" لا يشبه أحداً.
مربع الـ Deprecated: الـ personas التسويقية المبنية على العمر والدخل فقط استُبدلت بـ personas مبنية على البحث و Jobs to Be Done.
الـ empathy map: يقول ويفعل (ملاحظة مباشرة)، يفكر ويشعر (تفسيرنا)، ثم الـ pains والـ gains.
الـ journey map يتبع persona واحدة في سيناريو واحد، وأقل النقاط عاطفياً هي أفضل فرص التحسين.
:::

```slide
type: section
title: Homework One
subtitle: A small research project with real people
```

## Homework One

Students run a small research project from start to finish (`code/assignments/homework-one/README.md`):

1. **Choose a topic**: a ShopLite feature (instalments, gift wrapping, comparing products, company orders), an everyday
   digital task (booking a doctor, ordering food, paying a bill), or their own idea.
2. **Plan** with `templates/research-plan.html`: goal, research questions, method, participants, interview questions.
3. **Interview three people** who match the target users, with consent.
4. **Synthesise** with an affinity map.
5. **Persona and empathy map** with the templates.
6. **Three insights**, each with evidence (a quote) and a "How might we…" question.

Hand in a PDF or a folder with the plan, anonymised notes, a photo or export of the affinity map, the persona, the
empathy map and the insights. The rubric (20 points) is in the README.

```slide
type: lab
label: Homework
title: "Homework one: research with real people"
goal: Plan, interview three people, and turn it into a persona.
tasks:
  - "Pick a topic (ShopLite feature or everyday task)"
  - "Research plan with the template"
  - "Interview 3 real users, with consent"
  - "Affinity map"
  - "Persona and empathy map"
  - "3 insights + \"How might we…\""
starter: code/assignments/homework-one/
done:
  - "Every persona line traces back to an interview"
  - "Notes anonymised"
notes: |
  Rubric in the README (20 points). Suggest interviewing family members only if they really are target users.
```

::: mistakes
- Asking "Would you use…?" and treating the answers as facts.
- Leading questions, or explaining and defending the design during an interview or test.
- Researching only with classmates and other developers.
- Using the words on the buttons in usability task scenarios ("Click Add to cart").
- Helping participants as soon as they hesitate, so you never see the problem.
- Treating five usability-test users as a statistic ("80% of users…").
- Personas with invented hobbies and stock photos; one "average" persona that mixes different groups.
- Doing research once at the start and never again.
- Starting with colours and fonts (surface) before knowing who the users are (strategy).
- Forgetting accessibility: designing only for a young person on a new phone in perfect light.
:::

::: discussion
1. Think of a product you use that has a beautiful UI and a frustrating UX. What exactly goes wrong?
2. ShopLite's survey says 55% pay cash on delivery. What would change in the design if it were 5%?
3. When is it acceptable to skip research and use a proto-persona?
4. A manager says: "Our users are everyone, we don't need personas." How do you respond?
5. Which "situational disabilities" have you experienced this week while using your phone?
6. Is "Only 2 left in stock!" always a dark pattern? When is it honest?
:::

::: quiz
1. What is the difference between UX and UI? Give a ShopLite example of each.
2. Name Nielsen's five components of usability.
3. Name the five stages of design thinking. Is it a straight line?
4. What does each diamond of the Double Diamond represent?
5. Write a "How might we…" question for this problem: customers abandon checkout when asked to create an account.
6. What does "you are not the user" mean? Name one related bias.
7. Give a permanent, temporary and situational example for "can't hear".
8. Which method tells you *what people do*: interviews or usability tests? Which tells you *how many*: interviews or surveys?
9. Rewrite this interview question: "Would you buy more if delivery were free?"
10. Why do usability tests often use about five participants per round?
11. What's the difference between a research-based persona and a proto-persona?
12. Which empathy-map quadrants are observed, and which are interpretation?
:::

::: answers
1. UX is the whole experience of trying to do something (can people check out easily and trust the price?); UI is what each screen looks like and how it responds (the button, the layout, the colours). UX: showing the delivery fee before checkout. UI: the fee is bold and aligned with the total.
2. Learnability, efficiency, memorability, errors (few, recoverable), satisfaction.
3. Empathise, define, ideate, prototype, test. No: teams loop back, for example from testing to defining the problem again.
4. The first diamond (discover, define) is about finding the right problem: designing the right thing. The second (develop, deliver) is about solving it well: designing the thing right.
5. For example: "How might we let people buy without creating an account?" or "How might we make creating an account worth it after the order?"
6. The team knows the product too well and isn't like real users, so their sense of "obvious" is misleading. Biases: false consensus, curse of knowledge, confirmation bias.
7. Permanent: deaf. Temporary: ear infection. Situational: a noisy metro or café.
8. Usability tests show what people do (interviews show what they say). Surveys tell you how many (interviews tell you why).
9. "Tell me about the last time the delivery cost affected what you bought." (Past behaviour, open, not hypothetical.)
10. Because about five users of one type find most of the usability problems; it's cheaper to fix and test again in several small rounds than to run one large test.
11. A research-based persona comes from patterns in real research and says what it's based on. A proto-persona is the team's assumption, written down to be tested.
12. Says and does are observed; thinks and feels are interpretation.
:::

```slide
type: quiz
question: "A participant says \"I always read the returns policy.\" In the usability test, she buys without opening it. What does this show?"
options:
  - "She was lying"
  - "The test was badly run"
  - "What people say and what they do can differ"
  - "Returns policies don't matter"
answer: 2
explain: "Attitudinal data (what people say) and behavioural data (what they do) often differ. That's why teams combine interviews or surveys with usability tests and analytics."
```

```slide
type: quiz
question: "Which interview question is best?"
options:
  - "Would you use a feature that compares products?"
  - "Don't you think our checkout is easy?"
  - "Tell me about the last time you compared two products before buying."
  - "Do you like the price and the design?"
answer: 2
explain: "It's open, neutral, about one thing, and about real past behaviour. The others are hypothetical, leading, or double-barrelled."
```

```slide
type: quiz
question: "Captions on videos were designed for deaf users. Who else benefits?"
options:
  - "Nobody, it's only for deaf users"
  - "People in a noisy café, people learning the language, people watching on mute"
  - "Only search engines"
  - "Only people with temporary hearing loss"
answer: 1
explain: "The persona spectrum: a solution for a permanent disability helps people with temporary and situational limitations too (the curb-cut effect)."
```

```slide
type: recap
items:
  - "UX is the whole experience; UI is what you see and touch"
  - "Design thinking: empathise, define, ideate, prototype, test, and loop"
  - "User-centred design: you are not the user; accessibility is part of it"
  - "Interviews tell you why, surveys how many, usability tests what people do"
  - "Affinity map → persona → empathy map → journey map"
  - "Personas from research, not demographics"
notes: |
  Next session: information architecture, wireframes and prototypes, interaction design, usability testing and the
  UI elements: layout, typography, colour and imagery. Remind them to start recruiting for homework one now.
```
