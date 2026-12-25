export default function HistoryList({ items, onOpen, onClear }) {
  return (
    <section className="panel">
      <div className="row between">
        <h2>History</h2>
        {items.length > 0 && <button type="button" className="link" onClick={onClear}>Clear</button>}
      </div>
      {items.length === 0 ? (
        <p className="muted small">Your last 10 runs will appear here.</p>
      ) : (
        <ul className="list">
          {items.map((h) => (
            <li key={h.id}>
              <button type="button" className="tpl" onClick={() => onOpen(h)}>
                <span>{h.name}</span>
                <small>{new Date(h.at).toLocaleTimeString()}</small>
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
