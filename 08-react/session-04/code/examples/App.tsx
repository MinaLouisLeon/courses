// The examples gallery: one tab per topic.   npm run dev
import { useState, type ReactNode } from "react";
import { ClassicDemo } from "./01-classic/ClassicDemo.tsx";
import { ReactReduxDemo } from "./02-react-redux/ReactReduxDemo.tsx";
import { ToolkitDemo } from "./03-toolkit/ToolkitDemo.tsx";
import { ThunkDemo } from "./04-thunk/ThunkDemo.tsx";
import { SagaDemo } from "./05-saga/SagaDemo.tsx";
import { RtkQueryDemo } from "./06-rtk-query/RtkQueryDemo.tsx";
import { TasksPreview } from "./TasksPreview.tsx";

const TABS: { id: string; label: string; view: ReactNode }[] = [
  { id: "classic", label: "1 · Store, actions, reducers", view: <ClassicDemo /> },
  { id: "react-redux", label: "2 · react-redux", view: <ReactReduxDemo /> },
  { id: "toolkit", label: "3 · Redux Toolkit", view: <ToolkitDemo /> },
  { id: "thunk", label: "4 · Thunks", view: <ThunkDemo /> },
  { id: "saga", label: "5 · Sagas", view: <SagaDemo /> },
  { id: "rtkq", label: "6 · RTK Query", view: <RtkQueryDemo /> },
  { id: "tasks", label: "Your tasks", view: <TasksPreview /> },
];

export function App() {
  const [tab, setTab] = useState("classic");
  const current = TABS.find((t) => t.id === tab)!;
  return (
    <main>
      <h1>Redux</h1>
      <nav className="tabs" aria-label="Examples">
        {TABS.map((t) => (
          <button key={t.id} type="button" aria-pressed={t.id === tab} onClick={() => setTab(t.id)}>{t.label}</button>
        ))}
      </nav>
      {/* key: each tab mounts fresh, with its own store */}
      <section key={tab} aria-label={current.label}>{current.view}</section>
    </main>
  );
}
