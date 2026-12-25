// A small library of prompt templates. Each one is plain text with {{placeholders}},
// plus a function that fills it. Keeping prompts in code means they are versioned, reviewed and tested.
import { fillTemplate } from "./template.js";

export const EXPLAIN_ERROR = `You are a patient React mentor.

I get this error:
<error>
{{error}}
</error>

In this code:
<code>
{{code}}
</code>

Explain in simple words why it happens, then show the fixed code.`;

export const NEW_COMPONENT = `You are a React developer. Our project uses {{stack}}.

Write a {{name}} component.
Props: {{props}}
Requirements:
{{requirements}}

Format: {{name}}.jsx and {{name}}.module.css in separate code blocks. Code only.`;

export const explainErrorPrompt = (values) => fillTemplate(EXPLAIN_ERROR, values);
export const newComponentPrompt = (values) => fillTemplate(NEW_COMPONENT, values);
