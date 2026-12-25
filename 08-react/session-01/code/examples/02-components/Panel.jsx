// Composition with children: Panel doesn't know what goes inside it.
export function Panel({ title, tone = "info", children }) {
  return (
    <section className={`panel panel--${tone}`} aria-label={title}>
      <h3>{title}</h3>
      {children}
    </section>
  );
}
