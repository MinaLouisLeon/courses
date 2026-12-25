# Example 4: Iterating on a prompt (a prompt log)

Goal: a prompt that writes **short, friendly product descriptions** for an online shop.

| Version | Prompt change | Result | Problem |
|---|---|---|---|
| v1 | "Write a description for this product: {{name}}" | 3 paragraphs, invented features | Too long, made things up |
| v2 | + "Use only the facts below" + a facts list | Correct facts, still 150+ words | Too long |
| v3 | + "Maximum 40 words, one paragraph" | Good length, tone too formal | Tone |
| v4 | + "Friendly tone, speak to the customer as 'you'" | Good | Run 3 more times to confirm |

## Final prompt (v4)

```text
Write a product description for an online shop.
Use only the facts below. Do not invent features.
Maximum 40 words, one paragraph, friendly tone, speak to the customer as "you".

Product: {{name}}
Facts:
{{facts}}
```

**Rules we followed:** change one thing at a time, and run every version more than once.
