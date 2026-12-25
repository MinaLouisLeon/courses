# Course 04: Principles of UX/UI Design

Two sessions that teach developers to design for real people: understand users through research, then structure,
sketch, prototype, test and style an interface. **ShopLite** is the case study throughout, with teaching research
data, two personas (Layla and Omar), and a heuristic evaluation of the real milestone 2 site.

| Session | Title | Guide | Slides | Exercises |
|---|---|---|---|---|
| 1 | Understanding UX and UI | `session-01/instructor-guide.pdf` | `session-01/slides.pptx` | `session-01/code/` |
| 2 | Information Architecture and Interaction Design | `session-02/instructor-guide.pdf` | `session-02/slides.pptx` | `session-02/code/` |
| — | Course project: ShopLite UX audit and redesign | `project/README.md` | — | uses both kits and `../shoplite/` |

Each session's source is `content.md`. Rebuild after editing:

```bash
npm run build -- 04-ux-ui
```

## Topics

**Session 1:** UX and UI (definitions, usability, Morville's honeycomb, Garrett's five planes, roles, business value) ·
design thinking (five stages, Double Diamond, POV statements, "How might we", Crazy 8s) · user-centred design (ISO
9241-210, "you are not the user", mental models, accessibility and inclusive design, deceptive patterns) · research
methods (qualitative vs quantitative, say vs do; interviews, surveys, usability testing; other methods; ethics and
consent) · synthesis (affinity maps, personas, Jobs to Be Done, empathy maps, journey maps)

**Session 2:** information architecture (organisation, labelling, navigation, search; sitemaps, user flows, card sorting,
tree testing) · wireframing and prototyping (fidelity, wireframes, prototype types, tools, AI tools, handoff, design
systems) · interaction design (Norman's principles, Fitts, Hick, Jakob, Tesler, response times, states,
microinteractions, errors, forms) · usability testing and iteration (test plans, metrics, SUS, severity, heuristic
evaluation, RITE, A/B tests, accessibility testing) · UI elements (layout and Gestalt, typography, colour and contrast,
imagery, style tiles; WCAG 2.2)

## Deprecated → Modern boxes

| Session | Deprecated | Replaced by |
|---|---|---|
| 1 | "Big design up front" (waterfall specs and pixel-perfect sign-off) | Iterative design thinking and Lean UX |
| 1 | Marketing / demographic personas and "the average user" | Research-based personas, labelled proto-personas, Jobs to Be Done |
| 2 | Hover-only menus, hamburgers on desktop, icon-only "mystery meat" navigation | Visible, labelled navigation; tab bars; click/keyboard disclosure menus |
| 2 | Adobe XD, Sketch + InVision + Zeplin export chains | One shared Figma or Penpot file with Dev Mode / inspect and tokens |
| 2 | WCAG 2.0 / 2.1 | WCAG 2.2 (2023); WCAG 3 is still a draft |

## Exercises

| Session | In class | Assignment |
|---|---|---|
| 1 | UX vs UI demo; fix interview questions; affinity map from 6 interviews; persona and empathy map (solution: Layla) | Homework one: research with 3 real people → persona, empathy map, insights |
| 2 | Card sort → navigation; heuristic evaluation of ShopLite; practical lab: track and return an order | Homework two: sitemap, wireframes, prototype, test with 3 people, iterate, style tile |

## Using the materials

- Everything opens in a browser. Worksheets print on A4: Chrome or Edge, margins **None**, **Background graphics** on.
- Research data (`session-01/code/examples/04-research-data/`, `session-02/code/examples/02-card-sort/results.csv`) is
  fictional teaching data, labelled as such.
- The heuristic-evaluation task needs ShopLite running: `cd shoplite`, `npm start`.
- Students can use Figma (free plan) or Penpot (free, open source) instead of the HTML wireframe kit; nothing in the
  course depends on a paid tool.

## Beyond the outline

Added because modern product teams need them: inclusive design and the persona spectrum, deceptive patterns, Jobs to Be
Done, journey maps, card sorting and tree testing, design tokens and handoff, AI design tools (with their limits),
WCAG 2.2, the System Usability Scale with a calculator, and severity-rated findings reports.
