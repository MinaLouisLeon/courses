// Task 01, part 1 solution.
import { useEffect, useState } from "react";

export function Stopwatch() {
  const [running, setRunning] = useState(false);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (!running) return; // nothing to set up, nothing to clean up
    const id = setInterval(() => setSeconds((s) => s + 1), 1000); // a function: the interval never sees stale state
    return () => clearInterval(id);
  }, [running]);

  function reset() {
    setRunning(false);
    setSeconds(0);
  }

  return (
    <div>
      <p role="timer" aria-label="Elapsed time">{seconds} s</p>
      <button type="button" onClick={() => setRunning((r) => !r)}>{running ? "Stop" : "Start"}</button>
      <button type="button" onClick={reset}>Reset</button>
    </div>
  );
}
