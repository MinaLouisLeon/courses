import { useEffect, useState } from "react";
import { getTemplates } from "./api.js";
import TemplateList from "./components/TemplateList.jsx";

// Prompt Lab starter. The server is finished; build the client step by step (see ../README.md).
export default function App() {
  const [builtIn, setBuiltIn] = useState([]);
  const [selected, setSelected] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    getTemplates()
      .then(setBuiltIn)
      .catch((e) => setError(`Could not load templates: ${e.message}. Is the server running?`));
  }, []);

  return (
    <main className="app">
      <header>
        <h1>Prompt Lab</h1>
        <p className="sub">Write prompt templates, fill the variables, run them, and validate JSON answers.</p>
      </header>
      {error && <p className="error">{error}</p>}
      <div className="grid">
        <TemplateList builtIn={builtIn} custom={[]} selectedId={selected?.id} onSelect={setSelected}
          onNew={() => {}} onDelete={() => {}} />

        {/* Milestone 2: a TemplateEditor for the selected template (name, template text, output type, fields) */}
        {/* Milestone 3: variables form generated from placeholders(), and a live prompt preview */}
        {/* Milestone 4: Run button -> runPrompt() -> ResultPanel with loading and error states */}
        {/* Milestone 5: save custom templates and the last 10 runs in localStorage */}
        <section className="panel">
          <h2>{selected ? selected.name : "Pick a template"}</h2>
          {selected && <pre className="preview mono">{selected.template}</pre>}
        </section>
      </div>
    </main>
  );
}
