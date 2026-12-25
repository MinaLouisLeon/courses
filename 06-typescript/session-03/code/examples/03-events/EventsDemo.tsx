// Typing events
import { useState } from "react";
import type { ChangeEvent, FormEvent, KeyboardEvent, MouseEventHandler } from "react";

export function EventsDemo() {
  const [email, setEmail] = useState("");
  const [log, setLog] = useState<string[]>([]);
  const add = (line: string) => setLog((l) => [line, ...l].slice(0, 6));

  // 1. A separate handler needs the event type written out
  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    setEmail(event.target.value);            // target is an HTMLInputElement: .value is a string
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);   // currentTarget: the form
    add(`submit: ${String(data.get("email"))}`);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Escape") setEmail("");
  }

  // 2. Or type the handler itself with a ...EventHandler type
  const handleClick: MouseEventHandler<HTMLButtonElement> = (event) => {
    add(`click at ${event.clientX}, ${event.clientY}`);
  };

  return (
    <div className="card">
      <form onSubmit={handleSubmit}>
        <label htmlFor="email">Email (Escape clears it)</label>{" "}
        <input id="email" name="email" type="email" value={email} onChange={handleChange} onKeyDown={handleKeyDown} />
        <button type="submit">Notify me</button>
      </form>
      <button type="button" onClick={handleClick}>Click me</button>
      {/* 3. Inline handlers infer the event type from the prop: no annotation needed */}
      <select onChange={(event) => add(`chose ${event.target.value}`)} aria-label="Governorate">
        <option>Cairo</option>
        <option>Gharbia</option>
      </select>
      <pre>{log.join("\n")}</pre>
    </div>
  );
}
