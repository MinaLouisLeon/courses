# Example 6: Calling an LLM from a React app

A product description generator for ShopLite: type a product name and some facts, get a tagline, a description and
search keywords back as validated JSON.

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

## Files to read, in order

1. `src/App.jsx`: form, loading state, error state, result
2. `src/api.js`: the only place that calls `fetch`
3. `server/index.js`: the `/api/describe` route: validate input → build prompt → call model → validate output
4. `server/prompts.js`: the prompt template and the zod schema
5. `server/lib/json.js`: parse JSON, validate, retry once with the error message
6. `server/lib/llm.js`: the actual HTTP call to the provider
