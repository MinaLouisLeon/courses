// Typing refs
import { useEffect, useRef, useState } from "react";
import type { Ref } from "react";

// React 19: ref is a normal prop for function components (no forwardRef needed)
type SearchBoxProps = {
  ref?: Ref<HTMLInputElement>;
  onSearch: (query: string) => void;
};

function SearchBox({ ref, onSearch }: SearchBoxProps) {
  return <input ref={ref} type="search" aria-label="Search products" onChange={(e) => onSearch(e.target.value)} />;
}

export function RefsDemo() {
  // 1. A DOM ref: start with null, the element type in <...>
  const searchRef = useRef<HTMLInputElement>(null);
  // 2. A ref that just stores a value between renders (here, a timer id)
  const timerRef = useRef<number | null>(null);
  const [query, setQuery] = useState("");
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    timerRef.current = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
    };
  }, []);

  return (
    <div className="card">
      <SearchBox ref={searchRef} onSearch={setQuery} />
      {/* searchRef.current is HTMLInputElement | null, so check (?.) before using it */}
      <button type="button" onClick={() => searchRef.current?.focus()}>Focus search</button>
      <p>Searching for: {query || "(nothing)"}</p>
      <p>On this tab for {seconds} s</p>
    </div>
  );
}
