// Mutant: no debounce: it searches straight away. Don't fix this file: your tests must FAIL with it.
// A debounced search box: onSearch runs once the user stops typing for `delay` ms.
import { useEffect, useRef, useState } from "react";

interface Props {
  onSearch: (query: string) => void;
  delay?: number;
}

export function SearchBox({ onSearch, delay = 300 }: Props) {
  const [text, setText] = useState("");
  const last = useRef("");
  useEffect(() => {
    const query = text.trim();
    const timer = setTimeout(() => {
      if (query === last.current) return; // don't search twice for the same thing
      last.current = query;
      onSearch(query);
    }, 0);
    return () => clearTimeout(timer);
  }, [text, delay, onSearch]);
  return (
    <label>
      Search products <input type="search" value={text} onChange={(e) => setText(e.target.value)} />
    </label>
  );
}
