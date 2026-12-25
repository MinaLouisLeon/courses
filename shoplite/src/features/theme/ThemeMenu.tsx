// The Theme menu: a disclosure button and a list of choices. aria-pressed marks the current one.
// Escape or a click outside closes it, and focus goes back to the button.
import { useEffect, useId, useRef, useState } from "react";
import { Icon, type IconName } from "../../components/Icon.tsx";
import { useColorMode } from "./useColorMode.ts";
import type { ThemeChoice } from "../../lib/theme.ts";

const CHOICES: readonly { value: ThemeChoice; label: string; icon: IconName }[] = [
  { value: "light", label: "Light", icon: "sun" },
  { value: "dark", label: "Dark", icon: "moon-stars" },
  { value: "auto", label: "Auto (device setting)", icon: "circle-half" },
];

export function ThemeMenu() {
  const { choice, choose } = useColorMode();
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const box = useRef<HTMLLIElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <li className="nav-item dropdown" ref={box}>
      <button
        ref={button}
        type="button"
        className="nav-link dropdown-toggle"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((o) => !o)}
      >
        <Icon name="circle-half" /> Theme
      </button>
      <ul id={menuId} className={`dropdown-menu dropdown-menu-lg-end ${open ? "show" : ""}`}>
        {CHOICES.map((c) => (
          <li key={c.value}>
            <button
              type="button"
              className={`dropdown-item ${choice === c.value ? "active" : ""}`}
              aria-pressed={choice === c.value}
              onClick={() => {
                choose(c.value);
                setOpen(false);
                button.current?.focus();
              }}
            >
              <Icon name={c.icon} className="me-2" />
              {c.label}
            </button>
          </li>
        ))}
      </ul>
    </li>
  );
}
