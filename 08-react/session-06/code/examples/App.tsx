// The examples gallery: one tab per topic.   npm run dev
import { useState, type ReactNode } from "react";
import { StateDemo } from "./01-state/StateDemo.tsx";
import { EffectsDemo } from "./02-effects/EffectsDemo.tsx";
import { ContextDemo } from "./03-context/ContextDemo.tsx";
import { ReducerDemo } from "./04-reducer/ReducerDemo.tsx";
import { CustomHooksDemo } from "./05-custom-hooks/CustomHooksDemo.tsx";
import { MoreHooksDemo } from "./06-more-hooks/MoreHooksDemo.tsx";
import { TasksPreview } from "./TasksPreview.tsx";

const TABS: { id: string; label: string; view: ReactNode }[] = [
  { id: "state", label: "1 · useState", view: <StateDemo /> },
  { id: "effects", label: "2 · useEffect", view: <EffectsDemo /> },
  { id: "context", label: "3 · useContext", view: <ContextDemo /> },
  { id: "reducer", label: "4 · useReducer", view: <ReducerDemo /> },
  { id: "custom", label: "5 · Custom hooks", view: <CustomHooksDemo /> },
  { id: "more", label: "6 · More hooks", view: <MoreHooksDemo /> },
  { id: "tasks", label: "Your tasks", view: <TasksPreview /> },
];

export function App() {
  const [tab, setTab] = useState("state");
  const current = TABS.find((t) => t.id === tab)!;
  return (
    <main>
      <h1>React hooks</h1>
      <nav className="tabs" aria-label="Examples">
        {TABS.map((t) => (
          <button key={t.id} type="button" aria-pressed={t.id === tab} onClick={() => setTab(t.id)}>{t.label}</button>
        ))}
      </nav>
      <section key={tab} aria-label={current.label}>{current.view}</section>
    </main>
  );
}
