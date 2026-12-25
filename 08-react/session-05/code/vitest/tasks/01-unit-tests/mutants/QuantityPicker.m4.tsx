// Mutant: Increase isn't disabled at max. Don't fix this file: your tests must FAIL with it.
// A controlled quantity picker: the parent owns the value.
interface Props {
  value: number;
  min?: number;
  max: number;
  label?: string;
  onChange: (value: number) => void;
}

export function QuantityPicker({ value, min = 1, max, label = "quantity", onChange }: Props) {
  return (
    <span className="qty">
      <button type="button" aria-label={`Decrease ${label}`} disabled={value <= min} onClick={() => onChange(value - 1)}>−</button>
      <output aria-label={label}>{value}</output>
      <button type="button" aria-label={`Increase ${label}`} disabled={value > max} onClick={() => onChange(value + 1)}>+</button>
    </span>
  );
}
