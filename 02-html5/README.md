# Course 02: HTML5 Essentials

Four sessions that take students from "what is HTML?" to accessible, valid, multi-page sites with forms, media,
graphics and offline support. The course project is milestone 1 of **ShopLite**, the store students keep building
through the whole track.

| Session | Title | Guide | Slides | Code |
|---|---|---|---|---|
| 1 | Introduction to HTML5 | `session-01/instructor-guide.pdf` | `session-01/slides.pptx` | `session-01/code/` |
| 2 | Useful Tags | `session-02/instructor-guide.pdf` | `session-02/slides.pptx` | `session-02/code/` |
| 3 | Forms and Multimedia | `session-03/instructor-guide.pdf` | `session-03/slides.pptx` | `session-03/code/` |
| 4 | Advanced HTML5 Features | `session-04/instructor-guide.pdf` | `session-04/slides.pptx` | `session-04/code/` |
| — | Course project: ShopLite milestone 1 | `project/README.md` | — | `project/starter/`, reference in `../shoplite/` |

Each session's source is `content.md`. Rebuild the PDFs and decks after editing:

```bash
npm run build -- 02-html5
```

## Topics

**Session 1:** the evolution of HTML · how page requests work · browser options · editors · VS Code · the DOM ·
HTML5 tags and syntax · semantic tags

**Session 2:** a template page in VS Code · images (formats, responsive images, `<picture>`, `<figure>`) · accessible
images · hyperlinks · useful tags (lists, tables, text-level tags, `<details>`, `<dialog>`) · the accessible web ·
validating · hosting (GitHub Pages, Netlify) · demo

**Session 3:** creating forms · input types and attributes · validation (attributes and the Constraint Validation API) ·
handling submissions (GET/POST, `fetch` + `FormData`) · audio and video · custom media controls · accessible forms and
media · lab

**Session 4:** canvas graphics and animation · SVG · geolocation and maps · offline web apps (AppCache → service
workers, manifest, PWA) · localStorage and sessionStorage · drag and drop · web workers · lab

## Deprecated → Modern boxes

| Session | Deprecated | Replaced by |
|---|---|---|
| 1 | Presentational HTML (`<font>`, `<center>`, `bgcolor`…) | CSS and semantic elements |
| 2 | Old text and layout tags (`<acronym>`, `<tt>`, layout tables, `border`/`align` attributes) | Semantic elements and CSS |
| 3 | Flash and plugins (`<object>`/`<embed>` for media) | Native `<video>` and `<audio>` |
| 4 | AppCache | Service workers + Cache Storage |
| 4 | Web SQL Database | IndexedDB |

## Labs and assignments

| Session | In class | Assignment |
|---|---|---|
| 1 | "About me" page; rewrite a `<div>` page with semantic tags | Personal profile page |
| 2 | Product page; fix and validate a broken page | Multi-page site, validated and hosted |
| 3 | Lab: Tech Day registration page (captioned video, validated form, audio) | Customer feedback survey |
| 4 | Lab: ShopLite Sketch (canvas drawing app that saves and works offline) | Offline task board |

## Running the code

- Most examples open with **Live Server** in VS Code. Session 4's APIs (geolocation, service workers, workers) need
  `http://localhost`, not a double-clicked file.
- Session 3's submission examples, its lab, and ShopLite include a tiny Node.js server (`node server.js`, no install).
- Every page is checked with **html-validate** (config in the repo's `.htmlvalidate.json`). Files named `broken.html`
  or `bad.html`, and the starter of the "fix and validate" task, contain errors on purpose.

## Beyond the outline

Added because a modern React developer needs them: responsive images with WebP and `<picture>`, accessibility in every
session, `fetch` + `FormData`, captions and subtitles, `prefers-reduced-motion`, service workers and the web app
manifest (PWA), keyboard alternatives for drag and drop, and the ShopLite project.
