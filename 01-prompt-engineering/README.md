# Course 01: Prompt Engineering

Two sessions on writing prompts that get useful, reliable answers, using AI safely in everyday React work, and
building AI features into React apps.

| Session | Title | Guide | Slides | Code |
|---|---|---|---|---|
| 1 | Introduction to Prompt Engineering | `session-01/instructor-guide.pdf` | `session-01/slides.pptx` | `session-01/code/` |
| 2 | Advanced Prompt Engineering Techniques | `session-02/instructor-guide.pdf` | `session-02/slides.pptx` | `session-02/code/` |
| — | Course project: Prompt Lab | `project/README.md` | — | `project/starter/`, `project/reference/` |

Each session's source is `content.md`. Rebuild the PDF and the deck after editing it:

```bash
npm run build -- 01-prompt-engineering
```

## Topics

**Session 1:** what prompts are · how LLMs work · prompt structure (Role, Context, Task, Format) ·
zero-shot vs few-shot · iterating on prompts · using AI in a React workflow

**Session 2:** chain-of-thought · prompt templates · structured output (JSON) · coding agents and AI in the editor ·
reviewing AI-written code safely · calling an LLM API from a React app

The official outline names only the two session titles, so these topics were written for this course.
Angular references in the outline were replaced with React.

## Deprecated → Modern boxes

| Session | Deprecated | Replaced by |
|---|---|---|
| 1 | Completion-style prompts (GPT-3 era) | Chat messages with roles (`system`, `user`, `assistant`) |
| 2 | Pulling values out of free text with regex | Structured JSON output validated with a schema |

## Labs and assignments

| | Lab 1 | Lab 2 | Assignment |
|---|---|---|---|
| Session 1 | Prompt makeover (rewrite 5 weak prompts) | AI-assisted `ProductCard` + review checklist | Personal prompt library |
| Session 2 | Review AI-written code (find 6+ problems) | AI review summariser (write template + schema) | Turn the library into tested templates |

## Running the apps

All apps need **Node.js 20.12+**. Run `npm install` then `npm run dev` in the app folder.
The AI apps work **without an API key** (mock model). To use a real model, copy `.env.example` to `.env` and choose
Anthropic, OpenAI, or Ollama (free, local).

Students reach React and Node.js later in the track, so in this course the servers and most of the React code are
provided. Labs focus on the prompt layer: templates, schemas and review.
