// A class decorator: runs once when the class is defined (here, it registers the class by name)
export const registry = new Map<string, new () => unknown>();

export function register(name: string) {
  return function <C extends new () => unknown>(target: C, context: ClassDecoratorContext<C>) {
    registry.set(name, target);
    context.addInitializer(() => console.log(`registered ${String(context.name)} as "${name}"`));
  };
}

@register("cash")
export class CashOnDelivery {
  fee = 10;
}

@register("card")
export class Card {
  fee = 0;
}
