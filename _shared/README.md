# Build pipeline & content format

Every session is written **once** in `content.md`. The build turns it into:

- `instructor-guide.pdf` — English guide with Arabic notes, talking points per slide, boxes, code
- `slides.pptx` — English deck with Morph transitions, click-by-click animations and speaker notes

## Setup (once)

Requires **Node.js 20+** and **Google Chrome or Microsoft Edge** (used to print the PDF).

```bash
npm install
```

If the browser is installed somewhere unusual, set `CHROME_PATH` to its executable.

## Build

```bash
npm run build -- 08-react/session-01            # one session
npm run build -- 08-react                       # every session in a course
npm run build -- --all                          # everything
npm run build -- 08-react/session-01 --only pptx  # just the deck (or --only pdf)
npm run build:sample                            # the Phase 0 style sample
```

The build prints the outline coverage for each guide and warns about any outline topic that has no section.

## Folder layout

```
_shared/
  build/      build.mjs (CLI) · parse.mjs · pptx.mjs · pdf.mjs · ooxml.mjs · highlight.mjs
  theme/      tokens.mjs (colours, fonts, motion) · guide.css (PDF styles)
  samples/    phase0-sample/content.md — every slide type and box in one file
NN-course/session-NN/
  content.md  instructor-guide.pdf  slides.pptx  code/
```

To restyle everything, edit `theme/tokens.mjs` (and the matching variables at the top of `guide.css`) and rebuild.

---

## content.md

### Front matter

```yaml
---
track: React Track
course: React              # full course name
courseShort: React         # used in slide kickers and the PDF footer
courseNo: "08"
session: 1
title: React Fundamentals
subtitle: Optional line under the title
glyph: "</>"               # big symbol in the title-slide circle
version: "1.0"
objectives: [ ... ]        # "Session at a glance" page
prerequisites: [ ... ]
materials: [ ... ]         # optional, has a sensible default
outline:                   # topics from the official outline: each must match an ## heading
  - JSX syntax
flow: [Warm-up, Concepts, Demo, Lab, Recap]   # suggested order, no timings
titleNotes: Talking points for the auto title slide
agendaNotes: Talking points for the auto agenda slide
variants: [jest, vitest]   # optional: builds one PDF + deck per variant
---
```

The **title** and **agenda** slides are generated automatically (the agenda lists the `section` slides).
Set `agenda: false` to skip the agenda.

### Body

- `# Heading` — big part (starts a new page in the PDF)
- `## Heading` — one topic; listed in Contents and matched against `outline`
- Normal Markdown: lists, tables, links, code fences (` ```jsx title=App.jsx `)
- Inline in slides: `**bold**`, `*italic*`, `` `code` ``

### Boxes (PDF only)

```
::: ar                     Arabic instructor notes (right-to-left)
::: deprecated Title       Deprecated → Modern box; use four #### headings:
                           What it is / Why it's deprecated / What replaced it / Where you'll still see it
::: demo Title             live demo script
::: mistakes               common student mistakes
::: tip | warning | discussion | lab Title | task Title | solution | quiz | answers
:::                        closes any box
```

### Variants

```
@only jest
Jest-only Markdown (and slide blocks)
@end
```

A slide block can also carry `only: vitest`.

### Slides

A fenced block with the language `slide` holds one slide in YAML. Every slide can have `notes:` (speaker notes;
also printed in the guide as the slide's talking points) and `build: false` to switch off its click animations.

| type | fields | animation |
|---|---|---|
| `section` | `title`, `subtitle`, `number` | Morph: circle grows into the section number |
| `bullets` | `title`, `lead`, `items` (nested list = sub-bullets), `numbered`, `visual` | one bullet per click |
| `cards` | `title`, `lead`, `cards: [{title, text, icon, color: accent\|teal\|danger}]` (2–4) | one card per click |
| `code` | `title`, `lang`, `file`, `size`, `layout: wide\|side` (auto: wide when lines are long), `steps: [{code, highlight: "2-4,7", caption, notes, title, file}]` | **Morph by word** between steps |
| `diagram` | `title`, `steps: [{caption, nodes: [{id, label, x, y, w, h, style, shape}], edges: [[from, to, label]]}]` | **Morph** between steps (same `id` = same box) |
| `compare` | `title`, `left` / `right`: `{label, color, title, items \| code, lang, file}` | left, then right |
| `demo` | `title`, `steps`, `terminal`, `lang`, `file`, `label` | one step per click |
| `lab` | `title`, `goal`, `tasks`, `starter`, `done`, `label` | one task per click |
| `quiz` | `title`, `question`, `options` (2–4), `answer` (0-based), `explain` | click reveals the answer |
| `statement` | `text`, `sub`, `big`, `mono` | sub-line on click |
| `recap` | `title`, `items` | one item per click |

`visual` (on `bullets`): `{ code, lang, file, highlight }` · `{ callout, caption, size, mono }` · `{ image, alt }` (path relative to the session folder).

Diagram coordinates are inches; the whole drawing is centred automatically. Node `style`: `accent`, `teal`, `ink`, `danger`, `mist`, `outline`.

### How Morph works here

Every slide after the first uses the **Morph** transition. Shapes that should travel between slides share a name
starting with `!!` (the tangerine circle, kicker, title, code panel…), so PowerPoint moves and resizes them
instead of cutting. Morph needs **PowerPoint 2019 / Microsoft 365**; older versions and other apps show a fade.
