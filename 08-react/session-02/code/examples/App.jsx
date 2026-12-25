// The examples gallery: one tab per topic.   npm run dev
import { useState } from "react";
import { ConditionalDemo } from "./01-conditional/ConditionalDemo.jsx";
import { ListsDemo } from "./02-lists-keys/ListsDemo.jsx";
import { FormsDemo } from "./03-forms/FormsDemo.jsx";
import { RefsDemo } from "./04-refs/RefsDemo.jsx";
import { HocDemo } from "./05-hoc/HocDemo.jsx";
import { PortalsDemo } from "./06-portals/PortalsDemo.jsx";
import { TasksPreview } from "./TasksPreview.jsx";

const TABS = [
  { id: "conditional", label: "1 · Conditional rendering", view: <ConditionalDemo /> },
  { id: "lists", label: "2 · Lists and keys", view: <ListsDemo /> },
  { id: "forms", label: "3 · Forms", view: <FormsDemo /> },
  { id: "refs", label: "4 · Refs", view: <RefsDemo /> },
  { id: "hoc", label: "5 · Higher-order components", view: <HocDemo /> },
  { id: "portals", label: "6 · Portals", view: <PortalsDemo /> },
  { id: "tasks", label: "Your tasks", view: <TasksPreview /> },
];

export function App() {
  const [tab, setTab] = useState("conditional");
  const current = TABS.find((t) => t.id === tab);
  return (
    <main>
      <h1>React, Session 2</h1>
      <nav className="tabs" aria-label="Examples">
        {TABS.map((t) => (
          <button key={t.id} type="button" aria-pressed={t.id === tab} onClick={() => setTab(t.id)}>{t.label}</button>
        ))}
      </nav>
      <section key={tab} aria-label={current.label}>{current.view}</section>
    </main>
  );
}
