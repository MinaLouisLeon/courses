export default function TemplateList({ builtIn, custom, selectedId, onSelect, onNew, onDelete }) {
  const item = (t, removable) => (
    <li key={t.id}>
      <button type="button" className={`tpl ${t.id === selectedId ? "active" : ""}`} onClick={() => onSelect(t)}>
        <span>{t.name}</span>
        <small>{t.output === "json" ? "JSON" : "text"}</small>
      </button>
      {removable && (
        <button type="button" className="icon" aria-label={`Delete ${t.name}`} onClick={() => onDelete(t.id)}>×</button>
      )}
    </li>
  );

  return (
    <nav className="panel sidebar" aria-label="Templates">
      <h2>Templates</h2>
      <ul className="list">{builtIn.map((t) => item(t, false))}</ul>
      <h3>My templates</h3>
      {custom.length ? <ul className="list">{custom.map((t) => item(t, true))}</ul> : <p className="muted small">None yet.</p>}
      <button type="button" className="secondary" onClick={onNew}>+ New template</button>
    </nav>
  );
}
