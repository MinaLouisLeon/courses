# Assignment: From prompt library to prompt templates

In Session 1 you wrote a personal prompt library. Now turn it into code.

## Requirements

1. In `prompts.js`, add **three** of your Session 1 prompts as template strings with `{{placeholders}}`, and a
   function for each that fills it with `fillTemplate()`.
2. At least **one** template asks for **JSON**. Write a zod schema for it in `schemas.js`.
3. In `prompts.test.js`, write tests (run with `node --test`):
   - each template lists the placeholders you expect (`placeholders()`),
   - each function throws when a value is missing,
   - your schema accepts one good example answer and rejects two bad ones.
4. In `NOTES.md`, write 5–10 lines: what changed when you turned your prompts into templates?

## Start

```bash
npm install
node --test      # the example test passes; add yours
```

## How it will be checked

| Criterion | Points |
|---|---|
| Three working templates with clear placeholders | 30 |
| One JSON template with a matching zod schema | 25 |
| Tests cover placeholders, missing values and the schema | 30 |
| NOTES.md shows reflection | 15 |
