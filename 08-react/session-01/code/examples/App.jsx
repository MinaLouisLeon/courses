// The examples gallery: one tab per topic.   npm run dev
import { useState } from "react";
import { JsxDemo } from "./01-jsx/JsxDemo.jsx";
import { ComponentsDemo } from "./02-components/ComponentsDemo.jsx";
import { ClassDemo } from "./03-class-components/ClassDemo.jsx";
import { PropsDemo } from "./04-props/PropsDemo.jsx";
import { StateDemo } from "./05-state/StateDemo.jsx";
import { LifecycleDemo } from "./06-lifecycle/LifecycleDemo.jsx";
import { RenderingDemo } from "./07-rendering/RenderingDemo.jsx";
import { TasksPreview } from "./TasksPreview.jsx";

const TABS = [
  { id: "jsx", label: "1 · JSX", view: <JsxDemo /> },
  { id: "components", label: "2 · Components", view: <ComponentsDemo /> },
  { id: "class", label: "3 · Class components", view: <ClassDemo /> },
  { id: "props", label: "4 · Props", view: <PropsDemo /> },
  { id: "state", label: "5 · State", view: <StateDemo /> },
  { id: "lifecycle", label: "6 · Lifecycle", view: <LifecycleDemo /> },
  { id: "rendering", label: "7 · Rendering", view: <RenderingDemo /> },
  { id: "tasks", label: "Your tasks", view: <TasksPreview /> },
];

export function App() {
  const [tab, setTab] = useState("jsx");
  const current = TABS.find((t) => t.id === tab);
  return (
    <main>
      <h1>React basics</h1>
      <nav className="tabs" aria-label="Examples">
        {TABS.map((t) => (
          <button key={t.id} type="button" aria-pressed={t.id === tab} onClick={() => setTab(t.id)}>
            {t.label}
          </button>
        ))}
      </nav>
      <section key={tab} aria-label={current.label}>{current.view}</section>
    </main>
  );
}
