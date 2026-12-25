# Example 3: Structured output (JSON)

When your **code** uses the model's answer, ask for JSON and **validate** it before using it.

```bash
npm install
node demo.js
```

The demo validates five realistic model answers against a zod schema: two pass, three fail with a clear reason.

| File | What it shows |
|---|---|
| `schema.js` | the zod schema and the matching format instructions for the prompt |
| `parse.js` | getting the JSON out of an answer that has code fences or extra text |
| `demo.js` | validating good and bad answers |

Many providers also offer a built-in **structured output / JSON mode** where you send a JSON Schema and the API
guarantees the shape. Use it when your provider has it, and **still validate** in your code.
