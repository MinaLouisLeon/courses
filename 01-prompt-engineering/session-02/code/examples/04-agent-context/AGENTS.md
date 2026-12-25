# Project guide for AI coding agents

<!-- Coding agents read a file like this at the start of every task.
     Different tools look for different names: AGENTS.md, CLAUDE.md, .github/copilot-instructions.md,
     .cursor/rules ... Check your tool's docs. The content is the same idea everywhere. -->

## Project
ShopLite: an online shop. React 19 + Vite front end, Express API in `/server`.

## Commands
- `npm run dev`: start the app
- `npm test`: run tests (Vitest + React Testing Library)
- `npm run lint`: ESLint. Must pass before you finish.

## Code style
- Function components and hooks only. No class components.
- CSS modules for styling (`Component.module.css`). No inline styles, no new UI libraries.
- Name components in PascalCase, hooks `useSomething`, one component per file.
- Every user-visible string goes in `src/i18n/en.json`.

## Folder structure
- `src/components/`: reusable UI
- `src/pages/`: one folder per route
- `src/store/`: Redux Toolkit slices
- `src/api/`: all `fetch` calls. Components never call `fetch` directly.

## Rules
- Do not add npm packages without asking.
- Do not change files in `src/api/generated/`.
- Write or update tests for every change.
- Never put API keys or secrets in front-end code.
