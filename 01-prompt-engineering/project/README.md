# Course project: Prompt Lab

Build **Prompt Lab**, a small React app for writing, testing and reusing prompt templates. It brings together
everything from the course: RCTF prompts, few-shot examples, templates with placeholders, structured JSON output,
validation, and keeping secrets on the server.

| Folder | |
|---|---|
| `starter/` | Finished server + client skeleton. **Students start here.** |
| `reference/` | Complete reference solution for the instructor. |

Both run with `npm install` then `npm run dev`, and work without an API key (mock model).

## What the finished app does

1. Lists built-in templates (from the server) and the user's own templates.
2. Edits a template: name, text with `{{placeholders}}`, output type (text or JSON) and, for JSON, a list of fields.
3. Generates an input for every placeholder automatically and shows a **live preview** of the final prompt.
4. Runs the prompt through the server and shows the answer. JSON answers are validated; the app shows when a retry
   was needed.
5. Saves custom templates and the last 10 runs in `localStorage`, so they survive a refresh.

## Milestones

| # | Milestone | Done when |
|---|---|---|
| 1 | Run the starter | Built-in templates appear in the sidebar; clicking one shows its text |
| 2 | Template editor | Name, template, output type and fields can be edited for the selected template |
| 3 | Variables + preview | One input per `{{placeholder}}`; preview updates as you type and lists missing values |
| 4 | Run | "Run prompt" calls `runPrompt()`; loading, error and result states all work; JSON is pretty-printed |
| 5 | Persistence | "Save as my template" and history (last 10 runs) survive a page refresh |
| 6 | Your templates | Add three templates of your own, including one JSON template and one few-shot template |

**Stretch goals:** compare two providers side by side; export/import templates as a JSON file; count characters
and estimate tokens in the preview.

## Rules

- No API keys in the client. All model calls go through the server.
- Components never call `fetch` directly; use `src/api.js`.
- Accessible forms: every input has a label; buttons are real `<button>` elements.

## Grading

| Criterion | Points |
|---|---|
| Milestones 1–4 work | 40 |
| Milestone 5: persistence | 15 |
| Milestone 6: three good templates (RCTF, one JSON, one few-shot) | 20 |
| Code quality: small components, clear names, no console errors | 15 |
| Accessibility and error handling | 10 |

## Presentation (5 minutes)

Show one template you wrote, run it, explain one problem you met with the model's answers and how you fixed the prompt.
