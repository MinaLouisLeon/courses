// Fake timers: control time instead of waiting for it.
import { afterEach, beforeEach, describe, expect, it, jest } from "@jest/globals";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { SearchBox } from "../../src/components/SearchBox.tsx";

describe("SearchBox", () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });
  afterEach(() => {
    jest.useRealTimers();
  });

  const setup = () => {
    const onSearch = jest.fn();
    render(<SearchBox onSearch={onSearch} />);
    const input = screen.getByRole("searchbox", { name: "Search products" });
    // fireEvent is synchronous, which keeps fake-timer tests simple (see the guide for user-event with fake timers)
    const type = (text: string) => fireEvent.change(input, { target: { value: text } });
    const wait = (ms: number) => act(() => {
      jest.advanceTimersByTime(ms);
    });
    return { onSearch, type, wait };
  };

  it("searches once, after the user stops typing", () => {
    const { onSearch, type, wait } = setup();
    type("l");
    wait(100);
    type("la");
    wait(100);
    type("lamp");
    wait(299);
    expect(onSearch).not.toHaveBeenCalled(); // each keystroke restarted the 300 ms
    wait(1);
    expect(onSearch).toHaveBeenCalledTimes(1);
    expect(onSearch).toHaveBeenCalledWith("lamp");
  });

  it("trims the text and doesn't repeat the same search", () => {
    const { onSearch, type, wait } = setup();
    type("  lamp ");
    wait(300);
    type("lamp");
    wait(300);
    expect(onSearch.mock.calls).toEqual([["lamp"]]);
  });
});
