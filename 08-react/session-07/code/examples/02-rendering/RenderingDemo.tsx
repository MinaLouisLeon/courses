// Why components re-render, and two fixes that need no memoization: move state down, and pass children.
import { useState, type ReactNode } from "react";
import { slowDown } from "../../src/data/catalogue.ts";
import { countRender, renderCounts } from "../../src/perf/renderCount.ts";

function ExpensiveTree({ name }: { name: string }) {
  countRender(name);
  slowDown(40); // pretend this is a big product grid
  return <p className="hint">A slow tree. Rendered <span className="count">{renderCounts[name]}</span> time(s).</p>;
}

// ✗ The input's state lives in the same component as the slow tree: every keystroke re-renders both
function Before() {
  const [note, setNote] = useState("");
  return (
    <div className="card">
      <h2 className="h6">Before: state too high</h2>
      <label>Gift note <input value={note} onChange={(e) => setNote(e.target.value)} /></label>
      <ExpensiveTree name="before" />
    </div>
  );
}

// ✓ 1. Move state down: only the small component that needs the state re-renders
function GiftNote() {
  const [note, setNote] = useState("");
  return <label>Gift note <input value={note} onChange={(e) => setNote(e.target.value)} /></label>;
}
function MovedDown() {
  return (
    <div className="card">
      <h2 className="h6">Fix 1: move state down</h2>
      <GiftNote />
      <ExpensiveTree name="moved" />
    </div>
  );
}

// ✓ 2. Pass the slow part as children: it was created by the parent, so it isn't re-rendered with this component
function ColourPicker({ children }: { children: ReactNode }) {
  const [colour, setColour] = useState("#fdebd8");
  return (
    <div className="card" style={{ background: colour }}>
      <h2 className="h6">Fix 2: lift the content up as children</h2>
      <label>Card colour <input type="color" value={colour} onChange={(e) => setColour(e.target.value)} /></label>
      {children}
    </div>
  );
}

export function RenderingDemo() {
  return (
    <div className="cols">
      <Before />
      <MovedDown />
      <ColourPicker>
        <ExpensiveTree name="children" />
      </ColourPicker>
    </div>
  );
}
