import { useEffect, useState } from "react";
import { getTemplates, runPrompt } from "./api.js";
import { useLocalStorage } from "./hooks/useLocalStorage.js";
import TemplateList from "./components/TemplateList.jsx";
import TemplateEditor from "./components/TemplateEditor.jsx";
import PromptPreview from "./components/PromptPreview.jsx";
import ResultPanel from "./components/ResultPanel.jsx";
import HistoryList from "./components/HistoryList.jsx";

const EMPTY = { id: null, name: "New template", template: "", output: "text", fields: "" };

export default function App() {
  const [builtIn, setBuiltIn] = useState([]);
  const [custom, setCustom] = useLocalStorage("promptlab.templates", []);
  const [history, setHistory] = useLocalStorage("promptlab.history", []);
  const [draft, setDraft] = useState(EMPTY);
  const [values, setValues] = useState({});
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    getTemplates()
      .then((list) => {
        setBuiltIn(list);
        if (list[0]) setDraft(list[0]);
      })
      .catch((e) => setError(`Could not load templates: ${e.message}. Is the server running?`));
  }, []);

  function select(t) {
    setDraft(t);
    setValues({});
    setResult(null);
    setError(null);
  }

  async function run() {
    setRunning(true);
    setError(null);
    try {
      const res = await runPrompt({ template: draft.template, values, output: draft.output, fields: draft.fields });
      setResult(res);
      const entry = { id: crypto.randomUUID(), at: Date.now(), name: draft.name, draft, values, result: res };
      setHistory((h) => [entry, ...h].slice(0, 10));
    } catch (e) {
      setError(e.message);
    } finally {
      setRunning(false);
    }
  }

  function save() {
    const id = draft.id && custom.some((t) => t.id === draft.id) ? draft.id : crypto.randomUUID();
    const saved = { ...draft, id };
    setCustom((list) => [saved, ...list.filter((t) => t.id !== id)]);
    setDraft(saved);
  }

  function openHistory(h) {
    setDraft(h.draft);
    setValues(h.values);
    setResult(h.result);
    setError(null);
  }

  return (
    <main className="app">
      <header>
        <h1>Prompt Lab</h1>
        <p className="sub">Write prompt templates, fill the variables, run them, and validate JSON answers.</p>
      </header>
      <div className="grid">
        <TemplateList builtIn={builtIn} custom={custom} selectedId={draft.id} onSelect={select}
          onNew={() => select({ ...EMPTY })} onDelete={(id) => setCustom((l) => l.filter((t) => t.id !== id))} />
        <TemplateEditor draft={draft} onChange={setDraft} values={values} onValuesChange={setValues}
          onRun={run} onSave={save} running={running} />
        <div className="stack">
          <PromptPreview template={draft.template} values={values} />
          <ResultPanel result={result} error={error} />
          <HistoryList items={history} onOpen={openHistory} onClear={() => setHistory([])} />
        </div>
      </div>
    </main>
  );
}
