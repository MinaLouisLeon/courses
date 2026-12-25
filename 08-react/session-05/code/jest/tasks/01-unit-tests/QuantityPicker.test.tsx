// Task 01, part 2: component tests for src/components/QuantityPicker.tsx.
import { describe, expect, it, jest } from "@jest/globals";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QuantityPicker } from "../../src/components/QuantityPicker.tsx";

describe("QuantityPicker", () => {
  it.todo("shows the value it's given");
  it.todo("calls onChange with value + 1 and value - 1");
  it.todo("disables Decrease at min and Increase at max");
});
void [expect, render, screen, userEvent, QuantityPicker, jest];
