// Bootstrap's accordion styles, driven by React state instead of Bootstrap's JavaScript.
// Each header is a button with aria-expanded and aria-controls; any number of items can be open.
import { useId, useState, type ReactNode } from "react";

export interface AccordionItem {
  title: string;
  content: ReactNode;
}

export function Accordion({ items, defaultOpen = [0], headingLevel: H = "h3" }: { items: readonly AccordionItem[]; defaultOpen?: number[]; headingLevel?: "h2" | "h3" }) {
  const [open, setOpen] = useState<ReadonlySet<number>>(() => new Set(defaultOpen));
  const id = useId();
  const toggle = (i: number) =>
    setOpen((current) => {
      const next = new Set(current);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <div className="accordion">
      {items.map((item, i) => {
        const expanded = open.has(i);
        return (
          <div className="accordion-item" key={item.title}>
            <H className="accordion-header">
              <button
                type="button"
                className={`accordion-button ${expanded ? "" : "collapsed"}`}
                aria-expanded={expanded}
                aria-controls={`${id}-${i}`}
                onClick={() => toggle(i)}
              >
                {item.title}
              </button>
            </H>
            <div id={`${id}-${i}`} className={`accordion-collapse collapse ${expanded ? "show" : ""}`}>
              <div className="accordion-body">{item.content}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
