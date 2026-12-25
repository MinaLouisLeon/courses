// What the tools do, as tests: Prettier rewrites layout only, ESLint finds bugs, and a style pass keeps behaviour.
import { readFile } from "node:fs/promises";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ESLint } from "eslint";
import * as prettier from "prettier";
import Messy from "./messy.tsx";
import { DeliveryNote } from "./DeliveryNote.tsx";
import { deliveryFee, type NoteLine } from "./delivery.ts";

const lines: NoteLine[] = [
  { id: "lamp", name: "Desk lamp", price: 650, qty: 1 },
  { id: "hub", name: "USB-C hub", price: 900, qty: 2 },
];

describe("Prettier", () => {
  it("rewrites the messy file's layout, and its output is stable", async () => {
    const source = await readFile("examples/01-style/messy.tsx", "utf8");
    const options = {
      ...(await prettier.resolveConfig("examples/01-style/messy.tsx")),
      filepath: "messy.tsx",
    };
    expect(await prettier.check(source, options)).toBe(false);
    const once = await prettier.format(source, options);
    expect(await prettier.format(once, options)).toBe(once); // formatting twice changes nothing
    expect(once).toContain('import { useState } from "react";'); // spaces, double quotes, semicolons
  });
});

describe("ESLint", () => {
  it("reports the bugs in lint-findings.tsx", async () => {
    const eslint = new ESLint({ ignore: false });
    const [result] = await eslint.lintFiles(["examples/01-style/lint-findings.tsx"]);
    const rules = new Set(result!.messages.map((m) => m.ruleId));
    for (const rule of [
      "react-hooks/rules-of-hooks",
      "react-hooks/exhaustive-deps",
      "react-hooks/set-state-in-effect",
      "@typescript-eslint/no-floating-promises",
      "@typescript-eslint/no-unused-vars",
      "eqeqeq",
    ]) {
      expect(rules).toContain(rule);
    }
  }, 30_000);
});

describe("a style pass keeps behaviour", () => {
  it.each([
    ["Cairo", 1000, 50],
    ["Alexandria", 1000, 60],
    ["Aswan", 1000, 85],
    ["Aswan", 1500, 0],
  ])("delivery to %s on %i EGP costs %i EGP", (governorate, subtotal, fee) => {
    expect(deliveryFee(governorate, subtotal)).toBe(fee);
  });

  it("renders exactly what the messy version renders", async () => {
    const user = userEvent.setup();
    const { container: before } = render(<Messy gov="Giza" items={lines} />);
    const { container: after } = render(<DeliveryNote governorate="Giza" lines={lines} />);
    expect(after.innerHTML).toBe(before.innerHTML);

    for (const button of screen.getAllByRole("button", { name: "Show details" }))
      await user.click(button);
    expect(after.innerHTML).toBe(before.innerHTML);
    expect(screen.getAllByText("USB-C hub × 2")).toHaveLength(2);
  });
});
