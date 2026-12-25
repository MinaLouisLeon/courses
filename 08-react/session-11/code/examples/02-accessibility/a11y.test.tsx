// Accessibility in tests: queries by role, keyboard behaviour, and axe for what can be checked automatically.
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { a11yViolations } from "../../src/test/axe.ts";
import { Tabs } from "./Tabs.tsx";

afterEach(cleanup);

const tabs = [
  { title: "Description", content: <p>Warm to cool light.</p> },
  { title: "Delivery", content: <p>60 EGP.</p> },
  { title: "Reviews", content: <p>Five stars.</p> },
];

describe("Tabs", () => {
  it("has no axe violations", async () => {
    const { container } = render(<Tabs label="Product details" tabs={tabs} />);
    expect(await a11yViolations(container)).toEqual([]);
  });

  it("moves between tabs with the arrow keys, and only the selected tab is tabbable", async () => {
    const user = userEvent.setup();
    render(<Tabs label="Product details" tabs={tabs} />);
    await user.tab();
    expect(screen.getByRole("tab", { name: "Description" })).toHaveFocus();
    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("tab", { name: "Delivery" })).toHaveFocus();
    expect(screen.getByRole("tab", { name: "Delivery", selected: true })).toBeTruthy();
    expect(screen.getByRole("tabpanel", { name: "Delivery" }).textContent).toBe("60 EGP.");
    await user.keyboard("{ArrowLeft}{ArrowLeft}");
    expect(screen.getByRole("tab", { name: "Reviews" })).toHaveFocus();
    await user.tab();
    expect(screen.getByRole("tabpanel", { name: "Reviews" })).toHaveFocus();
  });
});
