// Homework seven solution: render only the rows that can be seen, plus a few for smooth scrolling.
import { useState, type ReactNode } from "react";

interface Props<T> {
  items: T[];
  rowHeight: number;
  height: number;
  overscan?: number;
  label: string;
  getKey: (item: T) => string;
  renderRow: (item: T, index: number) => ReactNode;
}

export function visibleRange(scrollTop: number, height: number, rowHeight: number, count: number, overscan: number) {
  const first = Math.floor(scrollTop / rowHeight);
  const last = Math.ceil((scrollTop + height) / rowHeight);
  return { start: Math.max(0, first - overscan), end: Math.min(count, last + overscan) };
}

export function VirtualList<T>({ items, rowHeight, height, overscan = 3, label, getKey, renderRow }: Props<T>) {
  const [scrollTop, setScrollTop] = useState(0);
  const { start, end } = visibleRange(scrollTop, height, rowHeight, items.length, overscan);
  return (
    <div
      data-testid="viewport"
      style={{ height, overflowY: "auto", position: "relative" }}
      onScroll={(e) => setScrollTop(e.currentTarget.scrollTop)}
    >
      <ul aria-label={label} style={{ height: items.length * rowHeight, position: "relative", margin: 0, padding: 0, listStyle: "none" }}>
        {items.slice(start, end).map((item, i) => {
          const index = start + i;
          return (
            <li
              key={getKey(item)}
              aria-setsize={items.length}
              aria-posinset={index + 1}
              style={{ position: "absolute", top: index * rowHeight, height: rowHeight, left: 0, right: 0 }}
            >
              {renderRow(item, index)}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
