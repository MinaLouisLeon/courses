// A field decorator changes a field's initial value; an accessor decorator wraps get/set (the "accessor" keyword)
export function trimmed(_value: undefined, _context: ClassFieldDecoratorContext) {
  return (initial: string) => initial.trim();
}

export function clamp(min: number, max: number) {
  return function <This>(
    target: ClassAccessorDecoratorTarget<This, number>,
    _context: ClassAccessorDecoratorContext<This, number>,
  ): ClassAccessorDecoratorResult<This, number> {
    return {
      get() {
        return target.get.call(this);
      },
      set(value) {
        target.set.call(this, Math.min(max, Math.max(min, value)));
      },
    };
  };
}

export class CartLine {
  @trimmed name = "  Arc LED desk lamp  ";
  @clamp(1, 5) accessor qty = 1;
}
