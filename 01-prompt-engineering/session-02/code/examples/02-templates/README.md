# Example 2: Prompt templates

A **prompt template** is a prompt with placeholders for the parts that change. In an app, templates live in code,
so they are versioned in Git, reviewed like code and tested.

```bash
node demo.js      # fill a template and see what happens when a value is missing
node --test       # run the tests
```

| File | What it shows |
|---|---|
| `template.js` | `fillTemplate()` and `placeholders()`, about 15 lines |
| `prompts.js` | two templates and the functions that fill them |
| `template.test.js` | tests: placeholders, filling, missing values, delimiters |

**Why throw on a missing value?** A prompt with a leftover `{{code}}` still "works": the model answers anyway,
but the answer is useless. Failing loudly finds the bug immediately.
