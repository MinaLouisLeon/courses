import { fillTemplate } from "./template.js";

// Example: replace this with prompts from your Session 1 library.
export const EXPLAIN_ERROR = `You are a patient React mentor.
Explain this error in simple words, then show the fixed code.

<error>{{error}}</error>
<code>
{{code}}
</code>`;

export const explainErrorPrompt = (values) => fillTemplate(EXPLAIN_ERROR, values);

// TODO: add your three templates here.
