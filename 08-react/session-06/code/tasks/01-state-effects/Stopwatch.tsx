// Task 01, part 1: a stopwatch.
// Show the whole seconds as "<n> s" in the <p role="timer">. Start/Stop toggles the counting; Reset stops and goes to 0.
// The interval must be cleared when the stopwatch stops AND when the component unmounts.
import { useState } from "react";

export function Stopwatch() {
  const [running, setRunning] = useState(false);
  const seconds = 0; // TODO: state, plus an effect that ticks once a second while running

  return (
    <div>
      <p role="timer" aria-label="Elapsed time">{seconds} s</p>
      <button type="button" onClick={() => setRunning((r) => !r)}>{running ? "Stop" : "Start"}</button>
      <button type="button">Reset</button>
    </div>
  );
}
