// Decorator metadata: decorators record information on the class, and other code reads it later.
// Here: form labels and required fields, used to validate an object.
const RULES = Symbol("rules");
type Rules = Record<string, { label: string; required: boolean }>;

function rulesOf(metadata: DecoratorMetadataObject): Rules {
  return (metadata[RULES] ??= {}) as Rules;
}

export function field(label: string, options: { required?: boolean } = {}) {
  return function (_value: undefined, context: ClassFieldDecoratorContext) {
    rulesOf(context.metadata)[String(context.name)] = { label, required: options.required ?? false };
  };
}

export class CheckoutForm {
  @field("Full name", { required: true }) fullName = "";
  @field("Mobile", { required: true }) mobile = "";
  @field("Email") email = "";
}

export function validate(form: object): string[] {
  const metadata = (form.constructor as { [Symbol.metadata]?: DecoratorMetadataObject })[Symbol.metadata];
  const rules = metadata ? rulesOf(metadata) : {};
  return Object.entries(rules)
    .filter(([key, rule]) => rule.required && !(form as Record<string, unknown>)[key])
    .map(([, rule]) => `${rule.label} is required`);
}
