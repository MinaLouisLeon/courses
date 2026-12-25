import { fillTemplate } from "../lib/template.js";

// Shows the prompt exactly as it will be sent, or which variables are still missing.
export default function PromptPreview({ template, values }) {
  let text, missing = null;
  try {
    text = fillTemplate(template, values);
  } catch (e) {
    missing = e.message;
  }
  return (
    <section className="panel">
      <h2>Prompt preview</h2>
      {missing ? <p className="muted">{missing}</p> : <pre className="mono preview">{text}</pre>}
    </section>
  );
}
