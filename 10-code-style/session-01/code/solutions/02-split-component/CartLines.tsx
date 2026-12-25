// The cart's lines with −, + and Remove. It shows; it doesn't decide (onChangeQty does).
import { MAX_QTY, formatEGP, type CartLine } from "./checkout.ts";

interface CartLinesProps {
  lines: readonly CartLine[];
  onChangeQty: (id: string, qty: number) => void;
}

export function CartLines({ lines, onChangeQty }: CartLinesProps) {
  return (
    <ul aria-label="Cart">
      {lines.map((line) => (
        <li key={line.id}>
          <span>{line.name}</span>{" "}
          <button
            type="button"
            aria-label={`One fewer ${line.name}`}
            onClick={() => onChangeQty(line.id, line.qty - 1)}
          >
            −
          </button>{" "}
          <output aria-label={`Quantity of ${line.name}`}>{line.qty}</output>{" "}
          <button
            type="button"
            aria-label={`One more ${line.name}`}
            disabled={line.qty >= MAX_QTY}
            onClick={() => onChangeQty(line.id, line.qty + 1)}
          >
            +
          </button>{" "}
          <span>{formatEGP(line.price * line.qty)}</span>{" "}
          <button type="button" onClick={() => onChangeQty(line.id, 0)}>
            Remove {line.name}
          </button>
        </li>
      ))}
    </ul>
  );
}
