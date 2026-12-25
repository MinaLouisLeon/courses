// Task 02, part 2: test SearchBox's debounce with FAKE TIMERS.
import { afterEach, beforeEach, describe, expect, it, jest } from "@jest/globals";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { SearchBox } from "../../src/components/SearchBox.tsx";

describe("SearchBox", () => {
  beforeEach(() => {
    // TODO: fake timers
  });
  afterEach(() => {
    // TODO: real timers again
  });
  it.todo("calls onSearch once, 300 ms after the last keystroke, not before");
  it.todo("trims the query");
});
void [expect, act, fireEvent, render, screen, SearchBox, jest];
