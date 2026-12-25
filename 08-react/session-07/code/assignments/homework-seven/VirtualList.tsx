// Homework seven: a virtual ("windowed") list. See README.md.
import type { ReactNode } from "react";

interface Props<T> {
  items: T[];
  rowHeight: number; // px, the same for every row
  height: number; // px, the visible height of the list
  overscan?: number; // extra rows rendered above and below the visible ones
  label: string;
  getKey: (item: T) => string;
  renderRow: (item: T, index: number) => ReactNode;
}

/** Index range [start, end) to render for a scroll position. Pure: the tests call it directly. */
export function visibleRange(scrollTop: number, height: number, rowHeight: number, count: number, overscan: number) {
  void scrollTop; void height; void rowHeight; void overscan; // TODO
  return { start: 0, end: count };
}

export function VirtualList<T>({ items, label, getKey, renderRow }: Props<T>) {
  // TODO: scroll state, visibleRange, a spacer as tall as every row, and only the visible rows, absolutely positioned
  return (
    <ul aria-label={label}>
      {items.map((item, i) => <li key={getKey(item)}>{renderRow(item, i)}</li>)}
    </ul>
  );
}
