// useState: values, functional updates, lazy initial state, objects and arrays.
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  function addThreeWrong() {
    // All three read the SAME count from this render: the result is count + 1
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
  }
  function addThree() {
    // A function receives the latest value, queued after the previous update: the result is count + 3
    setCount((c) => c + 1);
    setCount((c) => c + 1);
    setCount((c) => c + 1);
  }

  return (
    <div className="card">
      <h2 className="h6">Updates are batched</h2>
      <p className="timer" aria-live="polite">{count}</p>
      <div className="row">
        <button type="button" onClick={addThreeWrong}>+3 with values</button>
        <button type="button" className="primary" onClick={addThree}>+3 with functions</button>
        <button type="button" onClick={() => setCount(0)}>Reset</button>
      </div>
    </div>
  );
}

let initialiserCalls = 0;
function readSavedNote(): string {
  initialiserCalls++;
  try {
    return localStorage.getItem("shoplite.note") ?? "";
  } catch {
    return "";
  }
}

function SavedNote() {
  // Lazy initial state: pass the FUNCTION, not readSavedNote(). React calls it on the first render only.
  const [note, setNote] = useState(readSavedNote);
  return (
    <div className="card">
      <h2 className="h6">Lazy initial state</h2>
      <label>
        Delivery note{" "}
        <input
          value={note}
          onChange={(e) => {
            setNote(e.target.value);
            localStorage.setItem("shoplite.note", e.target.value);
          }}
        />
      </label>
      <p className="hint">The initialiser has run {initialiserCalls} time(s), however much you type.</p>
    </div>
  );
}

interface Address {
  name: string;
  city: string;
}

function AddressForm() {
  const [address, setAddress] = useState<Address>({ name: "", city: "Cairo" });
  const [tags, setTags] = useState<string[]>(["Gift"]);
  const update = (field: keyof Address, value: string) => setAddress((a) => ({ ...a, [field]: value })); // a NEW object

  return (
    <div className="card">
      <h2 className="h6">Objects and arrays: replace, never change</h2>
      <p className="row">
        <label>Name <input value={address.name} onChange={(e) => update("name", e.target.value)} /></label>
        <label>
          City{" "}
          <select value={address.city} onChange={(e) => update("city", e.target.value)}>
            <option>Cairo</option>
            <option>Giza</option>
            <option>Alexandria</option>
          </select>
        </label>
      </p>
      <p className="row">
        {tags.map((t) => (
          <button key={t} type="button" onClick={() => setTags((all) => all.filter((x) => x !== t))}>{t} ✕</button>
        ))}
        <button type="button" onClick={() => setTags((all) => (all.includes("Fragile") ? all : [...all, "Fragile"]))}>
          + Fragile
        </button>
      </p>
      <pre className="log">{JSON.stringify({ address, tags }, null, 2)}</pre>
    </div>
  );
}

export function StateDemo() {
  return (
    <div className="cols">
      <Counter />
      <SavedNote />
      <AddressForm />
    </div>
  );
}
