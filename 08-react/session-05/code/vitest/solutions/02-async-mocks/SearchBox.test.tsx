// Task 02, part 2 solution.
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { SearchBox } from "../../src/components/SearchBox.tsx";

describe("SearchBox", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  const setup = () => {
    const onSearch = vi.fn();
    render(<SearchBox onSearch={onSearch} />);
    const input = screen.getByRole("searchbox", { name: "Search products" });
    const type = (text: string) => fireEvent.change(input, { target: { value: text } });
    const wait = (ms: number) => act(() => {
      vi.advanceTimersByTime(ms);
    });
    return { onSearch, type, wait };
  };

  it("calls onSearch once, 300 ms after the last keystroke, not before", () => {
    const { onSearch, type, wait } = setup();
    type("h");
    wait(200);
    type("hub");
    wait(299);
    expect(onSearch).not.toHaveBeenCalled();
    wait(1);
    expect(onSearch.mock.calls).toEqual([["hub"]]);
  });

  it("trims the query", () => {
    const { onSearch, type, wait } = setup();
    type("  hub  ");
    wait(300);
    expect(onSearch).toHaveBeenCalledWith("hub");
  });
});
