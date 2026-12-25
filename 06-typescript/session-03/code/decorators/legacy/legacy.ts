// The old way (for the "Deprecated → Modern" box): experimentalDecorators.
// The decorator receives (target, key, descriptor), and libraries add types at run time with reflect-metadata.
//   npm run decorators:legacy

function Log(_target: object, key: string, descriptor: PropertyDescriptor): void {
  const original = descriptor.value as (...args: unknown[]) => unknown;
  descriptor.value = function (this: unknown, ...args: unknown[]) {
    console.log(`legacy decorator: ${key}(${args.join(", ")})`);
    return original.apply(this, args);
  };
}

class Cart {
  total = 0;

  @Log
  add(price: number): number {
    this.total += price;
    return this.total;
  }
}

console.log(new Cart().add(650));
// Angular: @Component({ selector: "app-cart" }) class CartComponent {}   NestJS: @Get(":id") findOne() {}
