import { formatEGP } from "./cart.js";

export function CartRow({ row, onQty, onDelete }) {
  return (
    <tr>
      <th scope="row">{row.name}</th>
      <td>{formatEGP(row.price)}</td>
      <td>
        <span data-testid="qty">{row.qty}</span>{" "}
        <button type="button" aria-label="One more" onClick={() => onQty(row.id, row.qty + "1")}>+</button>
      </td>
      <td>
        <button type="button" onClick={() => onDelete(row.id)}>Remove</button>
      </td>
    </tr>
  );
}
