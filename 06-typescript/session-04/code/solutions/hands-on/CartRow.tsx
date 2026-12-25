import { formatEGP } from "./cart.ts";
import type { CartRow as Row } from "./types.ts";

type CartRowProps = {
  row: Row;
  onQty: (id: string, qty: number) => void;
  onRemove: (id: string) => void;
};

// Bug 3: the parent passes onRemove, but the component read onDelete (undefined), so Remove did nothing.
// Bug 4: row.qty + "1" made the string "21"; onQty now requires a number.
export function CartRow({ row, onQty, onRemove }: CartRowProps) {
  return (
    <tr>
      <th scope="row">{row.name}</th>
      <td>{formatEGP(row.price)}</td>
      <td>
        <span data-testid="qty">{row.qty}</span>{" "}
        <button type="button" aria-label="One more" onClick={() => onQty(row.id, Math.min(5, row.qty + 1))}>+</button>
      </td>
      <td>
        <button type="button" onClick={() => onRemove(row.id)}>Remove</button>
      </td>
    </tr>
  );
}
