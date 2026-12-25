# Prompt Lab: starter

The **server is finished** (`server/`): it lists templates, fills them, calls the model and validates JSON.
You build the **React client** in `src/`, following the milestones in `../README.md`.

Already done for you: `src/api.js` (`getTemplates`, `runPrompt`), `src/lib/template.js` (`placeholders`,
`fillTemplate`), `src/components/TemplateList.jsx` and the styles.

## Run it

```bash
npm install
npm run dev
```

This starts the API on port 3001 and the React app (open the URL Vite prints, usually http://localhost:5173).

By default the app uses a **mock model**, so it works with no API key. To use a real model, copy `.env.example`
to `.env` and pick a provider:

| Provider | Settings in `.env` | Cost |
|---|---|---|
| Mock (default) | `LLM_PROVIDER=mock` | free, fake answers |
| Anthropic (Claude) | `LLM_PROVIDER=anthropic`, `ANTHROPIC_API_KEY=...` | paid API |
| OpenAI | `LLM_PROVIDER=openai`, `OPENAI_API_KEY=...`, `LLM_MODEL=...` | paid API |
| Ollama (local) | `LLM_PROVIDER=openai`, `LLM_BASE_URL=http://localhost:11434/v1`, `LLM_MODEL=llama3.2` | free, runs on your PC |

Restart `npm run dev` after changing `.env`. **Never commit `.env`**: it is in `.gitignore`.
Set `MOCK_BAD_JSON=1` to make the mock return broken JSON first, so you can watch validation and retry.

## How it fits together

```
React (src/)  --POST /api/...-->  Express (server/)  --HTTPS + API key-->  LLM provider
                                   builds the prompt from a template
                                   validates the JSON answer with zod
```

The API key and the prompt live **on the server**. The browser never sees them.
