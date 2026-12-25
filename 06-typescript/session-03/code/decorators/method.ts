// A method decorator: wraps a method with extra behaviour (here, logging and timing)
export function logged<This, Args extends unknown[], Return>(
  target: (this: This, ...args: Args) => Return,
  context: ClassMethodDecoratorContext<This, (this: This, ...args: Args) => Return>,
) {
  const name = String(context.name);
  return function (this: This, ...args: Args): Return {
    console.log(`→ ${name}(${args.map((a) => JSON.stringify(a)).join(", ")})`);
    const result = target.call(this, ...args);
    console.log(`← ${name} returned ${JSON.stringify(result)}`);
    return result;
  };
}

export class Cart {
  total = 0;

  @logged
  add(price: number, qty: number): number {
    this.total += price * qty;
    return this.total;
  }
}
