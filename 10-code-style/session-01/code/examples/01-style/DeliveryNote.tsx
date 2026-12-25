// The same component after a style pass: Prettier's layout, names that say what things are, no `any`, the
// rules moved to delivery.ts where they can be read and tested, and one named export. The behaviour is
// identical (see the test).
import { useState } from "react";
import { deliveryFee, subtotalOf, type NoteLine } from "./delivery.ts";

interface DeliveryNoteProps {
  governorate: string;
  lines: readonly NoteLine[];
}

export function DeliveryNote({ governorate, lines }: DeliveryNoteProps) {
  const [showDetails, setShowDetails] = useState(false);
  const fee = deliveryFee(governorate, subtotalOf(lines));

  return (
    <section aria-label="Delivery">
      <p>
        Delivery to {governorate}: {fee === 0 ? "free" : `${fee} EGP`}
      </p>
      <button type="button" onClick={() => setShowDetails((shown) => !shown)}>
        {showDetails ? "Hide" : "Show"} details
      </button>
      {showDetails && (
        <ul>
          {lines.map((line) => (
            <li key={line.id}>
              {line.name} × {line.qty}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
