import { placeholders } from "../lib/template.js";

export default function TemplateEditor({ draft, onChange, values, onValuesChange, onRun, onSave, running }) {
  const vars = placeholders(draft.template);
  const set = (field) => (e) => onChange({ ...draft, [field]: e.target.value });

  return (
    <form className="panel editor" onSubmit={(e) => { e.preventDefault(); onRun(); }}>
      <label htmlFor="tpl-name">Name</label>
      <input id="tpl-name" value={draft.name} onChange={set("name")} />

      <label htmlFor="tpl-text">Template <span className="muted small">(use {"{{placeholders}}"})</span></label>
      <textarea id="tpl-text" className="mono" rows={10} value={draft.template} onChange={set("template")} />

      <div className="row">
        <div>
          <label htmlFor="tpl-output">Output</label>
          <select id="tpl-output" value={draft.output} onChange={set("output")}>
            <option value="text">Text</option>
            <option value="json">JSON (validated)</option>
          </select>
        </div>
        {draft.output === "json" && (
          <div className="grow">
            <label htmlFor="tpl-fields">Fields <span className="muted small">(name: type, one per line)</span></label>
            <textarea id="tpl-fields" className="mono" rows={3} value={draft.fields} onChange={set("fields")}
              placeholder={"title: string\ntags: string[]\nlevel: easy|medium|hard"} />
          </div>
        )}
      </div>

      {vars.length > 0 && (
        <fieldset>
          <legend>Variables</legend>
          {vars.map((v) => (
            <div key={v}>
              <label htmlFor={`var-${v}`}>{v}</label>
              <textarea id={`var-${v}`} rows={2} value={values[v] ?? ""}
                onChange={(e) => onValuesChange({ ...values, [v]: e.target.value })} />
            </div>
          ))}
        </fieldset>
      )}

      <div className="actions">
        <button type="submit" disabled={running}>{running ? "Running…" : "Run prompt"}</button>
        <button type="button" className="secondary" onClick={onSave}>Save as my template</button>
      </div>
    </form>
  );
}
