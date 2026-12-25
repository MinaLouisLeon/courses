// The examples gallery: one tab per topic.   npm run dev
import { useState, type ReactNode } from "react";
import { DrillingDemo } from "./01-understanding/DrillingDemo.tsx";
import { CreatingDemo } from "./02-creating/CreatingDemo.tsx";
import { ConsumingDemo } from "./03-consuming/ConsumingDemo.tsx";
import { ReducerDemo } from "./04-context-reducer/ReducerDemo.tsx";
import { StoreDemo } from "./05-selectors/StoreDemo.tsx";
import { TasksPreview } from "./TasksPreview.tsx";

const TABS: { id: string; label: string; view: ReactNode }[] = [
  { id: "understanding", label: "1 · Why context", view: <DrillingDemo /> },
  { id: "creating", label: "2 · Creating", view: <CreatingDemo /> },
  { id: "consuming", label: "3 · Consuming", view: <ConsumingDemo /> },
  { id: "reducer", label: "4 · Context + reducer", view: <ReducerDemo /> },
  { id: "selectors", label: "5 · Selectors", view: <StoreDemo /> },
  { id: "tasks", label: "Your tasks", view: <TasksPreview /> },
];

export function App() {
  const [tab, setTab] = useState("understanding");
  const current = TABS.find((t) => t.id === tab)!;
  return (
    <main>
      <h1>The Context API</h1>
      <nav className="tabs" aria-label="Examples">
        {TABS.map((t) => (
          <button key={t.id} type="button" aria-pressed={t.id === tab} onClick={() => setTab(t.id)}>{t.label}</button>
        ))}
      </nav>
      <section key={tab} aria-label={current.label}>{current.view}</section>
    </main>
  );
}
