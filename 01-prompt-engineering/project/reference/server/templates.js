// Built-in templates shown in Prompt Lab. Students can add their own in the app (saved in the browser).
export const builtInTemplates = [
  {
    id: "explain-error",
    name: "Explain an error",
    output: "text",
    template: `You are a patient React mentor.

I get this error:
<error>
{{error}}
</error>

In this code:
<code>
{{code}}
</code>

Explain in simple words why it happens, then show the fixed code.`,
    fields: "",
  },
  {
    id: "product-copy",
    name: "Product copy (JSON)",
    output: "json",
    template: `Write marketing copy for the product below.
Use only the facts given. Friendly tone. Description at most 50 words.

<product>{{name}}</product>
<facts>
{{facts}}
</facts>`,
    fields: "tagline: string\ndescription: string\nkeywords: string[]",
  },
  {
    id: "commit-message",
    name: "Commit message (few-shot)",
    output: "text",
    template: `Write a commit message for the change below. Follow the format of the examples exactly.

Change: added a loading spinner to the product list
Commit: feat(products): show spinner while products load

Change: fixed the cart total ignoring discounts
Commit: fix(cart): apply discounts before calculating total

Change: {{change}}
Commit:`,
    fields: "",
  },
  {
    id: "classify-ticket",
    name: "Classify a support ticket (JSON)",
    output: "json",
    template: `Classify the customer support message below for an online shop.

<message>
{{message}}
</message>`,
    fields: "category: shipping|payment|product|account|other\nurgent: boolean\nsummary: string",
  },
];
